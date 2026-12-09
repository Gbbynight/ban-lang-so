# Rà soát bảo mật và âm thanh 10 bài đầu (10/12/2026)

Bản: `ban-lang-so-v8-dang-nhap-am-thanh-12` (dựa trên bản -11). Không đổi học liệu, không đổi giao diện, không đụng dữ liệu trong `may-chu/du-lieu`.

## A. Bảo mật

### Lỗi nghiêm trọng đã sửa
1. **Mật khẩu thử nghiệm công khai có thể bị chiếm tài khoản Admin.** Mật khẩu thử nghiệm của 3 tài khoản ghi trong README, DOC-TRUOC. Nếu máy đã từng chạy `npm start` (tạo CSDL với mật khẩu thử nghiệm) rồi mới bấm DUA-LEN-MANG, thì người lạ có đường link đăng nhập được bằng `admin` và tự "đổi mật khẩu", chiếm luôn quyền Admin. Nay: tài khoản còn mật khẩu thử nghiệm **chỉ đăng nhập được trên chính máy chủ** (`http://localhost:8080`); qua đường link Cloudflare bị từ chối và được hướng dẫn cách đổi. Máy chủ in cảnh báo khi khởi động nếu còn tài khoản như vậy. Không cho đặt lại, tạo mới, đổi sang một trong các mật khẩu thử nghiệm công khai.
2. **Máy khác trong mạng LAN vào thẳng cổng 8080, bỏ qua Cloudflare** và tự ghi địa chỉ giả để lách giới hạn đăng nhập, đăng ký. Nay DUA-LEN-MANG chạy máy chủ chỉ nhận kết nối từ chính máy (`BLS_HOST=127.0.0.1`), cloudflared nối vào `127.0.0.1:8080`.
3. **Chạy sau proxy mà quên `CHE_DO=chinh-thuc`** thì tài khoản mật khẩu tạm không bị buộc đổi. Nay `TIN_PROXY=1` (DUA-LEN-MANG, Docker) tự bật chế độ chính thức.

### Lỗi mức vừa đã sửa
4. Dò mật khẩu bằng nhiều tên đăng nhập từ một máy: thêm giới hạn 20 lần sai mỗi máy trong 10 phút (ngoài giới hạn 5 lần mỗi tài khoản đã có). Bộ đếm có trần 20 000 mục để không bị làm đầy bộ nhớ.
5. Đổi mật khẩu: sai mật khẩu hiện tại 5 lần thì tạm khóa 10 phút (trước đây không giới hạn).
6. Đăng ký: thử trùng tên đăng nhập liên tục (dò danh sách tài khoản) bị chặn sau 30 lần mỗi 10 phút.
7. Làm đầy ổ đĩa: mỗi học viên tối đa 20 bài nộp mỗi giờ và 100 bài đang chờ duyệt; mỗi người tối đa 60 ảnh bài soạn mỗi giờ; mỗi tài khoản tối đa 5 000 dòng kết quả học tập.
8. Học liệu (âm thanh, ảnh) gửi kèm `Cache-Control: public`: Cloudflare có thể lưu lại và đưa cho người **chưa đăng nhập**. Nay là `private`.
9. Trang web lạ nhúng `api/khoi-dong.js` (có tên, tiến độ học viên): nay bị chặn khi trình duyệt báo yêu cầu từ trang khác (`Sec-Fetch-Site: cross-site`). Cookie vẫn `HttpOnly; SameSite=Lax`.
10. Ghi chú nội bộ của Admin về bài học bị gửi xuống máy học viên: đã bỏ.

### Bổ sung tiêu đề bảo mật
`Strict-Transport-Security` (khi chạy HTTPS), `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy: same-origin` (trang khác không nhúng được ghi âm, ảnh, học liệu), CSP `sandbox` cho tệp bài nộp và ảnh bài soạn, cắt kết nối treo (30 giây chờ tiêu đề, 2 phút mỗi yêu cầu).

### Đã kiểm tra, không có lỗi
- Phân quyền ở máy chủ cho mọi API: học viên/giáo viên gọi API Admin → 403; giáo viên chỉ thấy học viên được phân công (kể cả tệp ghi âm, ảnh); học viên chỉ thấy bài của mình.
- Mật khẩu băm scrypt, so sánh thời gian cố định, tên không tồn tại cũng tốn thời gian như tên có thật.
- Tệp nộp: nhận dạng bằng nội dung, tên ngẫu nhiên, không đi ngược thư mục; mã máy chủ, CSDL, tài liệu không tải được qua web.
- Giao diện: mọi chữ do người dùng nhập (họ tên, nhận xét, bài soạn) đều được thoát ký tự trước khi hiện; CSP chặn mã lạ.
- Chống giả mạo yêu cầu: mọi thao tác ghi cần tiêu đề `X-BLS`.

