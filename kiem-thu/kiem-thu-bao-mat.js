// Kiểm thử các bản sửa trong đợt rà soát bảo mật 10/12/2026 (chỉ gọi API, không cần trình duyệt).
// Tự chạy máy chủ tạm (CSDL trong thư mục tạm, không đụng dữ liệu thật).
// Chạy: MK_ADMIN=... MK_GIAOVIEN=... MK_HOCVIEN=... node kiem-thu/kiem-thu-bao-mat.js   (3 mật khẩu thử nghiệm, xem README)
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const ROOT = path.join(__dirname, '..');
const MK = { admin: process.env.MK_ADMIN, giaovien: process.env.MK_GIAOVIEN, user: process.env.MK_HOCVIEN };
if (!MK.admin || !MK.giaovien || !MK.user) { console.error('Cần đặt MK_ADMIN, MK_GIAOVIEN, MK_HOCVIEN (mật khẩu thử nghiệm, xem README).'); process.exit(2); }
const R = []; const rec = (n, ok, x = '') => { R.push([n, ok ? 'Đạt' : 'Không đạt', String(x)]); console.log(ok ? 'Đạt     ' : 'KHÔNG ĐẠT', '|', n, '|', String(x).slice(0, 200)); };

function chayMayChu(port, env) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'bls-bm-'));
  const p = spawn(process.execPath, ['--no-warnings', path.join(ROOT, 'may-chu/server.js')],
    { env: Object.assign({}, process.env, { PORT: String(port), DU_LIEU: dir, MK_ADMIN: '', MK_GIAOVIEN: '', MK_HOCVIEN: '' }, env), stdio: ['ignore', 'pipe', 'pipe'] });
  let log = ''; p.stdout.on('data', d => { log += d; }); p.stderr.on('data', d => { log += d; });
  return new Promise((ok, hong) => { const t = setInterval(() => { if (/đang chạy/.test(log)) { clearInterval(t); ok({ p, dir, log: () => log }); } }, 100); setTimeout(() => { clearInterval(t); hong(new Error(log)); }, 8000); });
}
function khach(base, h0 = {}) {
  let ck = '';
  const f = async (method, url, body, h = {}) => {
    const headers = Object.assign({ 'X-BLS': '1' }, h0, h); if (ck) headers.Cookie = ck;
    let b = body; if (body !== undefined && !(body instanceof Buffer)) { headers['Content-Type'] = 'application/json'; b = JSON.stringify(body); }
    const r = await fetch(base + url, { method, headers, body: b, redirect: 'manual' });
    const sc = r.headers.get('set-cookie'); if (sc) ck = sc.split(';')[0];
    let j = null; const t = await r.text(); try { j = JSON.parse(t); } catch (e) { j = t; }
    return { s: r.status, j, h: r.headers };
  };
  return { f, dn: (ten, mk) => f('POST', '/api/dang-nhap', { ten_dang_nhap: ten, mat_khau: mk }) };
}
const MA_BAI = (() => { const w = {}; require('vm').runInNewContext(fs.readFileSync(path.join(ROOT, 'js/lo-trinh.js'), 'utf8'), { window: w }); return w.BLS_LO_TRINH.lessons[0].ma_bai; })();
const WEBM = Buffer.concat([Buffer.from([0x1A, 0x45, 0xDF, 0xA3]), Buffer.alloc(400, 7)]);

