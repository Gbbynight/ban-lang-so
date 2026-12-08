# Ghi chú cập nhật V4 – Bản Làng Số

Ngày: 06/12/2026 · Nâng cấp **trên nền V3**, không làm lại từ đầu. Mã V3 giữ nguyên ở `backup/v3/`. Nhật ký V1 → V3 vẫn ở `ghi-chu-cap-nhat-v3.md`.

## 1. Giao diện (bám ảnh Giao_dien_mong_muon.png)
- Dùng trực tiếp **8 ảnh WebP** do ChatGPT tạo (06/12/2026): banner phong cảnh có sẵn Cô giáo, ảnh Cô giáo nền trong suốt, 6 ảnh thẻ chặng.
- Banner: ảnh phủ toàn khung, tỉ lệ 16:7. Không vẽ chồng thêm nhân vật (ảnh đã có Cô giáo). Bóng thoại "Cùng nhau học chữ mỗi ngày nhé!" có nút loa, đặt cạnh nhân vật, không che mặt.
- Khung tiêu đề nền kem bên phải: "BẢN LÀNG SỐ", dải vàng "Học chữ từ bản làng – Mở cửa tương lai", hai nút **BẮT ĐẦU HỌC** và **NGHE HƯỚNG DẪN**.
- 6 thẻ chặng nổi lên mép dưới banner, ảnh 4:3, nhãn "CHẶNG 01…06" hiện rõ trên ảnh. Máy tính 6 thẻ một hàng; máy tính bảng ảnh ở trên, tiêu đề ở dưới, thẻ 3 cột; điện thoại 2 cột.
- Ảnh Cô giáo (nền trong suốt) dùng trong các bước bài học và trang Trợ giúp.
- Thiếu ảnh thì hiện hình vẽ tạm, không bao giờ hiện ảnh vỡ. Hiện còn thiếu `qua-na.webp`, `cai-ca.webp`.

## 2. Âm thanh MP3 tiếng Việt
- Thay cách đọc bằng giọng máy bằng **trình phát MP3** (HTMLAudioElement). 42 mã âm thanh khai báo trong `js/media.js`, chia 6 thư mục: `chung`, `huong-dan`, `chu`, `am`, `tieng`, `ghep`.
- Bấm nút mới thì dừng tiếng cũ, không chồng tiếng. Mỗi dạng câu hỏi có lời hướng dẫn riêng.
- Thiếu tệp: dùng giọng tiếng Việt của máy nếu có; không có thì báo chữ tiếng Việt, **không dùng giọng nước ngoài**.
- Tự kiểm tra không phát âm thanh đúng/sai hay đáp án trước khi nộp.
- **Chưa có tệp MP3 thật nào.** Đã thử tạo giọng bằng Piper (mã nguồn mở) nhưng đọc sai dấu thanh, nên không dùng. Danh mục chính xác 42 tệp cần thu ở `tai-lieu/DANH-MUC-AM-THANH.docx/.csv/.md`.

## 3. Trang Dành cho GV, Trợ giúp
- GV: mục **Kiểm tra âm thanh và hình ảnh**, bấm **Kiểm tra tệp** để biết tệp nào có/thiếu, nghe thử từng tệp, xem đường dẫn cần đặt.
- Trợ giúp: nút **Thử âm thanh** (MP3), trạng thái giọng Việt dự phòng, nút **Tải bài về máy**.

## 4. Ngoại tuyến (PWA)
- `sw.js` viết lại: bộ nhớ `banlangso-shell-v4-1` (giao diện) và `banlangso-media-v4` (ảnh, MP3).
- Trang: lấy mạng trước, mất mạng dùng bản đã lưu. Ảnh/MP3: dùng bản đã lưu trước. Tệp không có trả 404, không trả trang HTML. Hỗ trợ yêu cầu Range (Safari phát MP3).
- Chỉ xóa bộ nhớ của Bản Làng Số; thiếu một tệp không làm hỏng việc cài.
- Nút **Tải bài về máy** lưu toàn bộ ảnh và MP3 đang có.

## 5. Giữ nguyên từ V3
- Toàn bộ chức năng: lộ trình (TNXH chỉ kỳ 2–3), 2 bài **MẪU-A/MẪU-B chờ GV duyệt**, luyện tập, tự kiểm tra, tập viết, tiến độ, Dành cho GV, Giới thiệu (số liệu 2025 không cộng dồn 32 và 124).
- Khóa lưu `banlangso-v3`: tiến độ học trên V3 không bị mất.

## 6. Còn thiếu
- 42 tệp MP3 giọng giáo viên; ảnh quả na, cái ca.
- Kiểm duyệt văn hóa bộ ảnh AI; chữ và tiền trong ảnh không dùng làm căn cứ bài tập.
- Bài chính thức (ma trận 8–10 bài Tiếng Việt kỳ 1 theo TT33/2021, chờ giáo trình và GV duyệt).
- Chưa thử trên điện thoại thật, iPhone/Safari, GitHub Pages; chưa nghe giọng Việt thật.
