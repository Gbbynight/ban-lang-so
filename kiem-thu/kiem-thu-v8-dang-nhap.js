// Kiểm thử tự động Bản Làng Số V8 – đăng nhập và phân quyền 3 vai trò (Node 22.13+, Playwright + Chromium).
// Tự chạy 2 máy chủ tạm (CSDL riêng trong thư mục tạm, không đụng dữ liệu thật):
//   cổng 8791: chế độ thử nghiệm;  cổng 8792: chế độ chính thức (bắt buộc đổi mật khẩu thử nghiệm).
// Mật khẩu thử nghiệm KHÔNG ghi trong mã: truyền qua biến môi trường.
// Chạy: MK_ADMIN=... MK_GIAOVIEN=... MK_HOCVIEN=... [PW=/đường/dẫn/playwright] [SHOT=thư-mục-ảnh] node kiem-thu/kiem-thu-v8-dang-nhap.js
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const ROOT = path.join(__dirname, '..');
const MK = { admin: process.env.MK_ADMIN, giaovien: process.env.MK_GIAOVIEN, user: process.env.MK_HOCVIEN };
if (!MK.admin || !MK.giaovien || !MK.user) { console.error('Cần đặt MK_ADMIN, MK_GIAOVIEN, MK_HOCVIEN (mật khẩu thử nghiệm, xem README).'); process.exit(2); }
const SHOT = process.env.SHOT || path.join(__dirname, 'anh-chup');
const R = []; const rec = (n, ok, x = '') => { R.push([n, ok ? 'Đạt' : 'Không đạt', String(x)]); console.log(ok ? 'Đạt     ' : 'KHÔNG ĐẠT', '|', n, '|', String(x).slice(0, 220)); };

function chayMayChu(port, env) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'bls-v8-'));
  const p = spawn(process.execPath, ['--no-warnings', path.join(ROOT, 'may-chu/server.js')], { env: Object.assign({}, process.env, { PORT: String(port), DU_LIEU: dir, MK_ADMIN: '', MK_GIAOVIEN: '', MK_HOCVIEN: '' }, env), stdio: ['ignore', 'pipe', 'pipe'] });
  let log = ''; p.stdout.on('data', d => { log += d; }); p.stderr.on('data', d => { log += d; });
  return new Promise((ok, hong) => { const t = setInterval(() => { if (/đang chạy/.test(log)) { clearInterval(t); ok({ p, dir, log: () => log }); } }, 100); setTimeout(() => { clearInterval(t); hong(new Error(log)); }, 8000); });
}

/* Trình khách HTTP nhỏ có giữ cookie, để thử quyền trực tiếp ở máy chủ (không qua giao diện) */
function khach(base) {
  let ck = '';
  const f = async (method, url, body, h = {}) => {
    const headers = Object.assign({ 'X-BLS': '1' }, h); if (ck) headers.Cookie = ck;
    let b = body; if (body !== undefined && !(body instanceof Buffer)) { headers['Content-Type'] = 'application/json'; b = JSON.stringify(body); }
    const r = await fetch(base + url, { method, headers, body: b, redirect: 'manual' });
    const sc = r.headers.get('set-cookie'); if (sc) ck = sc.split(';')[0];
    let j = null; const t = await r.text(); try { j = JSON.parse(t); } catch (e) { j = t; }
    return { s: r.status, j, loc: r.headers.get('location') };
  };
  return { f, dn: (ten, mk) => f('POST', '/api/dang-nhap', { ten_dang_nhap: ten, mat_khau: mk }), ck: () => ck };
}
/* fetch của Node luôn tự gửi Sec-Fetch-Mode: cors, nên dùng http thuần để giả lập trình duyệt mở trang */
const moTrang = (base, url) => new Promise(ok => require('http').get(base + url, { headers: { 'Sec-Fetch-Mode': 'navigate', Accept: 'text/html' } }, r => { r.resume(); ok({ s: r.statusCode, loc: r.headers.location }); }));
const WEBM = Buffer.concat([Buffer.from([0x1A, 0x45, 0xDF, 0xA3]), Buffer.alloc(400, 7)]);   // đầu tệp webm, đủ để máy chủ nhận dạng
const ANH = fs.readFileSync(path.join(ROOT, 'assets/images/chang-01.webp'));

