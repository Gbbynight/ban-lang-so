# Ghi chú bản 8.0.28 (11/12/2026)

Sửa trên bản 8.0.27, theo 2 yêu cầu của người dùng. Không sửa học liệu, tệp âm thanh, hình ảnh.

## 1. Mục "Dành cho GV" chỉ giáo viên và Admin thấy
- Học viên không còn thấy mục này ở thanh điều hướng, menu Thêm (điện thoại) và thẻ "Dành cho giáo viên" ở trang chủ. Học viên mở thẳng link #danh-cho-gv thì được đưa về trang chủ.
- Lúc mất mạng, ứng dụng nhớ vai trò đã đăng nhập trên máy nên vẫn ẩn đúng.
- Mục này chỉ có hướng dẫn và danh mục học liệu, không có dữ liệu cá nhân. Thông tin học viên vẫn do máy chủ phân quyền như cũ.

## 2. Âm thanh đã kiểm tra đạt → Đã duyệt
- 1.177 tệp mà máy đã nghe lại khớp lời đọc (kiểm tra ngày 10/12/2026: Toán 218/218, TN&XH kỳ 2 475/475, Tiếng Việt câu, từ, tên bài, hướng dẫn, chào mừng) được đặt **ĐÃ DUYỆT**: ở trang Dành cho GV và trang Quản trị → Âm thanh (ghi rõ "Máy nghe kiểm tra khớp lời đọc").
- **113 tệp vẫn chờ thầy cô nghe**: tệp chỉ có một tiếng (âm, tiếng một chữ, số, chữ cái) và tên dấu thanh. Lý do: máy không phân biệt chắc dấu thanh của tiếng đứng một mình.
- Admin vẫn đổi được bất kỳ tệp nào thành "Cần thu lại".
- Danh sách nằm ở js/am-thanh-da-duyet.js, lập lại bằng `npm run duyet-am-thanh-may`.

## 3. Kiểm thử (chạy thật 11/12/2026, Chromium)
8 bộ cũ: 335/335 đạt. Bộ kiem-thu-v27 (đã thêm phần bản 28): 72/72 đạt. Tổng **407/407**.

