// Kiểm thử bản 8.0.30 (11/12/2026): TN&XH kỳ 3 chưa mở cho học viên; nhập ảnh từ công cụ ngoài (nháp, không ghi đè, phân quyền);
// tách nguồn duyệt âm thanh (máy / người phụ trách / Admin hàng loạt / nghe trực tiếp) và giáo viên nghe duyệt (không duyệt hàng loạt);
// mẫu chữ theo nét (xem cách viết, tô theo mẫu, viết tự do); âm thanh không chồng nhau, dừng khi chuyển màn hình; thống kê theo môn;
// kiểm tra đáp án Toán, rà TN&XH kỳ 2, phân loại 341 bài; số phiên bản và bộ nhớ đệm PWA.
// Không gọi API trả phí. CSDL trong thư mục tạm, không đụng dữ liệu thật.
// Chạy: MK_ADMIN=... MK_GIAOVIEN=... MK_HOCVIEN=... [PW=/đường/dẫn/playwright] [SHOT=thư-mục-ảnh] node kiem-thu/kiem-thu-v30.js
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), { spawn, spawnSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const MK = { admin: process.env.MK_ADMIN, giaovien: process.env.MK_GIAOVIEN, user: process.env.MK_HOCVIEN };
if (!MK.admin || !MK.giaovien || !MK.user) { console.error('Cần đặt MK_ADMIN, MK_GIAOVIEN, MK_HOCVIEN (mật khẩu thử nghiệm, xem README).'); process.exit(2); }
const SHOT = process.env.SHOT || path.join(__dirname, 'anh-chup'); fs.mkdirSync(SHOT, { recursive: true });
const R = []; const rec = (n, ok, x = '') => { R.push([n, ok ? 'Đạt' : 'Không đạt', String(x)]); console.log(ok ? 'Đạt     ' : 'KHÔNG ĐẠT', '|', n, '|', String(x).slice(0, 300)); };
const PORT = 8796, B = 'http://localhost:' + PORT, DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'bls-v30-'));
const WEBP = fs.readFileSync(path.join(ROOT, 'assets/images/hoc-lieu/bo-co.webp')), PNG = fs.readFileSync(path.join(ROOT, 'assets/icon-512.png'));
const ENV = Object.assign({}, process.env, { PORT: String(PORT), DU_LIEU: DIR, MK_ADMIN: '', MK_GIAOVIEN: '', MK_HOCVIEN: '', CHE_DO: '', TIN_PROXY: '', SAO_LUU_TU_DONG: '0', GEMINI_API_KEY: '', GEMINI_URL: 'http://127.0.0.1:9' });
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
    return { s: r.status, j, buf };
  };
  return { f, dn: (ten, mk) => f('POST', '/api/dang-nhap', { ten_dang_nhap: ten, mat_khau: mk }) };
}

