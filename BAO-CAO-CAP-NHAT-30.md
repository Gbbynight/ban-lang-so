# Báo cáo cập nhật bản 8.0.30 (11/12/2026)

Kế thừa toàn bộ bản 8.0.29. Không xây dựng lại, không đổi bố cục, màu sắc. **Không sửa, không xóa** tệp MP3, ảnh, học liệu nào (1.290 tệp MP3 giữ nguyên). Không gọi API trả phí.

## 1. Đã làm

| Nhóm | Thay đổi | Tệp chính |
|---|---|---|
| TN&XH kỳ 3 | 10 bài B01–B10 (thiếu 571 tệp âm thanh) **chưa mở cho học viên**: học viên bấm vào thấy "Đang phát triển", không có màn hình trống. Giáo viên, Admin vẫn xem, học thử. Admin mở từng bài ở **Nội dung bài học → Mở cho học viên**. Nội dung, lộ trình kỳ 3 giữ nguyên | js/tai-khoan.js, js/quan-tri.js, quan-tri.html |
| Ảnh | **Nhập ảnh hàng loạt** từ ChatGPT, Google Flow, Gemini: chọn nhiều ảnh, tự nhận tên tệp → đúng ảnh học liệu, sửa được trước khi lưu, trình duyệt đổi sang WebP và thu nhỏ đúng kích thước, lưu thành **bản nháp chờ duyệt**, không ghi đè ảnh đã có, không tính vào lượt AI trong ngày. Công cụ AI tạo ảnh bản 27 giữ nguyên | may-chu/anh-ai.js, js/hoc-lieu-qt.js |
| Mẫu chữ | Mẫu chữ viết thường (a b c d e g h i k l m n o, kèm mũ, móc, đ và 5 dấu thanh) và **chữ số 0–9, dấu > < =** vẽ theo **nét** trên ô li: điểm đặt bút (số thứ tự nét), mũi tên hướng viết, điểm dừng bút, nút **▶ Xem cách viết** (hoạt hình), **Tô theo mẫu / Viết tự do**, **Xóa, viết lại**, viết bằng chuột hoặc ngón tay; vẫn có nút nghe hướng dẫn của bước. Ghi rõ **"Mẫu tham khảo – Chờ giáo viên kiểm duyệt"**. Không dùng phông chữ thường làm mẫu chuẩn | js/mau-chu.js (mới), js/bai-hoc-v6.js |
| Âm thanh | Rà 1.290 tệp bằng ffmpeg: 0 hỏng, 0 câm, **51 tệp chạm đỉnh cần nghe lại**. **Tách nguồn duyệt**: máy kiểm tra (1.177) / người phụ trách duyệt cả nhóm (113) / Admin duyệt hàng loạt / giáo viên–Admin nghe trực tiếp (ghi tên người nghe). Trang Giáo viên có mục **Nghe duyệt âm thanh** (lọc "Chưa nghe trực tiếp"; giáo viên không duyệt hàng loạt – máy chủ chặn). Đã kiểm: chỉ phát một âm thanh một lúc, chuyển màn hình thì dừng, MP3 phát được khi mất mạng, chỉ dùng giọng tiếng Việt | may-chu/anh-ai.js, may-chu/server.js, giao-vien.html, js/giao-vien.js, cong-cu/kiem_tra_am_thanh_30.js |
| Bài học | Kiểm tra tự động đáp án 10 bài Toán (494 mục, 0 sai) và 10 bài TN&XH kỳ 2 (85 câu, 0 lỗi). Không sửa nội dung chương trình | cong-cu/kiem_tra_dap_an_toan_30.js, cong-cu/kiem_tra_tnxh_k2_30.js |
| Thống kê | Thêm chỉ số tổng hợp (học viên hoạt động 7 ngày, bài đã học, hoàn thành, đã nộp, chờ duyệt, đã duyệt, làm lại) và **tiến độ theo môn**; ghi rõ "không phải kết quả công nhận đạt chuẩn xóa mù chữ". Số liệu lấy từ CSDL; dữ liệu mô phỏng vẫn được cảnh báo | may-chu/server.js, js/bieu-do.js |
| Lộ trình | Phân loại 341 mục bài vào 7 nhóm, thống kê riêng 30 bài ưu tiên | cong-cu/danh_muc_hoc_lieu_30.js |
| Triển khai | Hướng dẫn đưa website lên Internet (Cloudflare Tunnel / VPS / Render), tài khoản mô phỏng cho Ban giám khảo, sao lưu ra ngoài máy chủ | HUONG-DAN-TRIEN-KHAI-WEBSITE.md |
| Hồ sơ dự thi | Bảng chức năng, sơ đồ vận hành, so sánh, phương án triển khai, kinh phí, nhân rộng, **biểu mẫu trống** (khảo sát, đánh giá trước/sau, nhận xét GV, bảng tổng hợp), kịch bản 5 phút, danh mục AI và bên thứ ba | HUONG-DAN-TRINH-DIEN-DU-THI.md, tai-lieu/v30/HO-SO-DU-THI.md |
| Phiên bản | 8.0.30 ở package.json, README, mọi trang; bộ nhớ đệm PWA `banlangso-shell-v8-dn-19` (có js/mau-chu.js để tập viết khi mất mạng) | |

