/* Bản 27 – lập DANH MỤC HỌC LIỆU CÒN THIẾU từ chính mã nguồn (không đoán): ảnh, âm thanh, mẫu chữ, trạng thái 341 mục bài.
   Chạy: node cong-cu/danh_muc_hoc_lieu_27.js  → tai-lieu/v27/DANH-MUC-HOC-LIEU-CON-THIEU-27.md và các tệp CSV đi kèm.
   Ảnh do Admin duyệt trên ứng dụng (du-lieu/anh-duyet) được tính là đã có. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const HL = require('../may-chu/hoc-lieu');
const GOC = path.resolve(__dirname, '..');
const RA = path.join(GOC, 'tai-lieu', 'v27');
fs.mkdirSync(RA, { recursive: true });
const DU_LIEU = path.resolve(process.env.DU_LIEU || path.join(GOC, 'may-chu', 'du-lieu'));
const d = HL.danhMuc(path.join(DU_LIEU, 'anh-duyet'));
const o = v => { const t = String(v == null ? '' : v); return /[",\n]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t; };
const csv = (ten, dong) => fs.writeFileSync(path.join(RA, ten), '﻿' + dong.map(r => r.map(o).join(',')).join('\r\n') + '\r\n');
const bang = (tieu, dong) => `| ${tieu.join(' | ')} |\n|${tieu.map(() => '---').join('|')}|\n` + dong.map(r => `| ${r.map(x => String(x).replace(/\|/g, '/').replace(/\n/g, ' ')).join(' | ')} |`).join('\n') + '\n';

const anhThieu = d.anh.filter(a => !a.co_tep && !a.svg);
const amThieu = d.am.filter(a => !a.co_tep);
const lt = d.lo_trinh;
const dem = m => lt.filter(x => x.muc === m).length;
const hv = lt.filter(x => /^TV-K1-HV-B(0[1-9]|10)$/.test(x.ma_bai));
const mauChu = hv.reduce((s, x) => s + x.mau_chu, 0);

csv('ANH-CON-THIEU-27.csv', [['Mã ảnh', 'Tên tệp', 'Đường dẫn trong dự án', 'Kích thước, định dạng', 'Bài dùng', 'Nội dung cần vẽ', 'Lời nhắc tạo ảnh (Google Flow / ChatGPT)'],
  ...anhThieu.map(a => [a.khoa, path.basename(a.duong), a.duong, a.yeu_cau, a.bai.join(' '), a.mo_ta, a.prompt])]);
csv('AM-THANH-CON-THIEU-27.csv', [['Mã', 'Đường dẫn tệp MP3', 'Nhóm', 'Lời cần đọc', 'Dùng ở', 'Bài'],
  ...amThieu.map(a => [a.id, a.duong, a.loai === 'B' ? 'B – mẫu đọc, chỉ phát tệp ghi âm' : 'A – lời dẫn, máy đọc thay khi thiếu', a.loi_doc, a.dung_o, a.bai.join(' ')])]);
csv('TRANG-THAI-341-BAI-27.csv', [['Mã bài', 'Môn', 'Kỳ', 'Số bài', 'Tên bài', 'Trạng thái', 'Ảnh (có/cần)', 'Âm thanh (có/cần)', 'Mẫu chữ tạm'],
  ...lt.map(x => [x.ma_bai, x.mon, x.ky, x.so_bai, x.ten, { 'chua-co-hoc-lieu': 'Chưa có học liệu', 'thieu-tep': 'Có nội dung, thiếu tệp', 'du-tep-cho-duyet': 'Đủ tệp, chờ giáo viên duyệt' }[x.muc] || x.muc,
    x.anh ? `${x.anh - x.thieu_anh}/${x.anh}` : '', x.am ? `${x.am - x.thieu_am}/${x.am}` : '', x.mau_chu || ''])]);

const theoThuMuc = {}; amThieu.forEach(a => { theoThuMuc[a.thu_muc] = (theoThuMuc[a.thu_muc] || 0) + 1; });
const md = `# Danh mục học liệu còn thiếu – bản 8.0.27

Lập tự động bằng \`node cong-cu/danh_muc_hoc_lieu_27.js\` từ chính mã nguồn học liệu (js/media.js, js/lo-trinh.js, js/hoc-lieu-*.js) và kiểm tra tệp có thật trên đĩa, lúc ${new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' })}.
Không có số liệu ước đoán. Ảnh Admin đã duyệt trên ứng dụng được tính là đã có.

## 1. Tổng quan

| Hạng mục | Số lượng |
|---|---|
| Mục bài trong lộ trình | ${lt.length} |
| – Đủ tệp, chờ giáo viên duyệt | ${dem('du-tep-cho-duyet')} |
| – Có nội dung nhưng thiếu tệp ảnh hoặc âm thanh | ${dem('thieu-tep')} |
| – Chưa có học liệu (chỉ có tên bài) | ${dem('chua-co-hoc-lieu')} |
| Ảnh trong danh mục | ${d.anh.length} (có ${d.anh.filter(a => a.co_tep).length}, thiếu **${anhThieu.length}**) |
| Mục âm thanh trong danh mục | ${d.am.length} (có tệp **${d.am.filter(a => a.co_tep).length}**, thiếu ${amThieu.length}; thiếu nhóm B: ${amThieu.filter(a => a.loai === 'B').length}) |
| Mẫu chữ tạm trong 10 bài Học vần | ${mauChu} |

Tệp đi kèm (mở bằng Excel): \`ANH-CON-THIEU-27.csv\` (tên tệp, đường dẫn, lời nhắc tạo ảnh), \`AM-THANH-CON-THIEU-27.csv\`, \`TRANG-THAI-341-BAI-27.csv\`.

## 2. Ưu tiên: 10 bài Học vần (TV-K1-HV-B01 … B10)

${bang(['Bài', 'Tên', 'Ảnh có/cần', 'Âm thanh có/cần', 'Mẫu chữ tạm', 'Trạng thái'], hv.map(x => [x.ma_bai, x.ten, `${x.anh - x.thieu_anh}/${x.anh}`, `${x.am - x.thieu_am}/${x.am}`, x.mau_chu || '–', x.muc === 'du-tep-cho-duyet' ? 'Đủ tệp, chờ duyệt' : 'Thiếu ảnh']))}
**Mẫu chữ (${mauChu} mục):** ứng dụng đang vẽ mẫu chữ tạm bằng phông chữ máy tính (SVG), có ghi rõ là mẫu tạm. Mẫu chữ viết tay chuẩn phải do giáo viên viết hoặc lấy từ tài liệu đã kiểm duyệt; **không tạo bằng AI vẽ ảnh** và không tự bịa mẫu chữ chính thức.

## 3. Ảnh còn thiếu (${anhThieu.length} ảnh)

Lưu đúng tên và đường dẫn dưới đây (WebP, đúng kích thước). Có 2 cách: (1) trang Quản trị → **Ảnh học liệu** → tạo bằng AI, xem trước, Duyệt; (2) tạo ở Google Flow / ChatGPT bằng lời nhắc trong \`ANH-CON-THIEU-27.csv\`, đổi sang WebP rồi chép vào đúng đường dẫn. Không dùng ảnh khác nội dung để thay thế.

${bang(['Bài', 'Tên tệp', 'Đường dẫn', 'Kích thước', 'Nội dung cần vẽ'], anhThieu.map(a => [a.bai.join(' ') || '–', path.basename(a.duong), a.duong, a.yeu_cau, a.mo_ta]))}
### Phong cách chung cho mọi ảnh (đã ghép sẵn vào từng lời nhắc)

${HL.PHONG_CACH}

## 4. Âm thanh còn thiếu (${amThieu.length} mục)

${bang(['Thư mục', 'Số tệp thiếu'], Object.entries(theoThuMuc).map(([k, v]) => [`assets/audio/${k}/`, v]))}
Nhóm B (mẫu đọc tiếng Việt, chỉ phát bằng tệp ghi âm) thiếu: **${amThieu.filter(a => a.loai === 'B').length}** mục. Các mục thiếu đều thuộc nhóm A (lời dẫn): ứng dụng đọc bằng giọng tiếng Việt có sẵn trên máy, **không dùng giọng nước ngoài**; máy không có giọng Việt thì hiện lời nhắc "Nhờ người hỗ trợ đọc giúp", bài học không bị dừng.
Danh sách đầy đủ lời cần thu âm: \`AM-THANH-CON-THIEU-27.csv\`.
`;
fs.writeFileSync(path.join(RA, 'DANH-MUC-HOC-LIEU-CON-THIEU-27.md'), md);
console.log(`Đã ghi ${path.relative(GOC, RA)}: ${anhThieu.length} ảnh thiếu, ${amThieu.length} âm thanh thiếu, ${lt.length} mục bài, ${mauChu} mẫu chữ tạm.`);
