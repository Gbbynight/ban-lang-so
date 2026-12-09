/* Đặt lại mật khẩu từ máy chủ khi quên mật khẩu Admin (không cần đăng nhập).
   Dùng: npm run dat-mat-khau -- <tên-đăng-nhập>
   Máy sẽ hỏi mật khẩu mới (không hiện trên màn hình lịch sử lệnh). Người dùng phải đổi lại khi đăng nhập. */
'use strict';
const readline = require('node:readline');
const { db, laMatKhauCongKhai } = require('./csdl');
const { bamMatKhau, loiMatKhau } = require('./bao-mat');
const ten = String(process.argv[2] || '').toLowerCase();
const u = db.prepare('SELECT id FROM nguoi_dung WHERE ten_dang_nhap = ?').get(ten);
if (!u) { console.error(`Không có tài khoản "${ten}". Cách dùng: npm run dat-mat-khau -- admin`); process.exit(1); }
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.question(`Mật khẩu mới cho ${ten}: `, mk => {
  rl.close();
  const l = loiMatKhau(mk); if (l) { console.error(l); process.exit(1); }
  if (laMatKhauCongKhai(mk)) { console.error('Mật khẩu này đã ghi công khai trong tài liệu. Hãy chọn mật khẩu khác.'); process.exit(1); }
  db.prepare("UPDATE nguoi_dung SET mat_khau_bam = ?, phai_doi_mk = 1, bi_khoa = 0, sua_luc = datetime('now') WHERE id = ?").run(bamMatKhau(mk), u.id);
  db.prepare('DELETE FROM phien WHERE nguoi_dung_id = ?').run(u.id);
  db.prepare("INSERT INTO nhat_ky(ten_dang_nhap, hanh_dong, chi_tiet) VALUES (?, 'dat-lai-mat-khau', 'Đặt lại từ dòng lệnh máy chủ')").run(ten);
  console.log(`Đã đặt lại mật khẩu cho ${ten} (đã mở khóa nếu đang khóa). Người dùng sẽ được nhắc đổi khi đăng nhập.`);
});
