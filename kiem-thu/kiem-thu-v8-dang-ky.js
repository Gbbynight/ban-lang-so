// Kiểm thử tự động Bản Làng Số V8 – học viên tự đăng ký, chờ Admin duyệt (Node 22.13+, Playwright + Chromium).
// Tự chạy máy chủ tạm với CSDL riêng trong thư mục tạm, không đụng dữ liệu thật.
//   cổng 8794: máy chủ chính (TIN_PROXY=1 để giả lập nhiều máy đăng ký khác nhau qua X-Forwarded-For)
//   cổng 8795: thử nâng cấp CSDL cũ (bản trước chưa có cột chờ duyệt)
// Mật khẩu thử nghiệm KHÔNG ghi trong mã: truyền qua biến môi trường.
// Chạy: MK_ADMIN=... MK_GIAOVIEN=... MK_HOCVIEN=... [PW=/đường/dẫn/playwright] [SHOT=thư-mục-ảnh] node kiem-thu/kiem-thu-v8-dang-ky.js
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const ROOT = path.join(__dirname, '..');
const MK = { admin: process.env.MK_ADMIN, giaovien: process.env.MK_GIAOVIEN, user: process.env.MK_HOCVIEN };
if (!MK.admin || !MK.giaovien || !MK.user) { console.error('Cần đặt MK_ADMIN, MK_GIAOVIEN, MK_HOCVIEN (mật khẩu thử nghiệm, xem README).'); process.exit(2); }
const SHOT = process.env.SHOT || path.join(__dirname, 'anh-chup');
fs.mkdirSync(SHOT, { recursive: true });
const R = []; const rec = (n, ok, x = '') => { R.push([n, ok ? 'Đạt' : 'Không đạt', String(x)]); console.log(ok ? 'Đạt     ' : 'KHÔNG ĐẠT', '|', n, '|', String(x).slice(0, 220)); };
const MK_MOI = 'Lua2Mua' + 'Ban';   // mật khẩu cho tài khoản đăng ký thử (chỉ trong CSDL tạm)

function chayMayChu(port, env, dir) {
  dir = dir || fs.mkdtempSync(path.join(os.tmpdir(), 'bls-dk-'));
  const p = spawn(process.execPath, ['--no-warnings', path.join(ROOT, 'may-chu/server.js')], { env: Object.assign({}, process.env, { PORT: String(port), DU_LIEU: dir, MK_ADMIN: '', MK_GIAOVIEN: '', MK_HOCVIEN: '' }, env), stdio: ['ignore', 'pipe', 'pipe'] });
  let log = ''; p.stdout.on('data', d => { log += d; }); p.stderr.on('data', d => { log += d; });
  return new Promise((ok, hong) => { const t = setInterval(() => { if (/đang chạy/.test(log)) { clearInterval(t); ok({ p, dir, log: () => log }); } }, 100); setTimeout(() => { clearInterval(t); hong(new Error(log)); }, 8000); });
}
const dung = s => new Promise(ok => { s.p.on('exit', ok); s.p.kill(); });

function khach(base, ip) {
  let ck = '';
  const f = async (method, url, body) => {
    const headers = { 'X-BLS': '1' }; if (ck) headers.Cookie = ck; if (ip) headers['X-Forwarded-For'] = ip;
    let b; if (body !== undefined) { headers['Content-Type'] = 'application/json'; b = JSON.stringify(body); }
    const r = await fetch(base + url, { method, headers, body: b, redirect: 'manual' });
    const sc = r.headers.get('set-cookie'); if (sc) ck = sc.split(';')[0];
    let j = null; const t = await r.text(); try { j = JSON.parse(t); } catch (e) { j = t; }
    return { s: r.status, j };
  };
  return { f, dn: (ten, mk) => f('POST', '/api/dang-nhap', { ten_dang_nhap: ten, mat_khau: mk }), ck: () => ck };
}
const dk = (k, ten, extra = {}) => k.f('POST', '/api/dang-ky', Object.assign({ ho_ten: 'Học viên ' + ten, ten_dang_nhap: ten, mat_khau: MK_MOI, mat_khau_2: MK_MOI }, extra));

