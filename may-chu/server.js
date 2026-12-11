/* BẢN LÀNG SỐ V8 – máy chủ đăng nhập và phân quyền
   Chạy:  npm start        (hoặc: node --no-warnings may-chu/server.js)
   Cần:   Node.js 22.13 trở lên. Không cần cài thêm thư viện nào.
   Phân quyền được kiểm tra ở máy chủ cho MỌI yêu cầu (trang, tệp, API), không chỉ ẩn nút trên giao diện.

   Biến môi trường (đều không bắt buộc):
     PORT=8080               cổng chạy
     CHE_DO=chinh-thuc       bắt buộc đổi mật khẩu thử nghiệm trước khi làm việc khác
     DU_LIEU=/duong/dan      thư mục chứa CSDL và tệp học viên nộp (mặc định may-chu/du-lieu)
     TIN_PROXY=1             khi chạy sau proxy/HTTPS (Cloudflare, Render, Nginx) để lấy đúng IP và bật cookie Secure.
                             Bật TIN_PROXY tức là app đã ra mạng: tự áp dụng luôn chế độ chính thức.
     BLS_HOST=127.0.0.1      chỉ nhận kết nối từ chính máy này (DUA-LEN-MANG đặt sẵn khi chạy qua Cloudflare Tunnel)
     MK_ADMIN, MK_GIAOVIEN, MK_HOCVIEN   mật khẩu riêng cho 3 tài khoản ở lần chạy đầu */
'use strict';
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { db, THU_MUC, THU_MUC_TEP, THU_MUC_ANH_SOAN, khoiTaoTaiKhoan, caiDat, CAI_DAT_MAC_DINH, laMatKhauThuNghiem, laMatKhauCongKhai } = require('./csdl');
const bm = require('./bao-mat');

const GOC = path.resolve(__dirname, '..');
const PORT = +process.env.PORT || 8080;
const TIN_PROXY = process.env.TIN_PROXY === '1';
/* Rà soát bảo mật 10/12/2026: chạy sau proxy (Cloudflare Tunnel, Docker…) nghĩa là app đã ra Internet → luôn chế độ chính thức */
const CHINH_THUC = process.env.CHE_DO === 'chinh-thuc' || TIN_PROXY;
const HOST = process.env.BLS_HOST || undefined;
const COOKIE = 'bls_phien';
const VAI_TRO = { admin: 'Quản trị viên', giaovien: 'Giáo viên', hocvien: 'Học viên' };
const TRANG_CHU = { admin: '/quan-tri.html', giaovien: '/giao-vien.html', hocvien: '/index.html' };

/* ---------- danh mục 341 mục bài (đọc từ js/lo-trinh.js để kiểm tra mã bài) ---------- */
const LT = (() => {
  const w = {}; vm.runInNewContext(fs.readFileSync(path.join(GOC, 'js/lo-trinh.js'), 'utf8'), { window: w });
  const m = new Map(); (w.BLS_LO_TRINH.lessons || []).forEach(x => m.set(x.ma_bai, x)); return m;
})();
const tenBai = ma => { const x = LT.get(ma); return x ? `Bài ${x.so_bai}. ${x.ten_hien_thi}` : ma; };

/* ---------- tệp tĩnh: chỉ phục vụ những gì trong danh sách cho phép ---------- */
const TRANG = new Set(['index.html', 'dang-nhap.html', 'quan-tri.html', 'giao-vien.html', 'bao-cao.html', 'manifest.webmanifest', 'sw.js']);
const THU_MUC_TINH = ['css/', 'js/', 'assets/'];
const CONG_KHAI = new Set(['dang-nhap.html', 'manifest.webmanifest', 'sw.js', 'js/api.js', 'js/dang-nhap.js',
  'assets/logo.svg', 'assets/icon-192.png', 'assets/icon-512.png']);
const KIEU = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.mp3': 'audio/mpeg', '.json': 'application/json; charset=utf-8', '.webmanifest': 'application/manifest+json', '.txt': 'text/plain; charset=utf-8' };

const CSP = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; " +
  "font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob:; media-src 'self' blob:; connect-src 'self'; " +
  "object-src 'none'; base-uri 'self'; frame-ancestors 'self'; form-action 'self'";

function dauBaoMat(req, res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'same-origin');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Content-Security-Policy', CSP);
  res.setHeader('Permissions-Policy', 'microphone=(self), camera=(self), geolocation=(), payment=(), usb=()');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
  res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');   /* trang khác không nhúng được ảnh, ghi âm, học liệu */
  if (laHTTPS(req)) res.setHeader('Strict-Transport-Security', 'max-age=15552000');
}

/* Gửi tệp, hỗ trợ Range (Safari cần khi phát âm thanh) */
function guiTep(req, res, file, kieu, cache) {
  let st; try { st = fs.statSync(file); } catch (e) { return loi(res, 404, 'Không tìm thấy tệp.'); }
  if (!st.isFile()) return loi(res, 404, 'Không tìm thấy tệp.');
  const lm = st.mtime.toUTCString();
  res.setHeader('Content-Type', kieu); res.setHeader('Accept-Ranges', 'bytes');
  res.setHeader('Cache-Control', cache); res.setHeader('Last-Modified', lm);
  if (req.headers['if-modified-since'] === lm && !req.headers.range) { res.statusCode = 304; return res.end(); }
  const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
  if (m && (m[1] || m[2])) {
    let a = m[1] ? +m[1] : st.size - +m[2], b = m[1] && m[2] ? +m[2] : st.size - 1;
    if (a < 0) a = 0; b = Math.min(b, st.size - 1);
    if (a > b) { res.writeHead(416, { 'Content-Range': `bytes */${st.size}` }); return res.end(); }
    res.writeHead(206, { 'Content-Range': `bytes ${a}-${b}/${st.size}`, 'Content-Length': b - a + 1 });
    if (req.method === 'HEAD') return res.end();
    return fs.createReadStream(file, { start: a, end: b }).pipe(res);
  }
  res.writeHead(200, { 'Content-Length': st.size });
  if (req.method === 'HEAD') return res.end();
  fs.createReadStream(file).pipe(res);
}

/* ---------- tiện ích phản hồi ---------- */
function json(res, code, obj) {
  const s = JSON.stringify(obj);
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(s);
}
const loi = (res, code, thongBao, them) => json(res, code, Object.assign({ loi: thongBao }, them || {}));
function chuyen(res, url) { res.writeHead(302, { Location: url, 'Cache-Control': 'no-store' }); res.end(); }

function docThan(req, gioiHan) {
  return new Promise((ok, hong) => {
    const parts = []; let n = 0, qua = false;
    req.on('data', c => { n += c.length; if (n > gioiHan) { qua = true; req.destroy(); } else parts.push(c); });
    req.on('end', () => qua ? hong(Object.assign(new Error('qua-lon'), { code: 413 })) : ok(Buffer.concat(parts)));
    req.on('error', e => hong(qua ? Object.assign(new Error('qua-lon'), { code: 413 }) : e));
    req.on('close', () => { if (qua) hong(Object.assign(new Error('qua-lon'), { code: 413 })); });
  });
}
async function docJSON(req) {
  if (!/^application\/json/i.test(req.headers['content-type'] || '')) throw Object.assign(new Error('Cần dữ liệu JSON.'), { code: 415 });
  const b = await docThan(req, 300 * 1024);
  try { return JSON.parse(b.toString('utf8') || '{}'); } catch (e) { throw Object.assign(new Error('Dữ liệu gửi lên không hợp lệ.'), { code: 400 }); }
}
const chuoi = (v, max) => String(v == null ? '' : v).trim().slice(0, max);
/* Sau proxy (Cloudflare, Nginx, Render…): lấy địa chỉ CUỐI trong X-Forwarded-For – do proxy gần nhất thêm vào, máy khách không giả được
   (địa chỉ đầu tiên có thể do chính máy khách tự ghi để lách giới hạn số lần đăng nhập, đăng ký). */
const ipCua = req => (TIN_PROXY && String(req.headers['x-forwarded-for'] || '').split(',').map(x => x.trim()).filter(Boolean).pop()) || req.socket.remoteAddress || '';
/* yêu cầu đi qua proxy/Cloudflare, hoặc từ máy khác: coi là "từ xa" */
const tuXa = req => !!(req.headers['x-forwarded-for'] || req.headers['cf-connecting-ip'] || req.headers['x-real-ip'] || req.headers['forwarded'])
  || !/^(127\.|::1$|::ffff:127\.)/.test(req.socket.remoteAddress || '');
const laHTTPS = req => !!req.socket.encrypted || (TIN_PROXY && req.headers['x-forwarded-proto'] === 'https');

function ghiNhatKy(nd, hanhDong, chiTiet, req) {
  db.prepare('INSERT INTO nhat_ky(nguoi_dung_id, ten_dang_nhap, hanh_dong, chi_tiet, ip) VALUES (?, ?, ?, ?, ?)')
    .run(nd ? nd.id : null, nd ? nd.ten_dang_nhap : null, hanhDong, String(chiTiet || '').slice(0, 500), req ? ipCua(req) : '');
}

/* ---------- phiên đăng nhập ---------- */
function docCookie(req) {
  const out = {}; String(req.headers.cookie || '').split(';').forEach(p => { const i = p.indexOf('='); if (i > 0) out[p.slice(0, i).trim()] = decodeURIComponent(p.slice(i + 1).trim()); });
  return out;
}
function datCookie(req, res, giaTri, giay) {
  res.setHeader('Set-Cookie', `${COOKIE}=${giaTri}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${giay}${laHTTPS(req) ? '; Secure' : ''}`);
}
function nguoiDungTuPhien(req) {
  const t = docCookie(req)[COOKIE]; if (!t) return null;
  const r = db.prepare(`SELECT u.*, p.het_han FROM phien p JOIN nguoi_dung u ON u.id = p.nguoi_dung_id WHERE p.ma_bam = ?`).get(bm.bamMaPhien(t));
  if (!r) return null;
  if (r.het_han < Date.now() || r.bi_khoa || r.cho_duyet) { db.prepare('DELETE FROM phien WHERE ma_bam = ?').run(bm.bamMaPhien(t)); return null; }
  return r;
}
const congKhai = u => ({ id: u.id, ten_dang_nhap: u.ten_dang_nhap, ho_ten: u.ho_ten, vai_tro: u.vai_tro, ten_vai_tro: VAI_TRO[u.vai_tro],
  phai_doi_mk: !!u.phai_doi_mk, la_tk_thu: !!u.la_tk_thu, trang_chu: TRANG_CHU[u.vai_tro] });