## 2. Giữ nguyên (đang chạy tốt)

Đăng nhập 3 vai trò, phân quyền ở máy chủ, học viên không thấy mục giáo viên/quản trị, học ngoại tuyến, nộp bài khi mất mạng (không mất, không trùng, không nhầm tài khoản), AI soạn bài, AI tạo ảnh, sao lưu tự động, khôi phục, báo cáo in/CSV, nhân vật Cô giáo Bản Làng, nút Học tiếp, Nghe hướng dẫn, Trợ giúp, Trang chủ.

## 3. Số liệu học liệu (lập tự động)

- 30 bài ưu tiên: 23 bài đủ học liệu chờ kiểm duyệt; 7 bài Học vần B04–B10 thiếu ảnh (43 ảnh) – xem [DANH-SACH-30-BAI-UU-TIEN.md](tai-lieu/v30/DANH-SACH-30-BAI-UU-TIEN.md).
- 341 mục: 0 đã hoàn thiện và kiểm duyệt (chưa có xác nhận giáo viên), 23 đủ học liệu chưa kiểm duyệt, 7 thiếu ảnh, 301 chưa xây dựng, 10 chưa mở cho học viên – xem [DANH-MUC-HOC-LIEU-CON-THIEU.md](tai-lieu/v30/DANH-MUC-HOC-LIEU-CON-THIEU.md).
- 45 ảnh còn thiếu và lời nhắc: [PROMPT-ANH-CON-THIEU.md](tai-lieu/v30/PROMPT-ANH-CON-THIEU.md). Mẫu chữ cần duyệt: [MAU-CHU-CAN-KIEM-DUYET.md](tai-lieu/v30/MAU-CHU-CAN-KIEM-DUYET.md).

## 4. Kiểm thử

**447/447 mục đạt** (409 cũ + 38 mới), chạy thật trên Chromium. AI chỉ thử bằng máy chủ Gemini giả. Chưa thử iPhone thật, Android thật, địa chỉ web thật. Chi tiết: [BAO-CAO-KIEM-THU-30.md](tai-lieu/v30/BAO-CAO-KIEM-THU-30.md).

## 5. Việc cần người phụ trách

Xem [VIEC-CAN-NGUOI-PHU-TRACH.md](tai-lieu/v30/VIEC-CAN-NGUOI-PHU-TRACH.md) (đưa web lên mạng, ghi nguồn âm thanh, nghe 51 + 113 tệp, duyệt mẫu chữ, 45 ảnh, kiểm duyệt nội dung 30 bài, thử nghiệm thật).
