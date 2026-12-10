# Danh sách chức năng – Bản Làng Số V8

Quy ước:
- **Đã hoàn thiện**: chạy được và đã kiểm thử tự động.
- **Dùng thử – chờ GV duyệt**: chạy được, nội dung theo sách nhưng chưa được giáo viên duyệt.
- **Sẵn cơ chế, thiếu tệp/nội dung**: mã đã chạy, còn cần tệp hoặc học liệu thật.
- **Đang phát triển / Chưa triển khai**: chưa có. Giao diện ghi rõ, không có nút giả.

## Mới ở V8 – Đăng nhập và phân quyền (đã kiểm thử tự động)
- Trang đăng nhập chung; tự chuyển giao diện theo vai trò; đổi mật khẩu; bắt buộc đổi mật khẩu thử nghiệm ở chế độ chính thức.
- **Admin:** thêm, sửa, xóa, khóa/mở khóa, phân quyền, đặt lại mật khẩu; phân công học viên cho giáo viên; giám sát, duyệt, xóa bài nộp; kết quả học tập, thống kê, nhật ký; đổi tên/tạm ẩn bài; cài đặt (nhận bài, thời gian đăng nhập, dung lượng tệp).
- **Giáo viên:** bài nộp của học viên được phân công; nghe ghi âm, xem ảnh; nhận xét; **Duyệt bài**, **Yêu cầu làm lại**; tiến độ, điểm phát âm học viên.
- **Học viên:** mục **Nộp bài** (ghi âm bằng micro hoặc chọn tệp; chụp/chọn ảnh bài viết, tự thu nhỏ ảnh); xem trạng thái và nhận xét; rút bài chưa duyệt; tiến độ lưu theo tài khoản.
- **Chưa triển khai:** quên mật khẩu tự phục hồi qua điện thoại/email (hiện nhờ Admin đặt lại), giao bài từ xa, thông báo đẩy.

## Mới ở V8 – Dùng thử
- **Luyện phát âm có chấm điểm** (mục "Phát âm", `#phat-am`):
  - Nghe mẫu, bấm micro, đọc tiếng/từ/câu của Bài 2–10; máy chấm 0–100 điểm, tô màu từng tiếng.
  - Chỉ ra lỗi âm đầu, vần, dấu thanh; gợi ý cách đọc thanh.
  - Nút "Đọc, chấm điểm" trong bài ở bước Đánh vần, Đọc từ, Đọc câu.
  - Lưu điểm cao nhất trên máy; trang Tiến độ có dòng Luyện phát âm.
  - Dự phòng: ghi âm, nghe lại, tự so sánh khi trình duyệt không hỗ trợ.
  - Giới hạn: cần HTTPS + mạng; Chrome/Edge/Safari; không chấm âm/chữ cái đứng riêng; điểm chỉ tham khảo. Xem `ghi-chu-cap-nhat-v8.md`.

## Đã hoàn thiện
- **Lộ trình 341 mục bài** (giữ nguyên V5):
  - Môn → Kỳ → Phần/Chủ điểm → Bài.
  - Tiếng Việt kỳ 1 chia Học vần (82) và Luyện tập tổng hợp (32).
  - Tự nhiên và Xã hội chỉ có kỳ 2–3.
  - Có tìm bài gõ không dấu, Học tiếp, Nghe hướng dẫn.
- **Trình học V6:**
  - Các bước học có thanh bước, Bước trước / Tiếp tục / Thoát.
  - Ghi nhớ bước đang học, màn hình học xong có nút Bài tiếp.
  - Dùng được bằng bàn phím (Tab, Enter), tiêu đề bước nhận tiêu điểm.
- **Các dạng hoạt động:**
  - đánh vần (bấm ô ? hiện tiếng)
  - tạo tiếng (chọn đúng/sai có phản hồi)
  - ghép thẻ với tranh, ghép câu với tranh
  - chọn dấu thanh theo tranh
  - đếm bảng chữ cái
  - bảng dấu thanh
  - nghe tên nét, nghe chữ số
- **V7.1:**
  - Thanh "Đang phát" có Dừng, Nghe lại; không phát chồng tiếng.
  - Trò "Đọc từ/Đọc câu, chọn tranh đúng" ở Bài 2, Bài 3.
  - 21 ảnh học liệu Bài 1–3 hiển thị không méo, không cắt.
  - 12 MP3: lời phản hồi, lời hướng dẫn Tự kiểm tra, tên Bài 1 và 5 lời hướng dẫn Bài 1.
- **Bảng tập viết ô li:**
  - Vẽ bằng ngón tay, chuột hoặc bút cảm ứng.
  - Có Xóa, viết lại và Ẩn/hiện mẫu, chọn mẫu để tô.