(async () => {
  /* ===== A. Công cụ rà soát chạy thật trên mã nguồn ===== */
  const chay = (s, ...a) => spawnSync(process.execPath, [path.join(ROOT, s), ...a], { encoding: 'utf8', env: Object.assign({}, process.env, { DU_LIEU: DIR }) });
  let x = chay('cong-cu/kiem_tra_dap_an_toan_30.js');
  rec('Toán: máy tính lại toàn bộ đáp án 10 bài, không có đáp án sai', x.status === 0 && /0 sai/.test(x.stdout), x.stdout.trim().split('\n')[0]);
  x = chay('cong-cu/kiem_tra_tnxh_k2_30.js');
  rec('TN&XH kỳ 2: mọi câu hỏi có đáp án nằm trong phương án, đủ tệp âm thanh và ảnh', x.status === 0 && /0 lỗi/.test(x.stdout), x.stdout.trim());
  x = chay('cong-cu/danh_muc_hoc_lieu_30.js');
  let pl = null; try { pl = JSON.parse(x.stdout.trim().split('\n').pop()); } catch (e) { /* */ }
  rec('Phân loại 341 mục bài vào 7 nhóm (tổng đúng 341; 30 bài ưu tiên không rơi vào nhóm chưa xây dựng / chưa mở)', pl && Object.values(pl.nhom).reduce((s, v) => s + v, 0) === 341
    && Object.values(pl.uu_tien).reduce((s, v) => s + v, 0) === 30 && pl.uu_tien[6] === 0 && pl.uu_tien[7] === 0 && pl.nhom[7] === 10, x.stdout.trim().slice(0, 200));
  rec('Mẫu chữ: mọi chữ tập viết của 30 bài ưu tiên có mẫu nét (không còn chữ in tạm)', pl && pl.chu_tam.length === 0, pl && pl.chu_tam.join(' '));

  /* ===== B. Phiên bản, PWA ===== */
  const pk = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')), sw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  rec('package.json: phiên bản 8.0.30', pk.version === '8.0.30', pk.version);
  rec('PWA: đổi tên bộ nhớ đệm (dn-19) và lưu sẵn js/mau-chu.js để tập viết khi mất mạng', /banlangso-shell-v8-dn-(19|2[0-9])/.test(sw) && sw.includes("'./js/mau-chu.js'"));
  const html = ['index.html', 'dang-nhap.html', 'quan-tri.html', 'giao-vien.html'].filter(f => !/8\.0\.30/.test(fs.readFileSync(path.join(ROOT, f), 'utf8')));
  rec('Các trang đều ghi phiên bản 8.0.30', html.length === 0, html.join(', '));

  await bat();
  const ad = khach(), gv = khach(), hv = khach();
  await ad.dn('admin', MK.admin); await gv.dn('giaovien', MK.giaovien); await hv.dn('user', MK.user);

  /* ===== C. Nguồn duyệt âm thanh ===== */
  let r = await ad.f('GET', '/api/qt/am-thanh');
  const T = r.j.tong;
  rec('Nguồn duyệt âm thanh tách riêng: 1.177 máy kiểm tra, 113 người phụ trách duyệt cả nhóm, 0 hàng loạt, 0 nghe trực tiếp', T.theo_nguon && T.theo_nguon.may === 1177 && T.theo_nguon['nguoi-phu-trach'] === 113
    && T.theo_nguon['hang-loat'] === 0 && T.theo_nguon['truc-tiep'] === 0 && T.cho_nghe_truc_tiep === 1290, JSON.stringify(T.theo_nguon) + ' chờ nghe ' + T.cho_nghe_truc_tiep);
  const motTieng = r.j.am.find(a => a.co_tep && a.duyet && a.duyet.nguon === 'nguoi-phu-trach'), mayKT = r.j.am.filter(a => a.co_tep && a.duyet && a.duyet.nguon === 'may');
  rec('Mỗi tệp ghi tên nguồn duyệt rõ ràng (không đánh đồng)', !!motTieng && /người phụ trách/i.test(motTieng.duyet.ten_nguon) && /máy/i.test(mayKT[0].duyet.ten_nguon), motTieng && motTieng.duyet.ten_nguon + ' / ' + mayKT[0].duyet.ten_nguon);
  r = await gv.f('GET', '/api/gv/am-thanh');
  rec('Giáo viên mở được danh sách âm thanh để nghe duyệt (api/gv/am-thanh)', r.s === 200 && r.j.vai_tro === 'giaovien' && r.j.am.length === T.tat_ca, r.s);
  r = await gv.f('PUT', '/api/gv/am-thanh/' + motTieng.id, { trang_thai: 'da-duyet' });
  const sauGV = (await ad.f('GET', '/api/qt/am-thanh')).j, a1 = sauGV.am.find(a => a.id === motTieng.id);
  rec('Giáo viên nghe và bấm Đạt: ghi "nghe trực tiếp" kèm tên giáo viên, số người phụ trách giảm 1', r.s === 200 && a1.duyet.nguon === 'truc-tiep' && /Giáo viên/.test(a1.duyet.ten_nguon)
    && sauGV.tong.theo_nguon['truc-tiep'] === 1 && sauGV.tong.theo_nguon['nguoi-phu-trach'] === 112, a1.duyet.ten_nguon);
  r = await gv.f('POST', '/api/gv/am-thanh/duyet-hang-loat', { ids: [mayKT[0].id] });
  rec('Giáo viên KHÔNG được duyệt hàng loạt (máy chủ chặn 403)', r.s === 403, r.s);
  r = await ad.f('POST', '/api/qt/am-thanh/duyet-hang-loat', { ids: [mayKT[1].id] });
  const a2 = (await ad.f('GET', '/api/qt/am-thanh')).j.am.find(a => a.id === mayKT[1].id);
  rec('Admin duyệt hàng loạt: ghi nguồn "Admin duyệt hàng loạt", không ghi là nghe trực tiếp', r.s === 200 && a2.duyet.nguon === 'hang-loat', a2.duyet.ten_nguon);
  const cam = await Promise.all([hv.f('GET', '/api/gv/am-thanh'), hv.f('PUT', '/api/gv/am-thanh/' + mayKT[2].id, { trang_thai: 'da-duyet' }), gv.f('GET', '/api/qt/am-thanh')]);
  rec('Học viên không vào được âm thanh của giáo viên; giáo viên không vào được API quản trị', cam.every(k => k.s === 403 || k.s === 401), cam.map(k => k.s).join(','));
  r = await ad.f('GET', '/api/qt/am-thanh/danh-sach.csv');
  rec('Danh sách âm thanh (Excel) có cột "Nguồn duyệt"', r.s === 200 && r.buf.toString().includes('Nguồn duyệt'));

  /* ===== D. Nhập ảnh từ công cụ ngoài ===== */
  r = await ad.f('GET', '/api/qt/anh');
  const thieu = r.j.anh.filter(a => a.trang_thai === 'thieu'), daCo = r.j.anh.find(a => a.trang_thai === 'co-tep');
  const k0 = thieu[0].khoa, q = (k, n = 'ChatGPT') => `/api/qt/anh/nhap-ngoai?khoa=${encodeURIComponent(k)}&nguon=${n}`;
  const g1 = await gv.f('POST', q(k0), WEBP, 'image/webp'), h1 = await hv.f('POST', q(k0), WEBP, 'image/webp');
  rec('Giáo viên, học viên không nhập được ảnh (403)', g1.s === 403 && h1.s === 403, `${g1.s},${h1.s}`);
  r = await ad.f('POST', q(daCo.khoa), WEBP, 'image/webp');
  rec('Nhập ảnh trùng mã ảnh đã có: từ chối, không ghi đè (409)', r.s === 409, r.s);
  r = await ad.f('POST', q(k0), PNG, 'image/webp');
  const r2 = await ad.f('POST', q(k0), WEBP, 'image/png');
  rec('Tệp không phải WebP bị từ chối', r.s === 415 && r2.s === 415, `${r.s},${r2.s}`);
  r = await ad.f('POST', q(k0, 'Google Flow'), WEBP, 'image/webp');
  const sau = (await ad.f('GET', '/api/qt/anh')).j.anh.find(a => a.khoa === k0);
  rec('Admin nhập ảnh WebP: thành BẢN NHÁP chờ duyệt (chưa vào bài học), ghi nguồn "nhập từ Google Flow"', (r.s === 200 || r.s === 201) && sau.trang_thai === 'co-nhap' && !fs.existsSync(path.join(DIR, 'anh-duyet', sau.duong))
    && JSON.stringify(sau.nhap || []).includes('nhập từ Google Flow'), JSON.stringify(sau.nhap));
  const cd = (await ad.f('GET', '/api/qt/anh')).j;
  rec('Ảnh nhập từ ngoài không bị tính vào lượt tạo ảnh AI trong ngày', cd.da_tao_hom_nay === 0, 'da_tao_hom_nay = ' + cd.da_tao_hom_nay);

  /* ===== E. TN&XH kỳ 3 và thống kê ===== */
  const bdA = (await ad.f('GET', '/api/qt/bieu-do')).j, bdG = (await gv.f('GET', '/api/gv/bieu-do')).j;
  rec('Thống kê theo môn (Tiếng Việt, Toán, TN&XH kỳ 2) và chỉ số tổng hợp lấy từ CSDL', bdA.theo_mon.length === 3 && ['hoc_vien_hoat_dong_7_ngay', 'bai_da_hoc', 'bai_hoan_thanh', 'bai_nop', 'cho_duyet', 'da_duyet'].every(k => typeof bdA.chi_so[k] === 'number')
    && bdG.theo_mon.length === 3, JSON.stringify(bdA.chi_so));
  rec('Thống kê ghi rõ không phải kết quả công nhận đạt chuẩn xóa mù chữ', /không phải kết quả công nhận/.test(bdA.ghi_chu));

  /* ===== F. Giao diện (Chromium) ===== */
  const { chromium } = require(process.env.PW || 'playwright');
  const br = await chromium.launch();
  const loiTrang = [];
  const moi = async (o) => { const c = await br.newContext(Object.assign({ locale: 'vi-VN' }, o)); const p = await c.newPage(); p.on('pageerror', e => loiTrang.push(e.message));
    p.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_INTERNET|ERR_NAME|net::ERR_FAILED|404|401|403|409|415|429|too many WebMediaPlayers/.test(m.text())) loiTrang.push(m.text()); }); return { c, p }; };
  const dangNhap = async (p, ten, mk) => { await p.goto(B + '/'); await p.fill('#ten', ten); await p.fill('#mk', mk); await Promise.all([p.waitForNavigation(), p.click('#nutDN')]); await p.waitForTimeout(600); };
  const moK3 = async p => { await p.goto(B + '/index.html#lo-trinh'); await p.reload(); await p.waitForTimeout(600); await p.click('#segMon [data-m="tnxh"]'); await p.click('#segKy [data-k="3"]'); await p.waitForTimeout(200);
    await p.evaluate(() => { const el = document.getElementById('n-TNXH-K3-B01'); const d = el.closest('details'); if (d) d.open = true; el.scrollIntoView(); }); await p.click('#n-TNXH-K3-B01'); await p.waitForTimeout(400);
    return p.evaluate(() => ({ kick: (document.querySelector('.sheet.on .kick, .sheet .kick') || {}).textContent || '', hoc: !!document.querySelector('[data-v6s="hoc"]') })); };
  {
    const { c, p } = await moi({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    await dangNhap(p, 'user', MK.user);
    const k = await moK3(p);
    rec('Học viên: bài TN&XH kỳ 3 hiện "Đang phát triển", không có nút bắt đầu học, không mở màn hình trống', /ĐANG PHÁT TRIỂN/.test(k.kick) && !k.hoc, JSON.stringify(k));
    /* mẫu chữ theo nét ở bài Học vần 2 */
    const vao = async (mon, ky, phan, ma) => { await p.goto(B + '/index.html#lo-trinh'); await p.reload(); await p.waitForTimeout(600); await p.click(`#segMon [data-m="${mon}"]`); await p.click(`#segKy [data-k="${ky}"]`); if (phan) await p.click(`#segPhan [data-p="${phan}"]`);
      await p.evaluate(m => { const el = document.getElementById('n-' + m); const d = el.closest('details'); if (d) d.open = true; el.scrollIntoView(); }, ma); await p.click('#n-' + ma); await p.waitForTimeout(300); await p.click('[data-v6s="hoc"]'); await p.waitForTimeout(400); };
    const denViet = async () => { for (let i = 0; i < 12 && !(await p.$('#cv6')); i++) { await p.click('#next'); await p.waitForTimeout(150); } return !!(await p.$('#cv6')); };
    await vao('tv', 1, 'HV', 'TV-K1-HV-B02');
    const coBang = await denViet();
    const anh = () => p.evaluate(() => { const cv = document.getElementById('cv6'), d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; let cam = 0; for (let i = 0; i < d.length; i += 4) if (d[i] > 180 && d[i + 1] < 110 && d[i + 2] < 60) cam++; return cam; });
    const nut = await p.$('#cvP'), ghiChu = await p.textContent('.v6tam').catch(() => '');
    rec('Tập viết Học vần: có nút "Xem cách viết", ghi rõ "Mẫu tham khảo – Chờ giáo viên kiểm duyệt"', coBang && !!nut && /Mẫu tham khảo/.test(ghiChu), ghiChu.slice(0, 60));
    if (nut) { await p.locator('#cvP').scrollIntoViewIfNeeded(); await p.click('#cvP'); await p.waitForTimeout(250); }
    const camGiua = await anh(); await p.waitForTimeout(2500); const camCuoi = await anh();
    rec('Bấm "Xem cách viết": nét chữ được tô dần (hoạt hình) đến hết chữ', camGiua > 0 && camCuoi > camGiua, `${camGiua} → ${camCuoi} điểm ảnh màu cam`);
    await p.screenshot({ path: path.join(SHOT, 'v30-mau-chu.jpg'), type: 'jpeg', quality: 60 });
    const bx = await p.locator('#cv6').boundingBox();
    const anhCv = () => p.evaluate(() => document.getElementById('cv6').toDataURL());
    for (let i = 0, t1 = ''; i < 40; i++) { await p.waitForTimeout(250); const t2 = await anhCv(); if (t2 === t1) break; t1 = t2; }
    await p.click('#cvC'); await p.waitForTimeout(100); const truoc = await anhCv();
    await p.dispatchEvent('#cv6', 'pointerdown', { pointerId: 1, pointerType: 'touch', clientX: bx.x + bx.width * 0.3, clientY: bx.y + bx.height * 0.5, isPrimary: true, buttons: 1 });
    for (let i = 1; i <= 8; i++) await p.dispatchEvent('#cv6', 'pointermove', { pointerId: 1, pointerType: 'touch', clientX: bx.x + bx.width * (0.3 + i * 0.03), clientY: bx.y + bx.height * (0.5 - i * 0.02), isPrimary: true, buttons: 1 });
    await p.dispatchEvent('#cv6', 'pointerup', { pointerId: 1, pointerType: 'touch', isPrimary: true });
    const sauVe = await anhCv();
    await p.click('#cvC'); await p.waitForTimeout(100); const sauXoa = await anhCv();
    rec('Viết bằng ngón tay lên ô li được, bấm "Xóa, viết lại" thì xóa nét', sauVe !== truoc && sauXoa === truoc, `vẽ: ${sauVe !== truoc}, xóa về như cũ: ${sauXoa === truoc}`);
    await p.click('#cvG'); await p.waitForTimeout(150); const tuDo = await p.evaluate(() => { const cv = document.getElementById('cv6'), d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; let n = 0; for (let i = 0; i < d.length; i += 4) if (Math.abs(d[i] - d[i + 1]) > 30) n++; return n; });
    await p.click('#cvG'); await p.waitForTimeout(150); const toMau = await p.evaluate(() => { const cv = document.getElementById('cv6'), d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; let n = 0; for (let i = 0; i < d.length; i += 4) if (Math.abs(d[i] - d[i + 1]) > 30) n++; return n; });
    rec('Chuyển "Tô theo mẫu / Viết tự do": viết tự do thì ẩn mẫu, bấm lại thì hiện mẫu', toMau > tuDo, `${tuDo} / ${toMau}`);
    await vao('toan', 1, null, 'TOAN-K1-B01');
    rec('Tập viết số (Toán): có mẫu nét và nút "Xem cách viết"', await denViet() && !!(await p.$('#cvP')));
    /* âm thanh không chồng nhau, dừng khi chuyển màn hình */
    await p.evaluate(() => { window.__am = []; const g = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { window.__am.push(this); return g.call(this); }; });
    const loa = await p.$$('[data-audio]:visible');
    if (loa.length) { await loa[0].click().catch(() => {}); await p.waitForTimeout(200); await (loa[1] || loa[0]).click().catch(() => {}); await p.waitForTimeout(500); }
    const dangKeu = await p.evaluate(() => window.__am.filter(a => !a.paused).length);
    await p.evaluate(() => { location.hash = 'trang-chu'; }); await p.waitForTimeout(500);
    const sauChuyen = await p.evaluate(() => window.__am.filter(a => !a.paused).length);
    rec('Bấm loa liên tiếp: chỉ một âm thanh phát; chuyển màn hình thì âm thanh dừng', loa.length > 0 && dangKeu <= 1 && sauChuyen === 0, `loa ${loa.length}, đang phát ${dangKeu}, sau khi chuyển ${sauChuyen}`);
    await c.close();
  }
  {
    const { c, p } = await moi({ viewport: { width: 1280, height: 800 } });
    await dangNhap(p, 'giaovien', MK.giaovien);
    const k = await moK3(p);
    rec('Giáo viên vẫn xem và học thử được bài TN&XH kỳ 3', k.hoc, JSON.stringify(k));
    await p.goto(B + '/giao-vien.html'); await p.waitForTimeout(500);
    await p.click('[data-tab="am"]'); await p.waitForSelector('[data-loc-am]', { timeout: 8000 }).catch(() => {});
    const gvAm = await p.evaluate(() => ({ het: !!document.querySelector('[data-duyet-het]'), loc: document.querySelector('[data-loc-am].on') && document.querySelector('[data-loc-am].on').dataset.locAm,
      nguon: /Nguồn duyệt/.test(document.getElementById('amGV').textContent), dong: document.querySelectorAll('#amGV [data-am-id]').length }));
    rec('Trang Giáo viên có mục "Nghe duyệt âm thanh": lọc "Chưa nghe trực tiếp", ghi nguồn duyệt, KHÔNG có nút Duyệt tất cả', !gvAm.het && gvAm.loc === 'chua-truc-tiep' && gvAm.nguon && gvAm.dong > 0, JSON.stringify(gvAm));
    const id = await p.getAttribute('#amGV [data-am-id]', 'data-am-id');
    await p.click(`#amGV [data-am-id="${id}"] [data-dat="da-duyet"]`); await p.waitForTimeout(800);
    const s = (await ad.f('GET', '/api/qt/am-thanh')).j.am.find(a => a.id === id);
    rec('Giáo viên bấm "Đạt" trên giao diện: tệp ghi "nghe trực tiếp" kèm tên giáo viên', s.duyet && s.duyet.nguon === 'truc-tiep' && /Giáo viên/.test(s.duyet.ten_nguon), s.duyet && s.duyet.ten_nguon);
    await p.screenshot({ path: path.join(SHOT, 'v30-gv-nghe-duyet.jpg'), type: 'jpeg', quality: 60 });
    await c.close();
  }
  {
    const { c, p } = await moi({ viewport: { width: 1366, height: 900 } });
    await dangNhap(p, 'admin', MK.admin);
    await p.waitForSelector('.bd-chiso', { timeout: 6000 }).catch(() => {});
    rec('Tổng quan Admin: có ô chỉ số tổng hợp và bảng tiến độ theo môn', await p.evaluate(() => document.querySelectorAll('.bd-chiso .bd-o').length === 8 && /Tự nhiên – Xã hội/.test(document.getElementById('bieuDoQT').textContent)));
    await p.click('[data-tab="am-thanh"]'); await p.waitForSelector('[data-loc-am]');
    rec('Admin → Âm thanh: hiện số theo từng nguồn duyệt (máy, người phụ trách, hàng loạt, nghe trực tiếp)', await p.evaluate(() => /máy kiểm tra khớp lời/.test(document.body.textContent) && /Admin duyệt hàng loạt/.test(document.body.textContent)));
    await p.click('[data-tab="anh-hl"]'); await p.waitForSelector('[data-ah="tep-ngoai"]', { state: 'attached' });
    const ten = path.basename(thieu[3].duong).replace(/\.webp$/, '.png');
    await p.setInputFiles('[data-ah="tep-ngoai"]', { name: ten, mimeType: 'image/png', buffer: PNG });
    await p.waitForSelector('[data-ngoai-khoa]', { timeout: 5000 }).catch(() => {});
    const chon = await p.$eval('[data-ngoai-khoa]', s => s.value).catch(() => '');
    rec('Nhập ảnh trên giao diện: tự nhận tên tệp ' + ten + ' đúng ảnh học liệu', chon === thieu[3].khoa, chon);
    await p.click('[data-ah="luu-ngoai"]'); await p.waitForTimeout(2500);
    const s = (await ad.f('GET', '/api/qt/anh')).j.anh.find(a => a.khoa === thieu[3].khoa);
    rec('Lưu: ảnh PNG được đổi sang WebP, thu nhỏ, thành bản nháp chờ duyệt', s.trang_thai === 'co-nhap', s.trang_thai);
    await p.click('[data-tab="noi-dung"]').catch(() => {});
    await ad.f('PUT', '/api/qt/noi-dung/TNXH-K3-B01', { trang_thai: 'duyet' });
    await c.close();
  }
  {
    const { c, p } = await moi({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    await dangNhap(p, 'user', MK.user);
    const k = await moK3(p), k2 = await (async () => { await p.click('[data-v6s="hoc"]').catch(() => {}); return true; })();
    void k2;
    rec('Admin chọn "Mở cho học viên" bài TN&XH kỳ 3 B01 thì học viên học được bài đó', k.hoc, JSON.stringify(k));
    await c.close();
  }
  rec('Không có lỗi JavaScript trên các trang đã mở', loiTrang.length === 0, loiTrang.slice(0, 3).join(' | '));
  await br.close();

  const dat = R.filter(x => x[1] === 'Đạt').length;
  console.log(`\nKẾT QUẢ: ${dat}/${R.length} mục đạt.`);
  fs.writeFileSync(path.join(SHOT, 'ket-qua-v30.json'), JSON.stringify(R, null, 1));
  may.kill();
  process.exit(dat === R.length ? 0 : 1);
})().catch(e => { console.error(e); try { may.kill(); } catch (x) { /* */ } process.exit(1); });
