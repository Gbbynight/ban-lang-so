# Ghi chú cập nhật V6 (06/12/2026)

V6 nâng cấp trực tiếp trên V5. Giao diện, màu, ảnh, logo, Cô giáo Bản Làng, lộ trình 341 mục bài, mã bài và cách gọi "Kỳ" **giữ nguyên**. Mã nguồn V5 để ở `backup/v5/`.

## 1. Căn cứ nội dung
- Hướng dẫn GV Tiếng Việt kỳ 1, tr.20–40; Tài liệu học viên Tiếng Việt kỳ 1, tr.7–26 (Bộ GDĐT). Không đưa PDF vào website.
- Ma trận 10 bài: `tai-lieu/v6/MA-TRAN-10-BAI.docx` (bản .md giống nội dung). Bảng "17 điểm cần GV duyệt" có cột **Ý kiến duyệt, cách xử lý ở V6**.
- Chỉ tích hợp nội dung có trong sách. 8 câu "ví dụ mới" (không có trong sách) ở ma trận **không** đưa vào bài học.

## 2. Ý kiến duyệt 06/12/2026 đã áp dụng
| Ý kiến | Cách làm ở V6 |
|---|---|
| Mẫu chữ viết chuẩn (ô li, điểm đặt bút, hướng nét, điểm dừng bút); chưa có thì ghi "Mẫu tạm – Chờ giáo viên duyệt" | Bảng tập viết có **đường kẻ ô li** (dòng kẻ đậm là dòng chân chữ), chữ/nét mờ để tô. Mọi bước viết ghi rõ **"Mẫu tạm – Chờ giáo viên duyệt"**. Chưa có điểm đặt bút, hướng nét, điểm dừng bút vì chưa có mẫu chuẩn; chỗ thay mẫu đã sẵn (`vietHtml`/`slate` trong `js/bai-hoc-v6.js`). |
| k đọc "cờ", kh "khờ", l "lờ"; phân biệt tên chữ cái với cách đọc âm | Lời đánh vần: "cờ – ê – kê", "khờ – ê – khê – sắc – khế", "lờ – ê – lê". `am-k` dùng chung tệp `am-c`. Bài 1 không phát âm tên 29 chữ cái. |
| gi đọc "giờ"; vẫn hiện chữ gi; đối chiếu ngô, nghé, gió | "giờ – o – gio – sắc – gió", "ngờ – ô – ngô", "ngờ – e – nghe – sắc – nghé" (theo GV tr.39). Giao diện hiện chữ gi, ng, ngh. |
| Tệp phát âm phải được GV nghe duyệt | Mọi dòng âm thanh mới ghi "Chờ GV duyệt lời đọc". Âm, tiếng, từ, câu, đánh vần (loại B) **không đọc bằng giọng máy**. |
| Chỉ tích hợp nội dung có căn cứ; chưa chắc thì "Chờ giáo viên duyệt", không tự xác nhận | Cả 10 bài mang nhãn **"Dùng thử – chờ GV duyệt"**. Câu hỏi ghi "Câu hỏi đang chờ giáo viên duyệt". Cột "GV đã duyệt" trên trang Tiến độ: 0. |

## 3. Chức năng mới
1. **10 bài TV-K1-HV-B01 … B10 học được** (nút bài có nhãn "Dùng thử"; bài 11 trở đi vẫn "Đang phát triển").
   - Mỗi bài khoảng 15 phút, 7–9 bước.
   - Các bước: nghe – nói về tranh, làm quen chữ (chữ in hoa, in thường), đánh vần (bấm ô ? để hiện tiếng), tạo tiếng mới (chọn đúng), đọc từ ngữ, tập viết ô li, đọc câu, vận dụng, luyện tập và tự kiểm tra.
   - Bài 1 có thêm: bảng chữ cái (đếm 29 chữ), 14 nét chữ, nói tên tranh và chọn dấu thanh, bảng dấu thanh và "Tên của tôi" (không lưu tên), tô nét, chữ số 0–9.
   - Bài 7 có thêm: ôn âm theo nhóm, ghép thẻ từ với tranh, ghép câu với tranh, đọc bài.
2. **Luyện tập** (báo đúng/chưa đúng ngay) và **Tự kiểm tra** (nộp rồi mới xem; đúng ≥ 4/5 là Đạt; không tính giờ).
   - Mỗi bài có 5 câu. Kiểu câu: nghe chọn, nhìn hình chọn, tạo tiếng, đọc câu chọn tranh, chữ còn thiếu, chọn dấu thanh, nghe số, nghe tên nét.
   - Câu cần âm thanh hoặc ảnh mà máy chủ chưa có thì **tạm bỏ qua**, có ghi số câu bỏ qua.
