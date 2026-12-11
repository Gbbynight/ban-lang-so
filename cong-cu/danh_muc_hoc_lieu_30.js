/* Bản 30 – phân loại 341 mục bài thành 7 nhóm và lập các danh sách cho bản 8.0.30, đọc thẳng từ mã nguồn (không nhập tay, không ước đoán).
   Chạy: npm run danh-muc-30  → tai-lieu/v30/DANH-MUC-HOC-LIEU-CON-THIEU.md, DANH-SACH-30-BAI-UU-TIEN.md, PROMPT-ANH-CON-THIEU.md (+ .csv),
   MAU-CHU-CAN-KIEM-DUYET.md, PHAN-LOAI-341-BAI-30.csv.
   Nhóm chính của mỗi bài là nhóm ĐẦU TIÊN khớp theo thứ tự: 6 chưa xây dựng nội dung → 7 chưa mở cho học viên → 4 thiếu âm thanh → 3 thiếu hình ảnh
   → 5 thiếu mẫu chữ (mẫu viết còn dùng chữ in tạm) → 1 đã hoàn thiện và kiểm duyệt (có xác nhận giáo viên trong lộ trình) → 2 đủ học liệu, chưa kiểm duyệt. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const HL = require('../may-chu/hoc-lieu');
const GOC = path.resolve(__dirname, '..'), RA = path.join(GOC, 'tai-lieu', 'v30');
fs.mkdirSync(RA, { recursive: true });
const DU_LIEU = path.resolve(process.env.DU_LIEU || path.join(GOC, 'may-chu', 'du-lieu'));
const d = HL.danhMuc(path.join(DU_LIEU, 'anh-duyet'));
const w = {}; vm.runInNewContext(fs.readFileSync(path.join(GOC, 'js/mau-chu.js'), 'utf8'), { window: w, document: undefined });
const MC = w.BLS_MAU_CHU;
const ctx = { window: {} }; ['js/lo-trinh.js', 'js/hoc-lieu-v6.js', 'js/hoc-lieu-v7.js', 'js/hoc-lieu-toan.js', 'js/hoc-lieu-tnxh-k2.js', 'js/hoc-lieu-tnxh.js']
  .forEach(f => vm.runInNewContext(fs.readFileSync(path.join(GOC, f), 'utf8'), ctx));
const BAI = (ctx.window.BLS_V6 || {}).BAI || {}, LT = ctx.window.BLS_LO_TRINH.lessons;
const UU_TIEN = [...Array(10)].flatMap((_, i) => { const n = String(i + 1).padStart(2, '0'); return [`TV-K1-HV-B${n}`, `TOAN-K1-B${n}`, `TNXH-K2-B${n}`]; });
const UT = new Set(UU_TIEN);
/* chữ cần tập viết trong mỗi bài (bước k = 'viet' / 'vietso'), bỏ bước tô nét cơ bản */
const viet = {};
for (const [ma, b] of Object.entries(BAI)) {
  const di = x => { if (Array.isArray(x)) return x.forEach(di); if (!x || typeof x !== 'object') return;
    if (/^viet/.test(x.k || '') && Array.isArray(x.items)) x.items.forEach(t => { if (typeof t === 'string') (viet[ma] = viet[ma] || new Set()).add(t); });
    Object.values(x).forEach(di); };
  di(b);
}
const NHOM = { 1: 'Đã hoàn thiện và kiểm duyệt', 2: 'Đủ học liệu, chưa kiểm duyệt', 3: 'Thiếu hình ảnh', 4: 'Thiếu âm thanh', 5: 'Thiếu mẫu chữ', 6: 'Chưa xây dựng nội dung', 7: 'Chưa mở cho học viên' };
const ds = d.lo_trinh.map(x => {
  const l = LT.find(y => y.ma_bai === x.ma_bai) || {}, chu = [...(viet[x.ma_bai] || [])], chuTam = chu.filter(t => !MC.co(t));
  const co = !!BAI[x.ma_bai], k3 = /^TNXH-K3-/.test(x.ma_bai);
  const n = !co ? 6 : k3 ? 7 : x.thieu_am ? 4 : x.thieu_anh ? 3 : chuTam.length ? 5 : l.gv_duyet === true ? 1 : 2;
  return Object.assign({}, x, { nhom: n, chu, chuTam, co, uu_tien: UT.has(x.ma_bai) });
});
const o = v => { const t = String(v == null ? '' : v); return /[",\n]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t; };
const csv = (ten, dong) => fs.writeFileSync(path.join(RA, ten), '﻿' + dong.map(r => r.map(o).join(',')).join('\r\n') + '\r\n');
const bang = (tieu, dong) => `| ${tieu.join(' | ')} |\n|${tieu.map(() => '---').join('|')}|\n` + dong.map(r => `| ${r.map(x => String(x).replace(/\|/g, '/').replace(/\n/g, ' ')).join(' | ')} |`).join('\n') + '\n';
const dem = (arr, n) => arr.filter(x => x.nhom === n).length;
const luc = new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' });
const ut = UU_TIEN.map(m => ds.find(x => x.ma_bai === m)).filter(Boolean);
const anhThieu = d.anh.filter(a => !a.co_tep && !a.svg), anhSvg = d.anh.filter(a => !a.co_tep && a.svg);

csv('PHAN-LOAI-341-BAI-30.csv', [['Mã bài', 'Môn', 'Kỳ', 'Số bài', 'Tên bài', 'Nhóm (1–7)', 'Tên nhóm', 'Ưu tiên bản 30', 'Ảnh có/cần', 'Âm thanh có/cần', 'Chữ tập viết', 'Chữ còn dùng mẫu in tạm'],
  ...ds.map(x => [x.ma_bai, x.mon, x.ky, x.so_bai, x.ten, x.nhom, NHOM[x.nhom], x.uu_tien ? 'Có' : '', x.anh ? `${x.anh - x.thieu_anh}/${x.anh}` : '', x.am ? `${x.am - x.thieu_am}/${x.am}` : '', x.chu.join(' '), x.chuTam.join(' ')])]);

fs.writeFileSync(path.join(RA, 'DANH-MUC-HOC-LIEU-CON-THIEU.md'), `# Danh mục học liệu còn thiếu – bản 8.0.30

Lập tự động bằng \`npm run danh-muc-30\` từ mã nguồn học liệu và kiểm tra tệp có thật trên đĩa, lúc ${luc}. Không có số liệu ước đoán.
Chi tiết từng bài: [PHAN-LOAI-341-BAI-30.csv](PHAN-LOAI-341-BAI-30.csv).

## 1. Phân loại 341 mục bài theo 7 nhóm

Mỗi bài xếp vào **một** nhóm chính, xét theo thứ tự: chưa xây dựng nội dung → chưa mở cho học viên → thiếu âm thanh → thiếu hình ảnh → thiếu mẫu chữ → đã kiểm duyệt → đủ học liệu chưa kiểm duyệt.

${bang(['Nhóm', 'Toàn bộ 341 mục', 'Trong 30 bài ưu tiên'], [1, 2, 3, 4, 5, 6, 7].map(n => [`${n}. ${NHOM[n]}`, dem(ds, n), dem(ut, n)]).concat([['**Tổng**', ds.length, ut.length]]))}
Ghi chú trung thực:
- Nhóm 1 = 0 vì trong lộ trình **chưa bài nào có xác nhận kiểm duyệt nội dung của giáo viên** (trường \`gv_duyet\`). Âm thanh đã duyệt không có nghĩa là cả bài đã được kiểm duyệt chuyên môn.
- Nhóm 5: mẫu chữ đã vẽ theo nét (bản 30) vẫn là **mẫu tham khảo chờ giáo viên kiểm duyệt**; nhóm 5 chỉ gồm bài còn chữ phải dùng chữ in tạm (ví dụ chữ số, chữ hoa).
- Nhóm 6: các bài này hiện trong lộ trình với nhãn "đang biên soạn", học viên không mở vào màn hình trống.
- Nhóm 7: 10 bài TN&XH kỳ 3 đã có nội dung nhưng thiếu ${ds.filter(x => x.nhom === 7).reduce((s, x) => s + x.thieu_am, 0)} tệp âm thanh; mặc định **chưa mở cho học viên**, Admin mở từng bài ở Quản trị → Nội dung bài học khi đủ học liệu.
- Lộ trình 341 mục là khung theo chương trình xóa mù chữ mức độ 1; **chưa hoàn thiện toàn bộ 341 bài**.

## 2. Ảnh còn thiếu

- Ảnh cần tạo (AI hoặc tự vẽ): **${anhThieu.length}** – danh sách tên tệp, đường dẫn, nội dung, lời nhắc: [PROMPT-ANH-CON-THIEU.md](PROMPT-ANH-CON-THIEU.md).
- Mục phải vẽ bằng mã (SVG/canvas, không dùng AI): **${anhSvg.length}**.

${bang(['Bài', 'Số ảnh thiếu'], Object.entries(anhThieu.reduce((r, a) => { (a.bai.length ? a.bai : ['(trang chủ/dùng chung)']).forEach(b => { r[b] = (r[b] || 0) + 1; }); return r; }, {})).sort())}
## 3. Âm thanh còn thiếu

${bang(['Phạm vi', 'Tệp thiếu'], [['30 bài ưu tiên', ut.reduce((s, x) => s + x.thieu_am, 0)], ['TN&XH kỳ 3 (tạm dừng ở bản 30)', ds.filter(x => /^TNXH-K3/.test(x.ma_bai)).reduce((s, x) => s + x.thieu_am, 0)], ['Toàn bộ danh mục âm thanh', d.am.filter(a => !a.co_tep).length]])}
## 4. Mẫu chữ

Xem [MAU-CHU-CAN-KIEM-DUYET.md](MAU-CHU-CAN-KIEM-DUYET.md).
`);

fs.writeFileSync(path.join(RA, 'DANH-SACH-30-BAI-UU-TIEN.md'), `# 30 bài ưu tiên của bản 8.0.30

Lập tự động lúc ${luc}. Nhóm theo cách phân loại ở [DANH-MUC-HOC-LIEU-CON-THIEU.md](DANH-MUC-HOC-LIEU-CON-THIEU.md).

${bang(['Mã bài', 'Môn', 'Tên bài', 'Số bước', 'Ảnh có/cần', 'Âm thanh có/cần', 'Chữ tập viết (mẫu nét / in tạm)', 'Nhóm'],
  ut.map(x => [x.ma_bai, x.mon, x.ten, (BAI[x.ma_bai] && BAI[x.ma_bai].buoc || []).length, x.anh ? `${x.anh - x.thieu_anh}/${x.anh}` : '–', x.am ? `${x.am - x.thieu_am}/${x.am}` : '–',
    x.chu.length ? `${x.chu.length - x.chuTam.length} / ${x.chuTam.length}` : '–', `${x.nhom}. ${NHOM[x.nhom]}`]))}
Tổng: ${[1, 2, 3, 4, 5].map(n => `${NHOM[n]}: ${dem(ut, n)}`).join('; ')}.
`);

csv('PROMPT-ANH-CON-THIEU.csv', [['Mã ảnh', 'Tên tệp', 'Đường dẫn', 'Kích thước', 'Bài', 'Nội dung', 'Lời nhắc'], ...anhThieu.map(a => [a.khoa, path.basename(a.duong), a.duong, a.yeu_cau, a.bai.join(' '), a.mo_ta, a.prompt])]);
fs.writeFileSync(path.join(RA, 'PROMPT-ANH-CON-THIEU.md'), `# Danh sách ảnh còn thiếu và lời nhắc tạo ảnh – bản 8.0.30

${anhThieu.length} ảnh (lập lúc ${luc}). Tạo bằng ChatGPT, Google Flow hoặc Gemini, **đặt tên tệp đúng cột "Tên tệp"** rồi vào Quản trị → Ảnh học liệu → *Nhập ảnh từ công cụ bên ngoài*:
ứng dụng tự nhận tên, đổi sang WebP, thu nhỏ đúng kích thước, lưu thành **bản nháp chờ duyệt**, không ghi đè ảnh đã có. Bản Excel: [PROMPT-ANH-CON-THIEU.csv](PROMPT-ANH-CON-THIEU.csv).
Mẫu chữ, ô li, chữ số, hình học, phép tính **không** tạo bằng AI (ứng dụng vẽ bằng mã).

${anhThieu.map((a, i) => `## ${i + 1}. ${path.basename(a.duong)}\n- Bài: ${a.bai.join(', ') || 'trang chủ / dùng chung'} · Kích thước: ${a.yeu_cau}\n- Đường dẫn: \`${a.duong}\`\n- Nội dung: ${a.mo_ta}\n- Lời nhắc: ${a.prompt}\n`).join('\n')}`);

const tatCaChu = [...new Set(ut.flatMap(x => x.chu))];
fs.writeFileSync(path.join(RA, 'MAU-CHU-CAN-KIEM-DUYET.md'), `# Mẫu chữ viết cần giáo viên kiểm duyệt – bản 8.0.30

Lập tự động lúc ${luc} từ các bước tập viết của 30 bài ưu tiên. Bản 30 vẽ mẫu chữ thường theo **nét** trên ô li (js/mau-chu.js): điểm đặt bút (chấm xanh, số thứ tự nét),
mũi tên hướng viết, điểm dừng bút (chấm đỏ), hoạt hình "Xem cách viết", tô theo mẫu / viết tự do, xóa viết lại; viết bằng chuột hoặc ngón tay.
**Toàn bộ là MẪU THAM KHẢO** do lập trình viên vẽ theo mô tả chữ viết thường tiểu học, **chưa được giáo viên xác nhận chuyên môn**; trên màn hình học viên ghi rõ "Mẫu tham khảo – Chờ giáo viên kiểm duyệt".
Chữ chưa có mẫu nét vẫn hiện chữ in mờ với nhãn "Mẫu tạm – Chờ giáo viên duyệt".

Tổng: ${tatCaChu.length} chữ/tiếng khác nhau; có mẫu nét: ${tatCaChu.filter(t => MC.co(t)).length}; còn dùng chữ in tạm: ${tatCaChu.filter(t => !MC.co(t)).length}.

${bang(['Bài', 'Chữ / tiếng', 'Loại mẫu', 'Giáo viên kiểm (ký, ghi chú)'], ut.flatMap(x => x.chu.map(t => [x.ma_bai, t, MC.co(t) ? 'Mẫu nét tham khảo' : 'Chữ in tạm', ''])))}
Cách kiểm: mở bài → bước tập viết → bấm **▶ Xem cách viết**; đối chiếu chiều cao (theo ô li), điểm đặt bút, thứ tự nét, điểm dừng bút với mẫu chữ trong tài liệu xóa mù chữ. Ghi rõ chữ nào cần sửa; người lập trình sửa đường nét trong js/mau-chu.js.
`);
console.log(JSON.stringify({ nhom: Object.fromEntries([1, 2, 3, 4, 5, 6, 7].map(n => [n, dem(ds, n)])), uu_tien: Object.fromEntries([1, 2, 3, 4, 5, 6, 7].map(n => [n, dem(ut, n)])), anh_thieu: anhThieu.length, anh_svg: anhSvg.length, chu: tatCaChu.length, chu_tam: tatCaChu.filter(t => !MC.co(t)) }));
