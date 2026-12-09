# Hướng dẫn triển khai – Bản Làng Số V8 (có đăng nhập)

Từ V8, ứng dụng có **máy chủ nhỏ** để đăng nhập, phân quyền và lưu bài nộp. Máy chủ viết bằng Node.js, dùng CSDL SQLite có sẵn trong Node, **không cần cài thêm thư viện**.

> GitHub chỉ dùng để **lưu mã nguồn**. GitHub Pages không chạy được máy chủ, nên không có đăng nhập ở đó.

---

## 1. Chạy thử trên máy tính (5 phút)

1. Cài **Node.js bản LTS** (22.13 trở lên) từ <https://nodejs.org>. Cài xong, mở **Terminal** (Windows: *Command Prompt* hoặc *PowerShell*) và gõ `node -v` để kiểm tra, ví dụ thấy `v22.x` hoặc `v24.x` là được.
2. Tải mã về (GitHub → **Code → Download ZIP**), giải nén.
3. Mở Terminal **trong thư mục đã giải nén** rồi chạy:
   ```bash
   npm start
   ```
4. Thấy dòng `Bản Làng Số V8 đang chạy: http://localhost:8080` thì mở địa chỉ đó trên trình duyệt.
5. Đăng nhập bằng tài khoản thử nghiệm:

   | Vai trò | Tên đăng nhập | Mật khẩu thử nghiệm |
   |---|---|---|
   | Quản trị viên | `admin` | `Admin@2026` |
   | Giáo viên | `giaovien` | `GiaoVien@2026` |
   | Học viên | `user` | `HocVien@2026` |

Dừng máy chủ: bấm `Ctrl + C` trong Terminal. Dữ liệu vẫn còn trong `may-chu/du-lieu/`.

> **Lưu ý:** không mở thẳng tệp `index.html` (bấm đúp) và không dùng máy chủ tĩnh như Live Server, GitHub Pages hay `python -m http.server`. Mở như vậy thì không có đăng nhập, góc trên trang sẽ hiện **“Chưa chạy máy chủ: chưa đăng nhập”**. Phải chạy `npm start` rồi mở `http://localhost:8080`.

---

## 2. Trước khi dùng chính thức (bắt buộc)

1. **Đổi mật khẩu cả 3 tài khoản thử nghiệm.** Đăng nhập từng tài khoản → nút **Đổi mật khẩu**. Hoặc Admin vào **Tài khoản → Đặt lại mật khẩu**.
   - Cách khác: đặt mật khẩu riêng **ngay từ lần chạy đầu** bằng biến môi trường (khi CSDL còn trống):
     ```bash
     MK_ADMIN='...' MK_GIAOVIEN='...' MK_HOCVIEN='...' npm start
     ```
2. Chạy ở **chế độ chính thức**: đặt biến môi trường `CHE_DO=chinh-thuc`. Khi đó tài khoản nào còn mật khẩu thử nghiệm hoặc mật khẩu tạm do Admin đặt lại **sẽ bị buộc đổi mật khẩu** trước khi làm bất cứ việc gì.
3. Nên **khóa hoặc xóa** tài khoản `user` và `giaovien` thử nghiệm, tạo tài khoản thật cho từng giáo viên, học viên (Admin → **Tài khoản → Thêm tài khoản**), rồi **Phân công** học viên cho giáo viên.
4. **Chạy qua HTTPS** (đường link `https://`). Điện thoại chỉ cho dùng micro để ghi âm, luyện phát âm và giữ đăng nhập an toàn khi trang chạy HTTPS.
5. Thông báo cho học viên: bài nộp (giọng đọc, ảnh vở) được lưu để giáo viên chấm; chỉ giáo viên phụ trách và quản trị viên xem được.

---

## 3. Đưa lên mạng – chọn một trong ba cách

### Cách A. Máy tính của xã/trường + Cloudflare Tunnel (miễn phí, dễ nhất)
Phù hợp khi có một máy tính để bật thường xuyên.
1. Làm như **mục 1** trên máy đó, chạy `CHE_DO=chinh-thuc TIN_PROXY=1 npm start`
   (Windows PowerShell: `$env:CHE_DO='chinh-thuc'; $env:TIN_PROXY='1'; npm start`).
2. Cài **cloudflared** (Cloudflare) và chạy `cloudflared tunnel --url http://localhost:8080`. Máy in ra một đường link `https://….trycloudflare.com` để học viên mở trên điện thoại.
   Link tạm này đổi mỗi lần chạy; muốn link cố định thì tạo *named tunnel* với tên miền riêng (xem hướng dẫn của Cloudflare).
3. Chỉ dùng trong mạng nội bộ (không cần Internet) thì mở `http://<địa-chỉ-IP-máy>:8080`. Lưu ý: không có HTTPS thì điện thoại **không ghi âm trực tiếp được**; ứng dụng sẽ tự chuyển sang nút **Chọn tệp ghi âm** (mở trình ghi âm của điện thoại).

