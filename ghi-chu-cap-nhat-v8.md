# Ghi chú cập nhật V8 – Luyện phát âm có chấm điểm

**Ngày:** 08/12/2026 · **Dựa trên:** V7.1 (giữ nguyên toàn bộ nội dung, giao diện, lộ trình, 10 bài dùng thử).

## Có gì mới
1. **Mục mới "Phát âm"** trên menu (máy tính) và thanh dưới (điện thoại), đường dẫn `#phat-am`.
   - Chọn bài (Bài 2–10), chọn tiếng / từ / câu, bấm **Nghe mẫu**, rồi bấm **micro** và đọc to.
   - Máy chấm **0–100 điểm**, kèm 0–3 sao. Từ 85: Rất tốt; 60–84: Gần đúng; dưới 60: Cần luyện thêm.
   - Từng tiếng được tô màu: xanh (đúng), vàng (gần đúng), đỏ (chưa đúng hoặc máy chưa nghe thấy).
   - Chỉ ra chỗ sai theo 3 phần của tiếng: **âm đầu**, **vần**, **dấu thanh**, kèm gợi ý cách đọc thanh
     (ví dụ: "Thanh: cần dấu nặng (giọng xuống thấp, ngắn và dứt khoát), máy nghe ra thanh ngang").
   - Lưu điểm cao nhất của từng mục trên máy. Trang **Tiến độ** có thêm dòng "Luyện phát âm".
2. **Nút "Đọc, chấm điểm" ngay trong bài học** ở 3 bước: Đánh vần – đọc trơn, Đọc từ ngữ, Đọc câu.
3. **Luyện tập** có thêm thẻ "Luyện phát âm".
4. **Dự phòng** khi máy không chấm được (Firefox, mở bằng tệp `file://`, mất mạng, iPhone tắt Siri/Đọc chính tả):
   - báo rõ lý do;
   - chuyển sang **Ghi âm giọng tôi → Nghe giọng tôi → Nghe giọng cô → tự đánh giá**. Bản ghi chỉ nằm trong trang, đóng trang là mất;
   - nếu không ghi âm được thì vẫn nghe mẫu và tự đánh giá.

## Cách chấm điểm
- Trình duyệt chuyển giọng nói thành chữ bằng **Web Speech API** (`SpeechRecognition`, `lang = vi-VN`, lấy tối đa 5 phương án).
- Ứng dụng gióng từng tiếng máy nghe được với chữ mẫu, mỗi tiếng tách thành âm đầu (30 điểm), vần (45 điểm), thanh (25 điểm).
  Lấy phương án cho điểm cao nhất. Đọc thừa nhiều tiếng bị trừ nhẹ (tối đa 15 điểm).
- **Không tính lỗi:** cùng âm khác cách viết (c/k, g/gh, ng/ngh) và các cặp giọng miền Bắc đọc giống nhau (d/gi/r, ch/tr, s/x),
  vì máy viết theo cách nào cũng được, không phải lỗi người đọc. **Lẫn l/n vẫn tính là lỗi.**
- Câu dài: nếu người đọc ngắt hơi giữa chừng, máy tự nghe tiếp (tối đa 15 giây) cho đủ số tiếng.
- Toàn bộ phần chấm nằm trong `js/phat-am-v8.js` (`window.BLS_V8_CHAM`), không cần máy chủ, không API key.

## Giới hạn cần biết (nói thật)
- Đây **không** phải phân tích âm thanh từng âm vị như các ứng dụng luyện phát âm chuyên sâu. Máy chấm dựa trên **chữ mà máy nghe được**.
  Bộ nhận dạng có xu hướng "đoán" thành từ có nghĩa, nên có lúc đọc hơi sai vẫn được điểm cao, hoặc ồn quá thì bị điểm thấp.
- **Không chấm âm/chữ cái đứng riêng** ("bờ", "cờ", "a") vì máy nhận dạng không nhận đúng các âm này; chỉ chấm tiếng, từ, câu.
- **Cần mạng và HTTPS.** Trình duyệt hỗ trợ: Chrome, Edge (Android, máy tính), Safari (iPhone, iPad, Mac). Firefox: chưa hỗ trợ.
- **Quyền riêng tư:** ứng dụng không lưu giọng nói, nhưng trình duyệt gửi âm thanh lúc đọc tới dịch vụ nhận dạng của hãng
  (Google với Chrome, Microsoft với Edge, Apple với Safari). Vì vậy lần đầu bấm micro, ứng dụng hiện lời giải thích và cần bấm **Tôi đồng ý**.
  Ngày đồng ý lưu trên máy; bấm "Xóa tiến độ trên máy này" sẽ xóa cả điểm phát âm và lần đồng ý.
- **Chưa thử với giọng người thật trên điện thoại.** Kiểm thử tự động dùng bộ nhận dạng GIẢ (xem `bang-kiem-thu-v8.md`).

## Tệp thay đổi
| Tệp | Thay đổi |
|---|---|
| `js/phat-am-v8.js` | **Mới.** Chấm điểm + màn Luyện phát âm + nút micro trong bài + dự phòng ghi âm |
| `index.html` | Mục `#phat-am`, nút menu, biểu tượng micro, chữ V8, mục Trợ giúp |
| `js/app.js` | Gắn module V8, đường dẫn `phat-am`, Tiến độ, Luyện tập, bảng chức năng |
| `js/bai-hoc-v6.js` | Nút "Đọc, chấm điểm" ở bước Đánh vần, Đọc từ, Đọc câu |
| `css/style.css` | Kiểu cho phần phát âm; thanh dưới điện thoại 6 mục |
| `sw.js` | Lưu thêm `js/phat-am-v8.js`, đổi tên bộ nhớ đệm `banlangso-shell-v8-0` |
| `kiem-thu/kiem-thu-v8.js` | **Mới.** 40 mục kiểm thử phần phát âm |
| Tài liệu | README, DOC-TRUOC, CHUC-NANG, HUONG-DAN-SU-DUNG; ghi chú/kiểm thử V7 chuyển vào `tai-lieu/lich-su-cap-nhat/` |

Tiến độ cũ (khóa `banlangso-v3`) giữ nguyên; điểm phát âm lưu thêm ở `v8` trong cùng khóa.
