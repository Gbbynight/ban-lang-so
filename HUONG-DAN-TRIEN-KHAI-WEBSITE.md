# Hướng dẫn đưa Bản Làng Số lên Internet – bản 8.0.30

Dành cho người **không chuyên lập trình**. Làm theo từng bước, mỗi bước có cách kiểm tra.
Tài liệu này **chỉ hướng dẫn**: nhóm phát triển **không** tự đăng ký dịch vụ, không tự trả phí, không tự đưa lên tài khoản nào của bạn.
Chi tiết kỹ thuật (biến môi trường, sao lưu, cập nhật) vẫn ở [HUONG-DAN-TRIEN-KHAI.md](HUONG-DAN-TRIEN-KHAI.md).

## 0. Vì sao không dùng GitHub Pages

GitHub Pages chỉ phát trang tĩnh. Bản Làng Số cần **máy chủ Node.js** cho đăng nhập 3 vai trò, cơ sở dữ liệu SQLite, nhận bài nộp (ghi âm, ảnh bài viết), giáo viên duyệt bài, AI soạn bài, AI tạo ảnh, sao lưu.
Trên GitHub Pages các chức năng đó **không chạy**. Chỉ dùng GitHub Pages nếu muốn khoe phần học thử không đăng nhập; không dùng làm phương án duy nhất.

## 1. Chọn cách triển khai

Giá dưới đây là **giá tham khảo** lấy trên trang của nhà cung cấp ngày 11/12/2026. Giá có thể đổi, hãy xem lại trước khi đăng ký.

| Cách | Chi phí tham khảo | Ưu điểm | Nhược điểm | Hợp với |
|---|---|---|---|---|
| **A. Máy tính của xã/trường + Cloudflare Tunnel** | Tunnel miễn phí; cần 1 tên miền (khoảng vài trăm nghìn đồng/năm) nếu muốn địa chỉ cố định | Dữ liệu nằm ở máy của xã; không mở cổng mạng; HTTPS tự có | Máy phải bật suốt; mất điện, mất mạng thì web tắt | Thử nghiệm, trình diễn giám khảo, xã có máy để bàn bật thường xuyên |
| **B. Thuê máy chủ ảo (VPS) Linux** | Khoảng 100–250 nghìn đồng/tháng (1 CPU, 1–2 GB RAM) ở nhà cung cấp trong nước | Chạy ổn định 24/7; một máy dùng cho cả huyện | Cần người biết dùng dòng lệnh khi cài lần đầu | Triển khai lâu dài |
| **C. Dịch vụ đám mây chạy Docker (ví dụ Render)** | Render: gói nhỏ nhất có ổ đĩa khoảng 7 USD/tháng + ổ đĩa 0,25 USD/GB/tháng | Không cần quản lý máy; đưa thẳng từ GitHub | Phải trả bằng thẻ quốc tế; **bắt buộc gắn ổ đĩa lâu dài**, nếu không mỗi lần khởi động lại sẽ mất hết dữ liệu | Đơn vị có thẻ thanh toán quốc tế |

Khuyến nghị: dùng **Cách A** cho đợt dự thi (rẻ, nhanh, có HTTPS); khi triển khai chính thức chuyển sang **Cách B**.

## 2. Việc chung cho mọi cách (bắt buộc)

1. Cài **Node.js 22** (trang nodejs.org, chọn bản LTS 22). Kiểm tra: mở cửa sổ lệnh, gõ `node -v`, thấy `v22…`.
2. Tải mã nguồn: trên GitHub bấm **Code → Download ZIP**, hoặc dùng tệp `ban-lang-so-v8-dang-nhap-am-thanh-30.zip`. Giải nén, ví dụ vào `C:\ban-lang-so`.
3. **Đặt mật khẩu riêng** cho 3 tài khoản gốc (không dùng mật khẩu thử nghiệm trong README):
   lần lượt gõ `npm run dat-mat-khau -- admin`, `npm run dat-mat-khau -- giaovien`, `npm run dat-mat-khau -- user` và nhập mật khẩu mới (xem HUONG-DAN-TRIEN-KHAI.md mục 2).
4. Đặt biến môi trường khi chạy chính thức: `CHE_DO=chinh-thuc`, và `TIN_PROXY=1` nếu chạy sau Cloudflare/Nginx/Render (để nhận đúng HTTPS và địa chỉ người dùng).
5. Khóa Gemini (nếu dùng AI): **chỉ** nhập trong trang Quản trị (mục Cài đặt / Tự soạn từ PDF), hoặc biến môi trường `GEMINI_API_KEY`. **Không** ghi khóa vào mã nguồn, không đưa lên GitHub.
6. Chạy: `npm start`. Mở `http://localhost:8080` để thử.

Kiểm tra: đăng nhập được 3 vai trò; học viên mở bài, nghe được âm thanh.

## 3. Cách A – Máy của xã/trường + Cloudflare Tunnel

1. Tạo tài khoản Cloudflare miễn phí (cloudflare.com). Nếu có tên miền, chuyển tên miền về Cloudflare theo hướng dẫn của Cloudflare.
2. Vào **Zero Trust → Networks → Tunnels → Create a tunnel**, chọn **Cloudflared**, đặt tên `ban-lang-so`.
3. Chọn hệ điều hành (Windows), chép lệnh cài đặt Cloudflare đưa ra, chạy trong cửa sổ lệnh **quyền Administrator**.
4. Ở bước **Public Hostname**: tên miền con ví dụ `hoc.tenmien.vn`, Service: `HTTP`, URL: `localhost:8080`. Lưu.
5. Cho Bản Làng Số tự chạy khi bật máy: dùng Task Scheduler của Windows chạy lệnh `npm start` trong thư mục ban-lang-so khi đăng nhập (tệp `DUA-LEN-MANG.bat` có sẵn dùng cho cách thử nhanh).
6. Mở `https://hoc.tenmien.vn` trên điện thoại (dùng 4G, không dùng wifi của xã) để chắc chắn người ngoài vào được.

