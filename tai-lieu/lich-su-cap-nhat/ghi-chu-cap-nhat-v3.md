# Ghi chú cập nhật V3 – Bản Làng Số

Ngày: 06/12/2026 · Làm trên nền nguyên mẫu V1 (giữ bản gốc ở `backup/nguyen-mau-v1.html`).

## 1. Thay đổi giao diện (theo ảnh 04_Giao_dien_mong_muon.png)
- Logo mới tự vẽ: núi đá, mái nhà, quyển sách mở; nhãn "HỌC CHỮ MỖI NGÀY"; khẩu hiệu "Học chữ từ bản làng – Mở cửa tương lai" cạnh logo.
- Menu 7 mục có biểu tượng: Trang chủ, Lộ trình học, Luyện tập, Tiến độ, Dành cho GV, Giới thiệu, Trợ giúp (nút xanh nổi bật). Điện thoại: thanh dưới 5 mục, mục "Thêm" mở Dành cho GV, Giới thiệu, Trợ giúp.
- Banner phong cảnh vẽ lại: núi đá vôi nhiều lớp, sương, sông, cầu, nhà sàn, ruộng bậc thang, cành hoa đào. Cô giáo Bản Làng vẽ lại lớn hơn, khăn và áo chàm, cầm sách, có bóng thoại và nút nghe.
- Tiêu đề lớn "BẢN LÀNG SỐ", dải vàng thông điệp, hai nút tròn lớn "BẮT ĐẦU HỌC / HỌC TIẾP" và "NGHE HƯỚNG DẪN".
- 6 thẻ chặng có hình minh họa riêng, nhãn "CHẶNG 01…06"; máy tính 6 thẻ một hàng, 768px 3 cột, điện thoại 2 cột, dưới 340px 1 cột; không giảm cỡ chữ.
- Dải xanh cuối banner. Khu "Xem nhanh" 5 ô bấm được thật: bài minh họa, tập viết nhanh, luyện nhanh 1 câu, tiến độ (vòng %), Dành cho GV.
- Cảnh báo nguyên mẫu thu gọn một dòng, chi tiết chuyển vào Giới thiệu.

## 2. Thay đổi nội dung và thuật ngữ
- Hai bài đổi mã thành **MẪU-A** và **MẪU-B** (không còn TV-K1-M01/M02), ghi rõ "không phải bài 1, bài 2 của giáo trình".
- Bài B đổi tên "chữ c, chữ ô, tiếng cô"; bước "Ghép vần" đổi thành **"Ghép tiếng"**; phản hồi: "âm c + âm ô → tiếng cô".
- Mỗi chữ hiện **tên chữ** và **âm** (ví dụ c: tên chữ "xê", âm "cờ"), ghi "chờ GV kiểm chứng".
- Lộ trình: bài minh họa tách nhóm riêng; bài chính thức Tiếng Việt kỳ 1 hiện một điểm "Đang phát triển" thay cho 8 bài trống đánh số.

## 3. Thay đổi chức năng
- Lộ trình: môn Tiếng Việt, Toán (kỳ 1–3), Tự nhiên và Xã hội (**chỉ kỳ 2–3**), Bổ trợ (Công dân số, Học tập suốt đời). Trạng thái bằng **chữ + biểu tượng** (✓ Đã học xong, ▶ Đang học, ○ Chưa học, cờ lê Đang phát triển). Thanh tiến độ và nút Học tiếp.
- Tập viết: thêm nút ẩn/hiện chữ mẫu; nét vẽ dày theo kích thước bảng.
- Tự kiểm tra: sau khi nộp có nút **"Ôn lại câu chưa đúng"**. Thêm dạng câu "chọn chữ giống mẫu".
- Tiến độ: vòng % hoàn thành, số lần luyện tập, lịch sử tự kiểm tra; tất cả bắt đầu từ 0, chỉ tính thao tác thật. Không dùng số 72%, 18 bài, 8,5 của ảnh mẫu.
- Giọng đọc: chỉ dùng giọng tiếng Việt có trên máy, ưu tiên giọng nữ, tốc độ 0,82; **không có giọng Việt thì không đọc**, báo bằng tiếng Việt. Trang Trợ giúp kiểm tra giọng, nút "Thử giọng đọc", hướng dẫn cài giọng Android/iPhone. Có sẵn trường `audio` để gắn tệp ghi âm GV.
- Trang mới **Dành cho GV**: hướng dẫn người hỗ trợ, cách xem tiến độ trên máy học viên, danh mục học liệu cần chuẩn bị, mẫu ma trận bài; mục chưa triển khai ghi rõ, không làm nút giả.
- Trang mới **Trợ giúp**. Trang **Giới thiệu**: số liệu nền 2025 đúng báo cáo, không cộng dồn 32 và 124; thông tin kỹ thuật thu gọn.
- Truy cập: liên kết "Bỏ qua, đến nội dung chính", nhãn aria cho nút loa/chữ, aria-current cho menu, thanh tiến độ có role progressbar, viền focus vàng rõ.

## 4. Kỹ thuật
- Tách thành `index.html`, `css/style.css`, `js/data.js`, `js/app.js`, `assets/`; đường dẫn tương đối.
- Thêm `manifest.webmanifest`, `sw.js`, biểu tượng 192/512 (PWA **thử nghiệm**). Service worker chỉ đăng ký khi chạy qua HTTPS hoặc localhost và không nằm trong khung nhúng.
- Khóa lưu tiến độ mới `banlangso-v3` (tiến độ của V1 không chuyển sang).

## 5. Chưa làm / còn thiếu
- Bài chính thức (chờ ma trận 8–10 bài và giáo trình). Chặng 3–6, Toán, TNXH, kỳ 2–3: Đang phát triển.
- Tệp ghi âm giọng giáo viên; ảnh minh họa có quyền sử dụng; nét chữ mẫu viết tay được GV duyệt.
- Kiểm duyệt văn hóa trang phục Cô giáo Bản Làng.
- Chưa thử trên điện thoại thật, chưa thử trên GitHub Pages (HTTPS), chưa thử giọng đọc thật (máy kiểm thử không có giọng tiếng Việt).
- Chưa đánh giá WCAG; không tuyên bố đạt chuẩn.

## 6. Kế hoạch học liệu 8–10 bài (sau V3)
1. Cô gửi sách học viên và sách GV Tiếng Việt kỳ 1 (giáo trình theo TT33/2021/TT-BGDĐT).
2. Claude lập ma trận theo `du-lieu/mau-ma-tran-bai.md`: trang tham chiếu, mục tiêu, hoạt động, âm thanh, hình ảnh, câu hỏi/đáp án, tiêu chí hoàn thành. Không tự biên soạn hàng loạt bài.
3. GV duyệt, ghi tên và ngày duyệt; thu âm giọng GV, chuẩn bị ảnh có quyền sử dụng.
4. Chốt SRS v1.0, tích hợp học liệu vào `js/data.js`, kiểm thử lại; đưa lên GitHub Pages, tạo QR; thực nghiệm có đồng ý; hoàn thiện hồ sơ Bảng B trước 17h00 ngày 13/12/2026.
