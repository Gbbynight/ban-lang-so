// Kịch bản kiểm thử tự động phần MỚI của Bản Làng Số V8: Luyện phát âm có chấm điểm.
// Phần cũ (V7.1) vẫn kiểm bằng kiem-thu/kiem-thu-v7.js.
// Nhận dạng giọng nói THẬT không chạy được trong trình duyệt tự động (không có micro, không có giọng người),
// nên kịch bản thay SpeechRecognition bằng bản GIẢ trả về câu chữ định sẵn, để kiểm tra: chấm điểm, chỉ lỗi,
// tô màu, lưu điểm, xin đồng ý, nút micro trong bài, và chế độ dự phòng khi trình duyệt không hỗ trợ.
// Chạy: cd <thư mục kho> && python3 -m http.server 8790 &
//       PW=/đường/dẫn/playwright URL=http://localhost:8790/index.html SHOT=thư-mục-ảnh node kiem-thu/kiem-thu-v8.js
const { chromium } = require(process.env.PW || 'playwright');
const fs = require('fs'), path = require('path');
const ROOT = process.env.ROOT || path.join(__dirname, '..');
const URL = process.env.URL || 'http://localhost:8790/index.html';
const SHOT = process.env.SHOT || '.';
const R = []; const rec = (n, ok, x = '') => { R.push([n, ok ? 'Đạt' : 'Không đạt', String(x)]); console.log((ok ? 'ĐẠT  ' : 'LỖI  ') + n + (x ? ' — ' + x : '')) };
const GIA = nghe => `window.__NGHE=${JSON.stringify(nghe)};window.__N=0;
class SRGia{start(){window.__LANG=this.lang;window.__N++;setTimeout(()=>{const a=[].concat(window.__NGHE).map(t=>({transcript:t,confidence:.8}));a.isFinal=true;
 this.onresult&&this.onresult({resultIndex:0,results:[a]});this.onend&&this.onend()},250)}stop(){}abort(){}}
window.SpeechRecognition=SRGia;window.webkitSpeechRecognition=SRGia;`;