/* ---------- chống dò mật khẩu: 5 lần sai trong 10 phút thì khóa tạm 10 phút ---------- */
const SAI = new Map();
function biChan(khoa) { const x = SAI.get(khoa); return x && x.den > Date.now() ? Math.ceil((x.den - Date.now()) / 60000) : 0; }
function ghiSai(khoa, gioiHan) {
  const now = Date.now(); let x = SAI.get(khoa);
  if (!x || now - x.dau > 10 * 60000) x = { n: 0, dau: now, den: 0 };
  x.n++; if (x.n >= (gioiHan || 5)) x.den = now + 10 * 60000;
  SAI.delete(khoa); SAI.set(khoa, x);
  /* chống làm đầy bộ nhớ bằng hàng loạt tên đăng nhập giả: giữ tối đa 20 000 mục, bỏ mục cũ nhất */
  if (SAI.size > 20000) for (const k of SAI.keys()) { SAI.delete(k); if (SAI.size <= 15000) break; }
}
setInterval(() => { const now = Date.now(); for (const [k, x] of SAI) if (now - x.dau > 30 * 60000 && x.den < now) SAI.delete(k);
  db.prepare('DELETE FROM phien WHERE het_han < ?').run(now); }, 10 * 60000).unref();

/* ---------- kiểm tra loại tệp nộp bằng "chữ ký" đầu tệp, không tin tên hay kiểu do trình duyệt khai ---------- */
function nhanDangTep(buf, loai) {
  const h = buf.subarray(0, 16), s = (a, b) => h.subarray(a, b).toString('latin1');
  if (loai === 'anh-viet') {
    if (h[0] === 0xFF && h[1] === 0xD8 && h[2] === 0xFF) return 'image/jpeg';
    if (h[0] === 0x89 && s(1, 4) === 'PNG') return 'image/png';
    if (s(0, 4) === 'RIFF' && s(8, 12) === 'WEBP') return 'image/webp';
    if (s(4, 8) === 'ftyp' && /hei|mif1|heix|hevc|avif/.test(s(8, 12))) return /avif/.test(s(8, 12)) ? 'image/avif' : 'image/heic';
    return null;
  }
  if (h[0] === 0x1A && h[1] === 0x45 && h[2] === 0xDF && h[3] === 0xA3) return 'audio/webm';
  if (s(0, 4) === 'OggS') return 'audio/ogg';
  if (s(0, 4) === 'RIFF' && s(8, 12) === 'WAVE') return 'audio/wav';
  if (s(4, 8) === 'ftyp') return /3gp/.test(s(8, 12)) ? 'audio/3gpp' : 'audio/mp4';
  if (s(0, 3) === 'ID3' || (h[0] === 0xFF && (h[1] & 0xE0) === 0xE0)) return 'audio/mpeg';
  if (s(0, 6) === '#!AMR\n') return 'audio/amr';
  if (h[0] === 0xFF && (h[1] & 0xF6) === 0xF0) return 'audio/aac';
  return null;
}
const DUOI = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp', 'image/heic': '.heic', 'image/avif': '.avif',
  'audio/webm': '.webm', 'audio/ogg': '.ogg', 'audio/wav': '.wav', 'audio/mp4': '.m4a', 'audio/3gpp': '.3gp', 'audio/mpeg': '.mp3', 'audio/amr': '.amr', 'audio/aac': '.aac' };

/* ---------- soạn và đăng bài trên ứng dụng (may-chu/soan-bai.js) ---------- */
const SB = require('./soan-bai')({ db, GOC, LT, THU_MUC_ANH_SOAN, json, loi, docJSON, docThan, chuoi, ghiNhatKy, guiTep, nhanDangTep, maNgauNhien: bm.maNgauNhien });
/* bản -13: Admin tự soạn bài từ tài liệu PDF bằng Gemini (may-chu/soan-ai.js) */
const AI = require('./soan-ai')({ db, THU_MUC, GOC, LT, SB, json, loi, docJSON, docThan, chuoi, ghiNhatKy, maNgauNhien: bm.maNgauNhien });
/* bản 27: Admin tạo ảnh học liệu còn thiếu bằng Gemini (nháp → duyệt), duyệt âm thanh (may-chu/anh-ai.js) */
const ANH = require('./anh-ai')({ db, THU_MUC, GOC, AI, json, loi, docJSON, docThan, chuoi, ghiNhatKy, guiTep, maNgauNhien: bm.maNgauNhien });

/* ---------- bản 27: biểu đồ tiến độ từ dữ liệu thật trên máy chủ (Admin: toàn hệ thống; GV: học viên được phân công) ---------- */
function bieuDo(gvId) {
  const loc = gvId ? ' AND {c} IN (SELECT hoc_vien_id FROM phan_cong WHERE giao_vien_id = ?)' : '';
  const ts = gvId ? [gvId] : [];
  const theoNgay = (bang, cot, cotNgay, them) => {
    const r = {}; db.prepare(`SELECT date(${cotNgay}, '+7 hours') AS d, COUNT(*) AS n FROM ${bang} WHERE ${cotNgay} >= datetime('now', '-14 days')${them}${loc.replace('{c}', cot)} GROUP BY d`).all(...ts).forEach(x => { r[x.d] = x.n; });
    return r;
  };
  const hoc = theoNgay('ket_qua', 'nguoi_dung_id', 'ghi_luc', " AND loai = 'hoan-thanh'"), nop = theoNgay('bai_nop', 'hoc_vien_id', 'nop_luc', '');
  const ngay = []; for (let i = 13; i >= 0; i--) { const d = new Date(Date.now() + 7 * 3600e3 - i * 86400e3).toISOString().slice(0, 10); ngay.push({ ngay: d, hoc_xong: hoc[d] || 0, bai_nop: nop[d] || 0 }); }
  const hv10 = []; const dem = {}; db.prepare(`SELECT ma_bai, COUNT(DISTINCT nguoi_dung_id) AS n FROM ket_qua WHERE loai = 'hoan-thanh' AND ma_bai LIKE 'TV-K1-HV-B%'${loc.replace('{c}', 'nguoi_dung_id')} GROUP BY ma_bai`).all(...ts).forEach(x => { dem[x.ma_bai] = x.n; });
  for (let i = 1; i <= 10; i++) { const mb = 'TV-K1-HV-B' + String(i).padStart(2, '0'); hv10.push({ ma_bai: mb, so_hoc_vien: dem[mb] || 0 }); }
  const tongHV = gvId ? db.prepare('SELECT COUNT(*) AS n FROM phan_cong WHERE giao_vien_id = ?').get(gvId).n : db.prepare("SELECT COUNT(*) AS n FROM nguoi_dung WHERE vai_tro = 'hocvien'").get().n;
  const moPhong = db.prepare("SELECT COUNT(*) AS n FROM nguoi_dung WHERE ten_dang_nhap LIKE 'mophong-%'" + (gvId ? ' AND id IN (SELECT hoc_vien_id FROM phan_cong WHERE giao_vien_id = ?)' : '')).get(...ts).n;
  /* Bản 30: tiến độ theo môn (30 bài ưu tiên) và các chỉ số tổng hợp. Chỉ đếm dữ liệu thật trong máy chủ. */
  const MON = [['TV-K1-HV-B', 'Tiếng Việt'], ['TOAN-K1-B', 'Toán'], ['TNXH-K2-B', 'Tự nhiên – Xã hội']];
  const theo_mon = MON.map(([tien, ten]) => {
    const r = db.prepare(`SELECT COUNT(*) AS luot, COUNT(DISTINCT nguoi_dung_id) AS hv FROM ket_qua WHERE loai = 'hoan-thanh' AND ma_bai LIKE ?${loc.replace('{c}', 'nguoi_dung_id')}`).get(tien + '%', ...ts);
    const bai = db.prepare(`SELECT COUNT(DISTINCT nguoi_dung_id || '|' || ma_bai) AS n FROM ket_qua WHERE loai = 'hoan-thanh' AND ma_bai LIKE ?${loc.replace('{c}', 'nguoi_dung_id')}`).get(tien + '%', ...ts).n;
    return { tien_to: tien, mon: ten, so_bai: 10, hoc_vien_hoc: r.hv, luot_hoan_thanh: bai };
  });
  const c = (sql, ...x) => db.prepare(sql).get(...x).n;
  const lh = loc.replace('{c}', 'hoc_vien_id'), ln = loc.replace('{c}', 'nguoi_dung_id');
  const chi_so = {
    hoc_vien_hoat_dong_7_ngay: c(`SELECT COUNT(DISTINCT nguoi_dung_id) AS n FROM ket_qua WHERE ghi_luc >= datetime('now', '-7 days')${ln}`, ...ts),
    bai_da_hoc: c(`SELECT COUNT(DISTINCT nguoi_dung_id || '|' || ma_bai) AS n FROM ket_qua WHERE 1=1${ln}`, ...ts),
    bai_hoan_thanh: c(`SELECT COUNT(DISTINCT nguoi_dung_id || '|' || ma_bai) AS n FROM ket_qua WHERE loai = 'hoan-thanh'${ln}`, ...ts),
    bai_nop: c(`SELECT COUNT(*) AS n FROM bai_nop WHERE 1=1${lh}`, ...ts),
    cho_duyet: c(`SELECT COUNT(*) AS n FROM bai_nop WHERE trang_thai = 'cho-duyet'${lh}`, ...ts),
    da_duyet: c(`SELECT COUNT(*) AS n FROM bai_nop WHERE trang_thai = 'da-duyet'${lh}`, ...ts),
    lam_lai: c(`SELECT COUNT(*) AS n FROM bai_nop WHERE trang_thai = 'lam-lai'${lh}`, ...ts)
  };
  return { ngay, hoc_van_10: hv10, tong_hoc_vien: tongHV, co_mo_phong: moPhong, theo_mon, chi_so,
    ghi_chu: 'Số liệu thống kê học tập trong ứng dụng; không phải kết quả công nhận đạt chuẩn xóa mù chữ (việc công nhận do cơ quan có thẩm quyền đánh giá theo quy định).' };
}

