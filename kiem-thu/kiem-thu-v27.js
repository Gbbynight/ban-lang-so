// Kiểm thử bản 8.0.27–8.0.29 (10–11/12/2026): duyệt âm thanh hàng loạt (bản 29); học viên không thấy mục Dành cho GV (bản 28); AI tạo ảnh học liệu (nháp → duyệt, không ghi đè, giới hạn chi phí, hết lượt, bị chặn),
// kiểm duyệt âm thanh, chống gửi bài trùng, biểu đồ tiến độ, phân quyền, đường dẫn ảnh/âm thanh, âm thanh ngoại tuyến, lỗi JS, số phiên bản.
// KHÔNG gọi Gemini thật: chạy máy chủ Gemini GIẢ (GEMINI_URL). CSDL và dữ liệu nằm trong thư mục tạm, không đụng dữ liệu thật.
// Chạy: MK_ADMIN=... MK_GIAOVIEN=... MK_HOCVIEN=... [PW=/đường/dẫn/playwright] [SHOT=thư-mục-ảnh] node kiem-thu/kiem-thu-v27.js
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), http = require('http'), { spawn, spawnSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const MK = { admin: process.env.MK_ADMIN, giaovien: process.env.MK_GIAOVIEN, user: process.env.MK_HOCVIEN };
if (!MK.admin || !MK.giaovien || !MK.user) { console.error('Cần đặt MK_ADMIN, MK_GIAOVIEN, MK_HOCVIEN (mật khẩu thử nghiệm, xem README).'); process.exit(2); }
const SHOT = process.env.SHOT || path.join(__dirname, 'anh-chup'); fs.mkdirSync(SHOT, { recursive: true });
const R = []; const rec = (n, ok, x = '') => { R.push([n, ok ? 'Đạt' : 'Không đạt', String(x)]); console.log(ok ? 'Đạt     ' : 'KHÔNG ĐẠT', '|', n, '|', String(x).slice(0, 300)); };
const PORT = 8798, GP = 8799, B = 'http://localhost:' + PORT, DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'bls-v27-'));
const KHOA = 'AIzaKIEMTHU27-khoa-gia-' + 'x'.repeat(16);
const PNG = fs.readFileSync(path.join(ROOT, 'assets/icon-512.png'));
const WEBP = fs.readFileSync(path.join(ROOT, 'assets/images/hoc-lieu/bo-co.webp'));

/* ---------- máy chủ Gemini giả ---------- */
const G = { che_do: '', yeu_cau: [], khoa_tren_link: false };
const gsv = http.createServer((req, res) => {
  let body = []; req.on('data', c => body.push(c)); req.on('end', () => {
    body = Buffer.concat(body);
    if (/key=/.test(req.url)) G.khoa_tren_link = true;
    const tl = (code, obj) => { res.writeHead(code, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(obj)); };
    if (req.headers['x-goog-api-key'] !== KHOA) return tl(400, { error: { code: 400, message: 'API key not valid.', status: 'INVALID_ARGUMENT', details: [{ reason: 'API_KEY_INVALID' }] } });
    if (req.url.startsWith('/v1beta/models?')) return tl(200, { models: ['gemini-2.5-flash', 'gemini-2.5-flash-image', 'gemini-3.1-flash-image', 'gemini-3.1-flash-lite-image', 'gemini-3-pro-image', 'gemini-2.5-flash-preview-tts']
      .map(n => ({ name: 'models/' + n, supportedGenerationMethods: ['generateContent'] })) });
    const m = /^\/v1beta\/models\/([^/:]+):generateContent$/.exec(req.url);
    if (m) {
      G.yeu_cau.push({ mo_hinh: m[1], body: JSON.parse(body.toString()) });
      if (G.che_do === 'het-luot') return tl(429, { error: { code: 429, status: 'RESOURCE_EXHAUSTED', message: 'You exceeded your current quota, please check your plan and billing details.', details: [{ '@type': 'type.googleapis.com/google.rpc.QuotaFailure', violations: [{ quotaId: 'GenerateRequestsPerDayPerProjectPerModel-FreeTier' }] }] } });
      if (G.che_do === 'chan') return tl(200, { promptFeedback: { blockReason: 'SAFETY' }, candidates: [] });
      return tl(200, { candidates: [{ content: { parts: [{ text: 'Đây là ảnh.' }, { inlineData: { mimeType: 'image/png', data: PNG.toString('base64') } }] }, finishReason: 'STOP' }] });
    }
    tl(404, { error: { code: 404, message: 'not found', status: 'NOT_FOUND' } });
  });
});

const ENV = Object.assign({}, process.env, { PORT: String(PORT), DU_LIEU: DIR, MK_ADMIN: '', MK_GIAOVIEN: '', MK_HOCVIEN: '', CHE_DO: '', TIN_PROXY: '', SAO_LUU_TU_DONG: '0', GEMINI_URL: `http://localhost:${GP}`, GEMINI_API_KEY: KHOA });
let may = null;
const bat = () => new Promise((ok, hong) => { may = spawn(process.execPath, ['--no-warnings', path.join(ROOT, 'may-chu/server.js')], { env: ENV, stdio: ['ignore', 'pipe', 'pipe'] });
  let log = ''; may.stdout.on('data', d => { log += d; }); may.stderr.on('data', d => { log += d; process.stderr.write(d); });
  const t = setInterval(() => { if (/đang chạy/.test(log)) { clearInterval(t); ok(); } }, 100); setTimeout(() => { clearInterval(t); hong(new Error(log)); }, 8000); });