- **Luyện tập và Tự kiểm tra** của từng bài: 5 câu, đúng ≥ 4/5 là Đạt, không tính giờ. Kết quả lưu trên máy, không lưu tên.
- **Xử lý thiếu tệp:**
  - Nút "chưa có âm thanh", ô "Chưa có ảnh", không ảnh vỡ.
  - Âm thanh loại B không đọc bằng giọng máy.
  - Câu hỏi thiếu tệp tạm bỏ qua và có báo.
- **Trang Tiến độ:** bảng 10 bài và cột "Học được (kể cả dùng thử)". Tiến độ V3–V5 trên máy được giữ.
- **Chức năng từ V5:**
  - Trang chủ, 6 thẻ chặng
  - Luyện tập chung, trang GV kiểm tra tệp, Trợ giúp
  - Học khi mất mạng (đã thử trên localhost, kể cả bài V6)

## Dùng thử – chờ GV duyệt
- **10 bài đầu Học vần, TV-K1-HV-B01 … B10:** chữ, âm, tiếng, từ, câu, lời đánh vần, nội dung viết theo HD GV tr.20–40 và tài liệu HV tr.7–26.
- **50 câu luyện tập, tự kiểm tra** (5 câu mỗi bài).
- **14 hình nét chữ Bài 1:** vẽ tạm bằng mã.
- **Chữ mẫu tập viết:** "Mẫu tạm – Chờ giáo viên duyệt". Hiện là chữ in mờ, chưa có điểm đặt bút, hướng nét, điểm dừng bút.
- **2 bài MẪU-A, MẪU-B** ở Khu thử nghiệm.
- **29 ảnh minh họa AI** (8 giao diện, 21 học liệu Bài 1–3): chờ kiểm duyệt văn hóa. Ảnh cây đa, cá cờ hiện nhãn "Ảnh chờ GV xác nhận".
- **Âm thanh 10 bài Học vần:** đủ 234/234 tệp MP3 (bản 24), chờ GV nghe duyệt.

## Mới ở bản 25 (10/12/2026, đã kiểm thử tự động)
- **Xuất báo cáo kết quả học tập ra CSV** (mở bằng Excel): Admin toàn hệ thống, giáo viên chỉ học viên được phân công.
- **Dữ liệu mô phỏng để trình diễn** (`npm run mo-phong`), ghi rõ "MÔ PHỎNG" ở tên, ghi chú, trang Admin, báo cáo; xóa bằng `--xoa`.
- **Lệnh khôi phục dữ liệu** (`npm run khoi-phuc`), tự giữ dữ liệu hiện tại trước khi chép đè.
- **Sửa lỗi:** học lúc mất mạng rồi có mạng lại không còn bị mất tiến độ; tiến độ trên máy và trên máy chủ được gộp.
- **Giao diện điện thoại:** bài học chiếm trọn màn hình (ẩn dải thông báo khi đang học), thanh "Đang phát" gọn, vùng chạm đường dẫn lớn hơn.

## Mới ở bản 26 (10/12/2026, đã kiểm thử tự động)
- **Nộp bài khi mất mạng:** bài được lưu trên máy, tự gửi khi có mạng.
- **Sao lưu tự động hằng ngày**, giữ 7 bản; trang quản trị hiện lần sao lưu gần nhất.
- **Trang báo cáo in được / lưu PDF** cho Admin và giáo viên.
- Dải thông báo đầu trang gọn còn 1–2 dòng.

## Sẵn cơ chế, thiếu tệp hoặc nội dung
Chi tiết, số liệu đo bằng lệnh: `tai-lieu/v25/DANH-MUC-CHUA-HOAN-THIEN.md`.
- **Ảnh học liệu 10 bài Học vần:** có 21/64 (đủ Bài 1–3). Còn thiếu 43 ảnh Bài 4–10: `tai-lieu/v7/HINH-ANH-CON-THIEU-V7.csv`.
- **Mẫu chữ viết chuẩn:** chờ GV gửi. Có chỗ thay sẵn trong trình học.
- **Học liệu bài 11 trở đi:** chưa có. Các bài ghi "Đang phát triển".

## Đang phát triển / Chưa triển khai
- **Khu bổ trợ:** Luyện đọc – viết, Công dân số, Học tập suốt đời.
- **Không có:** AI chấm chữ viết; báo cáo dạng biểu đồ; sao lưu tự động ra nơi khác ngoài máy chủ.
- **Tiếng Tày/Nùng:** chỉ làm khi có bản dịch và giọng đọc đã kiểm chứng.
