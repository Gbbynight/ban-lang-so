/* Bản 30 – KIỂM TRA TỰ ĐỘNG ĐÁP ÁN 10 bài Toán (TOAN-K1-B01…B10): tính lại từng câu từ số liệu trong bài, so với đáp án ghi trong học liệu.
   Không sửa học liệu. Chạy: npm run kiem-tra-toan → in kết quả và ghi tai-lieu/v30/KIEM-TRA-DAP-AN-TOAN-30.md. Mã thoát 1 nếu có câu sai. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const GOC = path.resolve(__dirname, '..'), c = { window: {} };
['js/media.js', 'js/lo-trinh.js', 'js/hoc-lieu-v6.js', 'js/hoc-lieu-v7.js', 'js/hoc-lieu-toan.js'].forEach(f => vm.runInNewContext(fs.readFileSync(path.join(GOC, f), 'utf8'), c));
const V6 = c.window.BLS_V6, AUD = Object.assign({}, V6.AUDIO, (c.window.BLS_MEDIA || {}).AUDIO);
const tinh = (a, op, b) => op === '+' ? a + b : op === '-' ? a - b : NaN;
const ss = (a, b) => a > b ? '>' : a < b ? '<' : '=';
const amPhep = (a, op, b) => `pt-${a}-${op === '+' ? 'c' : 't'}-${b}`;
const loi = [], dem = { cau: 0, dung: 0 }, theoBai = {};
function ghi(ma, noi, ok, mo) { dem.cau++; theoBai[ma] = theoBai[ma] || { cau: 0, sai: 0 }; theoBai[ma].cau++; if (ok) dem.dung++; else { theoBai[ma].sai++; loi.push(`${ma} · ${noi}: ${mo}`); } }
function amCo(ma, noi, id) { if (id && !AUD[id] && !fs.existsSync(path.join(GOC, 'assets/audio', 'toan', id + '.mp3'))) { /* chỉ cảnh báo, không tính sai đáp án */ canhBao.push(`${ma} · ${noi}: chưa thấy âm thanh "${id}" trong danh mục`); } }
const canhBao = [];
for (const ma of Object.keys(V6.BAI).filter(x => /^TOAN-K1-B(0[1-9]|10)$/.test(x)).sort()) {
  V6.BAI[ma].buoc.forEach((s, i) => {
    const noi = `bước ${i + 1} "${s.ten}"`;
    if (s.k === 'demso') s.items.forEach(x => ghi(ma, noi, x.a === 'so-' + x.n, `${x.ten}: số ${x.n} nhưng âm thanh ${x.a}`));
    if (s.k === 'dauss') s.items.forEach(x => { ghi(ma, noi, x.am === `ss-${x.a}-${x.b}`, `so sánh ${x.a} và ${x.b}: âm thanh ${x.am}`); });
    if (s.k === 'phep') s.items.forEach(x => { const r = tinh(x.a, x.op, x.b); ghi(ma, noi, r >= 0 && x.apt === amPhep(x.a, x.op, x.b) && (x.r == null || x.r === r), `${x.a} ${x.op} ${x.b}`);
      const so = (x.ke || '').match(/\d+/g); if (so && so.length >= 2) ghi(ma, noi + ' (lời kể)', +so[0] === x.a && +so[1] === x.b, `lời kể "${x.ke}" không khớp ${x.a} ${x.op} ${x.b}`); });
    if (s.k === 'bang') (s.nhom || []).flat().forEach(x => ghi(ma, noi, tinh(x.a, s.op, x.b) === x.r && x.am === amPhep(x.a, s.op, x.b), `${x.a} ${s.op} ${x.b} = ${x.r} (âm thanh ${x.am})`));
    if (s.k === 'timhinh') (s.vong || []).forEach(v => ghi(ma, noi, v.canh.includes(v.h), `vòng tìm "${v.h}" không có hình đúng`));
    (s.vong || []).filter(v => v.kieu).forEach((v, j) => {
      const n2 = `${noi}, câu ${j + 1} (${v.kieu})`; let dung;
      switch (v.kieu) {
        case 'dem': case 'chuc': dung = String(v.n); break;
        case 'so-thieu': { const d = v.day, k = d.indexOf(null); let st = null;
          for (let t = 0; t + 1 < d.length; t++) if (d[t] != null && d[t + 1] != null) { st = d[t + 1] - d[t]; break; }
          dung = String(k > 0 ? d[k - 1] + st : d[1] - st); break; }
        case 'chon-nhom': { const [x, y] = v.nhom, hoi = /nhiều/.test(v.cau) ? 'nhieu' : /ít/.test(v.cau) ? 'it' : ''; dung = hoi === 'nhieu' ? v.ten[x > y ? 0 : 1] : hoi === 'it' ? v.ten[x < y ? 0 : 1] : null; break; }
        case 'so-sanh': dung = ss(v.a, v.b); break;
        case 'lon-nhat': dung = String(v.loai === 'lon' ? Math.max(...v.so) : Math.min(...v.so)); break;
        case 'tinh': dung = String(tinh(v.a, v.op, v.b)); break;
        case 'tranh-phep': dung = `${v.a} ${v.op} ${v.b} = ${tinh(v.a, v.op, v.b)}`; break;
        case 'chon-phep': { const ok = v.opts.filter(o => { const m = /^(\d+) ([+-]) (\d+)$/.exec(o); return m && tinh(+m[1], m[2], +m[3]) === v.r; }); ghi(ma, n2, ok.length === 1 && ok[0] === v.dap, `có ${ok.length} phương án đúng (${ok.join(', ')}), đáp án ghi "${v.dap}"`); dung = undefined; break; }
        case 'so-o': { ghi(ma, n2, tinh(v.a, v.op, v.b) === v.r, `${v.a} ${v.op} ${v.b} ≠ ${v.r}`); dung = String(v[v.an]); break; }
        case 'tinh2': dung = String(tinh(tinh(v.a, v.o1, v.b), v.o2, v.c)); break;
        case 'hinh-ten': dung = undefined; canhBao.push(`${ma} · ${n2}: "${v.hinh}" → "${v.dap}" cần người kiểm bằng mắt (hình vẽ)`); break;
        default: canhBao.push(`${ma} · ${n2}: chưa có quy tắc kiểm tự động`);
      }
      if (dung !== undefined) ghi(ma, n2, dung === v.dap, `tính lại được "${dung}", đáp án ghi "${v.dap}"`);
      if (v.opts) { ghi(ma, n2 + ' – phương án', v.opts.includes(v.dap) && new Set(v.opts).size === v.opts.length, `đáp án "${v.dap}" không nằm trong / trùng phương án ${JSON.stringify(v.opts)}`);
        if (dung !== undefined && dung !== null) ghi(ma, n2 + ' – chỉ một phương án đúng', v.opts.filter(o => o === dung).length === 1, `số phương án đúng khác 1`); }
      amCo(ma, n2, v.a_dap);
    });
  });
}
const md = `# Kiểm tra tự động đáp án 10 bài Toán – bản 8.0.30

Chạy thật bằng \`npm run kiem-tra-toan\` lúc ${new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' })}. Máy tính lại từng phép tính, so sánh, đếm, dãy số từ số liệu trong bài rồi so với đáp án ghi trong học liệu; không sửa học liệu.

- Số mục kiểm: **${dem.cau}**, đúng: **${dem.dung}**, sai: **${dem.cau - dem.dung}**.

| Bài | Mục kiểm | Sai |
|---|---|---|
${Object.entries(theoBai).map(([m, x]) => `| ${m} | ${x.cau} | ${x.sai} |`).join('\n')}

${loi.length ? '## Mục sai\n\n' + loi.map(x => '- ' + x).join('\n') : '**Không phát hiện đáp án sai.**'}

## Cần người kiểm bằng mắt (${canhBao.length})

${canhBao.map(x => '- ' + x).join('\n') || '(không có)'}

Giới hạn: máy chỉ kiểm tính đúng của con số và phép tính. Hình vẽ (số vật trong tranh, hình học), lời đọc và cách diễn đạt vẫn cần giáo viên Toán xem lại.
`;
fs.mkdirSync(path.join(GOC, 'tai-lieu', 'v30'), { recursive: true });
fs.writeFileSync(path.join(GOC, 'tai-lieu', 'v30', 'KIEM-TRA-DAP-AN-TOAN-30.md'), md);
console.log(`Toán: ${dem.cau} mục kiểm, ${dem.dung} đúng, ${dem.cau - dem.dung} sai; ${canhBao.length} mục cần kiểm bằng mắt.`); loi.forEach(x => console.log('  SAI: ' + x));
process.exit(loi.length ? 1 : 0);