(async () => {
  /* TIN_PROXY=1 nay tự bật chế độ chính thức và chặn mật khẩu thử nghiệm công khai qua proxy (rà soát 10/12/2026),
     nên máy chủ này tạo 3 tài khoản bằng mật khẩu riêng (băm mới, không trùng chuỗi băm thử nghiệm) */
  const S = await chayMayChu(8794, { TIN_PROXY: '1', MK_ADMIN: MK.admin, MK_GIAOVIEN: MK.giaovien, MK_HOCVIEN: MK.user });
  const B = 'http://localhost:8794';
  let S2 = null;
  try {
    /* ================= A. Máy chủ (API) ================= */
    const ad = khach(B, '10.0.0.1'), m1 = khach(B, '10.0.1.1');
    let r = await ad.dn('admin', MK.admin); rec('Admin đăng nhập', r.s === 200);
    r = await m1.f('GET', '/api/dang-ky'); rec('Mặc định đang mở đăng ký (GET api/dang-ky không cần đăng nhập)', r.s === 200 && r.j.mo === true, JSON.stringify(r.j));
    r = await m1.f('POST', '/api/dang-ky', { ho_ten: 'A', ten_dang_nhap: 'hv.moi1', mat_khau: MK_MOI }); rec('Đăng ký hợp lệ được nhận (201)', r.s === 201, r.s);
    r = await fetch(B + '/api/dang-ky', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Forwarded-For': '10.0.9.9' }, body: JSON.stringify({ ho_ten: 'X', ten_dang_nhap: 'khong.xbls', mat_khau: MK_MOI }) });
    rec('Gửi đăng ký thiếu tiêu đề X-BLS (trang lạ gửi hộ) bị chặn', r.status === 403, r.status);
    r = await dk(m1, 'hv.moi1'); rec('Trùng tên đăng nhập bị từ chối (409), báo tiếng Việt', r.s === 409 && /đã có người dùng/.test(r.j.loi), r.j.loi);
    r = await dk(khach(B, '10.0.1.2'), 'user'); rec('Không đăng ký đè tên tài khoản có sẵn (user)', r.s === 409);
    r = await dk(khach(B, '10.0.1.2'), 'Có Dấu'); rec('Tên đăng nhập có dấu/cách bị từ chối', r.s === 400 && /không dấu/.test(r.j.loi), r.j.loi);
    r = await dk(khach(B, '10.0.1.2'), 'hv.yeu', { mat_khau: 'abc', mat_khau_2: 'abc' }); rec('Mật khẩu yếu bị từ chối', r.s === 400, r.j.loi);
    r = await dk(khach(B, '10.0.1.2'), 'hv.lech', { mat_khau_2: 'KhacNhau123' }); rec('Hai lần nhập mật khẩu lệch bị từ chối', r.s === 400 && /giống nhau/.test(r.j.loi), r.j.loi);
    r = await dk(khach(B, '10.0.1.2'), 'hv.trong', { ho_ten: '  ' }); rec('Thiếu họ tên bị từ chối', r.s === 400 && /họ và tên/.test(r.j.loi), r.j.loi);
    r = await dk(khach(B, '10.0.1.3'), 'hv.bay', { trang_web: 'http://spam.example' });
    let ds = (await ad.f('GET', '/api/qt/tai-khoan')).j.tai_khoan;
    rec('Ô bẫy máy tự điền: trả 201 nhưng không tạo tài khoản', r.s === 201 && !ds.some(u => u.ten_dang_nhap === 'hv.bay'));
    const u1 = ds.find(u => u.ten_dang_nhap === 'hv.moi1');
    rec('Tài khoản đăng ký là Học viên, đang chờ duyệt, đánh dấu tự đăng ký', u1 && u1.vai_tro === 'hocvien' && u1.cho_duyet === 1 && u1.tu_dang_ky === 1 && u1.phai_doi_mk === 0, JSON.stringify(u1));
    r = await dk(khach(B, '10.0.1.4'), 'hv.admin', { vai_tro: 'admin' }); ds = (await ad.f('GET', '/api/qt/tai-khoan')).j.tai_khoan;
    rec('Gửi kèm vai_tro=admin vẫn chỉ là Học viên (không tự nâng quyền)', ds.find(u => u.ten_dang_nhap === 'hv.admin').vai_tro === 'hocvien');
    const fs2 = require('node:sqlite'); const db = new fs2.DatabaseSync(path.join(S.dir, 'ban-lang-so.db'), { readOnly: true });
    const bam = db.prepare("SELECT mat_khau_bam FROM nguoi_dung WHERE ten_dang_nhap = 'hv.moi1'").get().mat_khau_bam; db.close();
    rec('Mật khẩu đăng ký được băm, không lưu dạng chữ thường', bam && !bam.includes(MK_MOI) && /scrypt/.test(bam), bam.slice(0, 12) + '…');

    r = await m1.dn('hv.moi1', MK_MOI); rec('Chưa duyệt: đăng nhập đúng mật khẩu vẫn bị chặn, báo chờ duyệt', r.s === 403 && r.j.cho_duyet === true && /chờ quản trị viên duyệt/.test(r.j.loi), r.j.loi);
    rec('Chưa duyệt: không được cấp phiên đăng nhập', !m1.ck());
    r = await m1.dn('hv.moi1', 'SaiMatKhau99'); rec('Chưa duyệt + sai mật khẩu: chỉ báo sai mật khẩu (không lộ trạng thái)', r.s === 401 && !r.j.cho_duyet);
    const t = (await ad.f('GET', '/api/qt/thong-ke')).j; rec('Thống kê có số đăng ký chờ duyệt', t.cho_duyet_dang_ky === 2, t.cho_duyet_dang_ky);

    const gv = khach(B, '10.0.0.2'); await gv.dn('giaovien', MK.giaovien);
    r = await gv.f('POST', `/api/qt/tai-khoan/${u1.id}/duyet`, {}); rec('Giáo viên không duyệt được đăng ký (chỉ Admin)', r.s === 403, r.s);
    const hv = khach(B, '10.0.0.3'); await hv.dn('user', MK.user);
    r = await hv.f('POST', `/api/qt/tai-khoan/${u1.id}/duyet`, {}); rec('Học viên không duyệt được đăng ký', r.s === 403, r.s);
    const idGV = ds.find(u => u.ten_dang_nhap === 'giaovien').id;
    r = await ad.f('POST', `/api/qt/tai-khoan/${u1.id}/duyet`, { giao_vien_id: idGV }); rec('Admin duyệt và giao giáo viên phụ trách', r.s === 200, JSON.stringify(r.j));
    r = await ad.f('POST', `/api/qt/tai-khoan/${u1.id}/duyet`, {}); rec('Duyệt lại tài khoản đã duyệt bị từ chối', r.s === 400);
    const k1 = khach(B, '10.0.1.1'); r = await k1.dn('hv.moi1', MK_MOI);
    rec('Sau khi duyệt: học viên đăng nhập được, vào ứng dụng học', r.s === 200 && r.j.chuyen_den === '/index.html' && !r.j.nguoi_dung.phai_doi_mk, r.j.chuyen_den);
    r = await gv.f('GET', '/api/gv/hoc-vien'); rec('Giáo viên phụ trách thấy học viên mới trong lớp mình', r.s === 200 && JSON.stringify(r.j).includes('hv.moi1'));
    const u2 = ds.find(u => u.ten_dang_nhap === 'hv.admin');
    r = await ad.f('DELETE', `/api/qt/tai-khoan/${u2.id}`); ds = (await ad.f('GET', '/api/qt/tai-khoan')).j.tai_khoan;
    rec('Admin từ chối đăng ký (xóa tài khoản chờ duyệt)', r.s === 200 && !ds.some(u => u.ten_dang_nhap === 'hv.admin'));
    const nk = (await ad.f('GET', '/api/qt/nhat-ky')).j.nhat_ky.map(n => n.hanh_dong);
    rec('Nhật ký ghi đăng ký, đăng nhập khi chờ duyệt, duyệt, từ chối', ['dang-ky', 'dang-nhap-cho-duyet', 'duyet-dang-ky', 'tu-choi-dang-ky'].every(h => nk.includes(h)));

    /* Chống đăng ký ồ ạt: mỗi máy tối đa 3 lần trong 10 phút */
    const may = khach(B, '10.0.2.1'); const kq = [];
    for (let i = 1; i <= 4; i++) kq.push((await dk(may, 'hv.loat' + i)).s);
    rec('Một máy đăng ký quá 3 lần trong 10 phút thì bị tạm chặn (429)', kq.join(',') === '201,201,201,429', kq.join(','));
    r = await dk(khach(B, '10.0.2.2'), 'hv.mayKhac'.toLowerCase()); rec('Máy khác vẫn đăng ký được bình thường', r.s === 201);
    r = await dk(khach(B, '1.2.3.4, 10.0.2.1'), 'hv.gia.ip'); rec('Tự ghi thêm địa chỉ giả vào X-Forwarded-For không lách được giới hạn', r.s === 429, r.s);

    /* Tắt đăng ký trong Cài đặt */
    r = await gv.f('PUT', '/api/qt/cai-dat', { cho_phep_dang_ky: false }); rec('Giáo viên không đổi được cài đặt đăng ký', r.s === 403);
    r = await ad.f('PUT', '/api/qt/cai-dat', { cho_phep_dang_ky: false }); rec('Admin tắt đăng ký', r.s === 200);
    r = await m1.f('GET', '/api/dang-ky'); rec('Đã tắt: GET api/dang-ky báo đóng', r.j.mo === false);
    r = await dk(khach(B, '10.0.3.1'), 'hv.khitat'); rec('Đã tắt: gửi đăng ký bị từ chối (403), báo tiếng Việt', r.s === 403 && /chưa nhận đăng ký/.test(r.j.loi), r.j.loi);
    r = await ad.f('PUT', '/api/qt/cai-dat', { cho_phep_dang_ky: true }); rec('Admin mở lại đăng ký', r.s === 200 && (await m1.f('GET', '/api/dang-ky')).j.mo === true);

    /* ================= B. Giao diện ================= */
    const { chromium } = require(process.env.PW || 'playwright');
    const br = await chromium.launch();
    const loiTrang = [];
    const moi = async (w, h) => { const c = await br.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, locale: 'vi-VN' });
      const p = await c.newPage(); p.on('pageerror', e => loiTrang.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_INTERNET|ERR_NAME|net::ERR_FAILED|40[0-9]|429/.test(m.text())) loiTrang.push(m.text()); }); return p; };

    const p = await moi(390, 844);
    await p.goto(B + '/dang-nhap.html'); await p.waitForSelector('#moDK:not([hidden])', { timeout: 5000 }).catch(() => {});
    rec('Trang đăng nhập có nút "Đăng ký học viên" khi đang mở đăng ký', await p.isVisible('#nutMoDK'));
    await p.click('#nutMoDK'); await p.waitForSelector('#khungDK:not([hidden])');
    rec('Bấm Đăng ký: hiện biểu mẫu, ẩn khung đăng nhập', await p.isVisible('#fDK') && !(await p.isVisible('#fDN')));
    rec('Ô bẫy không hiện cho người dùng', !(await p.isVisible('#dkWeb')) || (await p.evaluate(() => document.getElementById('dkWeb').getBoundingClientRect().left < 0)));
    rec('Trang đăng ký 390px không tràn ngang', !(await p.evaluate(() => document.documentElement.scrollWidth > 390)), await p.evaluate(() => document.documentElement.scrollWidth));
    await p.screenshot({ path: path.join(SHOT, 'dk-01-bieu-mau-390.png'), fullPage: true });
    await p.fill('#dkHo', 'Hoàng Thị Mai'); await p.fill('#dkTen', 'Hoang.Mai'); await p.fill('#dkMk', MK_MOI); await p.fill('#dkMk2', MK_MOI + 'x');
    rec('Tên đăng nhập gõ hoa tự đổi thành chữ thường', (await p.inputValue('#dkTen')) === 'hoang.mai');
    await p.click('#nutDK'); await p.waitForTimeout(200);
    rec('Nhập lại mật khẩu lệch: báo lỗi ngay trên trang', /giống nhau/.test(await p.textContent('#loiDK')));
    await p.fill('#dkMk2', MK_MOI); await p.fill('#dkGhiChu', 'Bản Nà Cạn');
    await p.click('#nutDK'); await p.waitForSelector('#khungDKXong:not([hidden])', { timeout: 5000 }).catch(() => {});
    rec('Gửi đăng ký: hiện "Đã gửi đăng ký", chờ quản trị viên duyệt', await p.isVisible('#khungDKXong') && (await p.textContent('#dkTenXong')) === 'hoang.mai');
    await p.screenshot({ path: path.join(SHOT, 'dk-02-da-gui-390.png'), fullPage: true });
    await p.click('#nutXongDN'); await p.waitForSelector('#khungDN:not([hidden])');
    rec('Về trang đăng nhập: điền sẵn tên vừa đăng ký', (await p.inputValue('#ten')) === 'hoang.mai');
    await p.fill('#mk', MK_MOI); await p.click('#nutDN'); await p.waitForTimeout(500);
    rec('Đăng nhập khi chưa duyệt: báo đang chờ duyệt, vẫn ở trang đăng nhập', /chờ quản trị viên duyệt/.test(await p.textContent('#loiDN')) && /dang-nhap/.test(p.url()), await p.textContent('#loiDN'));
    await p.screenshot({ path: path.join(SHOT, 'dk-03-cho-duyet-390.png'), fullPage: true });

    /* Admin duyệt trên giao diện */
    const q = await moi(1280, 900);
    await q.goto(B + '/dang-nhap.html'); await q.fill('#ten', 'admin'); await q.fill('#mk', MK.admin); await q.click('#nutDN');
    await q.waitForURL(/quan-tri/); await q.waitForSelector('#tongQuan .tk-o');
    rec('Tổng quan: có thông báo và ô đếm đăng ký chờ duyệt', /chờ duyệt/.test(await q.textContent('#tongQuan')) && (await q.textContent('#demDK')).trim() !== '', await q.textContent('#demDK'));
    await q.click('#nutXemDK'); await q.waitForSelector('#dsTK .tk-cho-dk');
    rec('Bấm "Xem và duyệt": mở Tài khoản, lọc Chờ duyệt', (await q.$eval('[data-vt="cho-duyet"]', b => b.classList.contains('on'))) && (await q.$$('#dsTK .tk-bai')).length === (await q.$$('#dsTK .tk-cho-dk')).length);
    const the = q.locator('#dsTK .tk-cho-dk', { hasText: 'hoang.mai' });
    rec('Thẻ chờ duyệt hiện họ tên, ghi chú, nhãn "Chờ duyệt (tự đăng ký)"', /Hoàng Thị Mai/.test(await the.textContent()) && /Bản Nà Cạn/.test(await the.textContent()) && /Chờ duyệt \(tự đăng ký\)/.test(await the.textContent()));
    await q.screenshot({ path: path.join(SHOT, 'dk-04-admin-cho-duyet.png'), fullPage: false });
    await the.locator('select').selectOption({ label: await the.locator('select option').nth(1).textContent() });
    await the.locator('[data-act="duyet"]').click(); await q.waitForTimeout(600);
    rec('Bấm Duyệt: thẻ biến khỏi danh sách chờ', !(await q.locator('#dsTK .tk-cho-dk', { hasText: 'hoang.mai' }).count()));
    /* Từ chối: phải bấm 2 lần */
    const the2 = q.locator('#dsTK .tk-cho-dk').first(); const ten2 = (await the2.locator('header .tk-mut').first().textContent()).replace(/[()]/g, '');
    await the2.locator('[data-act="tuchoi"]').click(); await q.waitForTimeout(200);
    rec('Từ chối bấm lần 1 chỉ hỏi xác nhận', /Bấm lần nữa/.test(await the2.locator('[data-act="tuchoi"]').textContent()));
    await the2.locator('[data-act="tuchoi"]').click(); await q.waitForTimeout(600);
    rec('Từ chối bấm lần 2: xóa đăng ký', !(await q.locator('#dsTK .tk-bai', { hasText: ten2 }).count()), ten2);
    await q.click('[data-vt=""]'); await q.waitForTimeout(300);
    rec('Danh sách Tất cả: tài khoản đã duyệt ghi "tự đăng ký" và GV phụ trách', /tự đăng ký/.test(await q.locator('#dsTK .tk-bai', { hasText: 'hoang.mai' }).textContent()) && /GV: Giáo viên|GV: (?!chưa)/.test(await q.locator('#dsTK .tk-bai', { hasText: 'hoang.mai' }).textContent()), await q.locator('#dsTK .tk-bai', { hasText: 'hoang.mai' }).textContent());

    /* Học viên đăng nhập sau khi được duyệt */
    await p.fill('#mk', MK_MOI); await p.click('#nutDN'); await p.waitForURL(/index\.html/, { timeout: 6000 }).catch(() => {});
    rec('Sau khi Admin duyệt: học viên đăng nhập vào ứng dụng học', /index\.html/.test(p.url()), p.url());

    /* Cài đặt: tắt đăng ký trên giao diện */
    await q.click('[data-tab="cai-dat"]'); await q.waitForTimeout(400);
    rec('Cài đặt có ô "Cho phép học viên tự đăng ký" đang bật', await q.isChecked('#cdDK'));
    await q.uncheck('#cdDK'); await q.click('#fCD button[type=submit]'); await q.waitForTimeout(500);
    const p2 = await moi(390, 844); await p2.goto(B + '/dang-nhap.html'); await p2.waitForTimeout(600);
    rec('Đã tắt: trang đăng nhập không hiện nút Đăng ký', !(await p2.isVisible('#nutMoDK')));
    await p2.goto(B + '/dang-nhap.html?dang-ky=1'); await p2.waitForTimeout(600);
    rec('Đã tắt: mở thẳng ?dang-ky=1 chỉ báo chưa nhận đăng ký', !(await p2.isVisible('#fDK')) && /chưa nhận đăng ký/.test(await p2.textContent('#loiDN')));
    await q.check('#cdDK'); await q.click('#fCD button[type=submit]'); await q.waitForTimeout(500);
    await p2.goto(B + '/dang-nhap.html?dang-ky=1'); await p2.waitForSelector('#khungDK:not([hidden])', { timeout: 4000 }).catch(() => {});
    rec('Bật lại: ?dang-ky=1 mở thẳng biểu mẫu đăng ký (gửi đường link cho học viên)', await p2.isVisible('#fDK'));
    const q2 = await moi(360, 780); await q2.context().addCookies((await q.context().cookies()));
    await q2.goto(B + '/quan-tri.html#tai-khoan'); await q2.waitForTimeout(800);
    rec('Trang quản trị (Tài khoản) 360px không tràn ngang', !(await q2.evaluate(() => document.documentElement.scrollWidth > 360)));
    rec('Không có lỗi JavaScript trên các trang', loiTrang.length === 0, loiTrang.join(' | '));
    await br.close();

    /* ================= C. Nâng cấp CSDL cũ (bản trước chưa có đăng ký) ================= */
    const S0 = await chayMayChu(8795, {}); await dung(S0);
    const { DatabaseSync } = require('node:sqlite'); const cu = new DatabaseSync(path.join(S0.dir, 'ban-lang-so.db'));
    cu.exec('ALTER TABLE nguoi_dung DROP COLUMN cho_duyet; ALTER TABLE nguoi_dung DROP COLUMN tu_dang_ky;');
    cu.prepare("DELETE FROM cai_dat WHERE khoa = 'cho_phep_dang_ky'").run(); cu.close();
    S2 = await chayMayChu(8795, {}, S0.dir);
    const c2 = new DatabaseSync(path.join(S0.dir, 'ban-lang-so.db'), { readOnly: true });
    const cot = c2.prepare('PRAGMA table_info(nguoi_dung)').all().map(c => c.name); const sl = c2.prepare('SELECT COUNT(*) AS n FROM nguoi_dung').get().n;
    const cho = c2.prepare('SELECT COUNT(*) AS n FROM nguoi_dung WHERE cho_duyet = 1').get().n; c2.close();
    rec('CSDL cũ tự thêm cột chờ duyệt khi khởi động, giữ nguyên 3 tài khoản cũ', cot.includes('cho_duyet') && cot.includes('tu_dang_ky') && sl === 3 && cho === 0, `cột ${cot.length}, ${sl} tài khoản, ${cho} chờ duyệt`);
    const k = khach('http://localhost:8795'); r = await k.dn('user', MK.user);
    rec('Sau nâng cấp: tài khoản cũ vẫn đăng nhập bình thường', r.s === 200);
    r = await k.f('GET', '/api/dang-ky'); rec('Sau nâng cấp: đăng ký mặc định bật', r.j.mo === true);
  } catch (e) { rec('Lỗi khi chạy kiểm thử', false, e.stack); }
  finally {
    S.p.kill(); if (S2) S2.p.kill();
    const dat = R.filter(x => x[1] === 'Đạt').length;
    console.log(`\nTỔNG: ${dat}/${R.length} đạt`);
    fs.writeFileSync(path.join(__dirname, 'ket-qua-v8-dang-ky.json'), JSON.stringify({ ngay: new Date().toISOString(), tong: R.length, dat, ket_qua: R.map(([muc, kq, ghi_chu]) => ({ muc, kq, ghi_chu })) }, null, 1));
    process.exit(dat === R.length ? 0 : 1);
  }
})();
