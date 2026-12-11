/* Bản 30 – kiểm tra kỹ thuật toàn bộ tệp MP3 có trong danh mục (cần ffmpeg): giải mã được không, độ dài, âm lượng trung bình/đỉnh,
   tỉ lệ im lặng. KHÔNG sửa tệp nào. Chạy: node cong-cu/kiem_tra_am_thanh_30.js → tai-lieu/v30/KIEM-TRA-AM-THANH-30.csv */
'use strict';
const fs = require('node:fs'), path = require('node:path'), { execFile } = require('node:child_process');
const HL = require('../may-chu/hoc-lieu');
const GOC = path.resolve(__dirname, '..'), RA = path.join(GOC, 'tai-lieu', 'v30'); fs.mkdirSync(RA, { recursive: true });
const ds = HL.danhMuc('/khong-co').am.filter(a => a.co_tep);
const chay = f => new Promise(ok => execFile('ffmpeg', ['-hide_banner', '-nostats', '-v', 'info', '-i', f, '-af', 'volumedetect,silencedetect=n=-45dB:d=0.3', '-f', 'null', '-'], { maxBuffer: 1 << 22 }, (e, so, se) => ok({ e, se: String(se) })));
(async () => {
  const kq = []; let i = 0;
  const lam = async () => { while (i < ds.length) { const a = ds[i++], { e, se } = await chay(path.join(GOC, a.duong));
    const so = re => { const m = re.exec(se); return m ? +m[1] : null; };
    const dur = (() => { const m = /Duration: (\d+):(\d+):([\d.]+)/.exec(se); return m ? m[1] * 3600 + m[2] * 60 + +m[3] : null; })();
    const im = [...se.matchAll(/silence_duration: ([\d.]+)/g)].reduce((s, m) => s + +m[1], 0) + (/silence_start/.test(se) && !/silence_end/.test(se.split('silence_start').pop()) ? 0 : 0);
    kq.push({ id: a.id, duong: a.duong, thu_muc: a.thu_muc, loi_doc: a.loi_doc, hong: !!e || /Invalid|Error/i.test(se) && !/mean_volume/.test(se), dai: dur, tb: so(/mean_volume: (-?[\d.]+) dB/), dinh: so(/max_volume: (-?[\d.]+) dB/), im }); } };
  await Promise.all(Array.from({ length: 8 }, lam));
  kq.sort((a, b) => a.duong.localeCompare(b.duong));
  const vande = x => { const v = []; if (x.hong) v.push('không giải mã được'); if (x.tb == null || x.tb < -50) v.push('gần như câm');
    else if (x.dai && x.im / x.dai > 0.8) v.push('phần lớn là im lặng'); if (x.tb != null && x.tb > -50 && x.tb < -32) v.push('nhỏ hơn hẳn mặt bằng'); if (x.tb != null && x.tb > -12) v.push('to hơn hẳn mặt bằng');
    if (x.dinh != null && x.dinh >= -0.1) v.push('có thể bị vỡ tiếng (chạm đỉnh)'); if (x.dai != null && x.dai < 0.25) v.push('quá ngắn'); return v.join('; '); };
  const o = v => { const t = String(v == null ? '' : v); return /[",\n]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t; };
  fs.writeFileSync(path.join(RA, 'KIEM-TRA-AM-THANH-30.csv'), '﻿' + [['Mã', 'Tệp', 'Lời đọc', 'Độ dài (giây)', 'Âm lượng trung bình (dB)', 'Đỉnh (dB)', 'Im lặng (giây)', 'Vấn đề'].join(','),
    ...kq.map(x => [x.id, x.duong, x.loi_doc, x.dai && x.dai.toFixed(2), x.tb, x.dinh, x.im.toFixed(2), vande(x)].map(o).join(','))].join('\r\n') + '\r\n');
  const tbs = kq.filter(x => x.tb != null).map(x => x.tb).sort((a, b) => a - b), trungVi = tbs[Math.floor(tbs.length / 2)];
  const theo = {}; kq.forEach(x => { const t = theo[x.thu_muc] = theo[x.thu_muc] || { n: 0, tb: [] }; t.n++; if (x.tb != null) t.tb.push(x.tb); });
  const tom = { tong: kq.length, hong: kq.filter(x => x.hong).length, cam: kq.filter(x => x.tb == null || x.tb < -50).length, van_de: kq.filter(x => vande(x)).map(x => ({ id: x.id, van_de: vande(x), tb: x.tb, dai: x.dai })),
    trung_vi_db: trungVi, thap_nhat: tbs[0], cao_nhat: tbs[tbs.length - 1],
    theo_thu_muc: Object.fromEntries(Object.entries(theo).map(([k, t]) => [k, { so_tep: t.n, tb_db: Math.round(t.tb.reduce((s, v) => s + v, 0) / t.tb.length * 10) / 10 }])) };
  fs.writeFileSync(path.join(RA, 'kiem-tra-am-thanh-30.json'), JSON.stringify(tom, null, 1));
  console.log(JSON.stringify(Object.assign({}, tom, { van_de: tom.van_de.length + ' tệp' })), '\n', tom.van_de.slice(0, 30).map(x => `${x.id}: ${x.van_de} (${x.tb} dB, ${x.dai}s)`).join('\n'));
})();
