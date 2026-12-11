# Việc còn cần người phụ trách hỗ trợ – sau bản 8.0.30

Những việc dưới đây máy không thể (hoặc không được phép) tự làm. Xếp theo thứ tự nên làm trước.

| # | Việc | Vì sao cần người | Cách làm trong ứng dụng / tài liệu |
|---|---|---|---|
| 1 | **Chọn cách đưa web lên Internet** và đăng ký dịch vụ (nếu có phí) | Nhóm phát triển không tự đăng ký, không tự trả phí | HUONG-DAN-TRIEN-KHAI-WEBSITE.md (khuyến nghị: Cloudflare Tunnel cho dự thi) |
| 2 | Đặt mật khẩu riêng cho 3 tài khoản gốc trên máy chạy thật | Mật khẩu thử nghiệm đã công khai trong README | `npm run dat-mat-khau -- admin` (và giaovien, user) |
| 3 | **Ghi rõ nguồn 1.290 tệp âm thanh** (ghi âm người thật hay giọng tổng hợp) và giấy đồng ý dùng giọng nói nếu là người thật | Hồ sơ dự thi phải trung thực về thành phần AI | Bổ sung vào tai-lieu/NGUON-TAI-NGUYEN.md và HO-SO-DU-THI.md mục 8 |
| 4 | Giáo viên **nghe 51 tệp có thể vỡ tiếng** (âm lượng chạm đỉnh 0 dB) | Máy chỉ đo được âm lượng, không nghe được chất lượng | tai-lieu/v30/KIEM-TRA-AM-THANH-30.csv, cột "Vấn đề"; trang Giáo viên → Nghe duyệt âm thanh |
| 5 | Giáo viên nghe trực tiếp **113 tệp một tiếng / tên dấu** (hiện ghi "người phụ trách duyệt cả nhóm", máy chưa xác nhận chắc chắn) | Phân biệt rõ nguồn duyệt, không đánh đồng | Trang Giáo viên → Nghe duyệt âm thanh → lọc "Chưa nghe trực tiếp" |
| 6 | Giáo viên **kiểm duyệt mẫu chữ viết** (49 chữ Học vần, 24 chữ số/dấu Toán) | Mẫu do lập trình viên vẽ, chưa phải mẫu chuẩn đã xác nhận chuyên môn | tai-lieu/v30/MAU-CHU-CAN-KIEM-DUYET.md (có cột ký, ghi chú) |
| 7 | Tạo hoặc chọn **45 ảnh còn thiếu** (43 ảnh Học vần B04–B10, 2 ảnh trang chủ) | Cần công cụ tạo ảnh bên ngoài hoặc khóa Gemini có trả phí | tai-lieu/v30/PROMPT-ANH-CON-THIEU.md → Quản trị → Ảnh học liệu → Nhập ảnh từ công cụ bên ngoài → Duyệt |
| 8 | Kiểm duyệt văn hóa, nội dung các ảnh (đúng bối cảnh Lạng Sơn, không trẻ con hóa) | Cần người địa phương | Quản trị → Ảnh học liệu → Duyệt / Từ chối |
| 9 | Giáo viên chuyên môn **kiểm duyệt nội dung 30 bài** (hiện chưa bài nào có xác nhận) | Máy chỉ kiểm được đáp án, tệp, cấu trúc | tai-lieu/v30/DANH-SACH-30-BAI-UU-TIEN.md; KIEM-TRA-DAP-AN-TOAN-30.md (5 câu hình học cần nhìn bằng mắt); KIEM-TRA-TNXH-K2-30.md |
| 10 | Thử trên **iPhone thật, Android cấu hình thấp thật, địa chỉ web thật** | Máy kiểm thử chỉ có Chromium | Danh sách ở HUONG-DAN-TRIEN-KHAI.md mục 6b |
| 11 | Thử AI tạo ảnh với **khóa Gemini thật** (nếu muốn dùng) | Cần khóa có bật thanh toán; chỉ chạy khi người phụ trách đồng ý chi phí | Quản trị → Ảnh học liệu → Kiểm tra mô hình tạo ảnh |
| 12 | Tổ chức **thử nghiệm thật** và điền phiếu khảo sát, đánh giá trước/sau, nhận xét giáo viên | Không được tự điền kết quả | tai-lieu/v30/HO-SO-DU-THI.md mục 6–7 |
| 13 | Sao lưu ra ngoài máy chủ hằng tuần (USB / Google Drive của đơn vị) | Cần tài khoản lưu trữ của đơn vị | HUONG-DAN-TRIEN-KHAI-WEBSITE.md mục 7 |
| 14 | Quyết định 2 đề xuất còn treo: thanh dưới điện thoại 5 mục; đăng nhập bằng mã QR cho người chưa biết chữ | Thay đổi cách dùng của học viên | Báo lại để làm ở bản sau |
| 15 | TN&XH kỳ 3: thu 571 tệp âm thanh, rồi mở từng bài | Tạm dừng ở bản 30 theo yêu cầu | Quản trị → Nội dung bài học → "Mở cho học viên" |
