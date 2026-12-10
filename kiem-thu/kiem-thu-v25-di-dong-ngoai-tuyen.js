// Kiểm thử bản 25 (10/12/2026): giao diện trên điện thoại (Android, iPhone giả lập), học ngoại tuyến và đồng bộ khi có mạng lại.
// Tự chạy máy chủ tạm với CSDL riêng trong thư mục tạm (không đụng dữ liệu thật).
// Chạy: MK_ADMIN=... MK_GIAOVIEN=... MK_HOCVIEN=... [PW=/đường/dẫn/playwright] [SHOT=thư-mục-ảnh] node kiem-thu/kiem-thu-v25-di-dong-ngoai-tuyen.js
// Lưu ý: máy kiểm thử chỉ có Chromium. "iPhone" ở đây là Chromium giả lập kích thước + trình duyệt iPhone, KHÔNG thay được thử trên Safari thật.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const ROOT = path.join(__dirname, '..');
const MK = { admin: process.env.MK_ADMIN, giaovien: process.env.MK_GIAOVIEN, user: process.env.MK_HOCVIEN };
if (!MK.admin || !MK.giaovien || !MK.user) { console.error('Cần đặt MK_ADMIN, MK_GIAOVIEN, MK_HOCVIEN (mật khẩu thử nghiệm, xem README).'); process.exit(2); }
const SHOT = process.env.SHOT || path.join(__dirname, 'anh-chup');
fs.mkdirSync(SHOT, { recursive: true });
const R = []; const rec = (n, ok, x = '') => { R.push([n, ok ? 'Đạt' : 'Không đạt', String(x)]); console.log(ok ? 'Đạt     ' : 'KHÔNG ĐẠT', '|', n, '|', String(x).slice(0, 300)); };

function chayMayChu(port, env) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'bls-v25-'));
  const p = spawn(process.execPath, ['--no-warnings', path.join(ROOT, 'may-chu/server.js')], { env: Object.assign({}, process.env, { PORT: String(port), DU_LIEU: dir, MK_ADMIN: '', MK_GIAOVIEN: '', MK_HOCVIEN: '' }, env), stdio: ['ignore', 'pipe', 'pipe'] });
  let log = ''; p.stdout.on('data', d => { log += d; }); p.stderr.on('data', d => { log += d; });
  return new Promise((ok, hong) => { const t = setInterval(() => { if (/đang chạy/.test(log)) { clearInterval(t); ok({ p, dir, log: () => log }); } }, 100); setTimeout(() => { clearInterval(t); hong(new Error(log)); }, 8000); });
}

/* Đo giao diện: tràn ngang, nút/đường dẫn quá nhỏ để chạm, chữ quá nhỏ để đọc */
const DO = () => {
  const vis = el => { const r = el.getBoundingClientRect(), cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && !el.closest('[hidden]'); };
  const nho = [];
  document.querySelectorAll('button, a[href], input:not([type=hidden]), select, [role=button], summary').forEach(el => {
    if (!vis(el)) return; const r = el.getBoundingClientRect();
    if (el.matches('input[type=file]') ) return;
    if (r.height < 40 || r.width < 40) nho.push((el.id ? '#' + el.id : el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : '')) + ` ${Math.round(r.width)}x${Math.round(r.height)} "${(el.textContent || el.value || el.getAttribute('aria-label') || '').trim().slice(0, 24)}"`);
  });
  const chuNho = new Set();
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (!t || !n.parentElement || !vis(n.parentElement)) continue;
    const fs = parseFloat(getComputedStyle(n.parentElement).fontSize); if (fs < 14) chuNho.add(`${Math.round(fs)}px "${t.slice(0, 30)}"`); }
  return { tran: document.documentElement.scrollWidth - window.innerWidth, nho: nho.slice(0, 40), soNho: nho.length, chuNho: [...chuNho].slice(0, 40), soChuNho: chuNho.size };
};

