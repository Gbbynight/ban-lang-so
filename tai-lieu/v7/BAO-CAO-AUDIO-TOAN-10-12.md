# Báo cáo tách và gắn audio Toán (tệp ngày 10/12/2026)

Ngày 10/12/2026. Nguồn: tệp "Generated Audio December 10, 2026 - 9_41AM.wav" (Google AI Studio, WAV 24 kHz, 1 kênh, dài 3 phút 15 giây), đối chiếu theo `tai-lieu/v7/GOI-THU-AM-TOAN-10-BAI.csv` (218 đoạn, Đ586–Đ803).

## Kết quả

- Tệp này chỉ có **phần đầu của gói Toán: Đ586 đến Đ617** (32 đoạn trên 218). Không có đoạn nào từ Đ618 trở đi.
- **Đã gắn 24 tệp** vào ứng dụng: Đ586–Đ607 (22 đoạn, trọn Lô T1, T2 và câu đầu Lô T3), cùng Đ615, Đ616. Thử phát trong app (đăng nhập học viên) **24/24 đúng mã, đúng tệp**.
- **Chưa gắn 8 đoạn**: Đ608–Đ614 (không xác định được ranh giới) và Đ617 (bị cắt ở cuối tệp). Xem mục dưới.
- Danh sách còn thiếu `tai-lieu/v7/AM-THANH-CON-THIEU-V7.csv` giảm từ 1264 xuống 1240 dòng. Phần Toán còn **194/218 đoạn**.
- Ứng dụng hiện có 621 tệp MP3 (thêm thư mục mới `assets/audio/toan/`).

## Cách tách

Giống các lần trước: máy không nghe hiểu được lời nên không nhận ra chữ. Đã dò khoảng lặng, rồi khớp từng cụm âm với từng vế câu (theo dấu phẩy, dấu chấm) và số tiếng của lời đọc. Ở Đ586–Đ607, số cụm âm và độ dài từng vế khớp từng câu (ví dụ Đ600 có 7 vế, tách ra đúng 7 cụm). Lần này máy **không đọc câu hướng dẫn, không đọc số Đ**. Mỗi tệp giữ khoảng 0,2 giây trước và 0,3 giây sau lời đọc, MP3 44,1 kHz, 1 kênh, 128 kbps.

## Các đoạn chưa gắn

| Đoạn | Lời đọc | Vấn đề |
|---|---|---|
| Đ608 | Bảy cái ca nhiều hơn sáu cái bát, ta viết bảy lớn hơn sáu. Năm bé hơn sáu. Sáu cái đĩa bằng sáu cái bát, ta viết sáu bằng sáu. | Câu dài 30 tiếng, cần khoảng 9–10 giây, nhưng vùng từ giây 157 đến 180 chỉ có khoảng 11,7 giây lời đọc cho cả 7 đoạn Đ608–Đ614 (dự kiến khoảng 16 giây). Có thể máy đọc thiếu Đ608 hoặc bỏ một đoạn, nên không xác định chắc cụm âm nào là đoạn nào. |
| Đ609–Đ614 | Bảy lớn hơn sáu. / Năm bé hơn sáu. / Sáu bằng sáu. / Dấu lớn hơn. / Dấu bé hơn. / Dấu bằng. | Như trên. Các câu ngắn 3–4 tiếng có độ dài gần như nhau nên không phân biệt được bằng máy. |
| Đ617 | Đếm từng nhóm, rồi chọn theo câu hỏi. | Lời đọc kéo đến tận giây cuối của tệp, không có khoảng lặng sau. Có thể tiếng cuối bị cắt. |

Hai tệp để thầy cô nghe nằm trong thư mục `can-nghe-lai/`:
- `vung-D608-D614-chua-ro.mp3` (khoảng 25 giây, cả vùng Đ608–Đ614);
- `hd-t-cau-nhom.mp3` (Đ617, đã tách, chưa gắn).

Cách nhanh nhất: **thu lại Đ608–Đ614 và Đ617 ở đầu lần thu sau**, rồi đọc tiếp từ Đ618. Nếu thầy cô nghe thấy vùng trên đủ và đúng thứ tự, chỉ cần báo lại là gắn được ngay.

## Cần giáo viên nghe trước

Tất cả 24 tệp là giọng AI, cần nghe duyệt trước khi dùng chính thức. Ưu tiên:

| Đoạn | Tệp | Lý do |
|---|---|---|
| Đ601 | chu/so-10.mp3 | chỉ một tiếng "mười", nghe xem rõ thanh huyền |
| Đ593 | huong-dan/hd-t-b01-l4.mp3 | dài hơn dự kiến một chút (có dấu ba chấm cuối câu) |
| Đ607 | huong-dan/hd-t-b03-kd.mp3 | giữa các câu có khoảng nghỉ dài, nghe xem đủ 5 câu |
| Đ615, Đ616 | huong-dan/hd-t-b03-l2.mp3, toan/ss-5-3.mp3 | nằm sau vùng chưa rõ; độ dài và số vế khớp, nhưng nên nghe xác nhận |

## Lần thu tiếp theo

Còn lại 194 đoạn: Đ608–Đ614, Đ617, và Đ618–Đ803 (Lô T3 phần cuối đến Lô T15). Mỗi lần thu nên dài dưới khoảng 3 phút (AI Studio có thể cắt cuối tệp), ví dụ mỗi lần 1–2 lô, và nên để vài giây im lặng ở cuối.

## Danh sách 25 đoạn đã tách

