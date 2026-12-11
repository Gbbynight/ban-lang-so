# Hồ sơ hỗ trợ dự thi – Bản Làng Số 8.0.30

Bám 5 tiêu chí chấm Bảng B. Tài liệu này **chỉ gồm mô tả chức năng có thật, phương án, biểu mẫu trống và chỉ số dự kiến**.
Không có kết quả khảo sát, kết quả học tập hay minh chứng nào được điền sẵn. Ô "……" do người phụ trách điền sau khi thử nghiệm thật.

| Tiêu chí | Điểm | Tài liệu hỗ trợ trong hồ sơ này |
|---|---:|---|
| Vấn đề và nhu cầu của nhóm hưởng lợi | 15 | Mục 6 (phiếu khảo sát nhu cầu) |
| Tính mới và sáng tạo | 20 | Mục 1, 3 |
| Tính khả thi và phương án tổ chức | 25 | Mục 2, 4 |
| Hiệu quả, tác động và minh chứng | 25 | Mục 6, 7 (phiếu đánh giá, bảng tổng hợp trống) |
| Khả năng duy trì và nhân rộng | 15 | Mục 5 |

## 1. Bảng tổng hợp chức năng thực tế (đã chạy kiểm thử tự động, xem BAO-CAO-KIEM-THU-30.md)

| Nhóm | Chức năng | Trạng thái |
|---|---|---|
| Học viên | 30 bài học (10 Học vần TV kỳ 1, 10 Toán, 10 TN&XH kỳ 2): nghe, đánh vần, ghép, nhận biết qua hình, đọc, tập viết, luyện phát âm có chấm điểm, trò chơi, tự kiểm tra | Chạy được; nội dung chờ giáo viên kiểm duyệt chuyên môn |
| Học viên | 1.290 tệp âm thanh MP3; thiếu tệp thì chỉ dùng giọng tiếng Việt của máy, không dùng giọng nước ngoài | Chạy được |
| Học viên | Tập viết trên ô li: điểm đặt bút, thứ tự nét, mũi tên, xem cách viết, tô theo mẫu, viết tự do | Chạy được; **mẫu tham khảo** chờ giáo viên duyệt |
| Học viên | Học ngoại tuyến, nộp bài khi mất mạng (tự gửi khi có mạng, không gửi trùng) | Chạy được (kiểm thử trên Chromium) |
| Giáo viên | Xem học viên được phân công, nghe bài ghi âm, xem ảnh bài viết, nhận xét, duyệt / yêu cầu làm lại; biểu đồ tiến độ; báo cáo in / CSV; nghe duyệt âm thanh | Chạy được |
| Quản trị | Tài khoản 3 vai trò, phân công, nội dung bài học (mở/ẩn bài), AI soạn bài (Gemini), AI tạo ảnh (Gemini, nháp → duyệt, giới hạn chi phí), nhập ảnh từ công cụ ngoài, kiểm duyệt âm thanh theo nguồn, thống kê, sao lưu tự động | Chạy được; AI tạo ảnh **chưa thử với khóa Gemini thật** |
| Lộ trình | Khung 341 mục bài theo chương trình xóa mù chữ mức độ 1 | 30 bài học được, 301 bài chưa xây dựng, 10 bài TN&XH kỳ 3 chưa mở |

## 2. Sơ đồ mô hình vận hành

```
 Ban chỉ đạo xã ── phân công ──► Quản trị viên (cán bộ phụ trách)
                                   │  tạo tài khoản, phân công, duyệt học liệu, sao lưu
                                   ▼
  Giáo viên / tình nguyện viên ◄── phân công học viên ──┐
     │ hướng dẫn trực tiếp tại điểm học (thôn, bản)     │
     │ nghe bài nộp, nhận xét, duyệt                     │
     ▼                                                   │
  Học viên (điện thoại cá nhân / máy dùng chung) ── học, nộp bài (cả khi mất mạng) ──► Máy chủ Bản Làng Số
                                                                     │ thống kê, báo cáo
                                                                     ▼
                                                     Ban chỉ đạo xã theo dõi tiến độ
```
Ứng dụng **hỗ trợ**, không thay thế lớp học xóa mù chữ và giáo viên; việc công nhận đạt chuẩn do cơ quan có thẩm quyền đánh giá theo quy định.

## 3. So sánh với phương pháp dạy xóa mù chữ truyền thống