(async () => {
  // ===== 1. Chấm điểm (không cần trình duyệt) =====
  global.window = {}; eval(fs.readFileSync(path.join(ROOT, 'js/phat-am-v8.js'), 'utf8'));
  const C = window.BLS_V8_CHAM;
  const ca = [
    ['cọ', 'cọ', 100, '', 'đọc đúng'], ['cọ', 'co', 75, 'thanh', 'sai dấu thanh'], ['đa', 'da', 70, 'dau', 'sai âm đầu đ/d'],
    ['lá', 'ná', 70, 'dau', 'lẫn l/n'], ['da', 'gia', 100, '', 'd/gi đọc giống nhau (giọng Bắc)'], ['ghế', 'gế', 100, '', 'g/gh cùng âm'],
    ['Bố dỡ đồ.', 'bố dỡ đồ', 100, '', 'câu đúng, bỏ dấu câu, không phân biệt hoa thường'],
    ['Cô Ba có bộ đồ đỏ.', 'cô ba có bộ đồ', 83, 'thieu', 'thiếu 1 tiếng cuối'], ['cá', '', 0, 'thieu', 'không nghe thấy']];
  ca.forEach(([m, h, d, l, ten]) => { const r = C.chamDiem(m, [h]); const loi = r.tung.map(t => t.loi.map(x => x.loai).join('+')).filter(Boolean).join(','); rec(`Chấm điểm: «${m}» / máy nghe «${h}» (${ten}) → ${d} điểm`, r.diem === d && (l ? loi.includes(l) : !loi), `được ${r.diem}, lỗi: ${loi || 'không'}`) });
  rec('Chấm điểm: chọn phương án khớp nhất trong các phương án máy đưa ra', C.chamDiem('cọ', ['có', 'cọ', 'co']).diem === 100);

  const b = await chromium.launch();
  for (const [w, h] of [[360, 780], [1280, 900]]) {
    // ===== 2. Màn Luyện phát âm, xin đồng ý, chấm điểm =====
    const ctx = await b.newContext({ viewport: { width: w, height: h } }); const p = await ctx.newPage(); const err = [];
    p.on('pageerror', e => err.push(e.message));
    await p.addInitScript(GIA(['bố đỡ đồ', 'bố đỡ đồ ạ']));
    await p.goto(URL + '#phat-am'); await p.waitForTimeout(700);
    rec(`${w}px: menu có mục Phát âm, mở được màn Luyện phát âm`, await p.isVisible('#v-phat-am') && (await p.$$('a[href="#phat-am"]:visible')).length > 0);
    rec(`${w}px: báo "Máy này chấm điểm được" khi trình duyệt có nhận dạng giọng nói`, /chấm điểm được/.test(await p.textContent('.pa-tt')));
    const n = await p.$$eval('[data-pa-bai]', x => x.length); rec(`${w}px: có nút chọn bài (Bài 2–10, bài 1 không có tiếng/từ/câu)`, n === 9, n + ' bài');
    await p.click('[data-pa-bai="TV-K1-HV-B04"]'); await p.click('.pa-muc:has-text("Bố dỡ đồ")');
    await p.click('[data-pa-xin]');
    rec(`${w}px: lần đầu bấm micro hiện lời giải thích quyền riêng tư và nút đồng ý`, /không lưu, không ghi lại/.test(await p.textContent('.pa-kq')));
    await p.click('[data-pa-ok]'); await p.waitForTimeout(900);
    const kq = await p.textContent('.pa-kq');
    rec(`${w}px: chấm điểm câu "Bố dỡ đồ." khi máy nghe "bố đỡ đồ": 90 điểm, chỉ ra lỗi âm đầu ở tiếng «dỡ»`, /90\s*\/100/.test(kq) && /«dỡ».*Âm đầu: cần đọc d/.test(kq.replace(/\s+/g, ' ')), kq.replace(/\s+/g, ' ').slice(0, 160));
    rec(`${w}px: nhận dạng dùng tiếng Việt (vi-VN)`, await p.evaluate(() => window.__LANG) === 'vi-VN');
    const mau = await p.$$eval('.pa-t span', x => x.map(s => s.className)); rec(`${w}px: tô màu từng tiếng (xanh đúng, vàng gần đúng)`, mau.join() === 'm-tot,m-kha,m-tot', mau.join());
    const luu = await p.evaluate(() => JSON.parse(localStorage.getItem('banlangso-v3')).v8);
    rec(`${w}px: lưu điểm cao nhất và ngày đồng ý trên máy (localStorage, không lưu giọng nói)`, luu.diem['Bố dỡ đồ.'].b === 90 && !!luu.dongY);
    rec(`${w}px: không tràn ngang`, !(await p.evaluate(w => document.documentElement.scrollWidth > w, w)));
    await p.screenshot({ path: path.join(SHOT, `v8-${w}-phat-am.png`) });
    await p.goto(URL + '#tien-do'); await p.waitForTimeout(400);
    rec(`${w}px: trang Tiến độ có mục Luyện phát âm`, /Luyện phát âm[\s\S]*Đã luyện 1/.test(await p.textContent('#prog')));
    rec(`${w}px: không có lỗi JavaScript`, !err.length, err.join(' | '));
    await ctx.close();
  }
  // ===== 3. Nút micro trong bài học =====
  {
    const ctx = await b.newContext({ viewport: { width: 360, height: 780 } }); const p = await ctx.newPage(); const err = []; p.on('pageerror', e => err.push(e.message));
    await p.addInitScript(GIA('co'));
    await p.goto(URL + '#lo-trinh'); await p.waitForTimeout(400);
    await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('banlangso-v3') || '{}'); s.started = { 'TV-K1-HV-B04': 2 }; s.v8 = { dongY: '1/1/2026', diem: {} }; localStorage.setItem('banlangso-v3', JSON.stringify(s)) });
    await p.reload(); await p.waitForTimeout(400);
    await p.evaluate(() => { const el = document.getElementById('n-TV-K1-HV-B04'); const d = el.closest('details'); if (d) d.open = true; el.scrollIntoView() });
    await p.click('#n-TV-K1-HV-B04'); await p.waitForTimeout(300); await p.click('[data-v6s="hoc"]'); await p.waitForTimeout(400);
    const mic = await p.$$eval('#lesson [data-v8]', x => x.map(b => b.dataset.v8));
    rec('Bài 4, bước Đánh vần: mỗi tiếng có nút "Đọc, chấm điểm"', mic.join() === 'cọ,da,đa', mic.join());
    await p.click('#lesson [data-v8] >> nth=0'); await p.waitForTimeout(300); await p.click('#paSheet [data-pa-mic]'); await p.waitForTimeout(800);
    const kq = (await p.textContent('#paSheet .pa-kq')).replace(/\s+/g, ' ');
    rec('Trong bài: đọc «cọ» thành «co» → 75 điểm, nhắc dấu nặng', /75\s*\/100/.test(kq) && /dấu nặng/.test(kq), kq.slice(0, 140));
    await p.screenshot({ path: path.join(SHOT, 'v8-360-trong-bai.png') });
    for (const [buoc, ten] of [[4, 'Đọc từ'], [6, 'Đọc câu']]) {
      await p.click('[data-close]').catch(() => { }); await p.waitForTimeout(200);
      await p.evaluate(k => { const s = JSON.parse(localStorage.getItem('banlangso-v3')); s.started = { 'TV-K1-HV-B04': k }; localStorage.setItem('banlangso-v3', JSON.stringify(s)) }, buoc);
      await p.goto(URL + '#lo-trinh'); await p.reload(); await p.waitForTimeout(300);
      await p.evaluate(() => { const el = document.getElementById('n-TV-K1-HV-B04'); const d = el.closest('details'); if (d) d.open = true; el.scrollIntoView() });
      await p.click('#n-TV-K1-HV-B04'); await p.waitForTimeout(300); await p.click('[data-v6s="hoc"]'); await p.waitForTimeout(300);
      const m = await p.$$eval('#lesson [data-v8]', x => x.map(b => b.dataset.v8)); rec(`Bài 4, bước ${ten}: có nút micro cho từng mục`, m.length >= 2, m.join(' | '));
    }
    rec('Trong bài: không có lỗi JavaScript', !err.length, err.join(' | '));
    await ctx.close();
  }
  // ===== 4. Dự phòng khi trình duyệt không có nhận dạng giọng nói =====
  {
    const ctx = await b.newContext({ viewport: { width: 360, height: 780 } }); const p = await ctx.newPage();
    await p.addInitScript('delete window.SpeechRecognition; delete window.webkitSpeechRecognition;');
    await p.goto(URL + '#phat-am'); await p.waitForTimeout(500);
    rec('Không có nhận dạng giọng nói (như Firefox): báo rõ, chuyển sang "Ghi âm giọng tôi"', /chưa chấm điểm được/.test(await p.textContent('.pa-tt')) && /Ghi âm giọng tôi/.test(await p.textContent('[data-pa-chinh]')));
    await p.screenshot({ path: path.join(SHOT, 'v8-360-du-phong.png') }); await ctx.close();
  }
  // ===== 5. Lỗi dịch vụ: không nghe thấy, mất quyền micro =====
  {
    const ctx = await b.newContext({ viewport: { width: 360, height: 780 } }); const p = await ctx.newPage();
    await p.addInitScript(`class E{start(){setTimeout(()=>{this.onerror&&this.onerror({error:window.__E});this.onend&&this.onend()},150)}stop(){}abort(){}}window.webkitSpeechRecognition=E;window.SpeechRecognition=E;window.__E='no-speech';
      localStorage.setItem('banlangso-v3',JSON.stringify({v8:{dongY:'x',diem:{}}}));`);
    await p.goto(URL + '#phat-am'); await p.waitForTimeout(400);
    await p.click('[data-pa-mic]'); await p.waitForTimeout(500);
    rec('Lỗi "không nghe thấy": nhắc đọc to, gần micro', /chưa nghe thấy tiếng/.test(await p.textContent('.pa-kq')));
    await p.evaluate(() => window.__E = 'service-not-allowed'); await p.click('[data-pa-mic]'); await p.waitForTimeout(500);
    rec('Dịch vụ nhận dạng bị tắt (iPhone tắt Siri/Đọc chính tả): chuyển sang chế độ ghi âm, có hướng dẫn', /Siri/.test(await p.textContent('.pa-kq')) && /Ghi âm/.test(await p.textContent('[data-pa-chinh]')));
    await ctx.close();
  }
  // ===== 6. Học khi mất mạng: service worker lưu tệp mới =====
  {
    const ctx = await b.newContext(); const p = await ctx.newPage();
    await p.goto(URL); await p.waitForTimeout(500); await p.reload(); await p.waitForTimeout(1500);
    const shell = (/const SHELL = '([^']+)'/.exec(fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8')) || [])[1];
    const co = await p.evaluate(async s => { const c = await caches.open(s); return !!(await c.match(new URL('js/phat-am-v8.js', location.href).href)) }, shell);
    rec(`Service worker: bộ nhớ đệm ${shell} có js/phat-am-v8.js (mở được mục Phát âm khi mất mạng; chấm điểm vẫn cần mạng)`, co);
    await ctx.close();
  }
  await b.close();
  fs.writeFileSync(path.join(__dirname, 'ket-qua-tu-dong-v8.json'), JSON.stringify({ ngay: new Date().toISOString().slice(0, 10), ket_qua: R }, null, 1));
  const loi = R.filter(r => r[1] !== 'Đạt').length; console.log(`\n${R.length - loi}/${R.length} mục đạt.`); process.exit(loi ? 1 : 0);
})();
