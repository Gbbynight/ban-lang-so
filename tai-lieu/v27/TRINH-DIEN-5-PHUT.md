# Trình diễn 5 phút cho Ban giám khảo – Bản Làng Số 8.0.27

**Chuẩn bị trước (10 phút, không trình diễn):**
1. `npm run sao-luu` (giữ dữ liệu thật).
2. `MK_MO_PHONG='Mật-khẩu-riêng#1' npm run mo-phong` → có tài khoản **mô phỏng** (`mophong-…`). Nói rõ với giám khảo: đây là **dữ liệu mô phỏng**, trang Admin và báo cáo đều ghi "MÔ PHỎNG".
3. Mở sẵn 2 cửa sổ: điện thoại (học viên `mophong-hv4`) và máy tính (Admin). Bật loa.
4. Nếu trình diễn tạo ảnh AI: đã nhập khóa Gemini có bật thanh toán, đã bấm *Kiểm tra mô hình tạo ảnh*. Nếu không có khóa: bỏ bước 4 bên dưới, chỉ mở *Danh mục ảnh thiếu*.

| Phút | Người | Thao tác | Điều cần nói |
|---|---|---|---|
| 0:00–1:30 | Học viên (điện thoại) | Bắt đầu học **Bài 2** → bấm loa nghe cô đọc "a", đánh vần → bài tập chọn hình | Chữ to, nút to, có hình và **giọng giáo viên thật** (1.290 tệp MP3), không dùng giọng máy nước ngoài |
| 1:30–2:15 | Học viên | Bật **chế độ máy bay** → học tiếp, nộp bài ghi âm → thấy "Chờ có mạng để gửi" → tắt chế độ máy bay → bài tự gửi | Vùng cao mạng yếu vẫn học được, **không mất bài, không gửi trùng** |
| 2:15–3:00 | Giáo viên | Bài cần duyệt → nghe → nhận xét → **Duyệt bài**; *Học viên của tôi* → biểu đồ tiến độ | Giáo viên chỉ thấy học viên được phân công |
| 3:00–4:15 | Admin | **Ảnh học liệu** → lọc bài B04 → *Tạo ảnh này* → xem chi phí ước tính → *Đồng ý* → xem ảnh nháp → **Duyệt** | Ảnh AI chỉ là **nháp**, phải người duyệt mới vào bài; **không ghi đè** ảnh đã có; có **giới hạn chi phí mỗi ngày**; khóa API nằm trên máy chủ |
| 4:15–5:00 | Admin | **Tổng quan** (biểu đồ) → **Âm thanh** (nghe duyệt) → *Kết quả học tập* → **Báo cáo để in** | Số liệu lấy thật từ máy chủ; dữ liệu mô phỏng được đánh dấu rõ |

**Sau trình diễn:** `npm run mo-phong -- --xoa`. Ảnh AI đã duyệt khi trình diễn nằm ở `may-chu/du-lieu/anh-duyet/`; nếu chưa qua kiểm duyệt văn hóa, xóa tệp đó (bài học trở lại như trước: câu hỏi cần ảnh đó tạm ẩn).

**Nếu gặp sự cố:** mất mạng hội trường → vẫn trình diễn học ngoại tuyến được (đã mở bài trước); Gemini báo hết lượt → nói rõ cơ chế tự dừng, mở *Danh mục ảnh thiếu và lời nhắc* thay thế.
