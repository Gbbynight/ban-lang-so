# Đưa Bản Làng Số lên mạng (miễn phí, máy tính Windows)

1. Giải nén cả gói vào một thư mục, ví dụ `D:\ban-lang-so`.
2. Bấm đúp tệp **DUA-LEN-MANG.bat**.
   - Nếu Windows hiện "Windows protected your PC": bấm **More info → Run anyway**.
   - Lần đầu, tệp tự tải Node.js và cloudflared (cần Internet, chờ vài phút).
3. Khi cửa sổ hiện **APP ĐÃ LÊN MẠNG** và một đường link `https://….trycloudflare.com`, gửi link đó cho mọi người. Trình duyệt cũng tự mở link.
4. Lần đầu, Notepad mở tệp **MAT-KHAU-BAN-DAU.txt** chứa mật khẩu của 3 tài khoản `admin`, `giaovien`, `user`. Đăng nhập rồi bấm **Đổi mật khẩu** cho cả 3.
5. Muốn tắt app: bấm **Enter** trong cửa sổ đó.

Lưu ý
- Máy tính phải **bật và giữ cửa sổ mở** thì mọi người mới vào được. Nên tắt chế độ ngủ (Settings → System → Power → Sleep: Never).
- **Mỗi lần chạy lại, đường link đổi.** Dữ liệu (tài khoản, bài nộp) vẫn nằm trong `may-chu\du-lieu` của máy này.
- Sao lưu hằng tuần: chép thư mục `may-chu\du-lieu` ra USB.
- Cập nhật bản mới: chép mã mới đè lên, **giữ nguyên** thư mục `may-chu\du-lieu`.
