// Kiểm thử bản 26 (10/12/2026): nộp bài khi mất mạng (hàng chờ), sao lưu tự động, trang báo cáo in được, dải thông báo gọn.
// Tự chạy máy chủ tạm với CSDL riêng trong thư mục tạm (không đụng dữ liệu thật).
// Chạy: MK_ADMIN=... MK_GIAOVIEN=... MK_HOCVIEN=... [PW=/đường/dẫn/playwright] [SHOT=thư-mục-ảnh] node kiem-thu/kiem-thu-v26.js
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), { spawn, spawnSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const MK = { admin: process.env.MK_ADMIN, giaovien: process.env.MK_GIAOVIEN, user: process.env.MK_HOCVIEN };
if (!MK.admin || !MK.giaovien || !MK.user) { console.error('Cần đặt MK_ADMIN, MK_GIAOVIEN, MK_HOCVIEN (mật khẩu thử nghiệm, xem README).'); process.exit(2); }
const SHOT = process.env.SHOT || path.join(__dirname, 'anh-chup'); fs.mkdirSync(SHOT, { recursive: true });
const R = []; const rec = (n, ok, x = '') => { R.push([n, ok ? 'Đạt' : 'Không đạt', String(x)]); console.log(ok ? 'Đạt     ' : 'KHÔNG ĐẠT', '|', n, '|', String(x).slice(0, 300)); };
const PORT = 8797, B = 'http://localhost:' + PORT, DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'bls-v26-'));
const ENV = Object.assign({}, process.env, { PORT: String(PORT), DU_LIEU: DIR, MK_ADMIN: '', MK_GIAOVIEN: '', MK_HOCVIEN: '', CHE_DO: '', TIN_PROXY: '', SAO_LUU_TU_DONG: '', SAO_LUU_GIU: '' });
let may = null;
const bat = () => new Promise((ok, hong) => { may = spawn(process.execPath, ['--no-warnings', path.join(ROOT, 'may-chu/server.js')], { env: ENV, stdio: ['ignore', 'pipe', 'pipe'] });
  let log = ''; may.stdout.on('data', d => { log += d; }); may.stderr.on('data', d => { log += d; });
  const t = setInterval(() => { if (/đang chạy/.test(log)) { clearInterval(t); ok(); } }, 100); setTimeout(() => { clearInterval(t); hong(new Error(log)); }, 8000); });
/* gọi thẳng hàm sao lưu tự động trong một tiến trình riêng, cùng thư mục dữ liệu tạm */
const slTuDong = (them) => spawnSync(process.execPath, ['--no-warnings', '-e', `const s=require(${JSON.stringify(path.join(ROOT, 'may-chu/sao-luu.js'))});const d=s.saoLuuTuDong();console.log(d?'TAO '+d:'BO-QUA')`], { env: Object.assign({}, ENV, them || {}), encoding: 'utf8' });
const ANH = path.join(ROOT, 'assets/images/chang-01.webp');