(async () => {
  const S = await chayMayChu(8795, {});
  const B = 'http://localhost:8795';
  const { chromium, devices } = require(process.env.PW || 'playwright');
  const br = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--autoplay-policy=no-user-gesture-required'] });
  const loiTrang = [];
  const THIET_BI = {
    'android-360': { viewport: { width: 360, height: 780 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: devices['Pixel 5'].userAgent },
    'iphone-390': Object.assign({}, devices['iPhone 13'], { defaultBrowserType: undefined }),
    'may-tinh-1366': { viewport: { width: 1366, height: 768 } }
  };
  delete THIET_BI['iphone-390'].defaultBrowserType;
  const moi = async (tb) => { const c = await br.newContext(Object.assign({ locale: 'vi-VN', permissions: ['microphone'] }, THIET_BI[tb]));
    const p = await c.newPage(); p.on('pageerror', e => loiTrang.push(tb + ': ' + e.message));
    p.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_INTERNET|ERR_NAME|net::ERR_FAILED|404|401/.test(m.text())) loiTrang.push(tb + ': ' + m.text()); }); return { c, p }; };
  const dangNhap = async (p, ten, mk) => { await p.goto(B + '/'); await p.fill('#ten', ten); await p.fill('#mk', mk); await Promise.all([p.waitForNavigation(), p.click('#nutDN')]); await p.waitForTimeout(600); };
  const chup = (p, ten) => p.screenshot({ path: path.join(SHOT, `v25-${ten}.jpg`), type: 'jpeg', quality: 65 });
  const BAO_CAO = {};

  /* ===== A. Giao diện học viên trên 3 loại máy ===== */
  for (const tb of Object.keys(THIET_BI)) {
    const { c, p } = await moi(tb);
    await p.goto(B + '/dang-nhap.html'); await p.waitForTimeout(300);
    BAO_CAO[tb + ' | Đăng nhập'] = await p.evaluate(DO);
    await dangNhap(p, 'user', MK.user);
    for (const [ten, hash] of [['Trang chủ', 'trang-chu'], ['Lộ trình', 'lo-trinh'], ['Luyện tập', 'luyen-tap'], ['Phát âm', 'phat-am'], ['Tiến độ', 'tien-do'], ['Nộp bài', 'bai-nop'], ['Trợ giúp', 'tro-giup']]) {
      await p.goto(B + '/index.html#' + hash); await p.waitForTimeout(500);
      BAO_CAO[`${tb} | ${ten}`] = await p.evaluate(DO); await chup(p, `${tb}-${hash}`);
    }
    // Mở bài 2 (có học liệu)
    await p.goto(B + '/index.html#lo-trinh'); await p.waitForTimeout(400);
    await p.evaluate(() => { const el = document.getElementById('n-TV-K1-HV-B02'); el.closest('details').open = true; el.scrollIntoView(); });
    await p.click('#n-TV-K1-HV-B02'); await p.waitForTimeout(300);
    if (await p.isVisible('[data-v6s="hoc"]')) { await p.click('[data-v6s="hoc"]'); await p.waitForTimeout(600); }
    BAO_CAO[`${tb} | Bài 2 – bước đầu`] = await p.evaluate(DO); await chup(p, `${tb}-bai-2`);
    await c.close();
    rec(`${tb}: không trang nào của học viên bị tràn ngang`, Object.entries(BAO_CAO).filter(([k]) => k.startsWith(tb)).every(([, v]) => v.tran <= 1),
      Object.entries(BAO_CAO).filter(([k, v]) => k.startsWith(tb) && v.tran > 1).map(([k, v]) => `${k}: ${v.tran}px`).join('; '));
  }
  for (const [vt, ten, mk, trang] of [['giaovien', 'giaovien', MK.giaovien, 'giao-vien.html'], ['admin', 'admin', MK.admin, 'quan-tri.html']]) {
    for (const tb of ['android-360', 'may-tinh-1366']) {
      const { c, p } = await moi(tb); await dangNhap(p, ten, mk);
      rec(`${tb}: ${vt} vào đúng trang ${trang}`, p.url().endsWith(trang), p.url());
      BAO_CAO[`${tb} | Trang ${vt}`] = await p.evaluate(DO); await chup(p, `${tb}-${vt}`);
      rec(`${tb}: trang ${vt} không tràn ngang`, BAO_CAO[`${tb} | Trang ${vt}`].tran <= 1, BAO_CAO[`${tb} | Trang ${vt}`].tran + 'px');
      await c.close();
    }
  }

  /* ===== B. Học ngoại tuyến rồi đồng bộ khi có mạng lại ===== */
  {
    const { c, p } = await moi('android-360');
    await dangNhap(p, 'user', MK.user);
    /* tiến độ đã có trên máy chủ từ trước (học trên máy khác): bài 1 xong */
    await p.evaluate(() => fetch('api/toi/tien-do', { method: 'PUT', headers: { 'Content-Type': 'application/json', 'X-BLS': '1' },
      body: JSON.stringify({ tien_do: { done: { 'TV-K1-HV-B01': '08/12/2026' }, started: {}, tests: [], practice: 0 } }) }));
    await p.goto(B + '/index.html#trang-chu'); await p.waitForTimeout(800);
    await p.evaluate(() => navigator.serviceWorker.ready); await p.reload(); await p.waitForTimeout(1200);
    rec('Ngoại tuyến: service worker đã điều khiển trang', await p.evaluate(() => !!navigator.serviceWorker.controller));
    await c.setOffline(true);
    await p.reload(); await p.waitForTimeout(1500);
    const mo = await p.evaluate(() => ({ chang: document.querySelectorAll('#stages .st').length, chip: (document.querySelector('.tk-chip') || {}).textContent || '' }));
    rec('Ngoại tuyến: mất mạng vẫn mở được ứng dụng học từ bộ nhớ máy', mo.chang === 6, JSON.stringify(mo));
    rec('Ngoại tuyến: báo rõ "Đang học khi mất mạng"', /mất mạng/.test(mo.chip), mo.chip);
    // Học xong một bài khi mất mạng (dùng chính hàm lưu của ứng dụng)
    /* giống hệt hàm save() của app.js: ghi localStorage rồi gọi BLS_DONG_BO */
    await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('banlangso-v3') || '{}'); s.done = s.done || {}; s.done['TV-K1-HV-B05'] = '10/12/2026';
      localStorage.setItem('banlangso-v3', JSON.stringify(s)); window.BLS_DONG_BO && window.BLS_DONG_BO(s); });
    rec('Ngoại tuyến: tiến độ lúc mất mạng được lưu trên máy', await p.evaluate(() => JSON.parse(localStorage.getItem('banlangso-v3')).done['TV-K1-HV-B05'] === '10/12/2026'));
    rec('Ngoại tuyến: tiến độ lúc mất mạng được đánh dấu "chưa đồng bộ"', await p.evaluate(() => localStorage.getItem('banlangso-chua-dong-bo') === '1'));
    // Một bài học có âm thanh khi mất mạng: âm thanh chưa tải thì báo lỗi đúng loại, không trả trang HTML
    const am = await p.evaluate(async () => { try { const r = await fetch('assets/audio/khong-co-tep-nay.mp3'); return r.status + ' ' + r.headers.get('content-type'); } catch (e) { return 'loi-mang'; } });
    rec('Ngoại tuyến: tệp âm thanh chưa lưu thì báo lỗi mạng, không trả nhầm trang HTML', am === 'loi-mang', am);
    // Có mạng trở lại
    await c.setOffline(false); await p.waitForTimeout(2500);
    await p.goto(B + '/index.html#trang-chu'); await p.waitForTimeout(2500);
    const sv = await p.evaluate(async () => (await (await fetch('api/toi/tien-do')).json()).tien_do);
    rec('Đồng bộ: có mạng trở lại, bài học xong lúc mất mạng được gửi lên máy chủ', !!(sv && sv.done && sv.done['TV-K1-HV-B05']), JSON.stringify(sv && sv.done));
    rec('Đồng bộ: tiến độ cũ trên máy chủ không bị mất (bài 1)', !!(sv && sv.done && sv.done['TV-K1-HV-B01']), JSON.stringify(sv && sv.done));
    rec('Đồng bộ: hết cờ "chưa đồng bộ"', await p.evaluate(() => localStorage.getItem('banlangso-chua-dong-bo') !== '1'));
    await c.close();
  }

  rec('Không có lỗi JavaScript trên các trang', loiTrang.length === 0, loiTrang.slice(0, 5).join(' | '));
  await br.close(); S.p.kill();
  fs.writeFileSync(path.join(__dirname, 'ket-qua-v25-di-dong-ngoai-tuyen.json'), JSON.stringify({ ngay: new Date().toISOString(), ket_qua: R, do_giao_dien: BAO_CAO }, null, 1));
  console.log(`\nTỔNG: ${R.filter(r => r[1] === 'Đạt').length}/${R.length} mục đạt`);
  process.exit(R.every(r => r[1] === 'Đạt') ? 0 : 1);
})().catch(e => { console.error(e); try { require("child_process").execSync("fuser -k 8795/tcp"); } catch (x) { /* bỏ qua */ } process.exit(1); });
