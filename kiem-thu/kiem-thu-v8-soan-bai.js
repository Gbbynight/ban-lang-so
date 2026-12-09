// Kiểm thử tự động Bản Làng Số V8 – soạn và đăng bài trên ứng dụng (Node 22.13+, Playwright + Chromium).
// Tự chạy 1 máy chủ tạm ở cổng 8793 (CSDL riêng trong thư mục tạm, không đụng dữ liệu thật).
// Luồng: giáo viên soạn, gửi duyệt → Admin trả lại → giáo viên sửa, gửi lại → Admin đăng → học viên học bài → Admin gỡ.
// Chạy: MK_ADMIN=... MK_GIAOVIEN=... MK_HOCVIEN=... [PW=/đường/dẫn/playwright] [SHOT=thư-mục-ảnh] node kiem-thu/kiem-thu-v8-soan-bai.js
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const ROOT = path.join(__dirname, '..');
const MK = { admin: process.env.MK_ADMIN, giaovien: process.env.MK_GIAOVIEN, user: process.env.MK_HOCVIEN };
if (!MK.admin || !MK.giaovien || !MK.user) { console.error('Cần đặt MK_ADMIN, MK_GIAOVIEN, MK_HOCVIEN (mật khẩu thử nghiệm, xem README).'); process.exit(2); }
const { chromium } = require(process.env.PW || 'playwright');
const SHOT = process.env.SHOT || path.join(__dirname, 'anh-chup'); fs.mkdirSync(SHOT, { recursive: true });
const R = []; const rec = (n, ok, x = '') => { R.push([n, ok]); console.log(ok ? 'Đạt     ' : 'KHÔNG ĐẠT', '|', n, '|', String(x).slice(0, 200)); };
const PORT = 8793, BASE = 'http://localhost:' + PORT;
const SLOT = 'TNXH-K2-B11';   /* mục bài chưa có học liệu sẵn (B01–B10 kỳ 2 đã có từ bản -11) */

function khach() {
  let ck = '';
  const f = async (method, url, body) => {
    const headers = { 'X-BLS': '1' }; if (ck) headers.Cookie = ck;
    let b = body; if (body !== undefined && !(body instanceof Buffer)) { headers['Content-Type'] = 'application/json'; b = JSON.stringify(body); }
    const r = await fetch(BASE + url, { method, headers, body: b, redirect: 'manual' });
    const sc = r.headers.get('set-cookie'); if (sc) ck = sc.split(';')[0];
    let j = null; const t = await r.text(); try { j = JSON.parse(t); } catch (e) { j = t; }
    return { s: r.status, j };
  };
  return { f, dn: (ten, mk) => f('POST', '/api/dang-nhap', { ten_dang_nhap: ten, mat_khau: mk }) };
}

