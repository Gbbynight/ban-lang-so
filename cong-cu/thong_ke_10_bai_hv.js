/* Bản 25 – Thống kê học liệu 10 bài đầu Học vần (TV-K1-HV-B01…B10): ảnh, âm thanh, mẫu chữ.
   Chỉ ĐỌC dữ liệu, không sửa học liệu. Chạy: node cong-cu/thong_ke_10_bai_hv.js  → in bảng Markdown + ghi tai-lieu/v25/THONG-KE-10-BAI-HOC-VAN.csv */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const GOC = path.join(__dirname, '..');
const w = {}; for (const f of ['js/media.js', 'js/lo-trinh.js', 'js/hoc-lieu-v6.js', 'js/hoc-lieu-v7.js']) vm.runInNewContext(fs.readFileSync(path.join(GOC, f), 'utf8'), { window: w });
const V6 = w.BLS_V6, M = w.BLS_MEDIA, V7 = w.BLS_V7 || {};
const AUD = Object.assign({}, V6.AUDIO, M.AUDIO), IMG = Object.assign({}, V6.IMAGES, M.IMAGES);
const LT = {}; w.BLS_LO_TRINH.lessons.forEach(x => { LT[x.ma_bai] = x; });
const co = p => fs.existsSync(path.join(GOC, p));
const dong = [['ma_bai', 'loai', 'khoa', 'tep', 'trang_thai', 'ghi_chu']];
const tong = {};
for (const [ma, b] of Object.entries(V6.BAI)) {
  const am = new Set(), anh = new Set(), viet = new Set();
  const di = (x, k) => {
    if (Array.isArray(x)) return x.forEach(y => di(y, k));
    if (x && typeof x === 'object') { for (const [kk, v] of Object.entries(x)) { if (kk === 'k' && v === 'viet') (x.items || []).forEach(t => viet.add(t)); di(v, kk); } return; }
    if (typeof x !== 'string') return;
    if (AUD[x]) am.add(x); else if (IMG[x]) anh.add(x);
    else if (['a', 'dv', 'hd', 'hoi', 'am', 'audio'].includes(k) && /^[a-z0-9-]+$/.test(x)) am.add(x);
    else if (['h', 'hinh'].includes(k) && /^[a-z0-9-]+$/.test(x)) anh.add(x);
  };
  di(b);
  const t = { am: 0, am_thieu: 0, am_ngoai_dm: 0, anh: 0, anh_thieu: 0, anh_cho_xn: 0, viet: viet.size };
  const ten = LT[ma] && LT[ma].audio_ten_bai; if (ten) am.add(ten);
  for (const a of am) {
    const i = AUD[a] || (a === ten ? ['bai'] : null);
    if (!i) { t.am_ngoai_dm++; dong.push([ma, 'âm thanh', a, '', 'không có trong danh mục', '']); continue; }
    const p = `assets/audio/${i[0]}/${a}.mp3`; t.am++;
    if (!co(p)) { t.am_thieu++; dong.push([ma, 'âm thanh', a, p, 'THIẾU TỆP', (i[1] || '').slice(0, 80)]); }
    else dong.push([ma, 'âm thanh', a, p, 'có tệp', '']);
  }
  for (const h of anh) {
    const i = IMG[h]; if (!i) { dong.push([ma, 'ảnh', h, '', 'không có trong danh mục', '']); t.anh_thieu++; continue; }
    t.anh++;
    if (!co(i[0])) { t.anh_thieu++; dong.push([ma, 'ảnh', h, i[0], 'THIẾU TỆP', (i[3] || i[2] || '').slice(0, 80)]); }
    else { const xn = (V7.ANH_CHO_XAC_NHAN || {})[h]; if (xn) t.anh_cho_xn++; dong.push([ma, 'ảnh', h, i[0], xn ? 'có tệp – chờ GV xác nhận' : 'có tệp', '']); }
  }
  for (const v of viet) dong.push([ma, 'mẫu chữ', v, '', 'mẫu tạm (chữ máy), chưa có mẫu chữ viết chuẩn', '']);
  tong[ma] = t;
}
const csv = dong.map(r => r.map(c => /[",\n]/.test(c) ? `"${String(c).replace(/"/g, '""')}"` : c).join(',')).join('\n');
fs.mkdirSync(path.join(GOC, 'tai-lieu/v25'), { recursive: true });
fs.writeFileSync(path.join(GOC, 'tai-lieu/v25/THONG-KE-10-BAI-HOC-VAN.csv'), '﻿' + csv);
console.log('| Bài | Âm thanh (có danh mục) | Thiếu tệp âm thanh | Ảnh | Thiếu ảnh | Ảnh chờ GV xác nhận | Mẫu chữ cần viết |\n|---|---|---|---|---|---|---|');
for (const [ma, t] of Object.entries(tong)) console.log(`| ${ma} | ${t.am} | ${t.am_thieu} | ${t.anh} | ${t.anh_thieu} | ${t.anh_cho_xn} | ${t.viet} (mẫu tạm) |`);
const s = Object.values(tong).reduce((a, t) => { for (const k in t) a[k] = (a[k] || 0) + t[k]; return a; }, {});
console.log(`| **Tổng** | ${s.am} | ${s.am_thieu} | ${s.anh} | ${s.anh_thieu} | ${s.anh_cho_xn} | ${s.viet} |`);
if (s.am_ngoai_dm) console.log('\nMã âm thanh không có trong danh mục:', s.am_ngoai_dm);