3. **Thiếu tệp được báo rõ:**
   - Nút nghe ghi "chưa có âm thanh".
   - Ô ảnh ghi "Chưa có ảnh".
   - Thiếu âm thanh loại B thì báo "Chưa có tệp ghi âm của giáo viên cho mục này…".
4. **Tiến độ:**
   - Lưu bước đang học (Học tiếp từ bước …), ngày học xong và kết quả tự kiểm tra từng bài.
   - Trang Tiến độ có thêm cột "Học được (kể cả dùng thử)" và bảng 10 bài.
   - Thanh tiến độ Học vần tính bài dùng thử.
5. **Hộp bài:** có "Thông tin cho giáo viên" (trang GV/HV, mục tiêu đọc, viết, nói và nghe, trạng thái duyệt).

## 4. Sửa trong phần đã có
- **Service worker:**
  - Đổi bộ nhớ đệm giao diện thành `banlangso-shell-v6-2` và thêm 2 tệp JS mới.
  - Sửa nhận diện ảnh (`assets/images/`) để ảnh vào đúng bộ nhớ media. V5 nhận nhầm thư mục `img`; trước đây ảnh vẫn được lưu nhưng vào bộ nhớ giao diện.
- **Nhãn "Đang phát triển":** đổi chữ xám sang chữ đậm để đạt tương phản 4,5:1. Trước đó là 4,49:1, do kiểm thử V6 phát hiện.
- **Văn bản trang Giới thiệu, Dành cho GV, banner, chân trang:** ghi V6 và trạng thái thật.

## 5. Tài liệu bàn giao mới
- `tai-lieu/v6/DANH-MUC-AM-THANH-V6.csv`: 600 dòng.
  - Gồm 42 dòng V4, 366 dòng V5, 192 dòng mới V6 (32 lời dẫn A, 160 âm/tiếng/từ/câu/đánh vần B).
  - 240 mã được 10 bài dùng.
  - Hướng dẫn làm: `tai-lieu/HUONG-DAN-TAO-AM-THANH.md`.
- `tai-lieu/v6/DANH-MUC-HINH-ANH-V6.csv`: 64 ảnh còn thiếu.
  - Có mô tả để tạo bằng ChatGPT, kích thước, thư mục và mức ưu tiên.
  - Ảnh `cay-da` chỉ tạo sau khi GV xác nhận tranh HV tr.10.
- `cong-cu/hoc_lieu_v6.py` (nội dung) và `cong-cu/tao_v6_duyet.py`.
  - Công cụ kiểm tra chữ chưa học, luật c/k, g/gh, ng/ngh, rồi sinh ma trận, CSV, `js/hoc-lieu-v6.js`.
  - Lần chạy cuối: 0 lỗi trong nội dung đề xuất. Có 1 chỗ sách dùng chữ chưa học: "củ nghệ" có u (Bài 11); giữ như sách, không dùng làm đáp án.

## 6. Điểm phát hiện khi đối chiếu sách (báo để GV biết)
- **HV tr.22:** dòng Viết in "là hẹ". Đúng là "lá hẹ", theo mục c cùng trang và GV.
- **GV tr.35:** "vần có âm ô" (kê). Đúng là ê.
- **HV tr.23:** bảng in "nha" (đúng: nh) và "M n" (đúng: M m).
- **Bài 10:** danh sách Viết theo HV tr.26 và GV Tiết 2 (ngô, nghệ, giỏ). Mục tiêu GV tr.38 ghi ngô, nghé, gió.
- **Bài 2:** HV ghi dấu theo thứ tự sắc – huyền, GV theo thứ tự huyền – sắc. Tên bài V5 giữ nguyên.
- **Tranh thứ hai Bài 2:** có thể là cây đa hoặc trăng, chờ GV xác nhận. Hoạt động phân loại tranh của Bài 2 không chấm điểm.
- **GV tr.32** ghi "thẻ từ của bài 2" ở Bài 7, có thể là lỗi in.

## 7. Chưa làm, còn chờ
- **Mẫu chữ viết chuẩn của Bộ GDĐT:** chờ GV gửi.
- **Âm thanh:** chưa có MP3 nào.
- **Ảnh học liệu:** chưa có ảnh nào trong 64 ảnh.
- **GV duyệt:** chưa duyệt 10 bài, câu hỏi, 14 hình nét vẽ tạm.
- **Thử trên thiết bị thật:** chưa thử trên điện thoại thật, iPhone/Safari, GitHub Pages.
- **Bài 11 trở đi:** vẫn "Đang phát triển".