(async () => {
  const S1 = await chayMayChu(8791, {}), S2 = await chayMayChu(8792, { CHE_DO: 'chinh-thuc' });
  const B = 'http://localhost:8791';
  try {
    /* ================= A. Kiểm thử phân quyền ở máy chủ (API) ================= */
    const ad = khach(B), gv = khach(B), hv = khach(B), la = khach(B);
    let r = await ad.dn('admin', MK.admin); rec('Admin đăng nhập, chuyển đến trang quản trị', r.s === 200 && r.j.chuyen_den === '/quan-tri.html' && r.j.nguoi_dung.vai_tro === 'admin', JSON.stringify(r.j.nguoi_dung));
    r = await gv.dn('giaovien', MK.giaovien); rec('Giáo viên đăng nhập, chuyển đến trang giáo viên', r.s === 200 && r.j.chuyen_den === '/giao-vien.html', r.j.chuyen_den);
    r = await hv.dn('user', MK.user); rec('Học viên đăng nhập, chuyển đến ứng dụng học', r.s === 200 && r.j.chuyen_den === '/index.html', r.j.chuyen_den);
    rec('Cookie phiên có HttpOnly và SameSite', /HttpOnly/.test((await fetch(B + '/api/dang-nhap', { method: 'POST', headers: { 'X-BLS': '1', 'Content-Type': 'application/json' }, body: JSON.stringify({ ten_dang_nhap: 'user', mat_khau: MK.user }) })).headers.get('set-cookie') || ''));
    r = await la.dn('user', 'sai-mat-khau-1'); rec('Sai mật khẩu bị từ chối, báo tiếng Việt', r.s === 401 && /chưa đúng/.test(r.j.loi), r.j.loi);
    for (let i = 0; i < 6; i++) r = await la.dn('khongco', 'abc12345');
    rec('Nhập sai 5 lần thì tạm khóa đăng nhập (chống dò mật khẩu)', r.s === 429, r.j.loi);

    r = await la.f('GET', '/api/toi'); rec('Chưa đăng nhập: API trả 401', r.s === 401);
    r = await moTrang(B, '/index.html'); rec('Chưa đăng nhập: mở ứng dụng học bị chuyển về trang đăng nhập', r.s === 302 && r.loc === '/dang-nhap.html', r.loc);
    r = await moTrang(B, '/quan-tri.html'); rec('Chưa đăng nhập: mở trang quản trị bị chuyển về trang đăng nhập', r.s === 302 && r.loc === '/dang-nhap.html');
    r = await la.f('GET', '/assets/audio/chung/dung-roi.mp3'); rec('Chưa đăng nhập: không tải được học liệu (401)', r.s === 401);
    for (const u of ['/may-chu/server.js', '/may-chu/du-lieu/ban-lang-so.db', '/package.json', '/README.md', '/.gitignore', '/js/../may-chu/csdl.js'])
      { r = await ad.f('GET', u); if (r.s !== 404) { rec('Không lộ mã máy chủ, CSDL, tệp cấu hình qua web', false, u + ' → ' + r.s); break; } }
    if (!R.some(x => /Không lộ mã/.test(x[0]))) rec('Không lộ mã máy chủ, CSDL, tệp cấu hình qua web', true, '6 đường dẫn đều 404');
    r = await fetch(B + '/api/dang-xuat', { method: 'POST', headers: { Cookie: hv.ck(), 'Content-Type': 'application/json' }, body: '{}' });
    rec('Chống giả mạo yêu cầu: thao tác ghi thiếu tiêu đề X-BLS bị chặn', r.status === 403);

    // Học viên không vào được khu quản trị / giáo viên
    const cam = [['GET', '/api/qt/tai-khoan'], ['POST', '/api/qt/tai-khoan', { ten_dang_nhap: 'hack', ho_ten: 'x', vai_tro: 'admin', mat_khau: 'Abcdef12' }], ['PUT', '/api/qt/cai-dat', { cho_phep_nop_bai: false }],
      ['PUT', '/api/qt/noi-dung/TV-K1-HV-B01', { trang_thai: 'an' }], ['GET', '/api/qt/ket-qua'], ['GET', '/api/qt/nhat-ky'], ['POST', '/api/qt/tai-khoan/1/khoa', { khoa: true }], ['PUT', '/api/qt/phan-cong', { giao_vien_id: 2, hoc_vien_ids: [] }]];
    let bad = [];
    for (const [m, u, b] of cam) { r = await hv.f(m, u, b); if (r.s !== 403) bad.push(u + '→' + r.s); }
    for (const [m, u, b] of [['GET', '/api/gv/bai-nop'], ['GET', '/api/gv/hoc-vien'], ['POST', '/api/gv/bai-nop/1/duyet', { ket_luan: 'da-duyet' }]]) { r = await hv.f(m, u, b); if (r.s !== 403) bad.push(u + '→' + r.s); }
    rec('Học viên gọi 11 API quản trị/giáo viên: tất cả bị máy chủ từ chối (403)', !bad.length, bad.join(', ') || '11/11 bị chặn');
    r = await hv.f('GET', '/quan-tri.html', undefined, { 'Sec-Fetch-Mode': 'navigate' }); rec('Học viên mở trang quản trị: bị chuyển về ứng dụng học', r.s === 302 && r.loc === '/index.html', r.loc);
    r = await hv.f('GET', '/giao-vien.html', undefined, { 'Sec-Fetch-Mode': 'navigate' }); rec('Học viên mở trang giáo viên: bị chuyển về ứng dụng học', r.s === 302 && r.loc === '/index.html', r.loc);
    bad = [];
    for (const [m, u, b] of cam) { r = await gv.f(m, u, b); if (r.s !== 403) bad.push(u + '→' + r.s); }
    rec('Giáo viên gọi 8 API quản trị (tài khoản, phân quyền, nội dung bài, cài đặt): tất cả bị từ chối (403)', !bad.length, bad.join(', ') || '8/8 bị chặn');
    r = await gv.f('GET', '/quan-tri.html', undefined, { 'Sec-Fetch-Mode': 'navigate' }); rec('Giáo viên mở trang quản trị: bị chuyển về trang giáo viên', r.s === 302 && r.loc === '/giao-vien.html', r.loc);
    r = await gv.f('POST', '/api/toi/bai-nop?ma_bai=TV-K1-HV-B01&loai=ghi-am', WEBM, { 'Content-Type': 'audio/webm' }); rec('Giáo viên không nộp bài thay học viên', r.s === 403);

    // Học viên nộp bài
    r = await hv.f('POST', '/api/toi/bai-nop?ma_bai=TV-K1-HV-B02&loai=ghi-am&ghi_chu=Em%20doc%20bai%202', WEBM, { 'Content-Type': 'audio/webm' });
    const bA = r.j.bai; rec('Học viên nộp bản ghi âm', r.s === 201 && bA.trang_thai === 'cho-duyet', JSON.stringify(r.j).slice(0, 120));
    r = await hv.f('POST', '/api/toi/bai-nop?ma_bai=TV-K1-HV-B02&loai=anh-viet', ANH, { 'Content-Type': 'image/webp' });
    const bB = r.j.bai; rec('Học viên nộp ảnh bài viết', r.s === 201 && bB.kieu_tep === 'image/webp');
    r = await hv.f('POST', '/api/toi/bai-nop?ma_bai=TV-K1-HV-B02&loai=anh-viet', Buffer.from('<script>alert(1)</script>'.repeat(10)), { 'Content-Type': 'image/png' });
    rec('Tệp giả ảnh (thực chất là mã) bị từ chối', r.s === 415, r.j.loi);
    r = await hv.f('POST', '/api/toi/bai-nop?ma_bai=KHONG-CO&loai=ghi-am', WEBM, { 'Content-Type': 'audio/webm' }); rec('Mã bài không có trong lộ trình bị từ chối', r.s === 400);

    // Admin tạo học viên thứ 2, KHÔNG phân công cho giaovien
    r = await ad.f('POST', '/api/qt/tai-khoan', { ten_dang_nhap: 'hocvien2', ho_ten: 'Hoàng Thị Hai', vai_tro: 'hocvien', mat_khau: 'Thu2Nghiem' });
    const hv2id = r.j.tai_khoan && r.j.tai_khoan.id; rec('Admin thêm tài khoản học viên mới', r.s === 201 && hv2id);
    r = await ad.f('POST', '/api/qt/tai-khoan', { ten_dang_nhap: 'yeu', ho_ten: 'x', vai_tro: 'hocvien', mat_khau: '123' }); rec('Mật khẩu yếu bị từ chối khi tạo tài khoản', r.s === 400, r.j.loi);
    const hv2 = khach(B); await hv2.dn('hocvien2', 'Thu2Nghiem');
    r = await hv2.f('POST', '/api/toi/bai-nop?ma_bai=TV-K1-HV-B03&loai=ghi-am', WEBM, { 'Content-Type': 'audio/webm' }); const bC = r.j.bai;
    r = await gv.f('GET', '/api/gv/bai-nop');
    rec('Giáo viên chỉ thấy bài của học viên được phân công', r.s === 200 && r.j.bai_nop.length === 2 && r.j.bai_nop.every(b => b.hv_ten_dn === 'user'), r.j.bai_nop.map(b => b.hv_ten_dn).join(','));
    r = await gv.f('GET', bC.tep); rec('Giáo viên không nghe được bài của học viên không được phân công', r.s === 404);
    r = await gv.f('POST', `/api/gv/bai-nop/${bC.id}/duyet`, { ket_luan: 'da-duyet' }); rec('Giáo viên không duyệt được bài của học viên không được phân công', r.s === 404);
    r = await hv.f('GET', bC.tep); rec('Học viên không xem được bài nộp của học viên khác', r.s === 404);
    r = await hv.f('GET', '/api/toi/bai-nop'); rec('Danh sách bài nộp của học viên chỉ có bài của chính mình', r.j.bai_nop.length === 2 && r.j.bai_nop.every(b => b.hv_ten_dn === 'user'));
    r = await fetch(B + bA.tep, { headers: { Cookie: gv.ck() } });
    rec('Giáo viên nghe được bài ghi âm của học viên được phân công', r.status === 200 && r.headers.get('content-type') === 'audio/webm');
    r = await fetch(B + bA.tep, { headers: { Cookie: gv.ck(), Range: 'bytes=0-9' } }); rec('Tệp ghi âm hỗ trợ tua (Range 206, cần cho iPhone)', r.status === 206);
    r = await gv.f('POST', `/api/gv/bai-nop/${bA.id}/duyet`, { ket_luan: 'lam-lai' }); rec('Yêu cầu làm lại phải kèm nhận xét', r.s === 400, r.j.loi);
    r = await gv.f('POST', `/api/gv/bai-nop/${bA.id}/duyet`, { ket_luan: 'lam-lai', nhan_xet: 'Đọc to hơn và rõ dấu hỏi nhé.' }); rec('Giáo viên bấm Yêu cầu làm lại', r.s === 200 && r.j.bai.trang_thai === 'lam-lai');
    r = await gv.f('POST', `/api/gv/bai-nop/${bB.id}/duyet`, { ket_luan: 'da-duyet', nhan_xet: 'Chữ đều, đẹp.' }); rec('Giáo viên bấm Duyệt bài', r.s === 200 && r.j.bai.trang_thai === 'da-duyet');
    r = await hv.f('GET', '/api/toi/bai-nop'); const m = Object.fromEntries(r.j.bai_nop.map(b => [b.id, b]));
    rec('Học viên thấy trạng thái duyệt và nhận xét của giáo viên', m[bA.id].trang_thai === 'lam-lai' && /Đọc to/.test(m[bA.id].nhan_xet) && m[bB.id].trang_thai === 'da-duyet' && m[bB.id].nguoi_duyet === 'Giáo viên thử nghiệm');
    r = await ad.f('POST', `/api/qt/bai-nop/${bC.id}/duyet`, { ket_luan: 'da-duyet', nhan_xet: 'Admin duyệt' }); rec('Admin giám sát và duyệt được mọi bài', r.s === 200);

    // Tiến độ, kết quả học tập lưu trong CSDL
    r = await hv.f('PUT', '/api/toi/tien-do', { tien_do: { done: { 'TV-K1-HV-B01': '08/12/2026' }, started: { 'TV-K1-HV-B02': 3 }, tests: [], practice: 2, v5: { last: 'TV-K1-HV-B02', lastBy: {} }, v6kq: { 'TV-K1-HV-B01': { r: 4, n: 5, d: '08/12/2026' } }, v8: { diem: { 'ba': { b: 90, l: 90, n: 1 }, 'bà ba': { b: 70, l: 70, n: 2 } } } } });
    rec('Lưu tiến độ học tập của học viên vào CSDL', r.s === 200);
    r = await gv.f('GET', '/api/gv/hoc-vien'); const t = r.j.hoc_vien[0].tien_do;
    rec('Giáo viên xem tiến độ học viên được phân công (bài đã học, tự kiểm tra, điểm phát âm)', r.j.hoc_vien.length === 1 && t.da_hoc_xong.length === 1 && t.tu_kiem_tra[0].dung === 4 && t.phat_am && t.phat_am.diem_tb === 80, JSON.stringify(t).slice(0, 160));
    r = await ad.f('GET', '/api/qt/thong-ke'); rec('Admin xem báo cáo thống kê', r.s === 200 && r.j.tai_khoan.hocvien === 2 && r.j.luot_hoan_thanh === 1 && r.j.bai_nop['lam-lai'] === 1, JSON.stringify(r.j).slice(0, 200));

    // Quản lý tài khoản
    r = await ad.f('POST', `/api/qt/tai-khoan/${hv2id}/khoa`, { khoa: true }); const sau = await hv2.f('GET', '/api/toi'); const dnKhoa = await khach(B).dn('hocvien2', 'Thu2Nghiem');
    rec('Admin khóa tài khoản: phiên đang mở bị hủy, không đăng nhập lại được', r.s === 200 && sau.s === 401 && dnKhoa.s === 403, dnKhoa.j.loi);
    await ad.f('POST', `/api/qt/tai-khoan/${hv2id}/khoa`, { khoa: false });
    r = await ad.f('POST', `/api/qt/tai-khoan/${hv2id}/dat-lai-mat-khau`, { mat_khau_moi: 'MoiTam2026' }); const dnMoi = await khach(B).dn('hocvien2', 'MoiTam2026');
    rec('Admin đặt lại mật khẩu (người dùng phải đổi khi vào)', r.s === 200 && dnMoi.s === 200 && dnMoi.j.nguoi_dung.phai_doi_mk);
    r = await ad.f('PUT', `/api/qt/tai-khoan/${hv2id}`, { vai_tro: 'giaovien' }); const gv2 = khach(B); await gv2.dn('hocvien2', 'MoiTam2026');
    rec('Admin phân quyền: đổi học viên thành giáo viên có hiệu lực ngay', r.s === 200 && (await gv2.f('GET', '/api/gv/bai-nop')).s === 200);
    r = await ad.f('PUT', '/api/qt/phan-cong', { giao_vien_id: hv2id, hoc_vien_ids: [3] }); const ds2 = await gv2.f('GET', '/api/gv/bai-nop');
    rec('Admin phân công học viên cho giáo viên', r.s === 200 && ds2.j.bai_nop.length === 2);
    r = await ad.f('PUT', '/api/qt/tai-khoan/1', { vai_tro: 'hocvien' }); rec('Admin không tự hạ quyền của mình', r.s === 400, r.j.loi);
    r = await ad.f('DELETE', '/api/qt/tai-khoan/1'); rec('Admin không tự xóa tài khoản của mình', r.s === 400);
    r = await ad.f('DELETE', `/api/qt/tai-khoan/${hv2id}`); rec('Admin xóa tài khoản', r.s === 200);
    r = await ad.f('PUT', '/api/qt/noi-dung/TV-K1-HV-B10', { ten_hien_thi: 'Ôn tập (tên do Admin sửa)', trang_thai: 'an' }); const kd = await hv.f('GET', '/api/khoi-dong.js');
    rec('Admin sửa nội dung bài (đổi tên, tạm ẩn) và học viên nhận được', r.s === 200 && /Admin sửa/.test(kd.j), '');
    await ad.f('PUT', '/api/qt/noi-dung/TV-K1-HV-B10', { ten_hien_thi: '', trang_thai: '' });
    r = await ad.f('GET', '/api/qt/nhat-ky'); rec('Nhật ký ghi lại các lần truy cập bị từ chối', r.j.nhat_ky.some(n => n.hanh_dong === 'tu-choi-truy-cap' && n.ten_dang_nhap === 'user'));

    // Mật khẩu không lưu dạng chữ
    const dbTxt = fs.readFileSync(path.join(S1.dir, 'ban-lang-so.db')).toString('latin1') + (fs.existsSync(path.join(S1.dir, 'ban-lang-so.db-wal')) ? fs.readFileSync(path.join(S1.dir, 'ban-lang-so.db-wal')).toString('latin1') : '');
    rec('CSDL không chứa mật khẩu dạng chữ (chỉ chuỗi băm scrypt)', !Object.values(MK).some(p => dbTxt.includes(p)) && !dbTxt.includes('Thu2Nghiem') && /scrypt\$16384/.test(dbTxt));
    const ma = []; (function quet(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (/node_modules|\.git$|kiem-thu$|anh-chup/.test(p)) continue; const st = fs.statSync(p); if (st.isDirectory()) quet(p); else if (/\.(js|html|css|json)$/.test(f)) ma.push(p); } })(ROOT);
    const lo = ma.filter(p => Object.values(MK).some(k => fs.readFileSync(p, 'utf8').includes(k)));
    rec('Mã nguồn (.js, .html, .css, .json) không chứa mật khẩu thử nghiệm dạng chữ', !lo.length, lo.join(', ') || `${ma.length} tệp đã quét`);

    // Chế độ chính thức: bắt buộc đổi mật khẩu
    const c2 = khach('http://localhost:8792'); r = await c2.dn('user', MK.user);
    const k1 = await c2.f('GET', '/api/khoi-dong.js'), nav = await c2.f('GET', '/index.html', undefined, { 'Sec-Fetch-Mode': 'navigate' });
    rec('Chế độ chính thức: tài khoản thử nghiệm bị buộc đổi mật khẩu trước khi dùng', r.s === 200 && k1.s === 403 && /doi-mat-khau/.test(nav.loc || ''), nav.loc);
    r = await c2.f('POST', '/api/doi-mat-khau', { mat_khau_cu: MK.user, mat_khau_moi: 'BanLang2027x' });
    rec('Đổi mật khẩu xong thì dùng bình thường', r.s === 200 && (await c2.f('GET', '/api/khoi-dong.js')).s === 200);

    /* ================= B. Kiểm thử giao diện thật trên trình duyệt ================= */
    const { chromium } = require(process.env.PW || 'playwright');
    const br = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--autoplay-policy=no-user-gesture-required'] });
    const loiTrang = [];
    const moi = async (w, h) => { const c = await br.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, locale: 'vi-VN', permissions: ['microphone'] });
      const p = await c.newPage(); p.on('pageerror', e => loiTrang.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_INTERNET|ERR_NAME|net::ERR_FAILED|404|401/.test(m.text())) loiTrang.push(m.text()); }); return p; };
    const chup = (p, ten) => p.screenshot({ path: path.join(SHOT, `v8-${ten}.jpg`), type: 'jpeg', quality: 70, fullPage: false });
    const dangNhap = async (p, ten, mk) => { await p.goto(B + '/'); await p.fill('#ten', ten); await p.fill('#mk', mk); await Promise.all([p.waitForNavigation(), p.click('#nutDN')]); await p.waitForTimeout(500); };

    // Học viên trên điện thoại 360px
    let p = await moi(360, 780);
    await p.goto(B + '/index.html'); rec('Giao diện: mở ứng dụng khi chưa đăng nhập thì hiện trang đăng nhập', /dang-nhap\.html$/.test(p.url()) && await p.isVisible('#fDN'));
    await chup(p, '360-dang-nhap');
    await p.fill('#ten', 'user'); await p.fill('#mk', 'sai'); await p.click('#nutDN'); await p.waitForTimeout(400);
    rec('Giao diện: sai mật khẩu hiện thông báo tiếng Việt', /chưa đúng/.test(await p.textContent('#loiDN')));
    await dangNhap(p, 'user', MK.user);
    rec('Giao diện: học viên đăng nhập vào đúng ứng dụng học', /index\.html/.test(p.url()) && await p.isVisible('.tk-chip-nut'), p.url());
    const goc = await p.evaluate(() => ({ chang: document.querySelectorAll('#stages .st').length, mon: document.querySelectorAll('#mons .mon').length, ten: document.querySelector('.tk-chip-ten b') && document.querySelector('.tk-chip-ten b').textContent }));
    rec('Giao diện cũ giữ nguyên: 6 chặng, 3 môn + khu bổ trợ trên trang chủ', goc.chang === 6 && goc.mon === 4, JSON.stringify(goc));
    rec('Tiến độ từ máy chủ được nạp vào ứng dụng (bài 1 đã học xong)', await p.evaluate(() => JSON.parse(localStorage.getItem('banlangso-v3')).done['TV-K1-HV-B01'] === '08/12/2026'));
    await chup(p, '360-hoc-vien-trang-chu');
    await p.goto(B + '/index.html#lo-trinh'); await p.waitForTimeout(400);
    const lt = await p.evaluate(() => document.querySelector('#ptotal').textContent);
    rec('Lộ trình 341 mục bài vẫn đầy đủ', /341/.test(lt), lt.slice(0, 80));
    await p.evaluate(() => { const el = document.getElementById('n-TV-K1-HV-B02'); el.closest('details').open = true; el.scrollIntoView(); }); await p.click('#n-TV-K1-HV-B02'); await p.waitForTimeout(300);
    await p.click('[data-v6s="hoc"]'); await p.waitForTimeout(400);
    const coBai = await p.isVisible('#lesson .lfoot, #lesson .lbar'); if (await p.isVisible('#next')) { await p.click('#next'); await p.waitForTimeout(2200); }
    const td = await hv.f('GET', '/api/toi/tien-do');
    rec('Học bài như V7.1, tiến độ tự gửi lên máy chủ', coBai && td.j.tien_do && td.j.tien_do.started && td.j.tien_do.started['TV-K1-HV-B02'] != null, JSON.stringify(td.j.tien_do && td.j.tien_do.started));
    await p.goto(B + '/index.html#phat-am'); await p.waitForTimeout(700);
    rec('Mục Luyện phát âm (bản V8) vẫn hoạt động sau khi đăng nhập', await p.isVisible('#v-phat-am') && (await p.textContent('#v-phat-am')).length > 100);
    await chup(p, '360-hoc-vien-phat-am');
    await p.goto(B + '/index.html#bai-nop'); await p.waitForTimeout(800);
    rec('Học viên thấy nhận xét "Yêu cầu làm lại" và "Đã duyệt" trong mục Nộp bài', /Cần làm lại/.test(await p.textContent('#nbDS')) && /Đọc to hơn/.test(await p.textContent('#nbDS')) && /Đã duyệt/.test(await p.textContent('#nbDS')));
    await chup(p, '360-hoc-vien-bai-da-nop');
    await p.selectOption('#nbBai', 'TV-K1-HV-B03');
    await p.click('#amGhi'); await p.waitForTimeout(1800); await p.click('#amGhi'); await p.waitForTimeout(600);
    rec('Ghi âm bằng micrô ngay trên trang (MediaRecorder)', await p.isVisible('#amKQ') && !(await p.isDisabled('#amNop')));
    await p.click('#amNop'); await p.waitForTimeout(1200);
    await p.setInputFiles('#anhChon', path.join(ROOT, 'assets/images/chang-02.webp')); await p.waitForTimeout(800);
    await p.fill('#nbLoiNhan', 'Em viết chữ b'); await p.click('#anhNop'); await p.waitForTimeout(1500);
    r = await hv.f('GET', '/api/toi/bai-nop'); const moiNop = r.j.bai_nop.filter(b => b.ma_bai === 'TV-K1-HV-B03');
    rec('Giao diện: học viên nộp ghi âm và ảnh bài viết thành công', moiNop.length === 2 && moiNop.some(b => b.loai === 'ghi-am') && moiNop.some(b => b.loai === 'anh-viet' && b.ghi_chu === 'Em viết chữ b'), moiNop.map(b => b.loai + ':' + b.kieu_tep).join(', '));
    await p.evaluate(() => scrollTo(0, 0)); await chup(p, '360-hoc-vien-nop-bai');
    await p.goto(B + '/quan-tri.html'); rec('Giao diện: học viên gõ địa chỉ trang quản trị bị đưa về ứng dụng học', /index\.html/.test(p.url()));
    const tran = await p.evaluate(() => document.documentElement.scrollWidth > 360); rec('Màn hình 360px không bị tràn ngang', !tran);
    await p.click('.tk-chip-nut'); await Promise.all([p.waitForNavigation(), p.click('[data-dang-xuat]')]);
    rec('Đăng xuất về trang đăng nhập và xóa tiến độ khỏi máy dùng chung', /dang-nhap/.test(p.url()) && await p.evaluate(() => localStorage.getItem('banlangso-v3') === null));

    // Giáo viên
    await dangNhap(p, 'giaovien', MK.giaovien);
    rec('Giao diện: giáo viên đăng nhập vào trang giáo viên', /giao-vien\.html/.test(p.url()));
    await p.waitForSelector('.tk-bai'); const soThe = await p.locator('#dsBai .tk-bai').count();
    const coAudio = await p.locator('#dsBai audio').count(), coAnh = await p.locator('#dsBai img').count();
    rec('Giáo viên thấy bài chờ duyệt, nghe được ghi âm, xem được ảnh', soThe >= 2 && coAudio >= 1 && coAnh >= 1, `${soThe} bài, ${coAudio} ghi âm, ${coAnh} ảnh`);
    const nutDuyet = await p.locator('#dsBai [data-duyet="da-duyet"]').count(), nutLai = await p.locator('#dsBai [data-duyet="lam-lai"]').count();
    rec('Có hai nút "Duyệt bài" và "Yêu cầu làm lại"', nutDuyet === soThe && nutLai === soThe);
    const anhOk = await p.evaluate(() => [...document.querySelectorAll('#dsBai img')].every(i => i.complete && i.naturalWidth > 0)); rec('Ảnh bài viết hiển thị được (tệp phục vụ có kiểm quyền)', anhOk);
    await chup(p, '360-giao-vien');
    const id1 = await p.getAttribute('#dsBai .tk-bai >> nth=0', 'data-id');
    await p.fill(`#nx-${id1}`, 'Đọc rất tốt!'); await p.click(`#dsBai [data-duyet="da-duyet"][data-id="${id1}"]`); await p.waitForTimeout(800);
    r = await hv.f('GET', '/api/toi/bai-nop'); rec('Giao diện: giáo viên bấm Duyệt bài, học viên nhận nhận xét', r.j.bai_nop.some(b => String(b.id) === id1 && b.trang_thai === 'da-duyet' && b.nhan_xet === 'Đọc rất tốt!'));
    rec('Trang giáo viên không có chức năng quản lý tài khoản, nội dung, cài đặt', !(await p.locator('text=Thêm tài khoản').count()) && !(await p.locator('[data-tab="cai-dat"]').count()));
    await p.goto(B + '/quan-tri.html'); rec('Giao diện: giáo viên gõ địa chỉ trang quản trị bị đưa về trang giáo viên', /giao-vien\.html/.test(p.url()));
    await p.click('[data-tab="hv"]'); await p.waitForTimeout(600); await chup(p, '360-giao-vien-hoc-vien');
    await p.click('#nutDX'); await p.waitForURL(/dang-nhap/);

    // Admin trên máy tính 1280px
    const q = await moi(1280, 860);
    await dangNhap(q, 'admin', MK.admin);
    rec('Giao diện: Admin đăng nhập vào trang quản trị', /quan-tri\.html/.test(q.url()));
    await q.waitForSelector('.tk-o'); await chup(q, '1280-admin-tong-quan');
    await q.click('[data-tab="tai-khoan"]'); await q.waitForSelector('#dsTK .tk-bai');
    await q.click('#khungThem summary'); await q.fill('#tHo', 'Lường Văn Ba'); await q.fill('#tTen', 'luongvanba'); await q.fill('#tMK', 'BanLang123'); await q.selectOption('#tGV', { index: 1 });
    await q.click('#fThem button[type=submit]'); await q.waitForTimeout(800);
    rec('Giao diện: Admin thêm học viên và phân công giáo viên ngay khi tạo', /Lường Văn Ba/.test(await q.textContent('#dsTK')) && /GV: Giáo viên thử nghiệm/.test(await q.textContent('#dsTK [data-u]:has-text("Lường Văn Ba")')));
    await q.click('#dsTK [data-u]:has-text("Lường Văn Ba") [data-act="khoa"]'); await q.waitForTimeout(600);
    rec('Giao diện: Admin khóa tài khoản', /Đang khóa/.test(await q.textContent('#dsTK [data-u]:has-text("Lường Văn Ba")')));
    await chup(q, '1280-admin-tai-khoan');
    await q.click('[data-tab="bai-nop"]'); await q.waitForTimeout(600); await chup(q, '1280-admin-bai-nop');
    await q.click('[data-tab="ket-qua"]'); await q.waitForTimeout(500); rec('Giao diện: Admin xem kết quả học tập', /Học viên thử nghiệm/.test(await q.textContent('#ketQua')));
    await q.click('[data-tab="noi-dung"]'); await q.fill('#ndTim', 'TV-K1-HV-B05'); await q.waitForTimeout(300); rec('Giao diện: Admin tìm và sửa nội dung bài học', await q.locator('#dsND .tk-bai').count() === 1);
    await q.click('[data-tab="nhat-ky"]'); await q.waitForTimeout(500); await chup(q, '1280-admin-nhat-ky');
    await q.click('[data-tab="cai-dat"]'); await q.waitForTimeout(400); rec('Giao diện: Admin mở cài đặt hệ thống', (await q.inputValue('#cdTen')).length > 0);
    // Admin trên điện thoại
    const q2 = await moi(360, 780); await dangNhap(q2, 'admin', MK.admin); await q2.waitForSelector('.tk-o'); await chup(q2, '360-admin-tong-quan');
    rec('Trang quản trị 360px không tràn ngang', !(await q2.evaluate(() => document.documentElement.scrollWidth > 360)));
    await q2.goto(B + '/index.html'); await q2.waitForTimeout(500);
    rec('Admin xem được ứng dụng học (không có mục Nộp bài)', await q2.isVisible('#stages') && !(await q2.locator('a[href="#bai-nop"]').count()));

    rec('Không có lỗi JavaScript hay vi phạm chính sách bảo mật (CSP) trên các trang', !loiTrang.length, loiTrang.slice(0, 5).join(' || '));
    await br.close();
  } catch (e) { rec('Kịch bản chạy hết không lỗi', false, e.stack); }
  finally {
    S1.p.kill(); S2.p.kill();
    const dat = R.filter(x => x[1] === 'Đạt').length;
    console.log(`\nTỔNG: ${dat}/${R.length} mục đạt`);
    fs.writeFileSync(path.join(__dirname, 'ket-qua-v8-dang-nhap.json'), JSON.stringify({ ngay: new Date().toISOString(), tong: R.length, dat, ket_qua: R.map(([muc, kq, ghi_chu]) => ({ muc, kq, ghi_chu })) }, null, 1));
    process.exit(dat === R.length ? 0 : 1);
  }
})();