| # | Nội dung (kiem-thu-v27) | Kết quả |
|---|---|---|
| 1 | Danh mục ảnh đọc từ mã nguồn: 74 ảnh, 29 đã có, 45 còn thiếu (43 của 10 bài Học vần + 2 ảnh trang chủ) | Đạt |
| 2 | API ảnh không lộ khóa Gemini ra trình duyệt | Đạt |
| 3 | Mỗi ảnh thiếu có lời nhắc tạo ảnh đúng nội dung bài, bối cảnh Lạng Sơn, không chữ | Đạt |
| 4 | Giáo viên bị chặn (403) ở mọi API ảnh AI, âm thanh, biểu đồ của Admin | Đạt |
| 5 | Học viên bị chặn (403) ở mọi API ảnh AI, âm thanh, biểu đồ của Admin | Đạt |
| 6 | Chưa đăng nhập: API ảnh AI trả 401 | Đạt |
| 7 | Chưa chọn mô hình tạo ảnh: báo rõ, không gọi Gemini | Đạt |
| 8 | Kiểm tra mô hình: chỉ liệt kê mô hình tạo ảnh (bỏ mô hình chữ, đọc), tự chọn loại rẻ | Đạt |
| 9 | Cài đặt: từ chối tên mô hình không hợp lệ | Đạt |
| 10 | Cài đặt: lưu giá ước tính và giới hạn số ảnh mỗi ngày | Đạt |
| 11 | Không tạo lại, không ghi đè ảnh đã có tệp | Đạt |
| 12 | Trước khi tạo: hiện số ảnh và chi phí ước tính, chờ Admin đồng ý (chưa gọi Gemini) | Đạt |
| 13 | Đồng ý: lô tạo ảnh chạy nền (202) và có tiến độ | Đạt |
| 14 | Lô tạo ảnh xong: 2 thành công, 0 lỗi, chi phí ước tính 0,1 USD | Đạt |
| 15 | Gọi Gemini đúng: mô hình đã chọn, chỉ xin ẢNH, đúng tỉ lệ khung, có yêu cầu thêm; khóa ở tiêu đề, không nằm trên đường link | Đạt |
| 16 | Ảnh vừa tạo là bản nháp "chờ duyệt", chưa thành ảnh học liệu | Đạt |
| 17 | Admin xem trước được ảnh nháp | Đạt |
| 18 | Ảnh chưa duyệt: Giáo viên, Học viên không xem được; bài học chưa có ảnh này (404) | Đạt |
| 19 | Duyệt: từ chối ảnh không phải WebP (phải nén trước) | Đạt |
| 20 | Duyệt: từ chối tệp giả đuôi WebP | Đạt |
| 21 | Giáo viên không duyệt được ảnh AI (403) | Đạt |
| 22 | Admin duyệt ảnh WebP: lưu đúng đường dẫn trong thư mục dữ liệu | Đạt |
| 23 | Không ghi ảnh AI vào thư mục mã nguồn (assets/ giữ nguyên) | Đạt |
| 24 | Sau khi duyệt: học viên tải được ảnh ở đúng đường dẫn bài học dùng | Đạt |
| 25 | Ảnh đã duyệt vẫn cần đăng nhập mới xem được | Đạt |
| 26 | Ảnh đã duyệt không tạo lại, không bị ghi đè | Đạt |
| 27 | Bấm Duyệt lần hai: không ghi đè | Đạt |
| 28 | Từ chối: xóa ảnh nháp, ảnh trở lại "còn thiếu", ghi lý do | Đạt |
| 29 | Tổng quan ảnh: 1 ảnh AI đã duyệt, còn thiếu 44 | Đạt |
| 30 | Giới hạn mỗi ngày: chỉ cho tạo số ảnh còn lại trong ngày (4 − 2 = 2) | Đạt |
| 31 | Hết hạn mức Gemini: dừng cả lô ngay ảnh đầu, báo rõ, không gọi tiếp | Đạt |
| 32 | Gemini chặn nội dung: báo lý do bằng tiếng Việt, không tạo tệp | Đạt |
| 33 | Lần bị Google từ chối vì hết hạn mức không bị tính vào số ảnh của ngày; lần bị chặn nội dung có tính | Đạt |
| 34 | Đã dùng hết số ảnh của ngày: từ chối tạo tiếp (429), không gọi Gemini | Đạt |
| 35 | Tải danh mục ảnh thiếu (Excel): có BOM, tên tệp, đường dẫn, lời nhắc; đủ 44 dòng | Đạt |
| 36 | Danh mục âm thanh: 1.290 tệp MP3 có thật, không thiếu mục nhóm B (mẫu đọc) | Đạt |
| 37 | Âm thanh máy đã kiểm tra khớp lời: 1.177 tệp mặc định "Đã duyệt"; 113 tệp một tiếng / tên dấu vẫn chờ thầy cô nghe | Đạt |
| 38 | Không duyệt được mục chưa có tệp ghi âm | Đạt |
| 39 | "Cần thu lại" bắt buộc ghi lý do | Đạt |
| 40 | Admin đánh dấu "Đã nghe duyệt" / "Cần thu lại" kèm ghi chú (ghi đè kết quả máy) | Đạt |
| 41 | Học viên không sửa được kiểm duyệt âm thanh | Đạt |
| 42 | Tải danh sách âm thanh (Excel): đủ 1.861 mục, có cột kiểm duyệt | Đạt |
| 43 | Đường dẫn âm thanh: cả 1.290 tệp MP3 tải được (200, audio/mpeg) | Đạt |
| 44 | Đường dẫn ảnh: mọi ảnh đã có (29 + 1 ảnh AI đã duyệt) tải được | Đạt |
| 45 | Gửi lại cùng một bài (cùng mã gửi): máy chủ trả bài đã nhận, KHÔNG tạo bài trùng | Đạt |
| 46 | Bài khác (mã gửi khác hoặc máy cũ không có mã): vẫn nhận bình thường | Đạt |
| 47 | Gửi trùng không để lại tệp thừa trên máy chủ | Đạt |
| 48 | Biểu đồ Admin: 14 ngày, số bài nộp (3) và lượt học xong (1) hôm nay đúng dữ liệu thật, bài B01 có 1 học viên xong | Đạt |
| 49 | Biểu đồ Giáo viên: chỉ học viên được phân công (1 học viên) | Đạt |
| 50 | Học viên không xem được biểu đồ của Giáo viên | Đạt |
| 51 | Sao lưu chép cả ảnh AI đã duyệt | Đạt |
| 52 | Trang đăng nhập hiện số phiên bản 8.0.28 | Đạt |
| 53 | Tổng quan Admin có biểu đồ tiến độ (SVG) từ dữ liệu thật | Đạt |
| 54 | Trang Quản trị hiện số phiên bản 8.0.28 | Đạt |
| 55 | Mục "Ảnh học liệu": hiện danh sách ảnh còn thiếu kèm trạng thái | Đạt |
| 56 | Bấm "Tạo ảnh này": hiện chi phí ước tính, chờ bấm Đồng ý | Đạt |
| 57 | Tạo xong: ảnh nháp hiện để xem trước, có nút Duyệt và Từ chối | Đạt |
| 58 | Duyệt trên giao diện: trình duyệt nén WebP đúng kích thước bài cần, ≤ 120 KB, bài học dùng được ngay | Đạt |
| 59 | Mục "Âm thanh": lọc, nghe thử được tệp, bấm Đạt thì cập nhật | Đạt |
| 60 | Giáo viên: mục Học viên của tôi có biểu đồ tiến độ | Đạt |
| 61 | Ứng dụng học viên hiện số phiên bản 8.0.28 ở chân trang | Đạt |
| 62 | Âm thanh ngoại tuyến: tệp MP3 đã nghe một lần vẫn phát được khi mất mạng | Đạt |
| 63 | Học viên tải được ảnh AI đã duyệt khi có mạng | Đạt |
| 64 | Học viên KHÔNG thấy mục "Dành cho GV" (thanh điều hướng, trang chủ, menu Thêm), mở thẳng link thì về trang chủ | Đạt |
| 65 | Học viên trên điện thoại: menu "Thêm" không có "Dành cho GV", mở thẳng link thì về trang chủ | Đạt |
| 66 | Giáo viên trên điện thoại: menu "Thêm" vẫn có "Dành cho GV" | Đạt |
| 67 | Giáo viên vẫn thấy và mở được mục "Dành cho GV" | Đạt |
| 68 | Admin vẫn thấy và mở được mục "Dành cho GV" | Đạt |
| 69 | Trang Dành cho GV: "chao-mung", "huong-dan" hiện ĐÃ DUYỆT; tiếng một chữ (am-a) vẫn CHỜ DUYỆT | Đạt |
| 70 | Không có lỗi JavaScript trên các trang đã mở | Đạt |
| 71 | Mã nguồn: máy đọc chỉ chọn giọng tiếng Việt (lọc /^vi/), không có giọng dự phòng nước ngoài | Đạt |
| 72 | Mã nguồn: thiếu MP3 và không có giọng Việt thì hiện lời nhắc, không dừng bài | Đạt |

Ghi chú: nút "Kiểm tra tất cả tệp" ở trang Dành cho GV mở thử 1.290 tệp liền nhau; Chromium báo cảnh báo "too many WebMediaPlayers" trong bảng điều khiển (có từ các bản trước, không làm sai kết quả kiểm tra).