(async () => {
  /* Máy chủ giống khi chạy DUA-LEN-MANG trên CSDL cũ còn mật khẩu thử nghiệm: TIN_PROXY=1 */
  const S = await chayMayChu(8796, { TIN_PROXY: '1' });
  const B = 'http://127.0.0.1:8796';
  try {
    rec('Khởi động cảnh báo tài khoản còn mật khẩu thử nghiệm công khai', /CẢNH BÁO: admin, giaovien, user/.test(S.log()), '');
    rec('TIN_PROXY=1 tự bật chế độ chính thức', /CHÍNH THỨC/.test(S.log()));
    let r = await khach(B, { 'X-Forwarded-For': '203.0.113.5' }).dn('admin', MK.admin);
    rec('Qua mạng (Cloudflare): KHÔNG đăng nhập được bằng mật khẩu thử nghiệm công khai', r.s === 403 && /thử nghiệm công khai/.test(r.j.loi), r.j.loi);
    r = await khach(B, { 'CF-Connecting-IP': '203.0.113.6' }).dn('giaovien', MK.giaovien);
    rec('Có tiêu đề CF-Connecting-IP cũng bị chặn', r.s === 403);
    const ad = khach(B);
    r = await ad.dn('admin', MK.admin);
    rec('Trên chính máy chủ (localhost) vẫn đăng nhập được để đổi mật khẩu', r.s === 200, r.s);
    r = await ad.f('GET', '/api/qt/thong-ke');
    rec('Chưa đổi mật khẩu thì chưa dùng được chức năng nào (403 phải đổi mật khẩu)', r.s === 403 && r.j.phai_doi_mk === true, r.s);
    r = await ad.f('POST', '/api/doi-mat-khau', { mat_khau_cu: MK.admin, mat_khau_moi: MK.giaovien });
    rec('Không cho đổi sang một mật khẩu thử nghiệm công khai khác', r.s === 400 && /công khai/.test(r.j.loi), r.j.loi);
    const MK_AD = 'Quan' + 'Tri' + '7x9k2';
    r = await ad.f('POST', '/api/doi-mat-khau', { mat_khau_cu: MK.admin, mat_khau_moi: MK_AD });
    rec('Đổi sang mật khẩu riêng thành công', r.s === 200, r.s);
    r = await khach(B, { 'X-Forwarded-For': '203.0.113.5' }).dn('admin', MK_AD);
    rec('Sau khi đổi, đăng nhập qua mạng bình thường', r.s === 200, r.s);
    r = await ad.dn('admin', MK_AD);

    /* đặt lại mật khẩu cho học viên để dùng tiếp */
    const ds = (await ad.f('GET', '/api/qt/tai-khoan')).j.tai_khoan, idHV = ds.find(u => u.ten_dang_nhap === 'user').id;
    r = await ad.f('POST', `/api/qt/tai-khoan/${idHV}/dat-lai-mat-khau`, { mat_khau_moi: MK.user });
    rec('Admin không đặt lại được mật khẩu bằng mật khẩu thử nghiệm công khai', r.s === 400, r.j.loi);
    r = await ad.f('POST', '/api/qt/tai-khoan', { ten_dang_nhap: 'gv.moi', ho_ten: 'GV mới', vai_tro: 'giaovien', mat_khau: MK.giaovien });
    rec('Admin không tạo được tài khoản mới với mật khẩu thử nghiệm công khai', r.s === 400, r.j.loi);
    const MK_TAM = 'Tam' + 'Thoi' + '4821', MK_HV = 'Hoc' + 'Vien' + '5531';
    await ad.f('POST', `/api/qt/tai-khoan/${idHV}/dat-lai-mat-khau`, { mat_khau_moi: MK_TAM });
    const hv = khach(B, { 'X-Forwarded-For': '198.51.100.7' });
    await hv.dn('user', MK_TAM);
    for (let i = 0; i < 5; i++) r = await hv.f('POST', '/api/doi-mat-khau', { mat_khau_cu: 'sai' + i + 'abcdef', mat_khau_moi: MK_HV });
    r = await hv.f('POST', '/api/doi-mat-khau', { mat_khau_cu: MK_TAM, mat_khau_moi: MK_HV });
    rec('Đổi mật khẩu: sai mật khẩu hiện tại 5 lần thì tạm khóa (chống dò bằng phiên bị đánh cắp)', r.s === 429, r.j.loi);

    /* dò nhiều tên đăng nhập từ cùng một máy */
    const do_ = khach(B, { 'X-Forwarded-For': '192.0.2.44' });
    for (let i = 0; i < 20; i++) await do_.dn('ten' + i, 'abc12345x');
    r = await do_.dn('ten-khac', 'abc12345x');
    rec('Một máy thử sai 20 lần với nhiều tên khác nhau thì bị chặn 10 phút', r.s === 429, r.j.loi);
    r = await khach(B, { 'X-Forwarded-For': '192.0.2.45' }).dn('ten-khac', 'abc12345x');
    rec('Máy khác không bị ảnh hưởng', r.s === 401, r.s);

    /* tiêu đề bảo mật, chống trang khác đọc API */
    r = await ad.f('GET', '/api/toi', undefined, { 'X-Forwarded-Proto': 'https', 'X-Forwarded-For': '203.0.113.5' });
    rec('Có HSTS khi chạy HTTPS qua Cloudflare', /max-age=/.test(r.h.get('strict-transport-security') || ''), r.h.get('strict-transport-security'));
    rec('Có COOP và CORP same-origin', r.h.get('cross-origin-opener-policy') === 'same-origin' && r.h.get('cross-origin-resource-policy') === 'same-origin');
    r = await ad.f('GET', '/api/khoi-dong.js', undefined, { 'Sec-Fetch-Site': 'cross-site' });
    rec('Trang web khác nhúng api/khoi-dong.js (dữ liệu học viên) bị chặn', r.s === 403, r.s);
    r = await ad.f('GET', '/api/khoi-dong.js', undefined, { 'Sec-Fetch-Site': 'same-origin' });
    rec('Chính ứng dụng vẫn nạp được api/khoi-dong.js', r.s === 200, r.s);
    r = await ad.f('PUT', '/api/qt/noi-dung/' + MA_BAI, { ten_hien_thi: '', trang_thai: 'duyet', ghi_chu: 'GHI-CHU-NOI-BO-XYZ' });
    const okPut = r.s === 200; r = await ad.f('GET', '/api/khoi-dong.js');
    rec('Ghi chú nội bộ của Admin về bài học không gửi xuống máy học viên', okPut && /trang_thai":"duyet/.test(r.j) && !/GHI-CHU-NOI-BO-XYZ/.test(r.j), '');
    r = await ad.f('GET', '/assets/audio/chung/dung-roi.mp3');
    rec('Học liệu gửi kèm Cache-Control private (Cloudflare không lưu lại cho người chưa đăng nhập)', /^private/.test(r.h.get('cache-control') || ''), r.h.get('cache-control'));
    r = await khach(B).f('GET', '/assets/audio/chung/dung-roi.mp3');
    rec('Chưa đăng nhập vẫn không tải được học liệu', r.s === 401, r.s);

    /* giới hạn nộp bài */
    r = await ad.f('POST', '/api/qt/tai-khoan', { ten_dang_nhap: 'hv.nop', ho_ten: 'HV nộp bài', vai_tro: 'hocvien', mat_khau: MK_HV, phai_doi_mk: false });
    const hv2 = khach(B); r = await hv2.dn('hv.nop', MK_HV);
    let okNop = 0, cuoi;
    for (let i = 0; i < 21; i++) { cuoi = await hv2.f('POST', '/api/toi/bai-nop?ma_bai=' + MA_BAI + '&loai=ghi-am', WEBM, { 'Content-Type': 'application/octet-stream' }); if (cuoi.s === 201) okNop++; }
    rec('Mỗi học viên tối đa 20 bài nộp mỗi giờ (chống làm đầy ổ đĩa)', okNop === 20 && cuoi.s === 429, `${okNop} bài nhận, lần 21: ${cuoi.s}`);
    r = await hv2.f('GET', '/api/toi/bai-nop'); const id = r.j.bai_nop[0].id;
    const tep = await hv2.f('GET', '/api/tep/' + id);
    rec('Tệp bài nộp gửi kèm CSP sandbox (không chạy được như trang web)', /sandbox/.test(tep.h.get('content-security-policy') || ''), tep.h.get('content-security-policy'));
  } catch (e) { rec('Lỗi khi chạy kiểm thử', false, e.stack); }
  finally { S.p.kill(); }
  const dat = R.filter(x => x[1] === 'Đạt').length;
  console.log(`\nTỔNG: ${dat}/${R.length} mục đạt`);
  fs.writeFileSync(path.join(__dirname, 'ket-qua-bao-mat.json'), JSON.stringify({ ngay: new Date().toISOString(), dat, tong: R.length, muc: R }, null, 1));
  process.exit(dat === R.length ? 0 : 1);
})();
