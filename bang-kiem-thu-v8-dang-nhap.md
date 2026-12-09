# Bảng kiểm thử V8 – Đăng nhập và phân quyền 3 vai trò

Ngày chạy: 08/12/2026 · Kịch bản: `kiem-thu/kiem-thu-v8-dang-nhap.js` (Playwright + Chromium 158, micro giả lập) · **Kết quả: 82/82 mục đạt.**

Kịch bản tự chạy 2 máy chủ tạm với CSDL riêng: chế độ thử nghiệm và chế độ chính thức. Ngoài ra, kịch bản kiểm thử Luyện phát âm của V8 (`kiem-thu/kiem-thu-v8.js`) chạy lại trên bản gộp: **41/41 đạt**.

## A. Phân quyền kiểm tra ở máy chủ (API, trang, tệp)

| # | Mục kiểm thử | Kết quả | Ghi chú |
|---|---|---|---|
| 1 | Admin đăng nhập, chuyển đến trang quản trị | ✅ Đạt | {"id":1,"ten_dang_nhap":"admin","ho_ten":"Quản trị viên","vai_tro":"admin","ten_vai_tro":"Quản trị viên","phai_doi_mk":t |
| 2 | Giáo viên đăng nhập, chuyển đến trang giáo viên | ✅ Đạt | /giao-vien.html |
| 3 | Học viên đăng nhập, chuyển đến ứng dụng học | ✅ Đạt | /index.html |
| 4 | Cookie phiên có HttpOnly và SameSite | ✅ Đạt |  |
| 5 | Sai mật khẩu bị từ chối, báo tiếng Việt | ✅ Đạt | Tên đăng nhập hoặc mật khẩu chưa đúng. Hãy thử lại. |
| 6 | Nhập sai 5 lần thì tạm khóa đăng nhập (chống dò mật khẩu) | ✅ Đạt | Bạn nhập sai nhiều lần. Hãy đợi 10 phút rồi thử lại. |
| 7 | Chưa đăng nhập: API trả 401 | ✅ Đạt |  |
| 8 | Chưa đăng nhập: mở ứng dụng học bị chuyển về trang đăng nhập | ✅ Đạt | /dang-nhap.html |
| 9 | Chưa đăng nhập: mở trang quản trị bị chuyển về trang đăng nhập | ✅ Đạt |  |
| 10 | Chưa đăng nhập: không tải được học liệu (401) | ✅ Đạt |  |
| 11 | Không lộ mã máy chủ, CSDL, tệp cấu hình qua web | ✅ Đạt | 6 đường dẫn đều 404 |
| 12 | Chống giả mạo yêu cầu: thao tác ghi thiếu tiêu đề X-BLS bị chặn | ✅ Đạt |  |
| 13 | Học viên gọi 11 API quản trị/giáo viên: tất cả bị máy chủ từ chối (403) | ✅ Đạt | 11/11 bị chặn |
| 14 | Học viên mở trang quản trị: bị chuyển về ứng dụng học | ✅ Đạt | /index.html |
| 15 | Học viên mở trang giáo viên: bị chuyển về ứng dụng học | ✅ Đạt | /index.html |
| 16 | Giáo viên gọi 8 API quản trị (tài khoản, phân quyền, nội dung bài, cài đặt): tất cả bị từ chối (403) | ✅ Đạt | 8/8 bị chặn |
| 17 | Giáo viên mở trang quản trị: bị chuyển về trang giáo viên | ✅ Đạt | /giao-vien.html |
| 18 | Giáo viên không nộp bài thay học viên | ✅ Đạt |  |
| 19 | Học viên nộp bản ghi âm | ✅ Đạt | {"ok":true,"bai":{"id":1,"hoc_vien_id":3,"hoc_vien":"Học viên thử nghiệm","hv_ten_dn":"user","ma_bai":"TV-K1-HV-B02","lo |
| 20 | Học viên nộp ảnh bài viết | ✅ Đạt |  |
| 21 | Tệp giả ảnh (thực chất là mã) bị từ chối | ✅ Đạt | Tệp không phải ảnh (JPG, PNG, WEBP, HEIC). Hãy chụp lại. |
| 22 | Mã bài không có trong lộ trình bị từ chối | ✅ Đạt |  |
| 23 | Admin thêm tài khoản học viên mới | ✅ Đạt |  |
| 24 | Mật khẩu yếu bị từ chối khi tạo tài khoản | ✅ Đạt | Mật khẩu cần ít nhất 8 ký tự. |
| 25 | Giáo viên chỉ thấy bài của học viên được phân công | ✅ Đạt | user,user |
| 26 | Giáo viên không nghe được bài của học viên không được phân công | ✅ Đạt |  |
| 27 | Giáo viên không duyệt được bài của học viên không được phân công | ✅ Đạt |  |
| 28 | Học viên không xem được bài nộp của học viên khác | ✅ Đạt |  |
| 29 | Danh sách bài nộp của học viên chỉ có bài của chính mình | ✅ Đạt |  |
| 30 | Giáo viên nghe được bài ghi âm của học viên được phân công | ✅ Đạt |  |
| 31 | Tệp ghi âm hỗ trợ tua (Range 206, cần cho iPhone) | ✅ Đạt |  |
| 32 | Yêu cầu làm lại phải kèm nhận xét | ✅ Đạt | Hãy ghi nhận xét để học viên biết cần làm lại phần nào. |
| 33 | Giáo viên bấm Yêu cầu làm lại | ✅ Đạt |  |
| 34 | Giáo viên bấm Duyệt bài | ✅ Đạt |  |
| 35 | Học viên thấy trạng thái duyệt và nhận xét của giáo viên | ✅ Đạt |  |
| 36 | Admin giám sát và duyệt được mọi bài | ✅ Đạt |  |
| 37 | Lưu tiến độ học tập của học viên vào CSDL | ✅ Đạt |  |
| 38 | Giáo viên xem tiến độ học viên được phân công (bài đã học, tự kiểm tra, điểm phát âm) | ✅ Đạt | {"phat_am":{"so_muc":2,"diem_tb":80,"dat_85":1},"da_hoc_xong":[{"ma_bai":"TV-K1-HV-B01","ten_bai":"Bài 1. LÀM QUEN VỚI C |
| 39 | Admin xem báo cáo thống kê | ✅ Đạt | {"tai_khoan":{"admin":1,"giaovien":1,"hocvien":2},"bi_khoa":0,"tk_chua_doi_mk":["admin","giaovien","user","hocvien2"],"b |
| 40 | Admin khóa tài khoản: phiên đang mở bị hủy, không đăng nhập lại được | ✅ Đạt | Tài khoản này đang bị khóa. Hãy liên hệ quản trị viên. |
| 41 | Admin đặt lại mật khẩu (người dùng phải đổi khi vào) | ✅ Đạt |  |
| 42 | Admin phân quyền: đổi học viên thành giáo viên có hiệu lực ngay | ✅ Đạt |  |
| 43 | Admin phân công học viên cho giáo viên | ✅ Đạt |  |
| 44 | Admin không tự hạ quyền của mình | ✅ Đạt | Không tự đổi vai trò của chính mình. |
| 45 | Admin không tự xóa tài khoản của mình | ✅ Đạt |  |
| 46 | Admin xóa tài khoản | ✅ Đạt |  |
| 47 | Admin sửa nội dung bài (đổi tên, tạm ẩn) và học viên nhận được | ✅ Đạt |  |
| 48 | Nhật ký ghi lại các lần truy cập bị từ chối | ✅ Đạt |  |
| 49 | CSDL không chứa mật khẩu dạng chữ (chỉ chuỗi băm scrypt) | ✅ Đạt |  |
| 50 | Mã nguồn (.js, .html, .css, .json) không chứa mật khẩu thử nghiệm dạng chữ | ✅ Đạt | 30 tệp đã quét |
| 51 | Chế độ chính thức: tài khoản thử nghiệm bị buộc đổi mật khẩu trước khi dùng | ✅ Đạt | /dang-nhap.html?doi-mat-khau=1 |
| 52 | Đổi mật khẩu xong thì dùng bình thường | ✅ Đạt |  |

## B. Giao diện thật trên trình duyệt (360px điện thoại, 1280px máy tính)

| # | Mục kiểm thử | Kết quả | Ghi chú |
|---|---|---|---|
| 1 | Giao diện: mở ứng dụng khi chưa đăng nhập thì hiện trang đăng nhập | ✅ Đạt |  |
| 2 | Giao diện: sai mật khẩu hiện thông báo tiếng Việt | ✅ Đạt |  |
| 3 | Giao diện: học viên đăng nhập vào đúng ứng dụng học | ✅ Đạt | http://localhost:8791/index.html |
| 4 | Giao diện cũ giữ nguyên: 6 chặng, 3 môn + khu bổ trợ trên trang chủ | ✅ Đạt | {"chang":6,"mon":4,"ten":"Học viên thử nghiệm"} |
| 5 | Tiến độ từ máy chủ được nạp vào ứng dụng (bài 1 đã học xong) | ✅ Đạt |  |
| 6 | Lộ trình 341 mục bài vẫn đầy đủ | ✅ Đạt | Chương trình xóa mù chữ giai đoạn 1: 341 mục bàiCó học liệu: 10/341Đã hoàn thành |
| 7 | Học bài như V7.1, tiến độ tự gửi lên máy chủ | ✅ Đạt | {"TV-K1-HV-B02":4} |
| 8 | Mục Luyện phát âm (bản V8) vẫn hoạt động sau khi đăng nhập | ✅ Đạt |  |
| 9 | Học viên thấy nhận xét "Yêu cầu làm lại" và "Đã duyệt" trong mục Nộp bài | ✅ Đạt |  |
| 10 | Ghi âm bằng micrô ngay trên trang (MediaRecorder) | ✅ Đạt |  |
| 11 | Giao diện: học viên nộp ghi âm và ảnh bài viết thành công | ✅ Đạt | anh-viet:image/webp, ghi-am:audio/webm |
| 12 | Giao diện: học viên gõ địa chỉ trang quản trị bị đưa về ứng dụng học | ✅ Đạt |  |
| 13 | Màn hình 360px không bị tràn ngang | ✅ Đạt |  |
| 14 | Đăng xuất về trang đăng nhập và xóa tiến độ khỏi máy dùng chung | ✅ Đạt |  |
| 15 | Giao diện: giáo viên đăng nhập vào trang giáo viên | ✅ Đạt |  |
| 16 | Giáo viên thấy bài chờ duyệt, nghe được ghi âm, xem được ảnh | ✅ Đạt | 2 bài, 1 ghi âm, 1 ảnh |
| 17 | Có hai nút "Duyệt bài" và "Yêu cầu làm lại" | ✅ Đạt |  |
| 18 | Ảnh bài viết hiển thị được (tệp phục vụ có kiểm quyền) | ✅ Đạt |  |
| 19 | Giao diện: giáo viên bấm Duyệt bài, học viên nhận nhận xét | ✅ Đạt |  |
| 20 | Trang giáo viên không có chức năng quản lý tài khoản, nội dung, cài đặt | ✅ Đạt |  |
| 21 | Giao diện: giáo viên gõ địa chỉ trang quản trị bị đưa về trang giáo viên | ✅ Đạt |  |
| 22 | Giao diện: Admin đăng nhập vào trang quản trị | ✅ Đạt |  |
| 23 | Giao diện: Admin thêm học viên và phân công giáo viên ngay khi tạo | ✅ Đạt |  |
| 24 | Giao diện: Admin khóa tài khoản | ✅ Đạt |  |
| 25 | Giao diện: Admin xem kết quả học tập | ✅ Đạt |  |
| 26 | Giao diện: Admin tìm và sửa nội dung bài học | ✅ Đạt |  |
| 27 | Giao diện: Admin mở cài đặt hệ thống | ✅ Đạt |  |
| 28 | Trang quản trị 360px không tràn ngang | ✅ Đạt |  |
| 29 | Admin xem được ứng dụng học (không có mục Nộp bài) | ✅ Đạt |  |
| 30 | Không có lỗi JavaScript hay vi phạm chính sách bảo mật (CSP) trên các trang | ✅ Đạt |  |

## Chưa kiểm thử

- Điện thoại thật (Android, iPhone/Safari), ghi âm bằng micro thật, chụp ảnh bằng camera thật.
- Chạy trên máy chủ thật có HTTPS (Cloudflare Tunnel, VPS, dịch vụ đám mây).

Ảnh chụp màn hình: `kiem-thu/anh-chup/v8-*.jpg`.