function khach() {
  let ck = '';
  const f = async (method, url, body, ct) => {
    const headers = { 'X-BLS': '1' }; if (ck) headers.Cookie = ck;
    let b = body; if (body !== undefined && !(body instanceof Buffer)) { headers['Content-Type'] = 'application/json'; b = JSON.stringify(body); } else if (body) headers['Content-Type'] = ct;
    const r = await fetch(B + url, { method, headers, body: b, redirect: 'manual' });
    const sc = r.headers.get('set-cookie'); if (sc) ck = sc.split(';')[0];
    const buf = Buffer.from(await r.arrayBuffer()); let j = null; try { j = JSON.parse(buf.toString()); } catch (e) { j = null; }
    return { s: r.status, j, buf, h: r.headers };
  };
  return { f, dn: (ten, mk) => f('POST', '/api/dang-nhap', { ten_dang_nhap: ten, mat_khau: mk }) };
}
const ngu = ms => new Promise(ok => setTimeout(ok, ms));
const doiViec = async ad => { for (let i = 0; i < 150; i++) { const v = (await ad.f('GET', '/api/qt/anh/viec')).j.viec; if (v && v.xong) return v; await ngu(100); } return null; };

(async () => {
  await new Promise(ok => gsv.listen(GP, ok));
  await bat();
  const ad = khach(), gv = khach(), hv = khach(), la = khach();
  await ad.dn('admin', MK.admin); await gv.dn('giaovien', MK.giaovien); await hv.dn('user', MK.user);

  /* ===== A. Danh mục ảnh, phân quyền ===== */
  let r = await ad.f('GET', '/api/qt/anh');
  const T = r.j.tong;
  rec('Danh mục ảnh đọc từ mã nguồn: 74 ảnh, 29 đã có, 45 còn thiếu (43 của 10 bài Học vần + 2 ảnh trang chủ)', r.s === 200 && T.tat_ca === 74 && T.co_tep === 29 && T.thieu === 45
    && r.j.anh.filter(a => a.trang_thai === 'thieu' && a.bai.some(b => /^TV-K1-HV-B/.test(b))).length === 43, JSON.stringify(T));
  rec('API ảnh không lộ khóa Gemini ra trình duyệt', !r.buf.toString().includes(KHOA) && r.j.co_khoa === true);
  const thieu = r.j.anh.filter(a => a.trang_thai === 'thieu'), daCo = r.j.anh.find(a => a.trang_thai === 'co-tep');
  rec('Mỗi ảnh thiếu có lời nhắc tạo ảnh đúng nội dung bài, bối cảnh Lạng Sơn, không chữ', thieu.every(a => a.prompt.includes(a.mo_ta) && /Lạng Sơn/.test(a.prompt) && /không chữ/.test(a.prompt)));
  for (const [ten, k] of [['Giáo viên', gv], ['Học viên', hv]]) {
    const ds = await Promise.all(['/api/qt/anh', '/api/qt/am-thanh', '/api/qt/anh/danh-muc.csv', '/api/qt/bieu-do'].map(u => k.f('GET', u)));
    const g = await k.f('POST', '/api/qt/anh/tao', { khoa: [thieu[0].khoa], xac_nhan_chi_phi: true });
    rec(`${ten} bị chặn (403) ở mọi API ảnh AI, âm thanh, biểu đồ của Admin`, ds.every(x => x.s === 403) && g.s === 403, ds.map(x => x.s).join(',') + ',' + g.s);
  }
  rec('Chưa đăng nhập: API ảnh AI trả 401', (await la.f('GET', '/api/qt/anh')).s === 401);

  /* ===== B. Mô hình, cài đặt, xác nhận chi phí ===== */
  r = await ad.f('POST', '/api/qt/anh/tao', { khoa: [thieu[0].khoa] });
  rec('Chưa chọn mô hình tạo ảnh: báo rõ, không gọi Gemini', r.s === 400 && /Kiểm tra mô hình/.test(r.j.loi) && G.yeu_cau.length === 0, r.j && r.j.loi);
  r = await ad.f('POST', '/api/qt/anh/kiem-tra', {});
  rec('Kiểm tra mô hình: chỉ liệt kê mô hình tạo ảnh (bỏ mô hình chữ, đọc), tự chọn loại rẻ', r.s === 200 && r.j.ok && r.j.mo_hinh.length === 4 && !r.j.mo_hinh.includes('gemini-2.5-flash') && r.j.chon === 'gemini-3.1-flash-lite-image', JSON.stringify(r.j && [r.j.mo_hinh, r.j.chon]));
  r = await ad.f('PUT', '/api/qt/anh/cai-dat', { mo_hinh: 'gemini-2.5-flash; rm -rf' });
  rec('Cài đặt: từ chối tên mô hình không hợp lệ', r.s === 400);
  r = await ad.f('PUT', '/api/qt/anh/cai-dat', { gia_usd: 0.05, gioi_han_ngay: 4 });
  rec('Cài đặt: lưu giá ước tính và giới hạn số ảnh mỗi ngày', r.s === 200 && r.j.cai_dat.gia_usd === 0.05 && r.j.cai_dat.gioi_han_ngay === 4);
  r = await ad.f('POST', '/api/qt/anh/tao', { khoa: [daCo.khoa] });
  rec('Không tạo lại, không ghi đè ảnh đã có tệp', r.s === 400 && /không ghi đè/.test(r.j.loi) && G.yeu_cau.length === 0, r.j && r.j.loi);
  r = await ad.f('POST', '/api/qt/anh/tao', { khoa: [thieu[0].khoa, thieu[1].khoa, daCo.khoa] });
  rec('Trước khi tạo: hiện số ảnh và chi phí ước tính, chờ Admin đồng ý (chưa gọi Gemini)', r.s === 200 && r.j.can_xac_nhan && r.j.so_anh === 2 && r.j.chi_phi_uoc_tinh === 0.1 && G.yeu_cau.length === 0, JSON.stringify(r.j));

  /* ===== C. Tạo lô ảnh → bản nháp ===== */
  r = await ad.f('POST', '/api/qt/anh/tao', { khoa: [thieu[0].khoa, thieu[1].khoa], xac_nhan_chi_phi: true, yeu_cau_them: 'áo chàm' });
  rec('Đồng ý: lô tạo ảnh chạy nền (202) và có tiến độ', r.s === 202 && r.j.viec.tong === 2);
  let v = await doiViec(ad);
  rec('Lô tạo ảnh xong: 2 thành công, 0 lỗi, chi phí ước tính 0,1 USD', v && v.thanh_cong === 2 && v.that_bai === 0 && v.chi_phi_uoc_tinh === 0.1, JSON.stringify(v && [v.thanh_cong, v.that_bai, v.chi_phi_uoc_tinh]));
  const yc = G.yeu_cau[0] || { body: {} };
  rec('Gọi Gemini đúng: mô hình đã chọn, chỉ xin ẢNH, đúng tỉ lệ khung, có yêu cầu thêm; khóa ở tiêu đề, không nằm trên đường link',
    yc.mo_hinh === 'gemini-3.1-flash-lite-image' && JSON.stringify(yc.body.generationConfig.responseModalities) === '["IMAGE"]' && yc.body.generationConfig.imageConfig.aspectRatio === thieu[0].ti_le
    && yc.body.contents[0].parts[0].text.includes('áo chàm') && !G.khoa_tren_link, JSON.stringify(yc.body.generationConfig));
  r = await ad.f('GET', '/api/qt/anh');
  const a0 = r.j.anh.find(a => a.khoa === thieu[0].khoa);
  rec('Ảnh vừa tạo là bản nháp "chờ duyệt", chưa thành ảnh học liệu', a0.trang_thai === 'co-nhap' && a0.nhap.length === 1 && r.j.tong.thieu === 43);
  const nid = a0.nhap[0].id;
  r = await ad.f('GET', '/api/qt/anh/nhap/' + nid);
  rec('Admin xem trước được ảnh nháp', r.s === 200 && /image\/png/.test(r.h.get('content-type')) && r.buf.equals(PNG));
  const g1 = await gv.f('GET', '/api/qt/anh/nhap/' + nid); let h1 = await hv.f('GET', '/api/qt/anh/nhap/' + nid); const h2 = await hv.f('GET', '/' + a0.duong);
  rec('Ảnh chưa duyệt: Giáo viên, Học viên không xem được; bài học chưa có ảnh này (404)', g1.s === 403 && h1.s === 403 && h2.s === 404, [g1.s, h1.s, h2.s].join(','));

  /* ===== D. Duyệt ===== */
  r = await ad.f('POST', `/api/qt/anh/nhap/${nid}/duyet`, PNG, 'image/png');
  rec('Duyệt: từ chối ảnh không phải WebP (phải nén trước)', r.s === 415);
  r = await ad.f('POST', `/api/qt/anh/nhap/${nid}/duyet`, Buffer.concat([Buffer.from('RIFF'), Buffer.alloc(200)]), 'image/webp');
  rec('Duyệt: từ chối tệp giả đuôi WebP', r.s === 415);
  r = await gv.f('POST', `/api/qt/anh/nhap/${nid}/duyet`, WEBP, 'image/webp');
  rec('Giáo viên không duyệt được ảnh AI (403)', r.s === 403);
  r = await ad.f('POST', `/api/qt/anh/nhap/${nid}/duyet`, WEBP, 'image/webp');
  rec('Admin duyệt ảnh WebP: lưu đúng đường dẫn trong thư mục dữ liệu', r.s === 200 && r.j.duong === a0.duong && fs.existsSync(path.join(DIR, 'anh-duyet', a0.duong)), JSON.stringify(r.j));
  rec('Không ghi ảnh AI vào thư mục mã nguồn (assets/ giữ nguyên)', !fs.existsSync(path.join(ROOT, a0.duong)));
  h1 = await hv.f('GET', '/' + a0.duong);
  rec('Sau khi duyệt: học viên tải được ảnh ở đúng đường dẫn bài học dùng', h1.s === 200 && /image\/webp/.test(h1.h.get('content-type')) && h1.buf.equals(WEBP));
  rec('Ảnh đã duyệt vẫn cần đăng nhập mới xem được', (await la.f('GET', '/' + a0.duong)).s === 401);
  r = await ad.f('POST', '/api/qt/anh/tao', { khoa: [a0.khoa], xac_nhan_chi_phi: true });
  rec('Ảnh đã duyệt không tạo lại, không bị ghi đè', r.s === 400);
  r = await ad.f('POST', `/api/qt/anh/nhap/${nid}/duyet`, WEBP, 'image/webp');
  rec('Bấm Duyệt lần hai: không ghi đè', r.s === 404 || r.s === 409);
  /* từ chối */
  r = await ad.f('GET', '/api/qt/anh'); const a1 = r.j.anh.find(a => a.khoa === thieu[1].khoa), n1 = a1.nhap[0].id;
  r = await ad.f('POST', `/api/qt/anh/nhap/${n1}/tu-choi`, { ly_do: 'Trang phục chưa đúng' });
  const con = fs.readdirSync(path.join(DIR, 'anh-ai-nhap')).length;
  r = await ad.f('GET', '/api/qt/anh'); const a1b = r.j.anh.find(a => a.khoa === thieu[1].khoa);
  rec('Từ chối: xóa ảnh nháp, ảnh trở lại "còn thiếu", ghi lý do', a1b.trang_thai === 'thieu' && a1b.lan_cuoi.ghi_chu === 'Trang phục chưa đúng' && con === 0, JSON.stringify(a1b.lan_cuoi));
  rec('Tổng quan ảnh: 1 ảnh AI đã duyệt, còn thiếu 44', r.j.tong.ai_da_duyet === 1 && r.j.tong.thieu === 44, JSON.stringify(r.j.tong));

  /* ===== E. Giới hạn chi phí, hết lượt, bị chặn ===== */
  r = await ad.f('POST', '/api/qt/anh/tao', { khoa: thieu.slice(2, 6).map(a => a.khoa), xac_nhan_chi_phi: false });
  rec('Giới hạn mỗi ngày: chỉ cho tạo số ảnh còn lại trong ngày (4 − 2 = 2)', r.j.so_anh === 2 && r.j.con_lai_hom_nay === 2, JSON.stringify(r.j));
  G.che_do = 'het-luot'; const truoc = G.yeu_cau.length;
  await ad.f('POST', '/api/qt/anh/tao', { khoa: thieu.slice(2, 6).map(a => a.khoa), xac_nhan_chi_phi: true });
  v = await doiViec(ad);
  rec('Hết hạn mức Gemini: dừng cả lô ngay ảnh đầu, báo rõ, không gọi tiếp', v.that_bai === 1 && v.thanh_cong === 0 && v.dung && /hết lượt|Hết lượt|lượt/.test(v.ly_do_dung) && G.yeu_cau.length - truoc === 1, v.ly_do_dung);
  G.che_do = 'chan';
  await ad.f('POST', '/api/qt/anh/tao', { khoa: [thieu[6].khoa], xac_nhan_chi_phi: true });
  v = await doiViec(ad);
  rec('Gemini chặn nội dung: báo lý do bằng tiếng Việt, không tạo tệp', v.that_bai === 1 && /bộ lọc an toàn/.test(v.ket_qua[0].loi), v.ket_qua[0].loi);
  G.che_do = '';
  r = await ad.f('GET', '/api/qt/anh');
  rec('Lần bị Google từ chối vì hết hạn mức không bị tính vào số ảnh của ngày; lần bị chặn nội dung có tính', r.j.da_tao_hom_nay === 3, r.j.da_tao_hom_nay);
  await ad.f('PUT', '/api/qt/anh/cai-dat', { gioi_han_ngay: 3 });
  r = await ad.f('POST', '/api/qt/anh/tao', { khoa: [thieu[7].khoa], xac_nhan_chi_phi: true });
  rec('Đã dùng hết số ảnh của ngày: từ chối tạo tiếp (429), không gọi Gemini', r.s === 429 && /giới hạn chi phí/.test(r.j.loi), r.j && r.j.loi);
  r = await ad.f('GET', '/api/qt/anh/danh-muc.csv');
  const csv = r.buf.toString('utf8');
  rec('Tải danh mục ảnh thiếu (Excel): có BOM, tên tệp, đường dẫn, lời nhắc; đủ 44 dòng', r.buf[0] === 0xEF && /Lời nhắc tạo ảnh/.test(csv) && csv.trim().split('\r\n').length === 45 && csv.includes('assets/images/hoc-lieu/'), csv.trim().split('\r\n').length);

  /* ===== F. Âm thanh ===== */
  r = await ad.f('GET', '/api/qt/am-thanh');
  const AM = r.j;
  rec('Danh mục âm thanh: 1.290 tệp MP3 có thật, không thiếu mục nhóm B (mẫu đọc)', AM.tong.co_tep === 1290 && AM.tong.thieu_b === 0, JSON.stringify(AM.tong));
  const amThieu = AM.am.find(a => !a.co_tep), amCo = AM.am.find(a => a.co_tep && a.loai === 'B');
  /* bản 28–29: tệp máy đã nghe kiểm tra khớp lời (1.177) + nhóm một tiếng / tên dấu do người phụ trách duyệt (113) → tất cả 1.290 tệp Đã duyệt, ghi rõ nguồn */
  const nguon = AM.am.filter(a => a.duyet && a.duyet.trang_thai === 'da-duyet'), dMay = nguon.filter(a => /Máy nghe/.test(a.duyet.ghi_chu)), dND = nguon.filter(a => /Người phụ trách/.test(a.duyet.ghi_chu));
  rec('Âm thanh: cả 1.290 tệp có thật đều "Đã duyệt", ghi rõ nguồn (1.177 máy kiểm tra, 113 người phụ trách duyệt); mục thiếu tệp không được duyệt', AM.tong.da_duyet === 1290 && dMay.length === 1177 && dND.length === 113 && nguon.every(a => a.co_tep) && AM.am.find(a => a.id === 'am-a').duyet.trang_thai === 'da-duyet', `${AM.tong.da_duyet} = ${dMay.length} + ${dND.length}`);
  r = await ad.f('PUT', '/api/qt/am-thanh/' + amThieu.id, { trang_thai: 'da-duyet' });
  rec('Không duyệt được mục chưa có tệp ghi âm', r.s === 400);
  r = await ad.f('PUT', '/api/qt/am-thanh/' + amCo.id, { trang_thai: 'can-thu-lai' });
  rec('"Cần thu lại" bắt buộc ghi lý do', r.s === 400);
  const d1 = await ad.f('PUT', '/api/qt/am-thanh/' + amCo.id, { trang_thai: 'can-thu-lai', ghi_chu: 'Có tiếng ồn' });
  const d2 = await ad.f('PUT', '/api/qt/am-thanh/' + AM.am.filter(a => a.co_tep)[1].id, { trang_thai: 'da-duyet' });
  r = await ad.f('GET', '/api/qt/am-thanh');
  rec('Admin đánh dấu "Đã nghe duyệt" / "Cần thu lại" kèm ghi chú (ghi đè kết quả máy)', d1.s === 200 && d2.s === 200 && r.j.tong.can_thu_lai === 1 && r.j.am.find(a => a.id === amCo.id).duyet.trang_thai === 'can-thu-lai', JSON.stringify(r.j.tong));
  rec('Học viên không sửa được kiểm duyệt âm thanh', (await hv.f('PUT', '/api/qt/am-thanh/' + amCo.id, { trang_thai: 'da-duyet' })).s === 403);
  r = await ad.f('GET', '/api/qt/am-thanh/danh-sach.csv');
  rec('Tải danh sách âm thanh (Excel): đủ 1.861 mục, có cột kiểm duyệt', r.buf.toString().trim().split('\r\n').length === 1862 && r.buf.toString().includes('Cần thu lại'));
  /* bản 29: duyệt hàng loạt */
  {
    const ids = AM.am.map(a => a.id);
    const h = await hv.f('POST', '/api/qt/am-thanh/duyet-hang-loat', { ids });
    const r1 = await ad.f('POST', '/api/qt/am-thanh/duyet-hang-loat', { ids });
    const sau1 = (await ad.f('GET', '/api/qt/am-thanh')).j;
    rec('Duyệt tất cả (hàng loạt): chỉ Admin; bỏ qua mục thiếu tệp; mục "Cần thu lại" giữ nguyên nếu không chọn rõ', h.s === 403 && r1.s === 200 && r1.j.so_tep === 1289 && sau1.am.find(a => a.id === amCo.id).duyet.trang_thai === 'can-thu-lai' && sau1.am.filter(a => !a.co_tep).every(a => !a.duyet || a.duyet.trang_thai !== 'da-duyet'), JSON.stringify(r1.j));
    const r2 = await ad.f('POST', '/api/qt/am-thanh/duyet-hang-loat', { ids: [amCo.id], ca_can_thu_lai: true });
    rec('Duyệt hàng loạt có chọn rõ "kể cả cần thu lại" thì duyệt được mục đó', r2.j.so_tep === 1 && (await ad.f('GET', '/api/qt/am-thanh')).j.am.find(a => a.id === amCo.id).duyet.trang_thai === 'da-duyet');
    await ad.f('PUT', '/api/qt/am-thanh/' + amCo.id, { trang_thai: 'can-thu-lai', ghi_chu: 'Có tiếng ồn' });
  }
  /* mọi tệp âm thanh, hình ảnh có trong danh mục đều được máy chủ phục vụ */
  let hong = [];
  const ckHV = await (async () => { const rr = await fetch(B + '/api/dang-nhap', { method: 'POST', headers: { 'X-BLS': '1', 'Content-Type': 'application/json' }, body: JSON.stringify({ ten_dang_nhap: 'user', mat_khau: MK.user }) }); return rr.headers.get('set-cookie').split(';')[0]; })();
  for (const a of AM.am.filter(x => x.co_tep)) { const x = await fetch(B + '/' + a.duong, { method: 'HEAD', headers: { Cookie: ckHV } }); if (x.status !== 200 || x.headers.get('content-type') !== 'audio/mpeg') hong.push(a.duong); }
  rec('Đường dẫn âm thanh: cả 1.290 tệp MP3 tải được (200, audio/mpeg)', hong.length === 0, hong.slice(0, 5).join(' '));
  hong = [];
  for (const a of (await ad.f('GET', '/api/qt/anh')).j.anh.filter(x => ['co-tep', 'ai-da-duyet'].includes(x.trang_thai))) { const x = await fetch(B + '/' + a.duong, { method: 'HEAD', headers: { Cookie: ckHV } }); if (x.status !== 200) hong.push(a.duong); }
  rec('Đường dẫn ảnh: mọi ảnh đã có (29 + 1 ảnh AI đã duyệt) tải được', hong.length === 0, hong.join(' '));

  /* ===== G. Chống gửi bài trùng ===== */
  const nop = (ma) => hv.f('POST', `/api/toi/bai-nop?ma_bai=TV-K1-HV-B02&loai=anh-viet&ghi_chu=thu${ma ? '&ma_gui=' + ma : ''}`, WEBP, 'image/webp');
  const n1a = await nop('a1b2c3d4e5f6a1b2c3d4e5f6'), n1b = await nop('a1b2c3d4e5f6a1b2c3d4e5f6');
  let ds = (await hv.f('GET', '/api/toi/bai-nop')).j.bai_nop;
  rec('Gửi lại cùng một bài (cùng mã gửi): máy chủ trả bài đã nhận, KHÔNG tạo bài trùng', n1a.s === 201 && n1b.s === 200 && n1b.j.trung && n1b.j.bai.id === n1a.j.bai.id && ds.length === 1, [n1a.s, n1b.s, ds.length].join(','));
  await nop('ffffeeeeddddccccbbbbaaaa'); await nop('');
  ds = (await hv.f('GET', '/api/toi/bai-nop')).j.bai_nop;
  rec('Bài khác (mã gửi khác hoặc máy cũ không có mã): vẫn nhận bình thường', ds.length === 3);
  rec('Gửi trùng không để lại tệp thừa trên máy chủ', fs.readdirSync(path.join(DIR, 'tep-nop')).length === 3);

  /* ===== H. Biểu đồ tiến độ từ dữ liệu thật ===== */
  await hv.f('PUT', '/api/toi/tien-do', { tien_do: { done: { 'TV-K1-HV-B01': 1 } } });
  r = await ad.f('GET', '/api/qt/bieu-do'); const bg = await gv.f('GET', '/api/gv/bieu-do');
  const homNay = r.j.ngay[13];
  rec('Biểu đồ Admin: 14 ngày, số bài nộp (3) và lượt học xong (1) hôm nay đúng dữ liệu thật, bài B01 có 1 học viên xong', r.s === 200 && r.j.ngay.length === 14 && homNay.bai_nop === 3 && homNay.hoc_xong === 1 && r.j.hoc_van_10.length === 10 && r.j.hoc_van_10[0].so_hoc_vien === 1, JSON.stringify(homNay));
  rec('Biểu đồ Giáo viên: chỉ học viên được phân công (1 học viên)', bg.s === 200 && bg.j.tong_hoc_vien === 1 && bg.j.ngay[13].bai_nop === 3);
  rec('Học viên không xem được biểu đồ của Giáo viên', (await hv.f('GET', '/api/gv/bieu-do')).s === 403);

  /* ===== I. Sao lưu có ảnh AI ===== */
  const sl = spawnSync(process.execPath, ['--no-warnings', '-e', `const s=require(${JSON.stringify(path.join(ROOT, 'may-chu/sao-luu.js'))});console.log(s.saoLuu('kiem-thu-27'))`], { env: ENV, encoding: 'utf8' });
  rec('Sao lưu chép cả ảnh AI đã duyệt', fs.existsSync(path.join(DIR, 'sao-luu', 'kiem-thu-27', 'anh-duyet', a0.duong)), (sl.stderr || '').slice(0, 200));

  /* ===== J. Giao diện (Chromium) ===== */
  const { chromium } = require(process.env.PW || 'playwright');
  const br = await chromium.launch();
  const loiTrang = [];
  const moi = async (o) => { const c = await br.newContext(Object.assign({ locale: 'vi-VN' }, o)); const p = await c.newPage(); p.on('pageerror', e => loiTrang.push(e.message));
    p.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_INTERNET|ERR_NAME|net::ERR_FAILED|404|401|403|429|too many WebMediaPlayers/.test(m.text())) loiTrang.push(m.text()); }); return { c, p }; };
  const dangNhap = async (p, ten, mk) => { await p.goto(B + '/'); await p.fill('#ten', ten); await p.fill('#mk', mk); await Promise.all([p.waitForNavigation(), p.click('#nutDN')]); await p.waitForTimeout(600); };
  {
    const { c, p } = await moi({ viewport: { width: 1366, height: 900 } });
    await p.goto(B + '/dang-nhap.html');
    rec('Trang đăng nhập hiện số phiên bản 8.0.29', /8\.0\.29/.test(await p.textContent('.tk-chan')));
    await dangNhap(p, 'admin', MK.admin);
    await p.waitForSelector('#bieuDoQT svg', { timeout: 5000 }).catch(() => {});
    rec('Tổng quan Admin có biểu đồ tiến độ (SVG) từ dữ liệu thật', await p.evaluate(() => document.querySelectorAll('#bieuDoQT figure svg').length >= 2));
    rec('Trang Quản trị hiện số phiên bản 8.0.29', /8\.0\.29/.test(await p.textContent('.tk-ban')));
    await p.screenshot({ path: path.join(SHOT, 'v27-tong-quan-bieu-do.jpg'), type: 'jpeg', quality: 60, fullPage: true });
    await ad.f('PUT', '/api/qt/anh/cai-dat', { gioi_han_ngay: 20 });
    await p.click('[data-tab="anh-hl"]'); await p.waitForSelector('.ah-the');
    rec('Mục "Ảnh học liệu": hiện danh sách ảnh còn thiếu kèm trạng thái', await p.evaluate(() => document.querySelectorAll('.ah-the').length) === 44);
    const k = thieu[2].khoa;
    await p.click(`[data-tao="${k}"]`); await p.waitForSelector('[data-ah="dong-y"]');
    rec('Bấm "Tạo ảnh này": hiện chi phí ước tính, chờ bấm Đồng ý', /chi phí ước tính/.test(await p.textContent('[data-ah="xac-nhan"]')));
    await p.click('[data-ah="dong-y"]');
    await p.waitForSelector(`[data-khoa="${k}"] [data-duyet]`, { timeout: 15000 }).catch(() => {});
    rec('Tạo xong: ảnh nháp hiện để xem trước, có nút Duyệt và Từ chối', await p.isVisible(`[data-khoa="${k}"] [data-duyet]`) && await p.isVisible(`[data-khoa="${k}"] [data-tu-choi]`));
    await p.screenshot({ path: path.join(SHOT, 'v27-anh-hoc-lieu-nhap.jpg'), type: 'jpeg', quality: 60 });
    await p.click(`[data-khoa="${k}"] [data-duyet]`);
    await p.waitForFunction(() => /Đã duyệt/.test((document.getElementById('tkToast') || {}).textContent || ''), null, { timeout: 15000 }).catch(() => {});
    const tep = path.join(DIR, 'anh-duyet', thieu[2].duong), buf = fs.existsSync(tep) ? fs.readFileSync(tep) : Buffer.alloc(0);
    const kt = await p.evaluate(async u => { const im = new Image(); im.src = u; await im.decode(); return [im.naturalWidth, im.naturalHeight]; }, '/' + thieu[2].duong).catch(e => String(e));
    rec('Duyệt trên giao diện: trình duyệt nén WebP đúng kích thước bài cần, ≤ 120 KB, bài học dùng được ngay',
      buf.subarray(8, 12).toString() === 'WEBP' && buf.length <= 120 * 1024 && JSON.stringify(kt) === JSON.stringify([thieu[2].kt.r, thieu[2].kt.c]), `${buf.length} byte, ${JSON.stringify(kt)}`);
    await p.click('[data-tab="am-thanh"]'); await p.waitForSelector('[data-loc-am]');
    await p.click('[data-loc-am="can-thu-lai"]'); await p.waitForSelector('[data-nghe]');
    const phat = await p.evaluate(async () => { const a = new Audio(document.querySelector('[data-nghe]').dataset.nghe); try { await a.play(); a.pause(); return true; } catch (e) { return e.name === 'NotAllowedError' || String(e); } });
    const truocDat = (await ad.f('GET', '/api/qt/am-thanh')).j.tong.da_duyet;
    await p.click('[data-am-id] [data-dat="da-duyet"]'); await p.waitForTimeout(600);
    rec('Mục "Âm thanh": lọc, nghe thử được tệp, bấm Đạt thì cập nhật', phat === true && (await ad.f('GET', '/api/qt/am-thanh')).j.tong.da_duyet === truocDat + 1, String(phat));
    await p.screenshot({ path: path.join(SHOT, 'v27-am-thanh.jpg'), type: 'jpeg', quality: 60 });
    await c.close();
  }
  {
    const { c, p } = await moi({ viewport: { width: 1280, height: 800 } });
    await dangNhap(p, 'giaovien', MK.giaovien);
    await p.click('[data-tab="hv"]'); await p.waitForSelector('#bieuDoGV svg', { timeout: 5000 }).catch(() => {});
    rec('Giáo viên: mục Học viên của tôi có biểu đồ tiến độ', await p.evaluate(() => document.querySelectorAll('#bieuDoGV figure svg').length >= 2));
    await c.close();
  }
  {
    const { c, p } = await moi({ viewport: { width: 360, height: 780 }, isMobile: true, hasTouch: true });
    await dangNhap(p, 'user', MK.user);
    rec('Ứng dụng học viên hiện số phiên bản 8.0.29 ở chân trang', /8\.0\.29/.test(await p.textContent('footer')));
    await p.evaluate(() => navigator.serviceWorker.ready); await p.reload(); await p.waitForTimeout(1200);
    const mp3 = 'assets/audio/' + (AM.am.find(a => a.co_tep && a.loai === 'B').duong.replace(/^assets\/audio\//, ''));
    const lan1 = await p.evaluate(async u => (await fetch(u)).status, mp3);
    await c.setOffline(true);
    const lan2 = await p.evaluate(async u => { const r = await fetch(u); return [r.status, (await r.arrayBuffer()).byteLength]; }, mp3).catch(e => String(e));
    rec('Âm thanh ngoại tuyến: tệp MP3 đã nghe một lần vẫn phát được khi mất mạng', lan1 === 200 && Array.isArray(lan2) && lan2[0] === 200 && lan2[1] > 1000, JSON.stringify([lan1, lan2]));
    const anhAI = await p.evaluate(async u => { try { const r = await fetch(u); return r.status; } catch (e) { return 'loi'; } }, thieu[2].duong);
    await c.setOffline(false);
    const anhAI2 = await p.evaluate(async u => (await fetch(u)).status, thieu[2].duong);
    rec('Học viên tải được ảnh AI đã duyệt khi có mạng', anhAI2 === 200, `${anhAI} → ${anhAI2}`);
    const ngoai = await p.evaluate(() => (window.speechSynthesis ? speechSynthesis.getVoices() : []).filter(v => !/^vi/i.test(v.lang)).length);
    void ngoai;
    await c.close();
  }
  /* bản 28: mục "Dành cho GV" chỉ giáo viên và Admin thấy */
  const xemGV = async (ten, mk, dt) => {
    const { c, p } = await moi(dt ? { viewport: { width: 390, height: 800 }, isMobile: true, hasTouch: true } : { viewport: { width: 1280, height: 800 } });
    await dangNhap(p, ten, mk); await p.goto(B + '/index.html#trang-chu'); await p.waitForTimeout(900);
    const kq = await p.evaluate(() => ({ nav: !!document.querySelector('a[data-r="danh-cho-gv"]') && getComputedStyle(document.querySelector('a[data-r="danh-cho-gv"]')).display !== 'none',
      the: [...document.querySelectorAll('.qk')].some(x => /Dành cho giáo viên/.test(x.textContent) && x.offsetParent) }));
    await p.goto(B + '/index.html#danh-cho-gv'); await p.waitForTimeout(800);
    kq.trang = await p.evaluate(() => { const v = document.getElementById('v-danh-cho-gv'); return v.classList.contains('on') && !!v.offsetParent; });
    kq.hash = await p.evaluate(() => location.hash);
    await p.click('#moreBtn').catch(() => {}); await p.waitForTimeout(400);
    kq.them = await p.evaluate(() => [...document.querySelectorAll('.morelist a')].some(a => /Dành cho GV/.test(a.textContent) && a.offsetParent));
    await c.close(); return kq;
  };
  {
    const k = await xemGV('user', MK.user);
    rec('Học viên KHÔNG thấy mục "Dành cho GV" (thanh điều hướng, trang chủ, menu Thêm), mở thẳng link thì về trang chủ', !k.nav && !k.the && !k.trang && !k.them && k.hash === '#trang-chu', JSON.stringify(k));
    const kd = await xemGV('user', MK.user, true);
    rec('Học viên trên điện thoại: menu "Thêm" không có "Dành cho GV", mở thẳng link thì về trang chủ', !kd.the && !kd.trang && !kd.them && kd.hash === '#trang-chu', JSON.stringify(kd));
    const gd = await xemGV('giaovien', MK.giaovien, true);
    rec('Giáo viên trên điện thoại: menu "Thêm" vẫn có "Dành cho GV"', gd.them && gd.trang, JSON.stringify(gd));
    const g = await xemGV('giaovien', MK.giaovien);
    rec('Giáo viên vẫn thấy và mở được mục "Dành cho GV"', g.nav && g.the && g.trang, JSON.stringify(g));
    const q = await xemGV('admin', MK.admin);
    rec('Admin vẫn thấy và mở được mục "Dành cho GV"', q.nav && q.the && q.trang, JSON.stringify(q));
  }
  {
    const { c, p } = await moi({ viewport: { width: 1280, height: 800 } });
    await dangNhap(p, 'giaovien', MK.giaovien); await p.goto(B + '/index.html#danh-cho-gv'); await p.waitForTimeout(800);
    await p.click('#medCheck').catch(() => {}); await p.waitForTimeout(15000);
    const tt = await p.evaluate(() => { const r = {}; document.querySelectorAll('#atab tr').forEach(tr => { const id = tr.querySelector('b').textContent, t = tr.querySelector('[data-l="Tình trạng"]').textContent.trim(); r[id] = t; }); return r; });
    rec('Trang Dành cho GV: lời chào mừng, hướng dẫn và cả tiếng một chữ (am-a) đều hiện ĐÃ DUYỆT; không còn mục "có tệp · chờ duyệt"', /ĐÃ DUYỆT/.test(tt['chao-mung'] || '') && /ĐÃ DUYỆT/.test(tt['huong-dan'] || '') && /ĐÃ DUYỆT/.test(tt['am-a'] || '') && !Object.values(tt).some(x => /CHỜ DUYỆT/.test(x)), JSON.stringify([tt['chao-mung'], tt['huong-dan'], tt['am-a']]));
    await c.close();
  }
  rec('Không có lỗi JavaScript trên các trang đã mở', loiTrang.length === 0, loiTrang.slice(0, 3).join(' | '));
  await br.close();

  /* mã nguồn: ứng dụng chỉ đọc bằng giọng tiếng Việt (không dùng giọng nước ngoài) */
  const app = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  rec('Mã nguồn: máy đọc chỉ chọn giọng tiếng Việt (lọc /^vi/), không có giọng dự phòng nước ngoài', /\/\^vi/.test(app) && !/lang\s*=\s*['"]en/.test(app));
  rec('Mã nguồn: thiếu MP3 và không có giọng Việt thì hiện lời nhắc, không dừng bài', app.includes('Mục này chưa có tiếng đọc trên máy này. Nhờ người hỗ trợ đọc giúp rồi học tiếp.'));

  const dat = R.filter(x => x[1] === 'Đạt').length;
  console.log(`\nKẾT QUẢ: ${dat}/${R.length} mục đạt.`);
  fs.writeFileSync(path.join(SHOT, 'ket-qua-v27.json'), JSON.stringify(R, null, 1));
  may.kill(); gsv.close();
  process.exit(dat === R.length ? 0 : 1);
})().catch(e => { console.error(e); try { may.kill(); } catch (x) { /* */ } process.exit(1); });