(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'bls-soan-'));
  const sv = spawn(process.execPath, ['--no-warnings', path.join(ROOT, 'may-chu/server.js')], { env: Object.assign({}, process.env, { PORT: String(PORT), DU_LIEU: dir }) });
  let log = ''; sv.stdout.on('data', d => { log += d; }); sv.stderr.on('data', d => { log += d; });
  await new Promise((ok, hong) => { const t = setInterval(() => { if (/đang chạy/.test(log)) { clearInterval(t); ok(); } }, 100); setTimeout(() => hong(new Error(log)), 8000); });
  const b = await chromium.launch();
  const errs = [];
  const trang = async (ten, w) => {
    const c = await b.newContext({ viewport: { width: w || 390, height: 900 }, serviceWorkers: 'block' }); const p = await c.newPage();
    p.on('pageerror', e => errs.push(ten + ': ' + e.message));
    p.on('console', m => { if (m.type() === 'error' && !/mp3|Failed to load resource|404/.test(m.text())) errs.push(ten + ': ' + m.text()); });
    await p.goto(BASE + '/dang-nhap.html'); await p.fill('#ten', ten); await p.fill('#mk', MK[ten]);
    await Promise.all([p.waitForNavigation(), p.click('#nutDN')]); await p.waitForTimeout(600); return p;
  };
  try {
    /* ---- phân quyền qua API ---- */
    const hv = khach(), gv = khach(), ad = khach();
    await hv.dn('user', MK.user); await gv.dn('giaovien', MK.giaovien); await ad.dn('admin', MK.admin);
    rec('Học viên không gọi được API soạn bài (403)', (await hv.f('GET', '/api/soan')).s === 403);
    rec('Học viên không đăng được bài (403)', (await hv.f('POST', '/api/qt/soan/1/dang', {})).s === 403);
    const coSan = await gv.f('POST', '/api/soan', { ma_bai: 'TV-K1-HV-B01', noi_dung: { buoc: [] } });
    rec('Không cho soạn đè lên bài đã có học liệu sẵn (TV-K1-HV-B01)', coSan.s === 400, coSan.j && coSan.j.loi);
    for (const m of ['TNXH-K2-B01', 'TNXH-K3-B10']) rec(`Không cho soạn đè lên bài TN&XH đã có học liệu sẵn (${m})`, (await gv.f('POST', '/api/soan', { ma_bai: m, noi_dung: { buoc: [] } })).s === 400);
    const thieu = await gv.f('POST', '/api/soan', { ma_bai: SLOT, noi_dung: { buoc: [{ ten: 'A', dong: [] }] } });
    rec('Lưu nháp được khi bài chưa đủ phần', thieu.s === 201);
    const guiThieu = await gv.f('POST', `/api/soan/${thieu.j.bai.id}/gui`, {});
    rec('Không gửi duyệt được bài thiếu nội dung, thiếu câu hỏi', guiThieu.s === 400, guiThieu.j.loi);
    await gv.f('DELETE', `/api/soan/${thieu.j.bai.id}`);

    /* ---- giáo viên soạn trên giao diện ---- */
    const pg = await trang('giaovien');
    await pg.click('[data-tab="soan"]'); await pg.waitForTimeout(400);
    await pg.click('[data-sb="moi"]'); await pg.waitForSelector('#sbMa');
    await pg.fill('#sbTim', SLOT); await pg.waitForTimeout(100);
    rec('Mục bài đã có học liệu sẵn bị khóa trong danh sách chọn', await pg.$eval('#sbMa', s => { s.innerHTML; return true; }) && (await (async () => { await pg.fill('#sbTim', 'TV-K1-HV-B01'); const d = await pg.$eval('#sbMa option[value="TV-K1-HV-B01"]', o => o.disabled); await pg.fill('#sbTim', '' + SLOT); return d; })()));
    await pg.selectOption('#sbMa', SLOT);
    await pg.fill('#sbMT', 'Kể được tên các thành viên trong gia đình.');
    await pg.fill('#sbt-0', 'Gia đình em');
    await pg.fill('#sbd-0', 'Gia đình em có ông bà, bố mẹ và anh chị em.\nMọi người trong gia đình yêu thương nhau.');
    await pg.setInputFiles('[data-sbanh="0"]', path.join(ROOT, 'assets/images/chang-01.webp'));
    await pg.waitForSelector('.sb-buoc .sb-anh img', { timeout: 8000 });
    rec('Giáo viên tải được ảnh minh họa cho bước', !!(await pg.$('.sb-buoc .sb-anh img')));
    await pg.click('[data-sbf="them-buoc"]');
    await pg.fill('#sbt-1', 'Việc nhà');
    await pg.fill('#sbd-1', 'Em giúp mẹ quét nhà, rửa bát.');
    await pg.fill('#sbq-q-0', 'Ai là người sinh ra bố em?');
    const da0 = await pg.$$('.sb-cac-cau > .sb-cau[data-i="0"] .sb-da'); await da0[0].fill('Ông bà nội'); await da0[1].fill('Anh trai'); await da0[2].fill('Em gái');
    await pg.fill('#sbq-q-1', 'Mọi người trong gia đình đối xử với nhau thế nào?');
    const da1 = await pg.$$('.sb-cac-cau > .sb-cau[data-i="1"] .sb-da'); await da1[0].fill('Cãi nhau'); await da1[1].fill('Yêu thương nhau');
    await pg.check('#sbr-q-1-1');
    await pg.click('[data-sbf="xem"]'); await pg.waitForTimeout(200);
    rec('Xem trước bài khi đang soạn', /Gia đình em/.test(await pg.textContent('.sb-xem')) && /✓ Yêu thương nhau/.test(await pg.textContent('.sb-xem')));
    await pg.screenshot({ path: path.join(SHOT, 'soan-1-xem-truoc.png'), fullPage: true });
    await pg.click('[data-sbx="ve"]');
    await pg.screenshot({ path: path.join(SHOT, 'soan-2-bieu-mau.png'), fullPage: true });
    const tran = await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    rec('Biểu mẫu soạn bài vừa màn hình điện thoại 390px (không tràn ngang)', tran <= 0, tran + 'px');
    rec('Màn hình soạn của giáo viên không có nút Đăng bài', !(await pg.$('[data-sbf="luu-dang"]')) && !!(await pg.$('[data-sbf="luu-gui"]')));
    await pg.click('[data-sbf="luu-gui"]'); await pg.waitForTimeout(700);
    const ds1 = (await gv.f('GET', '/api/soan')).j.bai_soan;
    rec('Giáo viên lưu và gửi Admin duyệt', ds1.length === 1 && ds1[0].trang_thai === 'cho-duyet', ds1.map(x => x.trang_thai));
    const id = ds1[0].id;
    rec('Giáo viên không tự đăng bài qua API (403)', (await gv.f('POST', `/api/qt/soan/${id}/dang`, {})).s === 403);
    rec('Giáo viên không sửa được bài đang chờ duyệt (403)', (await gv.f('PUT', `/api/soan/${id}`, { ma_bai: SLOT, noi_dung: ds1[0].noi_dung })).s === 403);
    rec('Học viên chưa thấy bài chưa đăng', !/TNXH-K2-B11/.test((await hv.f('GET', '/api/bai-dang.js')).j));

    /* ---- Admin trả lại ---- */
    const pa = await trang('admin', 1100);
    await pa.click('[data-tab="soan-bai"]'); await pa.waitForSelector(`[data-sbid="${id}"]`);
    rec('Admin thấy bài chờ duyệt của giáo viên', /Giáo viên thử nghiệm/.test(await pa.textContent(`[data-sbid="${id}"]`)));
    await pa.click(`[data-sb="tra-lai"][data-id="${id}"]`); await pa.waitForTimeout(400);
    rec('Trả lại bắt buộc có nhận xét', (await gv.f('GET', `/api/soan/${id}`)).j.bai.trang_thai === 'cho-duyet');
    await pa.fill(`#sbnx-${id}`, 'Câu hỏi 1 nên hỏi về ông bà.');
    await pa.click(`[data-sb="tra-lai"][data-id="${id}"]`); await pa.waitForTimeout(500);
    const r2 = (await gv.f('GET', `/api/soan/${id}`)).j.bai;
    rec('Admin trả lại bài kèm nhận xét', r2.trang_thai === 'tra-lai' && /ông bà/.test(r2.nhan_xet));

    /* ---- giáo viên sửa, gửi lại ---- */
    await pg.click('[data-sbloc="tra-lai"]'); await pg.waitForSelector(`[data-sb="sua"][data-id="${id}"]`);
    rec('Giáo viên thấy nhận xét của Admin', /ông bà/.test(await pg.textContent('[data-sb-ds]')));
    await pg.click(`[data-sb="sua"][data-id="${id}"]`); await pg.waitForSelector('#sbq-q-0');
    await pg.fill('#sbq-q-0', 'Bố của bố em gọi là gì?'); const d2 = await pg.$$('.sb-cac-cau > .sb-cau[data-i="0"] .sb-da'); await d2[0].fill('Ông nội');
    await pg.click('[data-sbf="luu-gui"]'); await pg.waitForTimeout(700);
    rec('Giáo viên sửa và gửi lại', (await gv.f('GET', `/api/soan/${id}`)).j.bai.trang_thai === 'cho-duyet');

    /* ---- Admin đăng (bấm 2 lần để xác nhận) ---- */
    await pa.click('[data-sbloc="cho-duyet"]'); await pa.waitForSelector(`[data-sb="dang"][data-id="${id}"]`);
    await pa.click(`[data-sb="dang"][data-id="${id}"]`); await pa.waitForTimeout(150);
    rec('Nút Đăng bài hỏi xác nhận (bấm lần nữa)', /lần nữa/.test(await pa.textContent(`[data-sb="dang"][data-id="${id}"]`)));
    await pa.click(`[data-sb="dang"][data-id="${id}"]`); await pa.waitForTimeout(600);
    rec('Admin đăng bài', (await ad.f('GET', `/api/soan/${id}`)).j.bai.trang_thai === 'da-dang');
    await pa.screenshot({ path: path.join(SHOT, 'soan-3-admin.png'), fullPage: true });
    const lai = await ad.f('POST', '/api/soan', { ma_bai: SLOT, noi_dung: (await ad.f('GET', `/api/soan/${id}`)).j.bai.noi_dung });
    rec('Mỗi mục bài chỉ 1 bài đăng (đăng bài thứ hai bị từ chối)', (await ad.f('POST', `/api/qt/soan/${lai.j.bai.id}/dang`, {})).s === 409);
    await ad.f('DELETE', `/api/soan/${lai.j.bai.id}`);
    rec('Giáo viên không sửa được bài đã đăng (403)', (await gv.f('PUT', `/api/soan/${id}`, { ma_bai: SLOT, noi_dung: {} })).s === 403);

    /* ---- học viên học bài đã đăng ---- */
    const ph = await trang('user');
    const st = await ph.evaluate(ma => !!(window.BLS_V6 && window.BLS_V6.BAI[ma] && window.BLS_V6.BAI[ma].soan), SLOT);
    rec('Học viên nhận bài đã đăng trong lộ trình', st);
    await ph.evaluate(ma => { const x = document.createElement('button'); x.dataset.find6 = ma; document.body.append(x); x.click(); x.remove(); }, SLOT);
    await ph.waitForTimeout(400);
    rec('Hộp bài ghi "Admin đã đăng"', /ADMIN ĐÃ ĐĂNG/.test(await ph.textContent('#sheet')));
    await ph.click('[data-v6s="hoc"]'); await ph.waitForTimeout(400);
    await ph.screenshot({ path: path.join(SHOT, 'soan-4-hoc-vien.png'), fullPage: true });
    const anh = await ph.$eval('.sbanh img', i => i.complete && i.naturalWidth > 0).catch(() => false);
    rec('Học viên thấy chữ và ảnh minh họa của bước 1', anh && /yêu thương nhau/.test(await ph.textContent('#lesson')));
    await ph.click('#next'); await ph.waitForTimeout(300); await ph.click('#next'); await ph.waitForTimeout(300);
    await ph.click('[data-v6q="luyen"]').catch(() => {}); await ph.waitForTimeout(500);
    let dung = 0, tong = 0;
    for (let i = 0; i < 5; i++) {
      if (!(await ph.$('#qbox'))) break; tong++;
      const n = await ph.$$eval('#qbox [data-o]', x => x.length);
      for (let j = 0; j < n; j++) { const ok = await ph.evaluate(j => { const o = document.querySelectorAll('#qbox [data-o]')[j]; if (o.disabled) return false; o.click(); return /ok/.test((document.querySelector('#qbox .fb') || {}).className || ''); }, j); if (ok) { dung++; break; } await ph.waitForTimeout(150); }
      const nx = await ph.textContent('#next'); await ph.click('#next'); if (/Xong/.test(nx)) break; await ph.waitForTimeout(200);
    }
    rec('Học viên luyện tập câu hỏi của bài soạn', tong === 2 && dung === 2, `${dung}/${tong}`);
    await ph.goto(BASE + '/index.html#tien-do'); await ph.waitForTimeout(700);
    rec('Trang Tiến độ có nhóm "Bài soạn trên ứng dụng"', /Bài soạn trên ứng dụng/.test(await ph.textContent('#v-tien-do')));

    /* ---- Admin gỡ ---- */
    await pa.click('[data-sbloc="da-dang"]'); await pa.waitForSelector(`[data-sb="go"][data-id="${id}"]`);
    await pa.click(`[data-sb="go"][data-id="${id}"]`); await pa.waitForTimeout(100); await pa.click(`[data-sb="go"][data-id="${id}"]`); await pa.waitForTimeout(600);
    rec('Admin gỡ bài', (await ad.f('GET', `/api/soan/${id}`)).j.bai.trang_thai === 'da-go');
    await ph.goto(BASE + '/index.html'); await ph.waitForTimeout(700);
    rec('Bài đã gỡ không còn với học viên', await ph.evaluate(ma => !window.BLS_V6.BAI[ma], SLOT));
    const nk = (await ad.f('GET', '/api/qt/nhat-ky')).j.nhat_ky.map(x => x.hanh_dong);
    rec('Nhật ký ghi đủ: tạo, gửi duyệt, trả lại, đăng, gỡ', ['tao-bai-soan', 'gui-duyet-bai-soan', 'tra-lai-bai-soan', 'dang-bai-soan', 'go-bai-soan'].every(h => nk.includes(h)));
    rec('Không có lỗi JavaScript trên các trang', !errs.length, errs.join(' | '));
  } catch (e) { rec('Chạy hết kịch bản', false, e.stack); }
  await b.close(); sv.kill();
  const dat = R.filter(x => x[1]).length;
  console.log(`\nTỔNG: ${dat}/${R.length} mục đạt`); process.exit(dat === R.length ? 0 : 1);
})();
