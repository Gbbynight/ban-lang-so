/* Sao lưu CSDL và tệp bài nộp (chạy được cả khi máy chủ đang chạy).
   Dùng: npm run sao-luu      → tạo thư mục may-chu/du-lieu/sao-luu/<ngày-giờ>/ */
'use strict';
const fs = require('node:fs'), path = require('node:path');
const { db, THU_MUC, THU_MUC_TEP } = require('./csdl');
const t = new Date(), so = n => String(n).padStart(2, '0');
const ten = `${t.getFullYear()}${so(t.getMonth() + 1)}${so(t.getDate())}-${so(t.getHours())}${so(t.getMinutes())}${so(t.getSeconds())}`;
const dich = path.join(THU_MUC, 'sao-luu', ten);
fs.mkdirSync(dich, { recursive: true });
db.exec(`VACUUM INTO '${path.join(dich, 'ban-lang-so.db').replace(/'/g, "''")}'`);
fs.cpSync(THU_MUC_TEP, path.join(dich, 'tep-nop'), { recursive: true });
console.log('Đã sao lưu vào: ' + dich);
console.log('Khôi phục: dừng máy chủ, chép ban-lang-so.db và thư mục tep-nop vào ' + THU_MUC + ' (thay bản cũ), rồi chạy lại npm start.');