/* ---------- dữ liệu bài nộp ---------- */
const SQL_BAI_NOP = `SELECT b.id, b.hoc_vien_id, h.ho_ten AS hoc_vien, h.ten_dang_nhap AS hv_ten_dn, b.ma_bai, b.loai, b.ghi_chu, b.kieu_tep, b.co_tep,
  b.trang_thai, b.nhan_xet, b.duyet_luc, b.nop_luc, d.ho_ten AS nguoi_duyet
  FROM bai_nop b JOIN nguoi_dung h ON h.id = b.hoc_vien_id LEFT JOIN nguoi_dung d ON d.id = b.nguoi_duyet_id`;
const moRong = r => Object.assign(r, { ten_bai: tenBai(r.ma_bai), tep: `/api/tep/${r.id}` });
function duocXemBaiNop(nd, b) {
  if (!b) return false;
  if (nd.vai_tro === 'admin') return true;
  if (nd.vai_tro === 'hocvien') return b.hoc_vien_id === nd.id;
  if (nd.vai_tro === 'giaovien') return !!db.prepare('SELECT 1 FROM phan_cong WHERE giao_vien_id = ? AND hoc_vien_id = ?').get(nd.id, b.hoc_vien_id);
  return false;
}
function duyetBai(nd, id, body, req, res) {
  const b = db.prepare('SELECT * FROM bai_nop WHERE id = ?').get(id);
  if (!b || !duocXemBaiNop(nd, b)) return loi(res, 404, 'Không tìm thấy bài nộp, hoặc học viên này không được phân công cho bạn.');
  const kl = body.ket_luan;
  if (!['da-duyet', 'lam-lai'].includes(kl)) return loi(res, 400, 'Chọn "Duyệt bài" hoặc "Yêu cầu làm lại".');
  const nx = chuoi(body.nhan_xet, 1000);
  if (kl === 'lam-lai' && !nx) return loi(res, 400, 'Hãy ghi nhận xét để học viên biết cần làm lại phần nào.');
  db.prepare("UPDATE bai_nop SET trang_thai = ?, nhan_xet = ?, nguoi_duyet_id = ?, duyet_luc = datetime('now') WHERE id = ?").run(kl, nx, nd.id, id);
  ghiNhatKy(nd, kl === 'da-duyet' ? 'duyet-bai' : 'yeu-cau-lam-lai', `Bài nộp #${id} (${b.ma_bai})`, req);
  json(res, 200, { ok: true, bai: moRong(db.prepare(SQL_BAI_NOP + ' WHERE b.id = ?').get(id)) });
}

/* ---------- tiến độ: lưu cả gói tiến độ của ứng dụng và rút ra kết quả học tập ---------- */
function luuTienDo(nd, s) {
  const txt = JSON.stringify(s);
  db.prepare(`INSERT INTO tien_do(nguoi_dung_id, du_lieu, sua_luc) VALUES (?, ?, datetime('now'))
              ON CONFLICT(nguoi_dung_id) DO UPDATE SET du_lieu = excluded.du_lieu, sua_luc = excluded.sua_luc`).run(nd.id, txt);
  /* chống làm phình CSDL: mỗi tài khoản tối đa 5 000 dòng kết quả */
  if (db.prepare('SELECT COUNT(*) AS n FROM ket_qua WHERE nguoi_dung_id = ?').get(nd.id).n >= 5000) return;
  const them = db.prepare('INSERT OR IGNORE INTO ket_qua(nguoi_dung_id, loai, ma_bai, dung, tong, khoa) VALUES (?, ?, ?, ?, ?, ?)');
  const done = s.done && typeof s.done === 'object' ? s.done : {};
  for (const ma of Object.keys(done).slice(0, 500)) them.run(nd.id, 'hoan-thanh', chuoi(ma, 40), null, null, 'xong|' + chuoi(ma, 40));
  const v6 = s.v6kq && typeof s.v6kq === 'object' ? s.v6kq : {};
  for (const [ma, k] of Object.entries(v6).slice(0, 500)) if (k && typeof k === 'object')
    them.run(nd.id, 'tu-kiem-tra', chuoi(ma, 40), +k.r || 0, +k.n || 0, `v6|${chuoi(ma, 40)}|${chuoi(k.d, 40)}|${+k.r}/${+k.n}`);
  for (const t of (Array.isArray(s.tests) ? s.tests : []).slice(0, 20)) if (t && typeof t === 'object')
    them.run(nd.id, 'tu-kiem-tra', chuoi(t.src, 40), +t.r || 0, +t.n || 0, `mh|${chuoi(t.d, 40)}|${chuoi(t.src, 40)}|${+t.r}/${+t.n}`);
}
function tomTatTienDo(uid) {
  const r = db.prepare('SELECT du_lieu, sua_luc FROM tien_do WHERE nguoi_dung_id = ?').get(uid);
  let s = {}; try { s = r ? JSON.parse(r.du_lieu) : {}; } catch (e) { s = {}; }
  const done = Object.keys(s.done || {});
  const kt = db.prepare("SELECT ma_bai, dung, tong, ghi_luc FROM ket_qua WHERE nguoi_dung_id = ? AND loai = 'tu-kiem-tra' ORDER BY id DESC LIMIT 30").all(uid);
  const dpa = s.v8 && s.v8.diem && typeof s.v8.diem === 'object' ? Object.values(s.v8.diem).filter(d => d && typeof d === 'object') : [];
  const phat_am = dpa.length ? { so_muc: dpa.length, diem_tb: Math.round(dpa.reduce((a, d) => a + (+d.b || 0), 0) / dpa.length), dat_85: dpa.filter(d => +d.b >= 85).length } : null;
  return { phat_am, da_hoc_xong: done.map(ma => ({ ma_bai: ma, ten_bai: tenBai(ma), ngay: s.done[ma] })), dang_hoc: Object.keys(s.started || {}).map(ma => ({ ma_bai: ma, ten_bai: tenBai(ma) })),
    tu_kiem_tra: kt.map(k => Object.assign(k, { ten_bai: tenBai(k.ma_bai) })), so_lan_luyen_tap: +s.practice || 0, cap_nhat: r ? r.sua_luc : null };
}

/* ---------- Bản 25: xuất báo cáo kết quả học tập ra tệp CSV (mở bằng Excel) ----------
   Admin: toàn bộ học viên. Giáo viên: chỉ học viên được phân công. Tài khoản mô phỏng (tên bắt đầu "mophong-") ghi rõ "MÔ PHỎNG". */