Chỉ để thử nhanh, không có tên miền: lệnh `cloudflared tunnel --url http://localhost:8080` cho một địa chỉ tạm `…trycloudflare.com`. Địa chỉ này **đổi mỗi lần chạy**, chỉ dùng để thử, không gửi cho Ban giám khảo.

## 4. Cách B – VPS Linux (Ubuntu 22.04 hoặc 24.04)

```bash
# 1. cài Node.js 22
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash - && sudo apt-get install -y nodejs
# 2. lấy mã nguồn
git clone https://github.com/Gbbynight/ban-lang-so.git && cd ban-lang-so
# 3. đặt mật khẩu riêng cho 3 tài khoản gốc
npm run dat-mat-khau -- admin && npm run dat-mat-khau -- giaovien && npm run dat-mat-khau -- user
# 4. chạy nền, tự khởi động lại (systemd) – xem mẫu ở HUONG-DAN-TRIEN-KHAI.md mục 3 cách B
```
HTTPS: cài Caddy (`sudo apt install caddy`), tệp `/etc/caddy/Caddyfile` chỉ cần 2 dòng: `hoc.tenmien.vn` và `reverse_proxy localhost:8080` (trong ngoặc nhọn). Caddy tự xin chứng chỉ HTTPS miễn phí. Đặt `TIN_PROXY=1`.

## 5. Cách C – Render (hoặc dịch vụ Docker tương tự)

1. Đăng nhập Render bằng GitHub → **New → Web Service** → chọn kho `ban-lang-so`. Render tự nhận `Dockerfile` có sẵn.
2. Chọn gói có trả phí (gói miễn phí **không** giữ dữ liệu).
3. **Disks → Add disk**: Mount path `/du-lieu`, 1 GB là đủ khởi đầu. **Không có bước này sẽ mất toàn bộ tài khoản, bài nộp mỗi lần khởi động lại.**
4. Environment: `CHE_DO=chinh-thuc`, mật khẩu gốc (`MK_ADMIN`… chỉ dùng lần đầu, xem HUONG-DAN-TRIEN-KHAI.md mục 4), `GEMINI_API_KEY` nếu dùng.
5. Deploy. Render cấp địa chỉ `https://…onrender.com` có HTTPS.

## 6. Micro, máy ảnh, HTTPS

Trình duyệt **chỉ cho ghi âm (micro) và chụp ảnh bài viết khi trang chạy HTTPS** (hoặc `localhost`). Cả 3 cách trên đều có HTTPS. Lần đầu học viên bấm ghi âm, điện thoại hỏi quyền micro: bấm **Cho phép**.

## 7. Sao lưu và chuyển máy

- Ứng dụng tự sao lưu mỗi ngày vào `may-chu/du-lieu/sao-luu/` (gồm CSDL: tài khoản, tiến độ, bài nộp, kiểm duyệt âm thanh, bài soạn; ảnh AI đã duyệt; tệp bài nộp).
- **Bản sao ra ngoài máy chủ** (bắt buộc): mỗi tuần chép thư mục `sao-luu` mới nhất sang USB hoặc Google Drive của đơn vị. Trên Windows có thể dùng ứng dụng Google Drive cho máy tính, trỏ vào thư mục này.
- Chuyển sang máy khác: cài theo mục 2 → chép cả thư mục `may-chu/du-lieu` cũ sang → chạy `npm run khoi-phuc` nếu chỉ có bản sao lưu. Kiểm tra đăng nhập, số học viên, bài nộp.

## 8. Tài khoản cho Ban giám khảo

Không đưa mật khẩu Admin thật cho giám khảo. Làm như sau trên **máy trình diễn riêng** (hoặc bản cài riêng, không phải máy có học viên thật):
1. `MK_MO_PHONG='MatKhau-GiamKhao#2026' npm run mo-phong -- --van-tao` → tạo tài khoản **mô phỏng** `mophong-gv1` (giáo viên) và `mophong-hv1` … `mophong-hv6` (học viên). Mọi số liệu ghi rõ "MÔ PHỎNG".
2. Gửi giám khảo: địa chỉ web, tài khoản `mophong-gv1` và `mophong-hv4`, mật khẩu ở bước 1.
3. Nếu giám khảo cần xem trang Quản trị: người phụ trách trình diễn trực tiếp, hoặc tạo bản cài trình diễn riêng với mật khẩu Admin chỉ dùng cho bản đó, đổi ngay sau cuộc thi.
4. Sau cuộc thi: `npm run mo-phong -- --xoa`.

## 9. Kiểm tra sau khi đưa lên mạng

Làm theo danh sách ở HUONG-DAN-TRIEN-KHAI.md mục 6b (đăng nhập 3 vai trò, ghi âm, nộp bài, giáo viên duyệt, mất mạng rồi có mạng lại, sao lưu).
Kết quả trên **iPhone thật, Android thật và địa chỉ web thật chưa được nhóm phát triển kiểm chứng** (máy kiểm thử chỉ có Chromium); người phụ trách cần thử trên điện thoại của học viên.