### Cách B. Máy chủ thuê (VPS) chạy Linux
1. Cài Node.js 22 LTS, chép mã lên (hoặc `git clone` kho riêng tư).
2. Chạy nền bằng systemd hoặc `pm2`, với biến môi trường `CHE_DO=chinh-thuc TIN_PROXY=1 PORT=8080`.
3. Đặt **Nginx** hoặc **Caddy** phía trước để có HTTPS (Caddy tự xin chứng chỉ). Ví dụ Caddyfile:
   ```
   hoc.ten-mien-cua-xa.vn {
     reverse_proxy localhost:8080
   }
   ```

### Cách C. Dịch vụ đám mây chạy Docker (Railway, Render, Fly.io…)
1. Kết nối kho GitHub với dịch vụ; dịch vụ tự dùng `Dockerfile` có sẵn.
2. **Bắt buộc gắn ổ đĩa lưu trữ lâu dài** (*volume / persistent disk*) vào đường dẫn `/du-lieu`. Không gắn thì **mỗi lần khởi động lại sẽ mất hết tài khoản và bài nộp**. Gói miễn phí của nhiều dịch vụ không có ổ đĩa lâu dài – hãy kiểm tra trước.
3. Đặt biến môi trường `CHE_DO=chinh-thuc` (Dockerfile đã đặt sẵn `TIN_PROXY=1`, `DU_LIEU=/du-lieu`).

---

## 4. Biến môi trường

| Biến | Mặc định | Ý nghĩa |
|---|---|---|
| `PORT` | `8080` | Cổng chạy |
| `CHE_DO` | (thử nghiệm) | `chinh-thuc`: bắt buộc đổi mật khẩu thử nghiệm, mật khẩu tạm |
| `DU_LIEU` | `may-chu/du-lieu` | Thư mục chứa CSDL `ban-lang-so.db` (cả bài soạn trên ứng dụng), tệp bài nộp `tep-nop/`, ảnh bài soạn `anh-bai-soan/` |
| `TIN_PROXY` | (tắt) | `1` khi chạy sau Nginx/Caddy/Cloudflare/dịch vụ đám mây: lấy đúng IP người dùng, bật cookie `Secure`, HSTS. **Từ 10/12/2026: bật `TIN_PROXY` thì tự áp dụng chế độ chính thức**, và tài khoản còn mật khẩu thử nghiệm công khai không đăng nhập qua mạng được (chỉ đăng nhập được trên chính máy chủ, `http://localhost:8080`, để đổi mật khẩu) |
| `BLS_HOST` | (mọi địa chỉ) | `127.0.0.1`: chỉ nhận kết nối từ chính máy này. `DUA-LEN-MANG.bat` đặt sẵn để máy khác trong mạng LAN không vào thẳng cổng 8080 (bỏ qua Cloudflare) |
| `MK_ADMIN`, `MK_GIAOVIEN`, `MK_HOCVIEN` | (không) | Mật khẩu riêng cho 3 tài khoản ở **lần chạy đầu** |

---

## 5. Sao lưu, khôi phục, quên mật khẩu

- **Sao lưu** (chạy được cả khi máy chủ đang chạy): `npm run sao-luu` → tạo thư mục `may-chu/du-lieu/sao-luu/<ngày-giờ>/` gồm CSDL (cả bài soạn), tệp bài nộp và ảnh bài soạn. Nên chép thư mục này ra USB hoặc ổ khác **mỗi tuần**.
- **Khôi phục:** dừng máy chủ, chép `ban-lang-so.db`, thư mục `tep-nop` và `anh-bai-soan` từ bản sao lưu vào `may-chu/du-lieu/` (thay bản cũ), chạy lại `npm start`.
- **Quên mật khẩu Admin:** trên máy chạy máy chủ, gõ `npm run dat-mat-khau -- admin`, nhập mật khẩu mới. Tài khoản được mở khóa và sẽ phải đổi mật khẩu khi đăng nhập.
- Người dùng khác quên mật khẩu: Admin vào **Tài khoản → Đặt lại mật khẩu**.

---

## 6. Cập nhật lên bản mới

1. Sao lưu (`npm run sao-luu`).
2. Thay mã nguồn bằng bản mới, **giữ nguyên** thư mục `may-chu/du-lieu/`.
3. Chạy lại `npm start` (hoặc `DUA-LEN-MANG.bat`). CSDL tự giữ dữ liệu cũ và tự thêm phần còn thiếu (ví dụ bản có đăng ký học viên thêm cột *chờ duyệt*; tài khoản cũ không bị ảnh hưởng).

---

## 7. Kiểm thử tự động

```bash
npx playwright install chromium     # chỉ lần đầu
MK_ADMIN='Admin@2026' MK_GIAOVIEN='GiaoVien@2026' MK_HOCVIEN='HocVien@2026' npm run kiem-thu
```
Kịch bản tự chạy 2 máy chủ tạm với CSDL riêng (không đụng dữ liệu thật), kiểm tra quyền của cả 3 vai trò ở máy chủ và trên giao diện điện thoại, máy tính. Kết quả ghi vào `kiem-thu/ket-qua-v8-dang-nhap.json`.

Kiểm thử học viên tự đăng ký và Admin duyệt: `npm run kiem-thu-dang-ky` (cùng 3 biến mật khẩu như trên), kết quả ở `kiem-thu/ket-qua-v8-dang-ky.json`.