| Nội dung | Truyền thống | Có Bản Làng Số hỗ trợ |
|---|---|---|
| Thời gian học | Theo buổi lớp cố định | Thêm thời gian tự học ở nhà, lúc nông nhàn |
| Nghe mẫu đọc | Chỉ khi có giáo viên | Nghe lại không giới hạn |
| Tập viết | Vở ô li, giáo viên hướng dẫn | Thêm mô phỏng cách viết từng nét, tô theo mẫu |
| Theo dõi tiến độ | Sổ tay giáo viên | Tự ghi, giáo viên và xã xem được |
| Vùng mạng yếu | Không ảnh hưởng | Học ngoại tuyến, gửi bài khi có mạng |
| Hạn chế | Cần giáo viên đến tận nơi | Cần điện thoại; người học cần người hướng dẫn lần đầu |

## 4. Phương án triển khai tại địa phương (đề xuất – điền theo thực tế)

| Giai đoạn | Thời gian dự kiến | Việc làm | Người thực hiện |
|---|---|---|---|
| 1. Chuẩn bị | …… | Giáo viên kiểm duyệt 30 bài, mẫu chữ, 51 tệp âm thanh cần nghe lại; đưa web lên mạng | Người phụ trách, giáo viên |
| 2. Thử nghiệm | …… (đề xuất 4–8 tuần) | 1–2 lớp, …… học viên; khảo sát đầu vào, đánh giá trước | Giáo viên lớp |
| 3. Đánh giá | …… | Đánh giá sau, nhận xét giáo viên, tổng hợp | Người phụ trách |
| 4. Nhân rộng | …… | Thêm thôn/xã, thêm bài theo lộ trình | Ban chỉ đạo |

**Nhân lực dự kiến:** 1 quản trị viên (cán bộ xã/trường, khoảng 2–4 giờ/tuần), mỗi lớp 1 giáo viên/tình nguyện viên, 1 người hỗ trợ kỹ thuật (có thể kiêm nhiệm).

**Kinh phí dự kiến (tham khảo, chưa phải dự toán):**

| Khoản | Phương án thấp | Ghi chú |
|---|---|---|
| Máy chủ | 0 đ (máy có sẵn + Cloudflare Tunnel) đến khoảng 100–250 nghìn đ/tháng (VPS) | Xem HUONG-DAN-TRIEN-KHAI-WEBSITE.md |
| Tên miền | Khoảng vài trăm nghìn đ/năm | Không bắt buộc khi thử nghiệm |
| AI tạo ảnh, AI soạn bài | 0 đ nếu không dùng; có giới hạn chi phí mỗi ngày nếu dùng | Chỉ bật khi được người phụ trách đồng ý |
| Thiết bị học viên | Dùng điện thoại sẵn có | Có thể bố trí máy dùng chung tại nhà văn hóa |
| Ghi âm bổ sung, biên soạn bài | …… | Theo số bài mở rộng |

## 5. Phương án duy trì và nhân rộng

- Mã nguồn mở trong kho GitHub của đơn vị; không phụ thuộc thư viện ngoài (Node.js + SQLite có sẵn); chạy trên máy cấu hình thấp.
- Nội dung bài học tách khỏi mã chương trình; giáo viên soạn thêm bài bằng công cụ soạn bài, Admin duyệt trước khi mở.
- Danh mục học liệu còn thiếu và lời nhắc tạo ảnh lập tự động (`npm run danh-muc-30`), dễ giao việc cho nhóm biên soạn.
- Sao lưu tự động mỗi ngày, hướng dẫn chuyển máy chủ.
- Nhân rộng: mỗi xã một tài khoản quản trị trên cùng máy chủ của huyện, hoặc mỗi xã một bản cài riêng.

## 6. Biểu mẫu đánh giá (để trống – in ra dùng)

### 6.1 Phiếu khảo sát nhu cầu người học
Họ tên: …… Năm sinh: …… Dân tộc: …… Thôn/bản: ……
1. Ông/bà đã từng đi học chưa? □ Chưa □ Có, đến lớp ……
2. Hiện nay ông/bà đọc được: □ Chưa đọc được □ Đọc được chữ cái □ Đọc được tiếng/từ □ Đọc được câu ngắn
3. Viết được: □ Chưa □ Viết được tên mình □ Viết được câu ngắn
4. Làm tính: □ Chưa □ Đếm đến 10 □ Cộng trừ trong phạm vi 10 □ Hơn
5. Gia đình có điện thoại thông minh? □ Không □ Có, của ……
6. Ông/bà muốn học chữ để: □ Đọc giấy tờ □ Dùng điện thoại □ Kèm con cháu □ Khác ……
7. Thời gian có thể học: □ Sáng □ Trưa □ Tối □ Cuối tuần
Người khảo sát: …… Ngày: ……