(async () => {
  await bat();
  const { chromium, devices } = require(process.env.PW || 'playwright');
  const br = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] });
  const loiTrang = [];
  const moi = async (o) => { const c = await br.newContext(Object.assign({ locale: 'vi-VN' }, o)); const p = await c.newPage(); p.on('pageerror', e => loiTrang.push(e.message));
    p.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_INTERNET|ERR_NAME|net::ERR_FAILED|404|401/.test(m.text())) loiTrang.push(m.text()); }); return { c, p }; };
  const dangNhap = async (p, ten, mk) => { await p.goto(B + '/'); await p.fill('#ten', ten); await p.fill('#mk', mk); await Promise.all([p.waitForNavigation(), p.click('#nutDN')]); await p.waitForTimeout(600); };
  const DT = { viewport: { width: 360, height: 780 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: devices['Pixel 5'].userAgent };
  const api = (p, url) => p.evaluate(async u => (await fetch(u)).json(), url);

  /* ===== A. Nộp bài khi mất mạng ===== */
  {
    const { c, p } = await moi(DT);
    await dangNhap(p, 'user', MK.user);
    await p.evaluate(() => navigator.serviceWorker.ready); await p.reload(); await p.waitForTimeout(1200);
    const proto = await p.evaluate(() => { const e = document.querySelector('.proto'); return { cao: e.getBoundingClientRect().height, chu: e.textContent.trim() }; });
    rec('Dải thông báo đầu trang gọn (một, hai dòng) và vẫn ghi rõ "dùng thử, chờ giáo viên duyệt"', proto.cao <= 70 && /dùng thử/i.test(proto.chu) && /chờ giáo viên duyệt/.test(proto.chu), JSON.stringify(proto));
    await p.screenshot({ path: path.join(SHOT, 'v26-360-trang-chu.jpg'), type: 'jpeg', quality: 65 });
    await c.setOffline(true); await p.reload(); await p.waitForTimeout(1500);
    rec('Mất mạng: học viên vẫn thấy mục Nộp bài', await p.evaluate(() => !!document.querySelector('nav.tabs [data-r="bai-nop"]')));
    await p.goto(B + '/index.html#bai-nop').catch(() => {}); await p.waitForTimeout(800);
    await p.setInputFiles('#anhChon', ANH); await p.waitForTimeout(800);
    await p.fill('#nbLoiNhan', 'Nộp lúc mất mạng'); await p.click('#anhNop'); await p.waitForTimeout(1200);
    const cho = await p.evaluate(() => ({ n: document.querySelectorAll('#nbCho article').length, chu: (document.querySelector('#nbCho') || {}).textContent || '', toast: (document.getElementById('tkToast') || {}).textContent || '' }));
    rec('Mất mạng: bấm Nộp thì bài được lưu trên máy, báo rõ sẽ tự gửi khi có mạng', cho.n === 1 && /lưu trên máy/.test(cho.toast), cho.toast);
    rec('Mất mạng: bài hiện ở danh sách với nhãn "Chờ có mạng để gửi"', /Chờ có mạng để gửi/.test(cho.chu));
    await p.screenshot({ path: path.join(SHOT, 'v26-360-nop-bai-mat-mang.jpg'), type: 'jpeg', quality: 65 });
    await p.reload().catch(() => {}); await p.waitForTimeout(1200);
    rec('Mất mạng: tải lại trang, bài chờ vẫn còn (lưu bền trên máy)', await p.evaluate(() => document.querySelectorAll('#nbCho article').length === 1));
    await c.setOffline(false); await p.goto(B + '/index.html#bai-nop'); await p.waitForTimeout(4000);
    let bn = (await api(p, 'api/toi/bai-nop')).bai_nop;
    rec('Có mạng lại: bài chờ tự gửi lên máy chủ, đúng loại, đúng lời nhắn', bn.length === 1 && bn[0].loai === 'anh-viet' && bn[0].ghi_chu === 'Nộp lúc mất mạng' && bn[0].trang_thai === 'cho-duyet', JSON.stringify(bn.map(b => [b.loai, b.ghi_chu])));
    rec('Có mạng lại: hàng chờ trống, bài hiện ở "Bài đã nộp"', await p.evaluate(() => document.querySelectorAll('#nbCho article').length === 0 && document.querySelectorAll('#nbDS article').length === 1));
    /* có mạng: nộp như cũ, không qua hàng chờ */
    await p.setInputFiles('#anhChon', ANH); await p.waitForTimeout(600); await p.click('#anhNop'); await p.waitForTimeout(1500);
    bn = (await api(p, 'api/toi/bai-nop')).bai_nop;
    rec('Có mạng: nộp bài gửi thẳng như trước', bn.length === 2 && await p.evaluate(() => document.querySelectorAll('#nbCho article').length === 0));
    /* bài chờ của người khác trên máy dùng chung không bị gửi nhầm, không hiện */
    await p.evaluate(() => new Promise(ok => { const r = indexedDB.open('banlangso-cho-nop', 1); r.onsuccess = () => { const t = r.result.transaction('bai', 'readwrite');
      t.objectStore('bai').add({ uid: '99999', ma_bai: 'TV-K1-HV-B02', loai: 'anh-viet', ghi_chu: 'của người khác', tep: new Blob(['x']), luc: Date.now() }); t.oncomplete = ok; }; }));
    await p.reload(); await p.waitForTimeout(3500);
    bn = (await api(p, 'api/toi/bai-nop')).bai_nop;
    rec('Máy dùng chung: bài chờ của tài khoản khác không hiện và không bị gửi dưới tên mình', bn.length === 2 && await p.evaluate(() => document.querySelectorAll('#nbCho article').length === 0));
    await c.close();
  }

  /* ===== B. Trang báo cáo in được ===== */
  spawnSync(process.execPath, ['--no-warnings', path.join(ROOT, 'may-chu/tao-du-lieu-mo-phong.js')], { env: Object.assign({}, ENV, { MK_MO_PHONG: 'MoPhong#2026x' }) });
  {
    const { c, p } = await moi({ viewport: { width: 1366, height: 768 } });
    await dangNhap(p, 'admin', MK.admin);
    await p.click('[data-tab="ket-qua"]'); await p.waitForTimeout(600);
    rec('Admin: mục Kết quả học tập có nút "Báo cáo để in hoặc lưu PDF"', await p.isVisible('#nutInQT'));
    await p.goto(B + '/bao-cao.html'); await p.waitForSelector('.bc-bang');
    const bc = await p.evaluate(() => ({ dong: document.querySelectorAll('.bc-bang tbody tr').length, mp: document.querySelectorAll('.bc-bang tr.mp').length, canhBao: (document.querySelector('.bc-mp') || {}).textContent || '', tom: document.querySelector('.bc-tom').textContent, cot: document.querySelectorAll('.bc-bang thead th').length, nut: !!document.querySelector('#bcIn') }));
    rec('Báo cáo Admin: đủ 7 học viên (1 thật, 6 mô phỏng), có cột Giáo viên phụ trách', bc.dong === 7 && bc.mp === 6 && bc.cot === 13, JSON.stringify(bc).slice(0, 200));
    rec('Báo cáo ghi rõ DỮ LIỆU MÔ PHỎNG, tách số học viên thật và mô phỏng', /6 học viên là DỮ LIỆU MÔ PHỎNG/.test(bc.canhBao) && /Số học viên thật: 1/.test(bc.tom) && /mô phỏng: 6/.test(bc.tom), bc.tom);
    await p.screenshot({ path: path.join(SHOT, 'v26-bao-cao-admin.jpg'), type: 'jpeg', quality: 65 });
    await p.emulateMedia({ media: 'print' });
    rec('Khi in: ẩn nút bấm, chỉ còn tờ báo cáo', await p.evaluate(() => getComputedStyle(document.querySelector('.bc-thanh')).display === 'none'));
    const pdf = await p.pdf({ landscape: true, format: 'A4' });
    rec('Lưu được thành tệp PDF', pdf.length > 5000 && pdf.subarray(0, 4).toString() === '%PDF', pdf.length + ' byte');
    await c.close();
  }
  {
    const { c, p } = await moi({ viewport: { width: 1366, height: 768 } });
    await dangNhap(p, 'mophong-gv1', 'MoPhong#2026x');
    await p.goto(B + '/bao-cao.html'); await p.waitForSelector('.bc-bang');
    const ten = await p.evaluate(() => [...document.querySelectorAll('.bc-bang tbody tr td:nth-child(3)')].map(x => x.textContent));
    rec('Báo cáo giáo viên: chỉ 3 học viên được phân công', ten.length === 3 && ten.every(t => /^mophong-hv[123]$/.test(t)), ten.join(','));
    await c.close();
    const h = await moi(DT); await dangNhap(h.p, 'user', MK.user);
    await h.p.goto(B + '/bao-cao.html'); await h.p.waitForTimeout(500);
    rec('Học viên gõ địa chỉ trang báo cáo: bị đưa về ứng dụng học', /index\.html/.test(h.p.url()), h.p.url());
    await h.c.close();
    /* fetch của Node tự gửi Sec-Fetch-Mode: cors nên dùng http thuần để giả lập trình duyệt mở trang */
    const r = await new Promise(ok => require('http').get(B + '/bao-cao.html', { headers: { 'Sec-Fetch-Mode': 'navigate', Accept: 'text/html' } }, x => { x.resume(); ok({ s: x.statusCode, loc: x.headers.location }); }));
    rec('Chưa đăng nhập: trang báo cáo chuyển về trang đăng nhập', r.s === 302 && /dang-nhap/.test(r.loc), r.s);
  }

  /* ===== C. Sao lưu tự động ===== */
  let o = slTuDong();
  const kho = path.join(DIR, 'sao-luu'), ds = () => fs.readdirSync(kho).filter(t => t.startsWith('tu-dong-')).sort();
  rec('Sao lưu tự động: chưa có bản nào thì tạo bản đầu tiên', /^TAO /.test(o.stdout) && ds().length === 1, (o.stdout + o.stderr).trim());
  const ban = path.join(kho, ds()[0]);
  rec('Bản tự động có CSDL và tệp bài nộp', fs.existsSync(path.join(ban, 'ban-lang-so.db')) && fs.readdirSync(path.join(ban, 'tep-nop')).length >= 2, fs.readdirSync(path.join(ban, 'tep-nop')).length + ' tệp');
  o = slTuDong();
  rec('Chưa đủ 24 giờ thì không sao lưu thêm', /BO-QUA/.test(o.stdout) && ds().length === 1);
  o = slTuDong({ SAO_LUU_TU_DONG: '0' });
  rec('SAO_LUU_TU_DONG=0 thì tắt', /BO-QUA/.test(o.stdout));
  /* giả 8 bản cũ hơn 24 giờ + 1 bản bấm tay cũ: chỉ giữ 7 bản tự động mới nhất, không đụng bản bấm tay */
  fs.rmSync(ban, { recursive: true });
  for (let i = 1; i <= 8; i++) { const d = path.join(kho, `tu-dong-2026120${i}-010000`); fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(path.join(d, 'ban-lang-so.db'), 'x'); const t = new Date(Date.now() - (10 - i) * 86400e3); fs.utimesSync(path.join(d, 'ban-lang-so.db'), t, t); }
  fs.mkdirSync(path.join(kho, '20261101-080000'), { recursive: true }); fs.writeFileSync(path.join(kho, '20261101-080000', 'ban-lang-so.db'), 'x');
  o = slTuDong();
  rec('Quá 24 giờ: tạo bản mới, chỉ giữ 7 bản tự động mới nhất', /^TAO /.test(o.stdout) && ds().length === 7 && !ds().includes('tu-dong-20261201-010000') && !ds().includes('tu-dong-20261202-010000'), ds().join(' '));
  rec('Bản sao lưu bấm tay không bị xóa', fs.existsSync(path.join(kho, '20261101-080000', 'ban-lang-so.db')));
  {
    const moiNhat = path.join(kho, ds().pop()), tep = fs.readdirSync(path.join(moiNhat, 'tep-nop'))[0];
    fs.unlinkSync(path.join(DIR, 'tep-nop', tep));
    rec('Xóa tệp gốc (học viên rút bài): tệp trong bản sao lưu vẫn còn', fs.statSync(path.join(moiNhat, 'tep-nop', tep)).size > 0);
    const r = await fetch(B + '/api/dang-nhap', { method: 'POST', headers: { 'X-BLS': '1', 'Content-Type': 'application/json' }, body: JSON.stringify({ ten_dang_nhap: 'admin', mat_khau: MK.admin }) });
    const ck = r.headers.get('set-cookie').split(';')[0];
    const tk = await (await fetch(B + '/api/qt/thong-ke', { headers: { Cookie: ck } })).json();
    rec('Trang quản trị nhận được thời điểm sao lưu gần nhất', !!(tk.sao_luu && tk.sao_luu.gan_nhat && tk.sao_luu.la_tu_dong === true && tk.sao_luu.tu_dong === true), JSON.stringify(tk.sao_luu));
  }
  may.kill();
  o = spawnSync(process.execPath, ['--no-warnings', path.join(ROOT, 'may-chu/khoi-phuc.js'), ds().pop()], { env: ENV, encoding: 'utf8' });
  rec('Khôi phục được từ bản sao lưu tự động', o.status === 0 && /Đã khôi phục xong/.test(o.stdout), (o.stdout + o.stderr).trim().split('\n').pop());

  rec('Không có lỗi JavaScript trên các trang', loiTrang.length === 0, loiTrang.slice(0, 5).join(' | '));
  await br.close();
  fs.rmSync(DIR, { recursive: true, force: true });
  fs.writeFileSync(path.join(__dirname, 'ket-qua-v26.json'), JSON.stringify({ ngay: new Date().toISOString(), ket_qua: R }, null, 1));
  console.log(`\nTỔNG: ${R.filter(x => x[1] === 'Đạt').length}/${R.length} mục đạt`);
  process.exit(R.every(x => x[1] === 'Đạt') ? 0 : 1);
})().catch(e => { console.error(e); try { may && may.kill(); } catch (x) { /* bỏ qua */ } process.exit(1); });
