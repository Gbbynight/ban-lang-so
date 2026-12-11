/* Bản 30 – RÀ SOÁT TỰ ĐỘNG 10 bài TN&XH kỳ 2: câu hỏi có đáp án nằm trong phương án, không trùng phương án, mọi lời đọc có tệp MP3,
   mọi ảnh được dùng có tệp. Không sửa học liệu. Kiến thức và cách diễn đạt vẫn cần giáo viên xem. Chạy: npm run kiem-tra-tnxh */
'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const GOC = path.resolve(__dirname, '..'), c = { window: {} };
['js/media.js', 'js/lo-trinh.js', 'js/hoc-lieu-v6.js', 'js/hoc-lieu-v7.js', 'js/hoc-lieu-tnxh-k2.js'].forEach(f => vm.runInNewContext(fs.readFileSync(path.join(GOC, f), 'utf8'), c));
const V6 = c.window.BLS_V6, M = c.window.BLS_MEDIA || {}, AUD = Object.assign({}, V6.AUDIO, M.AUDIO), IMG = Object.assign({}, V6.IMAGES, M.IMAGES);
const loi = [], bai = {};
for (const ma of Object.keys(V6.BAI).filter(x => /^TNXH-K2-B(0[1-9]|10)$/.test(x)).sort()) {
  const t = bai[ma] = { buoc: V6.BAI[ma].buoc.length, cau: 0, am: new Set(), anh: new Set(), loi: 0 };
  const di = (x, noi) => {
    if (Array.isArray(x)) return x.forEach(y => di(y, noi)); if (!x || typeof x !== 'object') { if (typeof x === 'string') { if (AUD[x]) t.am.add(x); if (IMG[x]) t.anh.add(x); } return; }
    if (x.opts && 'dap' in x) { t.cau++; if (!x.opts.includes(x.dap)) { t.loi++; loi.push(`${ma} · ${noi}: đáp án "${x.dap}" không có trong phương án`); }
      if (new Set(x.opts).size !== x.opts.length) { t.loi++; loi.push(`${ma} · ${noi}: phương án trùng nhau`); } }
    Object.values(x).forEach(y => di(y, noi));
  };
  V6.BAI[ma].buoc.forEach((s, i) => di(s, `bước ${i + 1} "${s.ten}"`));
  for (const id of t.am) { const f = `assets/audio/${AUD[id][0]}/${id}.mp3`; if (!fs.existsSync(path.join(GOC, f))) { t.loi++; loi.push(`${ma}: thiếu tệp âm thanh ${f}`); } }
  for (const k of t.anh) { if (!fs.existsSync(path.join(GOC, IMG[k][0]))) { t.loi++; loi.push(`${ma}: thiếu ảnh ${IMG[k][0]}`); } }
}
const md = `# Rà soát tự động 10 bài TN&XH kỳ 2 – bản 8.0.30

Chạy thật bằng \`npm run kiem-tra-tnxh\` lúc ${new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' })}. Không sửa học liệu.

| Bài | Số bước | Câu hỏi có đáp án | Lời đọc (MP3) | Ảnh | Lỗi |
|---|---|---|---|---|---|
${Object.entries(bai).map(([m, x]) => `| ${m} | ${x.buoc} | ${x.cau} | ${x.am.size} | ${x.anh.size} | ${x.loi} |`).join('\n')}

${loi.length ? loi.map(x => '- ' + x).join('\n') : '**Không phát hiện lỗi đáp án, tệp âm thanh hay ảnh.**'}

Giới hạn: máy chỉ kiểm cấu trúc (đáp án nằm trong phương án, tệp có thật). Tính đúng của kiến thức, sự phù hợp với đời sống người dân Lạng Sơn và lời đọc khớp chữ cần giáo viên xem lại.
`;
fs.writeFileSync(path.join(GOC, 'tai-lieu', 'v30', 'KIEM-TRA-TNXH-K2-30.md'), md);
console.log(`TN&XH kỳ 2: ${Object.values(bai).reduce((s, x) => s + x.cau, 0)} câu hỏi, ${Object.values(bai).reduce((s, x) => s + x.am.size, 0)} lời đọc, ${loi.length} lỗi.`); loi.forEach(x => console.log('  ' + x));
process.exit(loi.length ? 1 : 0);
