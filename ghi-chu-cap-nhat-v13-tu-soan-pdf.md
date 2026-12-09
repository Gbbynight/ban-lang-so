# Ghi chú cập nhật bản -13: Admin tự soạn bài từ tài liệu PDF bằng Gemini

**Ngày:** 10/12/2026 · **Dựa trên:** bản -12 (giữ nguyên các biện pháp bảo mật đã rà soát).

## Có gì mới
1. Trang Quản trị có mục mới **Tự soạn từ PDF**: nhập khóa Gemini, tải PDF, chọn bài và trang (tự điền theo mục lục), soạn, theo dõi tiến độ, xem các lần soạn gần đây.
2. Bài AI soạn lưu thành **bản nháp** trong “Soạn và đăng bài”, có cảnh báo “AI soạn tự động” và nguồn (tài liệu, trang, mô hình). Chỉ Admin đăng.
3. Khuôn bài soạn trên ứng dụng mở rộng (dùng cho cả GV soạn tay): kiểu bước **Đọc / Thảo luận / Trò chơi**, lời dẫn của cô giáo, câu hỏi trò chơi trong bước, lời giải cho mỗi câu hỏi, thông tin cho GV dài hơn (nhiều dòng). Bài soạn cũ vẫn chạy như trước.
4. **Gói lời đọc** (CSV) cho mỗi bài soạn, đánh số Đ tiếp theo sau các gói đã có (từ Đ1850), tên tệp khớp với ứng dụng (`assets/audio/soan/`).

## An toàn và giới hạn
- Chỉ Admin gọi được `/api/qt/ai/*` (GV, học viên → 403). Mọi thao tác ghi cần tiêu đề X-BLS như cũ.
- Khóa API chỉ ở máy chủ (`du-lieu/khoa-gemini.txt`, quyền 600, hoặc biến `GEMINI_API_KEY`); không trả về trình duyệt, không ghi vào nhật ký; gửi Google bằng tiêu đề `x-goog-api-key`, không đặt trên đường link.
- Không bật thanh toán. Hết lượt (429): báo rõ hết lượt ngày (kèm giờ làm mới theo giờ Việt Nam) hay giới hạn mỗi phút (kèm số giây đợi). Không tạo bản nháp khi lỗi.
- Mỗi lúc soạn 1 bài; tối đa 31 trang một lần; PDF tối đa 50 MB, tải từng phần 4 MB (tải tiếp được khi mạng chập chờn); PDF gửi Google một lần, dùng lại trong 48 giờ.
- Không soạn đè 40 bài có học liệu sẵn. Không gửi thông tin học viên cho Gemini.

## Tệp thay đổi
- Mới: `may-chu/soan-ai.js`, `js/soan-ai.js`, `kiem-thu/kiem-thu-v13-soan-ai.js`, `HUONG-DAN-TU-SOAN-PDF.md`, tệp này.
- Sửa: `may-chu/server.js` (nối mô-đun), `may-chu/soan-bai.js` (khuôn bài mở rộng), `js/soan-bai.js` (biểu mẫu, xem trước, nút gói lời đọc), `js/bai-dang.js` (hiển thị kiểu bước mới), `js/quan-tri.js`, `quan-tri.html`, `css/tai-khoan.css`, `sw.js` (đổi tên bộ đệm để máy học viên nhận bản mới), `package.json`, `kiem-thu/kiem-thu-v8-soan-bai.js` (đổi mã ô câu hỏi).

## Kiểm thử (09/12/2026)
- `npm run kiem-thu-soan-ai`: 56/56 đạt. Dùng máy chủ Gemini **giả** (không tốn lượt thật): khóa sai, hết lượt ngày, giới hạn phút, Gemini bận, sai trang, soạn thành công, sửa, đăng, học viên học bước trò chơi.
- Các bộ cũ vẫn đạt: soạn bài 34/34, đăng nhập 82/82, đăng ký 60/60, bảo mật 23/23.
- Chưa thử với Gemini thật (môi trường kiểm thử không có khóa). Lần đầu dùng, nên thử 1 bài ngắn và đọc kỹ kết quả.