const laMoPhong = u => /^mophong-/.test(String(u.ten_dang_nhap || ''));
function oCSV(v) {
  let t = v == null ? '' : String(v);
  if (/^[=+\-@\t\r]/.test(t)) t = "'" + t;   /* chống chèn công thức khi mở bằng Excel */
  return /[",\n;]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t;
}
function guiCSVKetQua(res, dsHV, phamVi, nd, req) {
  const gioVN = new Date(Date.now() + 7 * 3600e3).toISOString().replace('T', ' ').slice(0, 16);
  const soMoPhong = dsHV.filter(laMoPhong).length;
  const dong = [['BÁO CÁO KẾT QUẢ HỌC TẬP – BẢN LÀNG SỐ'], ['Phạm vi', phamVi], ['Xuất lúc (giờ Việt Nam)', gioVN], ['Người xuất', `${nd.ho_ten} (${VAI_TRO[nd.vai_tro]})`],
    ['Số học viên', dsHV.length], ['Trong đó dữ liệu mô phỏng', soMoPhong ? `${soMoPhong} (dùng để trình diễn, KHÔNG phải học viên thật)` : 0], [],
    ['Loại dữ liệu', 'Họ và tên', 'Tên đăng nhập', 'Giáo viên phụ trách', 'Đăng nhập gần nhất (UTC)', 'Số bài học xong', 'Các bài học xong', 'Số bài đang học',
      'Số lần tự kiểm tra (30 gần nhất)', 'Tỉ lệ câu đúng khi tự kiểm tra (%)', 'Luyện phát âm: số mục', 'Luyện phát âm: điểm TB (0–100)',
      'Bài nộp chờ duyệt', 'Bài nộp đã duyệt', 'Bài nộp phải làm lại', 'Tiến độ cập nhật lúc (UTC)']];
  for (const h of dsHV) {
    const t = tomTatTienDo(h.id);
    const dung = t.tu_kiem_tra.reduce((a, k) => a + (+k.dung || 0), 0), tong = t.tu_kiem_tra.reduce((a, k) => a + (+k.tong || 0), 0);
    const bn = {}; db.prepare('SELECT trang_thai, COUNT(*) AS n FROM bai_nop WHERE hoc_vien_id = ? GROUP BY trang_thai').all(h.id).forEach(r => { bn[r.trang_thai] = r.n; });
    const gv = db.prepare('SELECT group_concat(g.ho_ten, \', \') AS t FROM phan_cong pc JOIN nguoi_dung g ON g.id = pc.giao_vien_id WHERE pc.hoc_vien_id = ?').get(h.id).t || '';
    dong.push([laMoPhong(h) ? 'MÔ PHỎNG' : 'Thật', h.ho_ten, h.ten_dang_nhap, gv, h.dang_nhap_cuoi || '', t.da_hoc_xong.length,
      t.da_hoc_xong.map(x => x.ma_bai).join(' '), t.dang_hoc.length, t.tu_kiem_tra.length, tong ? Math.round(1000 * dung / tong) / 10 : '',
      t.phat_am ? t.phat_am.so_muc : '', t.phat_am ? t.phat_am.diem_tb : '', bn['cho-duyet'] || 0, bn['da-duyet'] || 0, bn['lam-lai'] || 0, t.cap_nhat || '']);
  }
  ghiNhatKy(nd, 'xuat-bao-cao', `${phamVi}: ${dsHV.length} học viên`, req);
  const ten = `bao-cao-ket-qua-${gioVN.slice(0, 10)}.csv`;
  res.writeHead(200, { 'Content-Type': 'text/csv; charset=utf-8', 'Cache-Control': 'no-store', 'Content-Disposition': `attachment; filename="${ten}"` });
  res.end('\ufeff' + dong.map(r => r.map(oCSV).join(',')).join('\r\n'));
}

/* ---------- khởi động cho ứng dụng học (index.html nạp tệp này trước app.js) ---------- */
function khoiDongJS(nd) {
  const td = db.prepare('SELECT du_lieu FROM tien_do WHERE nguoi_dung_id = ?').get(nd.id);
  /* không gửi ghi chú nội bộ của Admin cho học viên */
  const nd2 = {}; db.prepare("SELECT ma_bai, ten_hien_thi, trang_thai FROM noi_dung_bai").all().forEach(r => { nd2[r.ma_bai] = r; });
  const cd = caiDat();
  const data = { nguoi_dung: congKhai(nd), tien_do: td ? JSON.parse(td.du_lieu) : null, noi_dung: nd2,
    cai_dat: { ten_don_vi: cd.ten_don_vi, cho_phep_nop_bai: cd.cho_phep_nop_bai === '1', ghi_am_mb: +cd.dung_luong_ghi_am_mb, anh_mb: +cd.dung_luong_anh_mb },
    che_do: CHINH_THUC ? 'chinh-thuc' : 'thu-nghiem' };
  return `window.BLS_PHIEN=${JSON.stringify(data).replace(/[<\u2028\u2029]/g, c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'))};`;
}

/* ================= API ================= */
async function api(req, res, url, nd) {
  const p = url.pathname, m = req.method;
  const ma = (re) => re.exec(p);

  /* --- không cần đăng nhập --- */
  if (p === '/api/dang-nhap' && m === 'POST') {
    const b = await docJSON(req);
    const ten = chuoi(b.ten_dang_nhap, 60).toLowerCase(), mk = String(b.mat_khau || '').slice(0, 200), ip = ipCua(req);
    /* chặn theo tài khoản (5 lần), theo máy + tài khoản (5 lần) và theo máy cho mọi tài khoản (20 lần: chống dò nhiều tên cùng lúc) */
    const cho = Math.max(biChan('ip|' + ip + '|' + ten), biChan('tk|' + ten), biChan('ipall|' + ip));
    if (cho) return loi(res, 429, `Bạn nhập sai nhiều lần. Hãy đợi ${cho} phút rồi thử lại.`);
    const u = db.prepare('SELECT * FROM nguoi_dung WHERE ten_dang_nhap = ?').get(ten);
    const dung = bm.kiemTraMatKhau(mk, u ? u.mat_khau_bam : bm.BAM_GIA) && !!u;
    if (!dung) { ghiSai('ip|' + ip + '|' + ten); ghiSai('tk|' + ten); ghiSai('ipall|' + ip, 20); ghiNhatKy(null, 'dang-nhap-sai', 'Tên: ' + ten, req);
      return loi(res, 401, 'Tên đăng nhập hoặc mật khẩu chưa đúng. Hãy thử lại.'); }
    /* Mật khẩu thử nghiệm ghi công khai trong README: ai cũng biết. Nếu app đã ra mạng mà tài khoản còn mật khẩu này,
       người lạ đăng nhập rồi tự "đổi mật khẩu" là chiếm luôn tài khoản. Nên chỉ cho đăng nhập bằng mật khẩu thử nghiệm
       trên CHÍNH máy chủ (http://localhost), không qua đường link Cloudflare. */
    if (laMatKhauThuNghiem(u) && tuXa(req)) {
      ghiNhatKy(u, 'chan-mat-khau-thu-nghiem', 'Đăng nhập từ xa bằng mật khẩu thử nghiệm công khai', req);
      return loi(res, 403, 'Tài khoản này còn mật khẩu thử nghiệm công khai nên không đăng nhập qua mạng được. Trên máy chạy app, mở http://localhost:8080 để đổi mật khẩu, hoặc chạy lệnh: npm run dat-mat-khau -- ' + ten);
    }
    if (u.bi_khoa) { ghiNhatKy(u, 'dang-nhap-bi-khoa', '', req); return loi(res, 403, 'Tài khoản này đang bị khóa. Hãy liên hệ quản trị viên.'); }
    if (u.cho_duyet) { ghiNhatKy(u, 'dang-nhap-cho-duyet', '', req); return loi(res, 403, 'Tài khoản đang chờ quản trị viên duyệt. Khi được duyệt, bạn đăng nhập lại bằng mật khẩu đã đặt.', { cho_duyet: true }); }
    SAI.delete('ip|' + ip + '|' + ten); SAI.delete('tk|' + ten);
    const cd = caiDat(), gio = +(u.vai_tro === 'hocvien' ? cd.gio_phien_hoc_vien : cd.gio_phien_can_bo) || 12;
    const t = bm.taoMaPhien();
    db.prepare('INSERT INTO phien(ma_bam, nguoi_dung_id, het_han) VALUES (?, ?, ?)').run(bm.bamMaPhien(t), u.id, Date.now() + gio * 3600e3);
    db.prepare("UPDATE nguoi_dung SET dang_nhap_cuoi = datetime('now') WHERE id = ?").run(u.id);
    datCookie(req, res, t, gio * 3600);
    ghiNhatKy(u, 'dang-nhap', '', req);
    return json(res, 200, { ok: true, nguoi_dung: congKhai(u), chuyen_den: TRANG_CHU[u.vai_tro], che_do: CHINH_THUC ? 'chinh-thuc' : 'thu-nghiem' });
  }

  /* Học viên tự đăng ký (09/12/2026): tài khoản mới là Học viên, chờ Admin duyệt mới đăng nhập được */
  if (p === '/api/dang-ky' && m === 'GET') return json(res, 200, { mo: caiDat().cho_phep_dang_ky === '1' });
  if (p === '/api/dang-ky' && m === 'POST') {
    const cd = caiDat();
    if (cd.cho_phep_dang_ky !== '1') return loi(res, 403, 'Hiện chưa nhận đăng ký mới. Hãy nhờ giáo viên hoặc quản trị viên tạo tài khoản.');
    const b = await docJSON(req), ip = ipCua(req);
    if (chuoi(b.trang_web, 200)) return json(res, 201, { ok: true });   /* ô bẫy máy tự điền: bỏ qua, không báo lỗi */
    const cho = Math.max(biChan('dk|' + ip), biChan('dkthu|' + ip));
    if (cho) return loi(res, 429, `Máy này vừa đăng ký nhiều lần. Hãy đợi ${cho} phút rồi thử lại.`);
    const ten = chuoi(b.ten_dang_nhap, 40).toLowerCase(), ho = chuoi(b.ho_ten, 80);
    if (!ho) return loi(res, 400, 'Hãy nhập họ và tên.');
    if (!/^[a-z0-9._-]{3,40}$/.test(ten)) return loi(res, 400, 'Tên đăng nhập 3–40 ký tự, chỉ gồm chữ không dấu, số, dấu chấm, gạch ngang. Ví dụ: nguyenvana');
    const l = bm.loiMatKhau(b.mat_khau); if (l) return loi(res, 400, l);
    if (b.mat_khau_2 !== undefined && String(b.mat_khau_2) !== String(b.mat_khau)) return loi(res, 400, 'Hai lần nhập mật khẩu chưa giống nhau.');
    if (db.prepare('SELECT 1 FROM nguoi_dung WHERE ten_dang_nhap = ?').get(ten)) {
      ghiSai('dkthu|' + ip, 30);   /* chống dò danh sách tên đăng nhập */
      return loi(res, 409, 'Tên đăng nhập này đã có người dùng. Hãy chọn tên khác, ví dụ thêm số vào cuối.');
    }
    if (db.prepare('SELECT COUNT(*) AS n FROM nguoi_dung WHERE cho_duyet = 1').get().n >= 300) return loi(res, 503, 'Đang có nhiều đăng ký chờ duyệt. Hãy thử lại sau hoặc nhờ giáo viên tạo tài khoản.');
    const gc = chuoi(b.ghi_chu, 200);
    db.prepare(`INSERT INTO nguoi_dung(ten_dang_nhap, ho_ten, vai_tro, mat_khau_bam, phai_doi_mk, cho_duyet, tu_dang_ky, ghi_chu) VALUES (?, ?, 'hocvien', ?, 0, 1, 1, ?)`)
      .run(ten, ho, bm.bamMatKhau(b.mat_khau), gc);
    for (let i = 0; i < 2; i++) ghiSai('dk|' + ip);   /* tối đa 3 lần đăng ký trong 10 phút cho mỗi máy */
    ghiNhatKy(null, 'dang-ky', `${ten} – ${ho}${gc ? ' – ' + gc : ''}`, req);
    return json(res, 201, { ok: true });
  }

  if (!nd) return loi(res, 401, 'Bạn cần đăng nhập.', { can_dang_nhap: true });

  if (p === '/api/dang-xuat' && m === 'POST') {
    const t = docCookie(req)[COOKIE]; if (t) db.prepare('DELETE FROM phien WHERE ma_bam = ?').run(bm.bamMaPhien(t));
    datCookie(req, res, '', 0); ghiNhatKy(nd, 'dang-xuat', '', req); return json(res, 200, { ok: true });
  }
  if (p === '/api/toi' && m === 'GET') return json(res, 200, { nguoi_dung: congKhai(nd), ten_don_vi: caiDat().ten_don_vi, che_do: CHINH_THUC ? 'chinh-thuc' : 'thu-nghiem' });
  if (p === '/api/doi-mat-khau' && m === 'POST') {
    const b = await docJSON(req);
    const choMk = biChan('doimk|' + nd.id);
    if (choMk) return loi(res, 429, `Bạn nhập sai mật khẩu hiện tại nhiều lần. Hãy đợi ${choMk} phút rồi thử lại.`);
    if (!bm.kiemTraMatKhau(String(b.mat_khau_cu || ''), nd.mat_khau_bam)) { ghiSai('doimk|' + nd.id); ghiNhatKy(nd, 'doi-mat-khau-sai', '', req); return loi(res, 400, 'Mật khẩu hiện tại chưa đúng.'); }
    const l = bm.loiMatKhau(b.mat_khau_moi); if (l) return loi(res, 400, l);
    if (String(b.mat_khau_moi) === String(b.mat_khau_cu)) return loi(res, 400, 'Mật khẩu mới phải khác mật khẩu cũ.');
    if (laMatKhauCongKhai(b.mat_khau_moi)) return loi(res, 400, 'Mật khẩu này đã ghi công khai trong tài liệu. Hãy chọn mật khẩu khác.');
    db.prepare("UPDATE nguoi_dung SET mat_khau_bam = ?, phai_doi_mk = 0, sua_luc = datetime('now') WHERE id = ?").run(bm.bamMatKhau(b.mat_khau_moi), nd.id);
    const t = docCookie(req)[COOKIE];
    db.prepare('DELETE FROM phien WHERE nguoi_dung_id = ? AND ma_bam <> ?').run(nd.id, bm.bamMaPhien(t || '')); /* đăng xuất các máy khác */
    ghiNhatKy(nd, 'doi-mat-khau', '', req);
    return json(res, 200, { ok: true, chuyen_den: TRANG_CHU[nd.vai_tro] });
  }
  /* Chế độ chính thức: tài khoản còn mật khẩu thử nghiệm/mật khẩu tạm chỉ được đổi mật khẩu */
  if (CHINH_THUC && nd.phai_doi_mk) return loi(res, 403, 'Bạn cần đổi mật khẩu trước khi tiếp tục.', { phai_doi_mk: true });

  if (p === '/api/khoi-dong.js' && m === 'GET') {
    res.writeHead(200, { 'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': 'no-store' });
    return res.end(khoiDongJS(nd));
  }
  /* --- bài soạn: api/bai-dang.js, ảnh bài soạn, /api/soan/* (GV, Admin), /api/qt/soan/* (Admin) --- */
  if (await SB.xuLy(req, res, url, nd)) return;

  /* --- tệp bài nộp: học viên chủ bài, giáo viên được phân công, admin --- */
  let k = ma(/^\/api\/tep\/(\d+)$/);
  if (k && (m === 'GET' || m === 'HEAD')) {
    const b = db.prepare('SELECT * FROM bai_nop WHERE id = ?').get(+k[1]);
    if (!duocXemBaiNop(nd, b)) { ghiNhatKy(nd, 'tu-choi-xem-tep', `Bài nộp #${k[1]}`, req); return loi(res, 404, 'Không tìm thấy tệp hoặc bạn không có quyền xem.'); }
    res.setHeader('Content-Disposition', 'inline');
    res.setHeader('Content-Security-Policy', "default-src 'none'; media-src 'self'; img-src 'self'; sandbox");
    return guiTep(req, res, path.join(THU_MUC_TEP, path.basename(b.ten_tep)), b.kieu_tep, 'private, no-store');
  }

  /* --- của chính mình (mọi vai trò): tiến độ --- */
  if (p === '/api/toi/tien-do') {
    if (m === 'GET') { const r = db.prepare('SELECT du_lieu, sua_luc FROM tien_do WHERE nguoi_dung_id = ?').get(nd.id); return json(res, 200, { tien_do: r ? JSON.parse(r.du_lieu) : null, sua_luc: r ? r.sua_luc : null }); }
    if (m === 'PUT') { const b = await docJSON(req); if (!b.tien_do || typeof b.tien_do !== 'object' || Array.isArray(b.tien_do)) return loi(res, 400, 'Dữ liệu tiến độ không hợp lệ.');
      luuTienDo(nd, b.tien_do); return json(res, 200, { ok: true }); }
  }
  if (p === '/api/toi/ket-qua' && m === 'GET') return json(res, 200, tomTatTienDo(nd.id));

  /* --- học viên: nộp bài, xem bài nộp của mình --- */
  if (p === '/api/toi/bai-nop') {
    if (nd.vai_tro !== 'hocvien') return loi(res, 403, 'Chỉ tài khoản học viên mới nộp bài.');
    if (m === 'GET') return json(res, 200, { bai_nop: db.prepare(SQL_BAI_NOP + ' WHERE b.hoc_vien_id = ? ORDER BY b.id DESC').all(nd.id).map(moRong) });
    if (m === 'POST') {
      const cd = caiDat();
      if (cd.cho_phep_nop_bai !== '1') return loi(res, 403, 'Quản trị viên đang tạm dừng nhận bài nộp.');
      const maBai = chuoi(url.searchParams.get('ma_bai'), 40), loai = url.searchParams.get('loai');
      if (!LT.has(maBai)) return loi(res, 400, 'Hãy chọn bài học.');
      if (!['ghi-am', 'anh-viet'].includes(loai)) return loi(res, 400, 'Loại bài nộp không hợp lệ.');
      /* bản 27: chống gửi trùng – cùng mã gửi thì trả lại bài đã nhận */
      const maGui = /^[a-z0-9]{8,40}$/.test(url.searchParams.get('ma_gui') || '') ? url.searchParams.get('ma_gui') : null;
      const daCo = () => maGui && db.prepare('SELECT id FROM bai_nop WHERE hoc_vien_id = ? AND ma_gui = ?').get(nd.id, maGui);
      if (daCo()) { try { await docThan(req, 60 * 1024 * 1024); } catch (e) { /* bỏ qua */ } return json(res, 200, { ok: true, trung: true, bai: moRong(db.prepare(SQL_BAI_NOP + ' WHERE b.id = ?').get(daCo().id)) }); }
      /* chống làm đầy ổ đĩa: mỗi học viên tối đa 20 bài nộp mỗi giờ và 100 bài đang chờ duyệt */
      const dem = (sql) => db.prepare(sql).get(nd.id).n;
      if (dem("SELECT COUNT(*) AS n FROM bai_nop WHERE hoc_vien_id = ? AND nop_luc >= datetime('now','-1 hour')") >= 20)
        return loi(res, 429, 'Bạn đã nộp nhiều bài trong một giờ. Hãy nghỉ một lát rồi nộp tiếp.');
      if (dem("SELECT COUNT(*) AS n FROM bai_nop WHERE hoc_vien_id = ? AND trang_thai = 'cho-duyet'") >= 100)
        return loi(res, 429, 'Bạn đang có nhiều bài chờ giáo viên xem. Hãy đợi giáo viên duyệt bớt rồi nộp tiếp.');
      const mb = loai === 'ghi-am' ? +cd.dung_luong_ghi_am_mb || 10 : +cd.dung_luong_anh_mb || 8;
      let buf; try { buf = await docThan(req, mb * 1024 * 1024); } catch (e) { return loi(res, 413, `Tệp quá lớn. Tối đa ${mb} MB.`); }
      if (buf.length < 64) return loi(res, 400, 'Tệp trống hoặc bị lỗi. Hãy ghi âm hoặc chụp ảnh lại.');
      const kieu = nhanDangTep(buf, loai);
      if (!kieu) return loi(res, 415, loai === 'ghi-am' ? 'Tệp không phải bản ghi âm. Hãy ghi âm lại.' : 'Tệp không phải ảnh (JPG, PNG, WEBP, HEIC). Hãy chụp lại.');
      const ten = bm.maNgauNhien(16) + DUOI[kieu];
      if (daCo()) return json(res, 200, { ok: true, trung: true, bai: moRong(db.prepare(SQL_BAI_NOP + ' WHERE b.id = ?').get(daCo().id)) });
      fs.writeFileSync(path.join(THU_MUC_TEP, ten), buf, { mode: 0o600 });
      const id = Number(db.prepare('INSERT INTO bai_nop(hoc_vien_id, ma_bai, loai, ghi_chu, ten_tep, kieu_tep, co_tep, ma_gui) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
        .run(nd.id, maBai, loai, chuoi(url.searchParams.get('ghi_chu'), 300), ten, kieu, buf.length, maGui).lastInsertRowid);
      ghiNhatKy(nd, 'nop-bai', `Bài nộp #${id}: ${loai} ${maBai}`, req);
      return json(res, 201, { ok: true, bai: moRong(db.prepare(SQL_BAI_NOP + ' WHERE b.id = ?').get(id)) });
    }
  }
  k = ma(/^\/api\/toi\/bai-nop\/(\d+)$/);
  if (k && m === 'DELETE') {
    if (nd.vai_tro !== 'hocvien') return loi(res, 403, 'Chỉ học viên mới rút bài của mình.');
    const b = db.prepare('SELECT * FROM bai_nop WHERE id = ? AND hoc_vien_id = ?').get(+k[1], nd.id);
    if (!b) return loi(res, 404, 'Không tìm thấy bài nộp.');
    if (b.trang_thai !== 'cho-duyet') return loi(res, 400, 'Bài đã được giáo viên xem, không rút được.');
    xoaBaiNop(b); ghiNhatKy(nd, 'rut-bai', `Bài nộp #${b.id}`, req); return json(res, 200, { ok: true });
  }

  /* --- giáo viên: chỉ học viên được phân công --- */
  if (p.startsWith('/api/gv/')) {
    if (nd.vai_tro !== 'giaovien') { ghiNhatKy(nd, 'tu-choi-truy-cap', p, req); return loi(res, 403, 'Chỉ tài khoản giáo viên được dùng chức năng này.'); }
    if (p === '/api/gv/xuat-ket-qua.csv' && m === 'GET') {
      const ds = db.prepare(`SELECT u.id, u.ho_ten, u.ten_dang_nhap, u.dang_nhap_cuoi FROM phan_cong pc JOIN nguoi_dung u ON u.id = pc.hoc_vien_id
        WHERE pc.giao_vien_id = ? ORDER BY u.ho_ten`).all(nd.id);
      return guiCSVKetQua(res, ds, 'Học viên được phân công cho giáo viên ' + nd.ho_ten, nd, req);
    }
    if (p === '/api/gv/bieu-do' && m === 'GET') return json(res, 200, bieuDo(nd.id));
    if (p.startsWith('/api/gv/am-thanh') && await ANH.xuLy(req, res, url, nd)) return;   /* bản 30: giáo viên nghe duyệt âm thanh trực tiếp */
    if (p === '/api/gv/hoc-vien' && m === 'GET') {
      const ds = db.prepare(`SELECT u.id, u.ho_ten, u.ten_dang_nhap, u.bi_khoa, u.dang_nhap_cuoi,
        (SELECT COUNT(*) FROM bai_nop b WHERE b.hoc_vien_id = u.id AND b.trang_thai = 'cho-duyet') AS cho_duyet,
        (SELECT COUNT(*) FROM bai_nop b WHERE b.hoc_vien_id = u.id) AS tong_bai_nop
        FROM phan_cong pc JOIN nguoi_dung u ON u.id = pc.hoc_vien_id WHERE pc.giao_vien_id = ? ORDER BY u.ho_ten`).all(nd.id);
      return json(res, 200, { hoc_vien: ds.map(h => Object.assign(h, { tien_do: tomTatTienDo(h.id) })) });
    }
    if (p === '/api/gv/bai-nop' && m === 'GET') {
      const tt = url.searchParams.get('trang_thai');
      const rows = db.prepare(SQL_BAI_NOP + ` JOIN phan_cong pc ON pc.hoc_vien_id = b.hoc_vien_id AND pc.giao_vien_id = ?
        ${['cho-duyet', 'da-duyet', 'lam-lai'].includes(tt) ? 'WHERE b.trang_thai = ?' : ''} ORDER BY b.trang_thai = 'cho-duyet' DESC, b.id DESC LIMIT 300`)
        .all(...(['cho-duyet', 'da-duyet', 'lam-lai'].includes(tt) ? [nd.id, tt] : [nd.id]));
      return json(res, 200, { bai_nop: rows.map(moRong) });
    }
    k = ma(/^\/api\/gv\/bai-nop\/(\d+)\/duyet$/);
    if (k && m === 'POST') return duyetBai(nd, +k[1], await docJSON(req), req, res);
    return loi(res, 404, 'Không có chức năng này.');
  }

  /* --- quản trị: chỉ admin --- */
  if (p.startsWith('/api/qt/')) {
    if (nd.vai_tro !== 'admin') { ghiNhatKy(nd, 'tu-choi-truy-cap', p, req); return loi(res, 403, 'Chỉ quản trị viên được dùng chức năng này.'); }
    if (await ANH.xuLy(req, res, url, nd)) return;
    if (await AI.xuLy(req, res, url, nd)) return;
    return quanTri(req, res, url, nd);
  }
  return loi(res, 404, 'Không có chức năng này.');
}

function xoaBaiNop(b) {
  try { fs.unlinkSync(path.join(THU_MUC_TEP, path.basename(b.ten_tep))); } catch (e) { /* tệp đã mất thì bỏ qua */ }
  db.prepare('DELETE FROM bai_nop WHERE id = ?').run(b.id);
}
const soAdminConHoatDong = (truId) => db.prepare("SELECT COUNT(*) AS n FROM nguoi_dung WHERE vai_tro = 'admin' AND bi_khoa = 0 AND id <> ?").get(truId || 0).n;
const SQL_TK = `SELECT u.id, u.ten_dang_nhap, u.ho_ten, u.vai_tro, u.bi_khoa, u.cho_duyet, u.tu_dang_ky, u.phai_doi_mk, u.la_tk_thu, u.ghi_chu, u.tao_luc, u.dang_nhap_cuoi,
  (SELECT group_concat(g.ho_ten, ', ') FROM phan_cong pc JOIN nguoi_dung g ON g.id = pc.giao_vien_id WHERE pc.hoc_vien_id = u.id) AS giao_vien,
  (SELECT COUNT(*) FROM phan_cong pc WHERE pc.giao_vien_id = u.id) AS so_hoc_vien FROM nguoi_dung u`;

async function quanTri(req, res, url, nd) {
  const p = url.pathname, m = req.method;
  let k;
  if (p === '/api/qt/bieu-do' && m === 'GET') return json(res, 200, bieuDo(0));
  if (p === '/api/qt/thong-ke' && m === 'GET') {
    const dem = (sql, ...a) => db.prepare(sql).get(...a).n;
    return json(res, 200, {
      tai_khoan: Object.fromEntries(['admin', 'giaovien', 'hocvien'].map(v => [v, dem('SELECT COUNT(*) AS n FROM nguoi_dung WHERE vai_tro = ?', v)])),
      bi_khoa: dem('SELECT COUNT(*) AS n FROM nguoi_dung WHERE bi_khoa = 1'),
      cho_duyet_dang_ky: dem('SELECT COUNT(*) AS n FROM nguoi_dung WHERE cho_duyet = 1'),
      tk_chua_doi_mk: db.prepare('SELECT ten_dang_nhap FROM nguoi_dung WHERE phai_doi_mk = 1').all().map(r => r.ten_dang_nhap),
      bai_nop: Object.fromEntries(['cho-duyet', 'da-duyet', 'lam-lai'].map(t => [t, dem('SELECT COUNT(*) AS n FROM bai_nop WHERE trang_thai = ?', t)])),
      bai_soan_cho_duyet: SB.demChoDuyet(),
      bai_nop_7_ngay: dem("SELECT COUNT(*) AS n FROM bai_nop WHERE nop_luc >= datetime('now','-7 days')"),
      luot_hoan_thanh: dem("SELECT COUNT(*) AS n FROM ket_qua WHERE loai = 'hoan-thanh'"),
      luot_tu_kiem_tra: dem("SELECT COUNT(*) AS n FROM ket_qua WHERE loai = 'tu-kiem-tra'"),
      ti_le_dung: db.prepare("SELECT ROUND(100.0 * SUM(dung) / NULLIF(SUM(tong),0), 1) AS t FROM ket_qua WHERE loai = 'tu-kiem-tra'").get().t,
      hoc_vien_hoat_dong_7_ngay: dem("SELECT COUNT(*) AS n FROM nguoi_dung WHERE vai_tro = 'hocvien' AND dang_nhap_cuoi >= datetime('now','-7 days')"),
      bai_nhieu_nguoi_hoc: db.prepare("SELECT ma_bai, COUNT(*) AS so_nguoi FROM ket_qua WHERE loai = 'hoan-thanh' GROUP BY ma_bai ORDER BY so_nguoi DESC LIMIT 10").all().map(r => Object.assign(r, { ten_bai: tenBai(r.ma_bai) })),
      sao_luu: (() => { const x = SL.saoLuuGanNhat(); return { tu_dong: process.env.SAO_LUU_TU_DONG !== '0', gan_nhat: x ? new Date(x.luc).toISOString() : null, la_tu_dong: x ? x.tu_dong : null }; })(),
      tai_khoan_mo_phong: dem("SELECT COUNT(*) AS n FROM nguoi_dung WHERE ten_dang_nhap LIKE 'mophong-%'"),
      che_do: CHINH_THUC ? 'chinh-thuc' : 'thu-nghiem'
    });
  }
  if (p === '/api/qt/tai-khoan' && m === 'GET') return json(res, 200, { tai_khoan: db.prepare(SQL_TK + ' ORDER BY u.vai_tro, u.ho_ten').all() });
  if (p === '/api/qt/tai-khoan' && m === 'POST') {
    const b = await docJSON(req);
    const ten = chuoi(b.ten_dang_nhap, 40).toLowerCase(), ho = chuoi(b.ho_ten, 80), vt = b.vai_tro;
    if (!/^[a-z0-9._-]{3,40}$/.test(ten)) return loi(res, 400, 'Tên đăng nhập 3–40 ký tự, chỉ gồm chữ không dấu, số, dấu chấm, gạch ngang.');
    if (!ho) return loi(res, 400, 'Hãy nhập họ và tên.');
    if (!VAI_TRO[vt]) return loi(res, 400, 'Hãy chọn vai trò.');
    const l = bm.loiMatKhau(b.mat_khau); if (l) return loi(res, 400, l);
    if (laMatKhauCongKhai(b.mat_khau)) return loi(res, 400, 'Mật khẩu này đã ghi công khai trong tài liệu. Hãy chọn mật khẩu khác.');
    if (db.prepare('SELECT 1 FROM nguoi_dung WHERE ten_dang_nhap = ?').get(ten)) return loi(res, 409, 'Tên đăng nhập này đã có người dùng.');
    const id = Number(db.prepare('INSERT INTO nguoi_dung(ten_dang_nhap, ho_ten, vai_tro, mat_khau_bam, phai_doi_mk, ghi_chu) VALUES (?, ?, ?, ?, ?, ?)')
      .run(ten, ho, vt, bm.bamMatKhau(b.mat_khau), b.phai_doi_mk === false ? 0 : 1, chuoi(b.ghi_chu, 200)).lastInsertRowid);
    if (vt === 'hocvien' && +b.giao_vien_id) {
      const gv = db.prepare("SELECT id FROM nguoi_dung WHERE id = ? AND vai_tro = 'giaovien'").get(+b.giao_vien_id);
      if (gv) db.prepare('INSERT OR IGNORE INTO phan_cong VALUES (?, ?)').run(gv.id, id);
    }
    ghiNhatKy(nd, 'them-tai-khoan', `${ten} (${VAI_TRO[vt]})`, req);
    return json(res, 201, { ok: true, tai_khoan: db.prepare(SQL_TK + ' WHERE u.id = ?').get(id) });
  }
  k = /^\/api\/qt\/tai-khoan\/(\d+)(?:\/(khoa|dat-lai-mat-khau|duyet))?$/.exec(p);
  if (k) {
    const id = +k[1], u = db.prepare('SELECT * FROM nguoi_dung WHERE id = ?').get(id);
    if (!u) return loi(res, 404, 'Không tìm thấy tài khoản.');
    if (!k[2] && m === 'PUT') {
      const b = await docJSON(req);
      const ho = b.ho_ten != null ? chuoi(b.ho_ten, 80) : u.ho_ten, vt = b.vai_tro || u.vai_tro;
      if (!ho) return loi(res, 400, 'Hãy nhập họ và tên.');
      if (!VAI_TRO[vt]) return loi(res, 400, 'Vai trò không hợp lệ.');
      if (vt !== u.vai_tro) {
        if (u.id === nd.id) return loi(res, 400, 'Không tự đổi vai trò của chính mình.');
        if (u.vai_tro === 'admin' && !soAdminConHoatDong(u.id)) return loi(res, 400, 'Phải còn ít nhất một quản trị viên.');
        if (u.vai_tro === 'giaovien') db.prepare('DELETE FROM phan_cong WHERE giao_vien_id = ?').run(id);
        if (u.vai_tro === 'hocvien') db.prepare('DELETE FROM phan_cong WHERE hoc_vien_id = ?').run(id);
        db.prepare('DELETE FROM phien WHERE nguoi_dung_id = ?').run(id);
        ghiNhatKy(nd, 'phan-quyen', `${u.ten_dang_nhap}: ${VAI_TRO[u.vai_tro]} → ${VAI_TRO[vt]}`, req);
      }
      db.prepare("UPDATE nguoi_dung SET ho_ten = ?, vai_tro = ?, ghi_chu = ?, sua_luc = datetime('now') WHERE id = ?").run(ho, vt, b.ghi_chu != null ? chuoi(b.ghi_chu, 200) : u.ghi_chu, id);
      ghiNhatKy(nd, 'sua-tai-khoan', u.ten_dang_nhap, req);
      return json(res, 200, { ok: true, tai_khoan: db.prepare(SQL_TK + ' WHERE u.id = ?').get(id) });
    }
    if (!k[2] && m === 'DELETE') {
      if (u.id === nd.id) return loi(res, 400, 'Không tự xóa tài khoản của chính mình.');
      if (u.vai_tro === 'admin' && !soAdminConHoatDong(u.id)) return loi(res, 400, 'Phải còn ít nhất một quản trị viên.');
      db.prepare('SELECT * FROM bai_nop WHERE hoc_vien_id = ?').all(id).forEach(xoaBaiNop);
      db.prepare('DELETE FROM nguoi_dung WHERE id = ?').run(id);
      ghiNhatKy(nd, u.cho_duyet ? 'tu-choi-dang-ky' : 'xoa-tai-khoan', `${u.ten_dang_nhap} (${VAI_TRO[u.vai_tro]})`, req);
      return json(res, 200, { ok: true });
    }
    if (k[2] === 'duyet' && m === 'POST') {
      if (!u.cho_duyet) return loi(res, 400, 'Tài khoản này không chờ duyệt.');
      const b = await docJSON(req);
      db.prepare("UPDATE nguoi_dung SET cho_duyet = 0, sua_luc = datetime('now') WHERE id = ?").run(id);
      const gv = +b.giao_vien_id ? db.prepare("SELECT id, ten_dang_nhap FROM nguoi_dung WHERE id = ? AND vai_tro = 'giaovien'").get(+b.giao_vien_id) : null;
      if (gv) db.prepare('INSERT OR IGNORE INTO phan_cong VALUES (?, ?)').run(gv.id, id);
      ghiNhatKy(nd, 'duyet-dang-ky', `${u.ten_dang_nhap}${gv ? ' – phân công cho ' + gv.ten_dang_nhap : ''}`, req);
      return json(res, 200, { ok: true });
    }
    if (k[2] === 'khoa' && m === 'POST') {
      const b = await docJSON(req), khoa = b.khoa ? 1 : 0;
      if (khoa && u.id === nd.id) return loi(res, 400, 'Không tự khóa tài khoản của chính mình.');
      if (khoa && u.vai_tro === 'admin' && !soAdminConHoatDong(u.id)) return loi(res, 400, 'Phải còn ít nhất một quản trị viên.');
      db.prepare("UPDATE nguoi_dung SET bi_khoa = ?, sua_luc = datetime('now') WHERE id = ?").run(khoa, id);
      if (khoa) db.prepare('DELETE FROM phien WHERE nguoi_dung_id = ?').run(id);
      ghiNhatKy(nd, khoa ? 'khoa-tai-khoan' : 'mo-khoa-tai-khoan', u.ten_dang_nhap, req);
      return json(res, 200, { ok: true });
    }
    if (k[2] === 'dat-lai-mat-khau' && m === 'POST') {
      const b = await docJSON(req); const l = bm.loiMatKhau(b.mat_khau_moi); if (l) return loi(res, 400, l);
      if (laMatKhauCongKhai(b.mat_khau_moi)) return loi(res, 400, 'Mật khẩu này đã ghi công khai trong tài liệu. Hãy chọn mật khẩu khác.');
      db.prepare("UPDATE nguoi_dung SET mat_khau_bam = ?, phai_doi_mk = 1, sua_luc = datetime('now') WHERE id = ?").run(bm.bamMatKhau(b.mat_khau_moi), id);
      if (u.id !== nd.id) db.prepare('DELETE FROM phien WHERE nguoi_dung_id = ?').run(id);
      ghiNhatKy(nd, 'dat-lai-mat-khau', u.ten_dang_nhap, req);
      return json(res, 200, { ok: true });
    }
  }
  if (p === '/api/qt/phan-cong' && m === 'GET') return json(res, 200, { phan_cong: db.prepare('SELECT giao_vien_id, hoc_vien_id FROM phan_cong').all() });
  if (p === '/api/qt/phan-cong' && m === 'PUT') {
    const b = await docJSON(req);
    const gv = db.prepare("SELECT * FROM nguoi_dung WHERE id = ? AND vai_tro = 'giaovien'").get(+b.giao_vien_id);
    if (!gv) return loi(res, 400, 'Hãy chọn giáo viên.');
    const ids = (Array.isArray(b.hoc_vien_ids) ? b.hoc_vien_ids : []).map(Number)
      .filter(i => db.prepare("SELECT 1 FROM nguoi_dung WHERE id = ? AND vai_tro = 'hocvien'").get(i));
    db.exec('BEGIN');
    try { db.prepare('DELETE FROM phan_cong WHERE giao_vien_id = ?').run(gv.id);
      ids.forEach(i => db.prepare('INSERT OR IGNORE INTO phan_cong VALUES (?, ?)').run(gv.id, i)); db.exec('COMMIT'); }
    catch (e) { db.exec('ROLLBACK'); throw e; }
    ghiNhatKy(nd, 'phan-cong', `${gv.ten_dang_nhap}: ${ids.length} học viên`, req);
    return json(res, 200, { ok: true });
  }
  if (p === '/api/qt/bai-nop' && m === 'GET') {
    const tt = url.searchParams.get('trang_thai'), ok = ['cho-duyet', 'da-duyet', 'lam-lai'].includes(tt);
    return json(res, 200, { bai_nop: db.prepare(SQL_BAI_NOP + (ok ? ' WHERE b.trang_thai = ?' : '') + " ORDER BY b.trang_thai = 'cho-duyet' DESC, b.id DESC LIMIT 500").all(...(ok ? [tt] : [])).map(moRong) });
  }
  k = /^\/api\/qt\/bai-nop\/(\d+)(\/duyet)?$/.exec(p);
  if (k && k[2] && m === 'POST') return duyetBai(nd, +k[1], await docJSON(req), req, res);
  if (k && !k[2] && m === 'DELETE') {
    const b = db.prepare('SELECT * FROM bai_nop WHERE id = ?').get(+k[1]); if (!b) return loi(res, 404, 'Không tìm thấy bài nộp.');
    xoaBaiNop(b); ghiNhatKy(nd, 'xoa-bai-nop', `Bài nộp #${b.id} (${b.ma_bai})`, req); return json(res, 200, { ok: true });
  }
  if (p === '/api/qt/xuat-ket-qua.csv' && m === 'GET') {
    const ds = db.prepare("SELECT id, ho_ten, ten_dang_nhap, dang_nhap_cuoi FROM nguoi_dung WHERE vai_tro = 'hocvien' AND cho_duyet = 0 ORDER BY ho_ten").all();
    return guiCSVKetQua(res, ds, 'Toàn bộ học viên trong hệ thống', nd, req);
  }
  if (p === '/api/qt/ket-qua' && m === 'GET') {
    const hv = db.prepare("SELECT id, ho_ten, ten_dang_nhap, dang_nhap_cuoi FROM nguoi_dung WHERE vai_tro = 'hocvien' ORDER BY ho_ten").all();
    return json(res, 200, { hoc_vien: hv.map(h => Object.assign(h, { tien_do: tomTatTienDo(h.id),
      bai_nop: db.prepare('SELECT trang_thai, COUNT(*) AS n FROM bai_nop WHERE hoc_vien_id = ? GROUP BY trang_thai').all(h.id) })) });
  }
  if (p === '/api/qt/noi-dung' && m === 'GET') return json(res, 200, { noi_dung: db.prepare('SELECT * FROM noi_dung_bai').all() });
  k = /^\/api\/qt\/noi-dung\/([A-Z0-9-]{2,40})$/.exec(p);
  if (k && m === 'PUT') {
    if (!LT.has(k[1])) return loi(res, 404, 'Không có mã bài này trong lộ trình.');
    const b = await docJSON(req), tt = ['', 'duyet', 'an'].includes(b.trang_thai) ? b.trang_thai : '';
    const ten = chuoi(b.ten_hien_thi, 120), gc = chuoi(b.ghi_chu, 300);
    if (!ten && !tt && !gc) db.prepare('DELETE FROM noi_dung_bai WHERE ma_bai = ?').run(k[1]);
    else db.prepare(`INSERT INTO noi_dung_bai(ma_bai, ten_hien_thi, trang_thai, ghi_chu, nguoi_sua_id, sua_luc) VALUES (?, ?, ?, ?, ?, datetime('now'))
      ON CONFLICT(ma_bai) DO UPDATE SET ten_hien_thi = excluded.ten_hien_thi, trang_thai = excluded.trang_thai, ghi_chu = excluded.ghi_chu,
      nguoi_sua_id = excluded.nguoi_sua_id, sua_luc = excluded.sua_luc`).run(k[1], ten, tt, gc, nd.id);
    ghiNhatKy(nd, 'sua-noi-dung', `${k[1]}: ${tt || 'mặc định'}${ten ? ', tên: ' + ten : ''}`, req);
    return json(res, 200, { ok: true });
  }
  if (p === '/api/qt/nhat-ky' && m === 'GET') return json(res, 200, { nhat_ky: db.prepare('SELECT * FROM nhat_ky ORDER BY id DESC LIMIT 300').all() });
  if (p === '/api/qt/cai-dat' && m === 'GET') return json(res, 200, { cai_dat: caiDat() });
  if (p === '/api/qt/cai-dat' && m === 'PUT') {
    const b = await docJSON(req), cu = caiDat();
    const chuan = {
      ten_don_vi: v => chuoi(v, 120) || cu.ten_don_vi,
      cho_phep_nop_bai: v => (v === true || v === '1' || v === 1) ? '1' : '0',
      cho_phep_dang_ky: v => (v === true || v === '1' || v === 1) ? '1' : '0',
      gio_phien_hoc_vien: v => String(Math.min(2160, Math.max(1, Math.round(+v) || 720))),
      gio_phien_can_bo: v => String(Math.min(168, Math.max(1, Math.round(+v) || 12))),
      dung_luong_ghi_am_mb: v => String(Math.min(50, Math.max(1, Math.round(+v) || 10))),
      dung_luong_anh_mb: v => String(Math.min(30, Math.max(1, Math.round(+v) || 8)))
    };
    for (const key of Object.keys(CAI_DAT_MAC_DINH)) if (b[key] !== undefined)
      db.prepare('UPDATE cai_dat SET gia_tri = ? WHERE khoa = ?').run(chuan[key](b[key]), key);
    ghiNhatKy(nd, 'sua-cai-dat', Object.keys(b).filter(x => CAI_DAT_MAC_DINH[x] !== undefined).join(', '), req);
    return json(res, 200, { ok: true, cai_dat: caiDat() });
  }
  return loi(res, 404, 'Không có chức năng này.');
}

/* ================= điều phối yêu cầu ================= */
const laDieuHuong = req => req.headers['sec-fetch-mode'] === 'navigate' || (!req.headers['sec-fetch-mode'] && /text\/html/.test(req.headers.accept || ''));

const may = http.createServer(async (req, res) => {
  dauBaoMat(req, res);
  let url;
  try { url = new URL(req.url, 'http://x'); } catch (e) { return loi(res, 400, 'Đường dẫn không hợp lệ.'); }
  try {
    const nd = nguoiDungTuPhien(req);
    if (url.pathname.startsWith('/api/')) {
      /* chống giả mạo yêu cầu từ trang khác: mọi thao tác ghi phải có tiêu đề X-BLS */
      if (!['GET', 'HEAD'].includes(req.method) && req.headers['x-bls'] !== '1') return loi(res, 403, 'Yêu cầu không hợp lệ.');
      /* trang web khác không được đọc API (kể cả api/khoi-dong.js có tiến độ, tên học viên) */
      if (req.headers['sec-fetch-site'] === 'cross-site') return loi(res, 403, 'Yêu cầu không hợp lệ.');
      return await api(req, res, url, nd);
    }
    if (!['GET', 'HEAD'].includes(req.method)) return loi(res, 405, 'Không hỗ trợ.');

    let rel; try { rel = decodeURIComponent(url.pathname).replace(/^\/+/, ''); } catch (e) { return loi(res, 400, 'Đường dẫn không hợp lệ.'); }
    if (rel === '') rel = nd ? TRANG_CHU[nd.vai_tro].slice(1) : 'dang-nhap.html';
    if (rel.includes('\0') || rel.split('/').some(s => s === '..' || s.startsWith('.'))) return loi(res, 404, 'Không tìm thấy.');
    const choPhep = TRANG.has(rel) || THU_MUC_TINH.some(d => rel.startsWith(d));
    if (!choPhep) return loi(res, 404, 'Không tìm thấy.');

    /* trang đăng nhập: đã đăng nhập thì chuyển thẳng vào giao diện của mình (trừ khi cần đổi mật khẩu) */
    if (rel === 'dang-nhap.html' && nd && !url.searchParams.has('doi-mat-khau') && !(CHINH_THUC && nd.phai_doi_mk)) return chuyen(res, TRANG_CHU[nd.vai_tro]);
    if (!CONG_KHAI.has(rel) && !rel.startsWith('css/')) {
      if (!nd) return laDieuHuong(req) ? chuyen(res, '/dang-nhap.html') : loi(res, 401, 'Bạn cần đăng nhập.', { can_dang_nhap: true });
      if (CHINH_THUC && nd.phai_doi_mk && rel.endsWith('.html')) return chuyen(res, '/dang-nhap.html?doi-mat-khau=1');
      if (rel === 'quan-tri.html' && nd.vai_tro !== 'admin') { ghiNhatKy(nd, 'tu-choi-truy-cap', rel, req); return chuyen(res, TRANG_CHU[nd.vai_tro]); }
      if (rel === 'bao-cao.html' && nd.vai_tro === 'hocvien') { ghiNhatKy(nd, 'tu-choi-truy-cap', rel, req); return chuyen(res, TRANG_CHU[nd.vai_tro]); }   /* bản 26: trang báo cáo in được, chỉ Admin và giáo viên */
      if (rel === 'giao-vien.html' && nd.vai_tro !== 'giaovien') { ghiNhatKy(nd, 'tu-choi-truy-cap', rel, req); return chuyen(res, TRANG_CHU[nd.vai_tro]); }
    }
    const file = path.join(GOC, rel);
    /* bản 27: ảnh học liệu do Admin duyệt (tạo bằng AI) nằm trong thư mục dữ liệu, không ghi vào mã nguồn */
    if (rel.startsWith('assets/images/') && !fs.existsSync(file)) { const d = ANH.tepDaDuyet(rel); if (d) return guiTep(req, res, d, 'image/webp', 'private, max-age=3600'); }
    if (!file.startsWith(GOC + path.sep)) return loi(res, 404, 'Không tìm thấy.');
    const ext = path.extname(rel).toLowerCase();
    /* 'private': Cloudflare và proxy dọc đường không được lưu học liệu (nếu lưu thì người chưa đăng nhập cũng tải được) */
    const cache = /\.(html|js|css|webmanifest)$/.test(rel) ? 'private, no-cache' : 'private, max-age=86400';
    return guiTep(req, res, file, KIEU[ext] || 'application/octet-stream', rel.endsWith('.html') ? 'no-store' : cache);
  } catch (e) {
    if (e && e.code && +e.code >= 400 && +e.code < 500) return loi(res, +e.code, e.message === 'qua-lon' ? 'Dữ liệu quá lớn.' : e.message);
    console.error(e);
    if (!res.headersSent) loi(res, 500, 'Máy chủ gặp lỗi. Hãy thử lại sau.');
  }
});

/* Bản 26: sao lưu tự động mỗi ngày (kiểm tra 1 phút sau khi chạy, rồi mỗi giờ). Lỗi sao lưu không làm dừng máy chủ. */
const SL = require('./sao-luu');
function chaySaoLuuTuDong() {
  try { const d = SL.saoLuuTuDong(); if (d) { ghiNhatKy(null, 'sao-luu-tu-dong', path.basename(d)); console.log('Đã sao lưu tự động: ' + d); } }
  catch (e) { console.error('Sao lưu tự động lỗi: ' + e.message); try { ghiNhatKy(null, 'sao-luu-tu-dong-loi', e.message); } catch (x) { /* bỏ qua */ } }
}
setTimeout(chaySaoLuuTuDong, 60000).unref(); setInterval(chaySaoLuuTuDong, 3600e3).unref();

if (khoiTaoTaiKhoan()) console.log('Đã tạo 3 tài khoản thử nghiệm: admin, giaovien, user.');
const conMkThu = db.prepare('SELECT ten_dang_nhap FROM nguoi_dung WHERE phai_doi_mk = 1').all().map(r => r.ten_dang_nhap);
const conMkCongKhai = db.prepare('SELECT * FROM nguoi_dung').all().filter(laMatKhauThuNghiem).map(r => r.ten_dang_nhap);
may.requestTimeout = 120000; may.headersTimeout = 30000;   /* cắt kết nối treo (chống chiếm máy chủ bằng kết nối chậm) */
may.listen(PORT, HOST, () => {
  console.log(`Bản Làng Số V8 đang chạy: http://localhost:${PORT}  (chế độ ${CHINH_THUC ? 'CHÍNH THỨC' : 'THỬ NGHIỆM'})`);
  if (conMkCongKhai.length) console.log(`CẢNH BÁO: ${conMkCongKhai.join(', ')} còn mật khẩu thử nghiệm công khai. Qua mạng sẽ KHÔNG đăng nhập được; ` +
    'hãy đổi mật khẩu trên máy này (http://localhost:' + PORT + ') hoặc chạy: npm run dat-mat-khau -- <tên>.');
  if (conMkThu.length) console.log(`LƯU Ý: các tài khoản chưa đổi mật khẩu thử nghiệm/mật khẩu tạm: ${conMkThu.join(', ')}. ` +
    (CHINH_THUC ? 'Họ sẽ bị buộc đổi mật khẩu khi đăng nhập.' : 'Hãy đổi trước khi dùng chính thức (đặt CHE_DO=chinh-thuc để bắt buộc).'));
});
module.exports = may;
