/* Bản 28 – lập danh sách tệp âm thanh "đã duyệt" theo kết quả máy nghe kiểm tra ngày 10/12/2026
   (tai-lieu: BAO-CAO-KIEM-TRA-GIONG-DOC.md: Toán 218/218, TN&XH kỳ 2 475/475, Tiếng Việt câu, từ, tên bài, hướng dẫn: đúng câu).
   KHÔNG đưa vào: tệp chỉ có MỘT tiếng (âm, tiếng một chữ, số, chữ cái) và tên dấu thanh – máy không phân biệt chắc dấu thanh,
   các tệp này vẫn để "Có tệp · chờ duyệt" cho thầy cô nghe. Chỉ tính tệp có thật trên đĩa.
   Chạy: node cong-cu/duyet_am_thanh_may.js → js/am-thanh-da-duyet.js */
'use strict';
const fs = require('node:fs'), path = require('node:path');
const HL = require('../may-chu/hoc-lieu');
const d = HL.danhMuc('/nonexistent');
const soTieng = t => String(t).replace(/[.,!?;:–—()"“”…-]/g, ' ').trim().split(/\s+/).filter(Boolean).length;
const chuaChac = a => soTieng(a.loi_doc) <= 1 || /^dau-/.test(a.id);
const co = d.am.filter(a => a.co_tep);
const ok = co.filter(a => !chuaChac(a)).map(a => a.id).sort();
const cho = co.filter(chuaChac).map(a => a.id).sort();
/* Bản 29: người dùng quyết định (11/12/2026) duyệt luôn nhóm một tiếng / tên dấu thanh (tệp thu lại bằng Google AI Studio). Ghi riêng để biết nguồn duyệt. */
const out = `/* Tự sinh bởi cong-cu/duyet_am_thanh_may.js – KHÔNG sửa tay.
   ids: ${ok.length} tệp duyệt theo kết quả MÁY NGHE KIỂM TRA khớp lời đọc (10/12/2026).
   ids_nguoi_dung: ${cho.length} tệp một tiếng / tên dấu thanh, duyệt theo quyết định của người phụ trách dự án (11/12/2026); máy không phân biệt chắc dấu thanh. */
window.BLS_AM_DUYET_MAY = { ngay: '10/12/2026', ids: ${JSON.stringify(ok)}, ngay_nguoi_dung: '11/12/2026', ids_nguoi_dung: ${JSON.stringify(cho)} };
`;
fs.writeFileSync(path.join(__dirname, '..', 'js', 'am-thanh-da-duyet.js'), out);
console.log(`Đã duyệt theo máy kiểm tra: ${ok.length}; duyệt theo quyết định người phụ trách: ${cho.length}; tổng có tệp: ${co.length}`);