| Đoạn | Tệp | Lời đọc | Dài (giây) | Vị trí trong tệp gộp (giây) | Trạng thái |
|---|---|---|---|---|---|
| Đ586 | huong-dan/hd-t-b01-kd.mp3 | Trong tranh có mấy con dê, mấy con vịt, mấy cây xanh? Chỉ vào từng con và đếm: một, hai, ba… Bấm vào từng hình để đếm cùng cô. | 13.5 | 0.0–13.2 | Đã gắn |
| Đ587 | huong-dan/hd-t-b01-ht.mp3 | Mỗi số ứng với một số chấm tròn. Đếm số chấm, đọc số. Rồi che số, nhìn chấm tròn và đọc lại. | 9.3 | 15.9–24.7 | Đã gắn |
| Đ588 | huong-dan/hd-t-b01-l1.mp3 | Đếm số quả trong từng túi, rồi đọc số tương ứng. | 3.8 | 26.7–30.0 | Đã gắn |
| Đ589 | huong-dan/hd-t-cau-dem.mp3 | Đếm xem có bao nhiêu, rồi chọn số đúng. | 3.7 | 31.5–34.7 | Đã gắn |
| Đ590 | huong-dan/hd-t-b01-l2.mp3 | Đếm từ một đến chín, rồi đếm ngược lại từ chín về một. Chỉ tay vào từng số để tìm số còn thiếu. | 8.6 | 36.4–44.5 | Đã gắn |
| Đ591 | huong-dan/hd-t-cau-thieu.mp3 | Đếm theo thứ tự, tìm số còn thiếu trong ô trống. | 3.8 | 45.6–48.9 | Đã gắn |
| Đ592 | huong-dan/hd-t-viet-so.mp3 | Tập viết số. Dùng ngón tay tô theo số mờ. Viết xong, bấm Tiếp tục. | 6.5 | 49.8–55.8 | Đã gắn |
| Đ593 | huong-dan/hd-t-b01-l4.mp3 | Đếm rồi nói: có sáu con bướm, có năm con ong… | 5.9 | 56.8–62.2 | Đã gắn – đoạn dài hơn dự kiến chút (có dấu ba chấm) |
| Đ594 | huong-dan/hd-t-van-dung.mp3 | Vận dụng. Thảo luận với bạn hoặc người trong nhà, nói to câu trả lời. Bước này không chấm điểm. | 7.6 | 63.0–70.0 | Đã gắn |
| Đ595 | toan/vd-b01-1.mp3 | Đếm số người trong nhà em. | 2.0 | 70.7–72.2 | Đã gắn |
| Đ596 | toan/vd-b01-2.mp3 | Đếm số miếng dưa hấu, số bông hoa, số cốc nước trên bàn. | 4.8 | 73.2–77.6 | Đã gắn |
| Đ597 | toan/vd-b01-3.mp3 | Nói to: có mấy người, mấy miếng dưa, mấy bông hoa, mấy cốc nước. | 6.4 | 78.7–84.6 | Đã gắn |
| Đ598 | huong-dan/hd-t-b02-kd.mp3 | Trên đĩa bên trái có năm quả, ta viết số năm. Trên đĩa bên phải không có quả nào, ta viết số không và đọc là không. | 10.3 | 85.3–95.1 | Đã gắn |
| Đ599 | huong-dan/hd-t-b02-ht.mp3 | Đếm số quả táo trên từng khay. Khay cuối cùng không có quả táo nào: ta viết số không. | 7.1 | 95.9–102.5 | Đã gắn |
| Đ600 | huong-dan/hd-t-b02-ht10.mp3 | Đếm mười chấm tròn: có mười chấm, ta viết số mười. Số mười gồm hai chữ số: chữ số một đứng trước, chữ số không đứng sau. Hai bàn tay em có mười ngón tay. | 14.3 | 103.0–116.9 | Đã gắn |
| Đ601 | chu/so-10.mp3 | Mười | 1.0 | 117.5–118.1 | Đã gắn – chỉ một tiếng |
| Đ602 | huong-dan/hd-t-b02-l1.mp3 | Đếm số bông hoa trên mỗi chậu, rồi chọn số. | 3.7 | 118.5–121.7 | Đã gắn |
| Đ603 | toan/vd-b02-1.mp3 | Đếm số cánh hoa trên một bông hoa ở nhà em. | 3.5 | 122.3–125.3 | Đã gắn |
| Đ604 | toan/vd-b02-2.mp3 | Đếm số bàn, số ghế trong lớp hoặc trong nhà. | 3.8 | 125.9–129.2 | Đã gắn |
| Đ605 | toan/vd-b02-3.mp3 | Kể tên những người trong gia đình em, rồi đếm xem có mấy người. | 4.5 | 129.7–133.8 | Đã gắn |
| Đ606 | huong-dan/hd-t-cau-lon.mp3 | Đọc các số, rồi chọn số lớn nhất hoặc số bé nhất theo câu hỏi. | 4.6 | 134.3–138.4 | Đã gắn |
| Đ607 | huong-dan/hd-t-b03-kd.mp3 | Trong tranh có sáu người. Ghép mỗi người với một cái ca: số cái ca nhiều hơn số người. Số cái thìa ít hơn số người. Số cái đĩa bằng số cái bát. | 17.1 | 139.0–155.6 | Đã gắn – giữa các câu nghỉ dài |
| Đ615 | huong-dan/hd-t-b03-l2.mp3 | Đếm số đồ vật mỗi bên trước, rồi chọn bên nhiều hơn hoặc bên ít hơn. | 5.5 | 181.7–186.7 | Đã gắn |
| Đ616 | toan/ss-5-3.mp3 | Năm lớn hơn ba. | 2.1 | 188.8–190.5 | Đã gắn |
| Đ617 | huong-dan/hd-t-cau-nhom.mp3 | Đếm từng nhóm, rồi chọn theo câu hỏi. | 2.7 | 192.6–195.2 | Giữ lại, chưa gắn |