### 6.2 Phiếu đánh giá trước khi học / 6.3 Phiếu đánh giá sau khi học (dùng cùng một bộ câu để so sánh)

| STT | Nội dung kiểm tra | Cách kiểm tra | Kết quả (Đạt / Chưa đạt / Ghi chú) |
|---|---|---|---|
| 1 | Nhận biết 10 chữ cái đã học | Giáo viên chỉ chữ, người học đọc | …… |
| 2 | Đọc 5 tiếng có dấu thanh | Đọc thành tiếng | …… |
| 3 | Đọc 1 câu ngắn trong bài | Đọc thành tiếng | …… |
| 4 | Viết 5 chữ cái trên vở ô li | Giáo viên đọc, người học viết | …… |
| 5 | Đếm và viết số đến 10 | Đếm đồ vật thật | …… |
| 6 | Cộng, trừ trong phạm vi 10 (3 phép) | Viết trên giấy | …… |
| 7 | Tự mở ứng dụng và học tiếp bài | Quan sát | …… |
Người đánh giá: …… Ngày: …… (Lần: □ Trước khi học □ Sau khi học)

### 6.4 Phiếu nhận xét của giáo viên
Lớp/điểm học: …… Số học viên dùng ứng dụng: …… Thời gian dùng: từ …… đến ……
1. Học viên tự dùng được ứng dụng sau mấy buổi hướng dẫn? ……
2. Âm thanh, hình ảnh có rõ, đúng, phù hợp người lớn tuổi không? ……
3. Bài/mục nào cần sửa (ghi mã bài)? ……
4. Mẫu chữ viết có đúng chuẩn không? Chữ nào cần sửa? ……
5. Khó khăn khi dùng (mạng, điện thoại, mắt kém…)? ……
6. Đề xuất: ……
Giáo viên (ký, ghi rõ họ tên): ……

## 7. Bảng tổng hợp kết quả thử nghiệm (để trống – chỉ điền số liệu thật)

| Chỉ số | Cách lấy số liệu | Chỉ số dự kiến (mục tiêu) | Kết quả thực tế |
|---|---|---|---|
| Số học viên tham gia | Danh sách lớp | …… | …… |
| Số học viên dùng ứng dụng ít nhất 3 buổi/tuần | Thống kê "hoạt động 7 ngày" | …… | …… |
| Số bài hoàn thành bình quân / học viên | Báo cáo CSV | …… | …… |
| Tỉ lệ đạt câu 1–6 phiếu sau học so với trước học | Phiếu 6.2 / 6.3 | …… | …… |
| Số bài nộp được giáo viên duyệt | Thống kê "Đã duyệt" | …… | …… |
| Mức hài lòng của học viên (hỏi trực tiếp) | Phiếu khảo sát cuối | …… | …… |
Lưu ý: dữ liệu mô phỏng (tài khoản `mophong-…`) **không** được tính vào bảng này.

## 8. Danh mục công cụ AI và thành phần bên thứ ba

| Thành phần | Dùng để | Ghi chú |
|---|---|---|
| Google Gemini API (tùy chọn) | AI soạn bài nháp từ tài liệu; AI tạo ảnh minh họa nháp | Chỉ chạy khi Admin nhập khóa và bấm đồng ý; kết quả là nháp, phải người duyệt; có giới hạn chi phí/ngày |
| ChatGPT (OpenAI), Google Flow, Gemini (bên ngoài ứng dụng) | Một số ảnh minh họa đã có và ảnh bổ sung sau này | Nhập vào ứng dụng dưới dạng nháp chờ duyệt |
| Âm thanh MP3 (1.290 tệp) | Lời đọc mẫu, hướng dẫn | **Người phụ trách ghi rõ nguồn** (ghi âm người thật hay giọng tổng hợp, ví dụ Google AI Studio) và giấy đồng ý dùng giọng nói nếu là người thật |
| Giọng đọc tiếng Việt của thiết bị (Web Speech API) | Dự phòng khi thiếu MP3 nhóm A | Chỉ dùng giọng tiếng Việt |
| Phông Be Vietnam Pro (Google Fonts) | Chữ giao diện | Giấy phép SIL Open Font License |
| Node.js 22 (node:sqlite) | Máy chủ, cơ sở dữ liệu | Không dùng thư viện npm ngoài |
| Playwright + Chromium, ffmpeg | Chỉ dùng cho kiểm thử, kiểm tra âm thanh | Không đi kèm ứng dụng |
| Mẫu chữ viết (js/mau-chu.js) | Tập viết | Do nhóm phát triển vẽ, **mẫu tham khảo** chờ giáo viên duyệt |
