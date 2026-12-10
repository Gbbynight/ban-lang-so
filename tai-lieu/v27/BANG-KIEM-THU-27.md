# Bảng kiểm thử bản 8.0.27 – kết quả chạy thật ngày 11/12/2026

Máy chạy: máy chủ đám mây Linux, Node.js 22, trình duyệt **Chromium** (Playwright). Mỗi bộ tự chạy máy chủ tạm với CSDL riêng; bộ AI dùng **máy chủ Gemini giả** (không gọi Google thật, không tốn tiền).
Lệnh: `MK_ADMIN=… MK_GIAOVIEN=… MK_HOCVIEN=… npm run <tên bộ>`.

## Tổng hợp

| Bộ kiểm thử | Lệnh | Kết quả |
|---|---|---|
| Đăng nhập, phân quyền 3 vai trò | `kiem-thu` | 82/82 đạt |
| Học viên tự đăng ký, Admin duyệt | `kiem-thu-dang-ky` | 60/60 đạt |
| AI soạn bài từ PDF | `kiem-thu-soan-ai` | 56/56 đạt |
| Bảo mật | `kiem-thu-bao-mat` | 23/23 đạt |
| Soạn bài, duyệt, đăng | `kiem-thu-soan-bai` | 34/34 đạt |
| Bản 25: điện thoại, ngoại tuyến | `kiem-thu-v25` | 21/21 đạt |
| Bản 25: báo cáo CSV, mô phỏng, khôi phục | `kiem-thu-v25-bao-cao` | 32/32 đạt |
| Bản 26: nộp bài mất mạng, sao lưu tự động, báo cáo in | `kiem-thu-v26` | 27/27 đạt |
| **Bản 27 (mới)** | `kiem-thu-v27` | **65/65 đạt** |
| **Tổng** | | **400/400 đạt** (335 cũ chạy lại + 65 mới) |

## Chi tiết 65 mục mới (kiem-thu-v27)

| # | Nội dung kiểm thử | Kết quả |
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
| 37 | Không duyệt được mục chưa có tệp ghi âm | Đạt |
| 38 | "Cần thu lại" bắt buộc ghi lý do | Đạt |
| 39 | Admin đánh dấu "Đã nghe duyệt" / "Cần thu lại" kèm ghi chú | Đạt |
| 40 | Học viên không sửa được kiểm duyệt âm thanh | Đạt |
| 41 | Tải danh sách âm thanh (Excel): đủ 1.861 mục, có cột kiểm duyệt | Đạt |
| 42 | Đường dẫn âm thanh: cả 1.290 tệp MP3 tải được (200, audio/mpeg) | Đạt |
| 43 | Đường dẫn ảnh: mọi ảnh đã có (29 + 1 ảnh AI đã duyệt) tải được | Đạt |
| 44 | Gửi lại cùng một bài (cùng mã gửi): máy chủ trả bài đã nhận, KHÔNG tạo bài trùng | Đạt |
| 45 | Bài khác (mã gửi khác hoặc máy cũ không có mã): vẫn nhận bình thường | Đạt |
| 46 | Gửi trùng không để lại tệp thừa trên máy chủ | Đạt |
| 47 | Biểu đồ Admin: 14 ngày, số bài nộp (3) và lượt học xong (1) hôm nay đúng dữ liệu thật, bài B01 có 1 học viên xong | Đạt |
| 48 | Biểu đồ Giáo viên: chỉ học viên được phân công (1 học viên) | Đạt |
| 49 | Học viên không xem được biểu đồ của Giáo viên | Đạt |
| 50 | Sao lưu chép cả ảnh AI đã duyệt | Đạt |
| 51 | Trang đăng nhập hiện số phiên bản 8.0.27 | Đạt |
| 52 | Tổng quan Admin có biểu đồ tiến độ (SVG) từ dữ liệu thật | Đạt |
| 53 | Trang Quản trị hiện số phiên bản 8.0.27 | Đạt |
| 54 | Mục "Ảnh học liệu": hiện danh sách ảnh còn thiếu kèm trạng thái | Đạt |
| 55 | Bấm "Tạo ảnh này": hiện chi phí ước tính, chờ bấm Đồng ý | Đạt |
| 56 | Tạo xong: ảnh nháp hiện để xem trước, có nút Duyệt và Từ chối | Đạt |
| 57 | Duyệt trên giao diện: trình duyệt nén WebP đúng kích thước bài cần, ≤ 120 KB, bài học dùng được ngay | Đạt |
| 58 | Mục "Âm thanh": lọc, nghe thử được tệp, bấm Đạt thì cập nhật | Đạt |
| 59 | Giáo viên: mục Học viên của tôi có biểu đồ tiến độ | Đạt |
| 60 | Ứng dụng học viên hiện số phiên bản 8.0.27 ở chân trang | Đạt |
| 61 | Âm thanh ngoại tuyến: tệp MP3 đã nghe một lần vẫn phát được khi mất mạng | Đạt |
| 62 | Học viên tải được ảnh AI đã duyệt khi có mạng | Đạt |
| 63 | Không có lỗi JavaScript trên các trang đã mở | Đạt |
| 64 | Mã nguồn: máy đọc chỉ chọn giọng tiếng Việt (lọc /^vi/), không có giọng dự phòng nước ngoài | Đạt |
| 65 | Mã nguồn: thiếu MP3 và không có giọng Việt thì hiện lời nhắc, không dừng bài | Đạt |

## Chưa kiểm chứng được trên máy đám mây (cần làm tay)

Xem mục 6 của `BAO-CAO-CAP-NHAT-27.md`.
