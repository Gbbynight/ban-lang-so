# Hướng dẫn tạo âm thanh (V6, cập nhật V7.1)

**V7.1:** đã có 12 tệp (5 tệp `chung/`, 6 tệp `huong-dan/` gồm hd-kiem-tra và 5 lời hướng dẫn Bài 1, 1 tệp `bai/bai-tv-k1-hv-b01`). Danh sách còn thiếu, sắp theo ưu tiên (P1 = Bài 1–3): `tai-lieu/v7/AM-THANH-CON-THIEU-V7.csv`. Trạng thái từng tệp: `tai-lieu/v7/DANH-MUC-AM-THANH-V7.csv`. Giữ nguyên mã, tên tệp, thư mục.

Danh mục chính: `tai-lieu/v6/DANH-MUC-AM-THANH-V6.csv`. Mở bằng Excel; dấu phân cách là dấu chấm phẩy, mã UTF-8. Tệp gồm **600 dòng**: 42 dòng V4, 366 dòng V5 (giữ nguyên) và **192 dòng mới V6**. Danh mục V4/V5 cũ vẫn để trong `tai-lieu/` để đối chiếu, nhưng từ V6 chỉ cần làm theo tệp này.

10 cột đầu giữ đúng cấu trúc danh mục V4: `STT; Nhóm; Mã; Tên tệp; Thư mục; Lời đọc; Dùng ở màn hình / nút; Đã thu; GV đã duyệt; Ghi chú`. V6 thêm 5 cột:

| Cột | Ý nghĩa |
|---|---|
| Mã bài dùng (V6) | Bài nào trong 10 bài đầu dùng tệp này. Có **240 mã** được 10 bài dùng (192 mới và 48 mã V4/V5 dùng lại). |
| Loại lời đọc | **A**: lời dẫn, phản hồi. **B**: âm, tiếng, từ, câu, đánh vần. |
| Phương thức tạo | Cách nên làm (xem bảng dưới). |
| Trạng thái duyệt | Tất cả đang **chờ GV duyệt**. Không có dòng nào ghi "đã duyệt". |
| Nguồn mã | V4, V5 hay V6. |

## Nhóm nào làm bằng cách nào

| Loại | Số mã 10 bài dùng | Cách tạo | Khi chưa có tệp, ứng dụng làm gì |
|---|---:|---|---|
| **A – Lời dẫn, phản hồi** (ví dụ "Nghe cô đánh vần, rồi đánh vần và đọc trơn theo cô.") | 52 | Có thể tạo bằng **Google AI Studio**, GV nghe duyệt | Đọc tạm bằng giọng tiếng Việt của máy (nếu máy có). Máy không có giọng Việt thì báo bằng chữ. |
| **B – Âm, tiếng, từ, câu, đánh vần** (ví dụ "cờ – ê – kê", "bờ", "dấu ngã", "Bố có bể cá.") | 188 | **Giáo viên ghi âm**, hoặc tạo rồi **GV nghe duyệt từng tệp** trước khi dùng chính thức | **Không đọc bằng giọng máy.** Nút hiện "chưa có âm thanh" và báo: "Chưa có tệp ghi âm của giáo viên cho mục này. Nhờ giáo viên hoặc người hỗ trợ đọc mẫu." |

Nhóm B không dùng giọng máy vì máy dễ đọc sai: đọc tên chữ "ca" thay cho âm "cờ", đọc "gi" thành "giê", sai dấu thanh.

## Cách đọc âm đã thống nhất (ý kiến duyệt 06/12/2026)

- **k** đọc là "cờ", **kh** đọc là "khờ", **l** đọc là "lờ", **gi** đọc là "giờ" khi hướng dẫn phát âm và đánh vần. Giao diện vẫn hiển thị chữ k, kh, l, gi.
- Phân biệt **tên chữ cái** (a, bê, xê, ca…) với **cách đọc âm** khi đánh vần. Bài học chỉ dùng cách đọc âm.
- g và gh cùng đọc "gờ"; ng và ngh cùng đọc "ngờ"; c và k cùng đọc "cờ". Vì vậy `am-gh`, `am-ngh`, `am-k` **không thu riêng** mà dùng chung tệp `am-g`, `am-ng`, `am-c` (cột Trạng thái duyệt ghi rõ).
- Mẫu đánh vần theo tài liệu hướng dẫn GV:
  - "cờ – ê – kê"
  - "khờ – ê – khê – sắc – khế"
  - "lờ – ê – lê"
  - "ngờ – ô – ngô"
  - "ngờ – e – nghe – sắc – nghé"
  - "giờ – o – gio – sắc – gió"

## Các bước (Google AI Studio, cho nhóm A)

1. Mở Google AI Studio bằng tài khoản của đơn vị và chọn chức năng tạo giọng nói (text-to-speech). Không dán khóa API vào website.
2. Chọn giọng **nữ, tiếng Việt, rõ, tốc độ vừa phải**. Có thể ghi yêu cầu: "Đọc bằng tiếng Việt chuẩn, giọng nữ miền Bắc ấm, chậm rãi, rõ từng tiếng, dành cho người lớn mới học chữ."
3. Dán **đúng nguyên văn** cột "Lời đọc", mỗi dòng một tệp.
4. Tải tệp về. Nếu là WAV thì chuyển sang MP3 (mono, 44,1 kHz, 64–96 kbps) và cắt khoảng lặng đầu, cuối.
5. Đặt tên đúng cột "Tên tệp" và để vào đúng "Thư mục", ví dụ `assets/audio/huong-dan/hd-danh-van.mp3`.

Giao diện Google AI Studio có thể thay đổi. Nếu khác các bước trên, làm theo hướng dẫn trên trang đó. Kiểm tra điều khoản sử dụng giọng tổng hợp trước khi dùng cho bài dự thi.

## Các bước (giáo viên ghi âm, cho nhóm B)

1. Ghi trong phòng yên tĩnh, điện thoại cách miệng khoảng 20 cm. Mỗi mã một tệp.
2. Với âm và đánh vần, đọc đúng chuỗi trong cột "Lời đọc", ngắt rõ giữa các phần (dấu "–" là chỗ ngắt).
3. Xuất MP3 như trên, đặt đúng tên và thư mục.
4. Người ghi âm ký giấy đồng ý cho dự án sử dụng giọng nói.

## Kiểm tra và duyệt

1. Chép tệp vào đúng thư mục `assets/audio/...`. Không cần sửa mã nguồn.
2. Mở ứng dụng, vào **Dành cho GV**, bấm **Kiểm tra tệp**. Bảng báo từng mã "Có tệp · chờ duyệt" hoặc "Chưa có", kèm nút nghe thử.
3. Mở từng bài trong 10 bài đầu: nút nào còn ghi "chưa có âm thanh" là còn thiếu tệp.
4. GV nghe từng tệp và ghi "x" vào cột "GV đã duyệt" của CSV. Tệp đọc sai thì làm lại.
5. Khi đủ tệp đã duyệt, báo lại để chuyển các mã đã duyệt vào danh sách `DUYET` trong `js/media.js`. Khi đó bảng kiểm tra hiện "ĐÃ DUYỆT".

## Lưu ý

- Không tạo tệp giả hoặc tệp rỗng. Thiếu tệp thì ứng dụng báo rõ "chưa có âm thanh".
- Câu hỏi luyện tập, tự kiểm tra cần âm thanh hoặc ảnh sẽ **tạm bỏ qua** khi chưa có tệp, và màn hình ghi rõ số câu bỏ qua.
