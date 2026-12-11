# Danh mục học liệu còn thiếu – bản 8.0.30

Lập tự động bằng `npm run danh-muc-30` từ mã nguồn học liệu và kiểm tra tệp có thật trên đĩa, lúc 15:36:10 11/12/2026. Không có số liệu ước đoán.
Chi tiết từng bài: [PHAN-LOAI-341-BAI-30.csv](PHAN-LOAI-341-BAI-30.csv).

## 1. Phân loại 341 mục bài theo 7 nhóm

Mỗi bài xếp vào **một** nhóm chính, xét theo thứ tự: chưa xây dựng nội dung → chưa mở cho học viên → thiếu âm thanh → thiếu hình ảnh → thiếu mẫu chữ → đã kiểm duyệt → đủ học liệu chưa kiểm duyệt.

| Nhóm | Toàn bộ 341 mục | Trong 30 bài ưu tiên |
|---|---|---|
| 1. Đã hoàn thiện và kiểm duyệt | 0 | 0 |
| 2. Đủ học liệu, chưa kiểm duyệt | 23 | 23 |
| 3. Thiếu hình ảnh | 7 | 7 |
| 4. Thiếu âm thanh | 0 | 0 |
| 5. Thiếu mẫu chữ | 0 | 0 |
| 6. Chưa xây dựng nội dung | 301 | 0 |
| 7. Chưa mở cho học viên | 10 | 0 |
| **Tổng** | 341 | 30 |

Ghi chú trung thực:
- Nhóm 1 = 0 vì trong lộ trình **chưa bài nào có xác nhận kiểm duyệt nội dung của giáo viên** (trường `gv_duyet`). Âm thanh đã duyệt không có nghĩa là cả bài đã được kiểm duyệt chuyên môn.
- Nhóm 5: mẫu chữ đã vẽ theo nét (bản 30) vẫn là **mẫu tham khảo chờ giáo viên kiểm duyệt**; nhóm 5 chỉ gồm bài còn chữ phải dùng chữ in tạm (ví dụ chữ số, chữ hoa).
- Nhóm 6: các bài này hiện trong lộ trình với nhãn "đang biên soạn", học viên không mở vào màn hình trống.
- Nhóm 7: 10 bài TN&XH kỳ 3 đã có nội dung nhưng thiếu 603 tệp âm thanh; mặc định **chưa mở cho học viên**, Admin mở từng bài ở Quản trị → Nội dung bài học khi đủ học liệu.
- Lộ trình 341 mục là khung theo chương trình xóa mù chữ mức độ 1; **chưa hoàn thiện toàn bộ 341 bài**.

## 2. Ảnh còn thiếu

- Ảnh cần tạo (AI hoặc tự vẽ): **45** – danh sách tên tệp, đường dẫn, nội dung, lời nhắc: [PROMPT-ANH-CON-THIEU.md](PROMPT-ANH-CON-THIEU.md).
- Mục phải vẽ bằng mã (SVG/canvas, không dùng AI): **0**.

| Bài | Số ảnh thiếu |
|---|---|
| (trang chủ/dùng chung) | 2 |
| TV-K1-HV-B04 | 6 |
| TV-K1-HV-B05 | 7 |
| TV-K1-HV-B06 | 3 |
| TV-K1-HV-B07 | 10 |
| TV-K1-HV-B08 | 7 |
| TV-K1-HV-B09 | 6 |
| TV-K1-HV-B10 | 6 |

## 3. Âm thanh còn thiếu

| Phạm vi | Tệp thiếu |
|---|---|
| 30 bài ưu tiên | 0 |
| TN&XH kỳ 3 (tạm dừng ở bản 30) | 603 |
| Toàn bộ danh mục âm thanh | 571 |

## 4. Mẫu chữ

Xem [MAU-CHU-CAN-KIEM-DUYET.md](MAU-CHU-CAN-KIEM-DUYET.md).