### Kiểm thử
| Bộ kiểm thử | Kết quả |
|---|---|
| `npm run kiem-thu-bao-mat` (mới, các bản sửa ở trên) | 23/23 đạt |
| `npm run kiem-thu` (đăng nhập, phân quyền, giao diện) | 82/82 đạt |
| `npm run kiem-thu-dang-ky` | 60/60 đạt |
| `kiem-thu/kiem-thu-v8-soan-bai.js` | 34/34 đạt |

### Còn lại (không sửa được bằng mã, cần người làm)
- Đổi mật khẩu cả 3 tài khoản ban đầu nếu chưa đổi (xem `MAT-KHAU-BAN-DAU.txt`), xóa tệp đó sau khi đã nhớ.
- Đường link trycloudflare là tạm thời, ai có link đều mở được trang đăng nhập; chỉ gửi trong nhóm lớp.
- Tệp `may-chu/du-lieu` chứa toàn bộ dữ liệu: sao lưu (`npm run sao-luu`) và không chia sẻ thư mục này.

## B. Âm thanh 10 bài đầu: Tiếng Việt, Toán, Tự nhiên và Xã hội kỳ 2

Cách kiểm tra: đọc toàn bộ dữ liệu bài học, gom mọi nút nghe, so với danh mục âm thanh, gói thu âm, tệp thật trên máy chủ; đăng nhập học viên và tải thử từng tệp; đo kỹ thuật từng tệp (định dạng, độ dài, độ to, khoảng lặng, cao độ giọng); so lời đọc với chữ trên màn hình và đáp án.

| Môn | Số lời đọc | Có tệp, phát đúng | Chưa thu âm | Lỗi |
|---|---|---|---|---|
| Tiếng Việt (Học vần bài 1–10) | 234 | **234** | 0 | 0 |
| Toán (bài 1–10) | 239 | 21 (chữ số 0–9, tên 10 bài, 1 lời dẫn) | **218** (Đ586–Đ803) | 0 |
| TN&XH kỳ 2 (bài 1–10) | 485 | 10 (tên 10 bài) | **475** (Đ1375–Đ1849) | 0 |

- **Đúng tệp:** mọi nút nghe trỏ đúng mã, đúng thư mục; không mã nào trùng nghĩa khác nhau giữa các tệp học liệu.
- **Tệp tồn tại:** 265 tệp có, đăng nhập học viên tải được cả 265. 693 mục chưa thu âm là đúng như dự kiến, không phải lỗi; danh sách còn thiếu (`AM-THANH-CON-THIEU-V7.csv`) khớp đúng từng mục.
- **Khớp nội dung:** 333 cặp "chữ trên màn hình – lời đọc" của Tiếng Việt khớp 100%. 197 câu Toán: phép tính, so sánh, số đọc trong lời giải đều đúng và khớp đáp án. 80 câu TN&XH: lời giải khớp ý đáp án. Lời trong ứng dụng khớp 100% với danh mục và gói thu âm (218 + 475 dòng, số Đ liên tục, không trùng tên tệp), nên thu xong chỉ việc chép tệp vào là chạy.
- **Giọng miền Bắc thống nhất (các tệp đã có):** 265 tệp cùng một giọng nữ (cao độ trung bình 160–270 Hz, không có giọng nam hay giọng lạ), không rè, không vỡ tiếng, không im lặng dài. Thanh hỏi và thanh ngã tách rõ (hỏi xuống thấp, ngã vút lên cao: "cỏ – cỗ", "bẻ – bé", "hổ – ngỗng"), đúng cách đọc miền Bắc (miền Nam đọc hai thanh này giống nhau). Máy không nghe hiểu được lời, nên vùng miền vẫn cần giáo viên nghe xác nhận.
- 250 tệp 44,1 kHz, 11 tệp đầu tiên (lời chung, Bài 1) 24 kHz: cùng giọng, phát bình thường.

**Lưu ý giọng đọc:** 693 lời Toán và TN&XH chưa có tệp đang đọc tạm bằng **giọng máy của điện thoại**, có thể là giọng miền Nam tùy máy. Thanh "Đang phát" ghi "(giọng máy tạm thời)". Muốn thống nhất giọng Bắc thì cần thu theo 2 gói: `GOI-THU-AM-TOAN-10-BAI.csv` và `GOI-THU-AM-TNXH-K2-10-BAI.csv` (cùng cách, cùng giọng như đợt Tiếng Việt).

**Giáo viên nên nghe 8 tệp** (để xác nhận vùng miền và tốc độ): `dau/dau-hoi`, `dau/dau-nga`, `tieng/tg-cor`, `tieng/tg-coox`, `tieng/tg-ngoongx`, `tieng/dong-la` và `tieng/dong-be` (đọc chậm, 8 giây cho 6 tiếng), `bai/bai-tv-k1-hv-b09` (đọc chậm hơn các tên bài khác).
