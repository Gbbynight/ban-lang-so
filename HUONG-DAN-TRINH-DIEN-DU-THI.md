# Hướng dẫn trình diễn dự thi – Bản Làng Số 8.0.30

Cuộc thi "Lạng Sơn học tập suốt đời – Khơi nguồn sáng kiến, kiến tạo tương lai" năm 2026 (Bảng B).
Mọi số liệu trình diễn là **DỮ LIỆU MÔ PHỎNG**, phải nói rõ với Ban giám khảo; **không** dùng làm minh chứng kết quả triển khai thực tế.

## 1. Chuẩn bị (trước 1 ngày)

1. Cài một **bản trình diễn riêng** (không dùng máy có học viên thật) theo [HUONG-DAN-TRIEN-KHAI-WEBSITE.md](HUONG-DAN-TRIEN-KHAI-WEBSITE.md).
2. `npm run sao-luu` (nếu máy có dữ liệu), rồi `MK_MO_PHONG='<mật khẩu trình diễn>' npm run mo-phong -- --van-tao`.
3. Tài khoản dùng khi trình diễn:

| Vai trò | Tài khoản | Ghi chú |
|---|---|---|
| Học viên | `mophong-hv4` (chưa học bài nào) và `mophong-hv1` (đã học 6 bài) | mật khẩu mô phỏng ở bước 2 |
| Giáo viên | `mophong-gv1` (phụ trách hv1–hv3) | mật khẩu mô phỏng |
| Quản trị | `admin` của **bản trình diễn** | người phụ trách tự thao tác, không đưa mật khẩu cho người khác |

4. Mở trước trên điện thoại: bài Học vần 2 (để âm thanh, ảnh đã vào bộ nhớ máy, học được khi mất mạng).
5. Bật loa ngoài, sạc đầy pin, có 4G dự phòng.

## 2. Kịch bản giới thiệu 5 phút

| Thời gian | Màn hình | Thao tác | Lời giới thiệu gợi ý |
|---|---|---|---|
| 0:00–0:40 | Trang chủ học viên | Bấm **Nghe hướng dẫn** | "Người chưa biết chữ không cần đọc: mọi nút có hình và tiếng. Cô giáo Bản Làng hướng dẫn từng bước." |
| 0:40–1:40 | Bài Học vần 2 (điện thoại) | Nghe chữ, đánh vần, chọn hình; bước **Tập viết** bấm **▶ Xem cách viết**, rồi tô bằng ngón tay | "Chữ viết có ô li, điểm đặt bút, thứ tự nét, mũi tên. Mẫu chữ đang ghi rõ là mẫu tham khảo chờ giáo viên duyệt." |
| 1:40–2:20 | Điện thoại | Bật chế độ máy bay → ghi âm, nộp bài → thấy "chờ có mạng" → tắt chế độ máy bay → bài tự gửi | "Vùng cao mạng yếu vẫn học được; không mất bài, không gửi trùng." |
| 2:20–3:10 | Máy tính – Giáo viên | **Bài cần duyệt** → nghe → nhận xét → Duyệt; **Học viên của tôi** → biểu đồ | "Giáo viên chỉ thấy học viên được phân công, nhận xét bằng lời dễ hiểu." |
| 3:10–4:10 | Máy tính – Quản trị | **Tổng quan** (chỉ số, tiến độ theo môn) → **Âm thanh** (nguồn duyệt tách riêng) → **Ảnh học liệu** (danh mục thiếu, nhập ảnh, duyệt) | "Học liệu AI hay nhập từ ngoài đều chỉ là bản nháp cho tới khi người có chuyên môn duyệt." |
| 4:10–5:00 | Lộ trình | Lộ trình 341 mục: 30 bài thử nghiệm học được, các bài khác ghi rõ "đang phát triển" | "Đây là nền tảng có thể nhân rộng: thêm bài theo đúng khung chương trình xóa mù chữ mức độ 1." |

Không nói: "đã hoàn thiện 341 bài", "học viên đã đạt chuẩn xóa mù chữ", "giọng đọc của giáo viên" (trừ khi người phụ trách xác nhận nguồn ghi âm, xem VIEC-CAN-NGUOI-PHU-TRACH.md).

## 3. Hướng dẫn giám khảo tự trải nghiệm (gửi kèm địa chỉ web)

**Học viên** (`mophong-hv4`): Đăng nhập → bấm **Học tiếp** (hoặc chọn bài trong **Lộ trình**) → làm theo tiếng hướng dẫn. Thử bấm loa, chọn hình, tập viết, ghi âm nộp bài. Bài chưa có học liệu sẽ ghi "Đang phát triển", không mở được.

**Giáo viên** (`mophong-gv1`): **Bài cần duyệt** → nghe bài ghi âm, xem ảnh bài viết → ghi nhận xét → Duyệt hoặc Yêu cầu làm lại. **Học viên của tôi** → tiến độ, biểu đồ, báo cáo in. **Nghe duyệt âm thanh** → nghe từng tệp, bấm Đạt / Cần thu lại.

**Quản trị**: người phụ trách trình diễn trực tiếp (tài khoản, phân công, nội dung bài học, ảnh học liệu, âm thanh, AI soạn bài, sao lưu).

## 4. Nếu gặp sự cố

- Mất mạng hội trường: trình diễn phần học ngoại tuyến (đã mở bài trước).
- Không có khóa Gemini hoặc hết hạn mức: không trình diễn tạo ảnh; mở **Danh mục ảnh thiếu và lời nhắc**, nhập ảnh có sẵn.
- Âm thanh không phát: kiểm tra loa, nút gạt im lặng của iPhone.

## 5. Sau trình diễn

`npm run mo-phong -- --xoa` (xóa toàn bộ tài khoản mô phỏng). Đổi mật khẩu Admin của bản trình diễn.
