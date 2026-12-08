# ĐỌC TRƯỚC – Bản Làng Số V7.1

**Bản Làng Số – Học chữ mỗi ngày**, nguyên mẫu V7.1, 06/12/2026, xã Tràng Định, tỉnh Lạng Sơn.

V7.1 nâng cấp trên V6. Những phần giữ nguyên:
- giao diện, logo, banner, Cô giáo Bản Làng, màu sắc;
- lộ trình 341 mục bài;
- 10 bài học dùng thử của V6.

## V7.1 có gì mới
1. **21 ảnh học liệu Bài 1, 2, 3** đã gắn vào đúng các bước học, luyện tập và tự kiểm tra.
   - Ảnh hiển thị không méo, không cắt.
   - Ảnh cây đa và cá cờ hiện nhãn **"Ảnh chờ GV xác nhận"**.
2. **12 tệp MP3**: 5 lời chung (Đúng rồi, Chưa đúng, Giỏi lắm, Nghe lại nhé, Xong bài), lời hướng dẫn Tự kiểm tra, tên Bài 1 và 5 lời hướng dẫn Bài 1 (chờ GV duyệt lời đọc).
3. **Thanh "Đang phát"**: hiện lời đang đọc, có nút Dừng và Nghe lại. Không phát chồng tiếng.
4. **Trò "Đọc từ, chọn tranh đúng" và "Đọc câu, chọn tranh đúng"** ở Bài 2, Bài 3. Có phản hồi đúng/sai bằng chữ, màu và âm thanh.
5. **Danh mục học liệu theo trạng thái** (`tai-lieu/v7/`): Đã tích hợp / Chưa có học liệu / Chờ giáo viên duyệt / Có lỗi cần khắc phục. Có 2 tệp danh sách **còn thiếu** để tiếp tục bổ sung.

## Trạng thái thật
- **Kiểm thử tự động:** xem `bang-kiem-thu-v7.md`.
- **Ảnh:** 21/64 có ảnh (đủ Bài 1–3). Còn thiếu 43 ảnh Bài 4–10.
- **Âm thanh:** 12/240 tệp của 10 bài. Bài 1–3 còn thiếu 95 tệp (âm, tiếng, từ, câu, đánh vần, lời dẫn).
  - Âm, tiếng, từ, câu vẫn **không đọc bằng giọng máy**.
  - Nút thiếu tệp ghi "chưa có âm thanh".
- **12 tệp MP3:** đã kiểm tra tên, thư mục, định dạng và thời lượng; tự động thử phát đúng nút. Chưa nghe kiểm tra lời bằng máy được. GV nghe duyệt.
- **10 bài:** vẫn "Dùng thử – chờ GV duyệt". Không mục nào ghi "đã duyệt".
- **Chưa thử** trên điện thoại thật, iPhone/Safari, GitHub Pages.

## Cần anh/chị làm tiếp
1. **Xác nhận ảnh:**
   - Ảnh cây đa (tranh 2 Bài 2) và ảnh cá cờ.
   - Xem lại ảnh con cò trong câu "Cò có cá.". Chim trong ảnh giống cò châu Âu, cánh đen, mỏ đỏ.
2. **Tạo âm thanh** theo `tai-lieu/v7/AM-THANH-CON-THIEU-V7.csv`, làm trước các dòng ưu tiên P1 (Bài 1–3).
3. **Tạo ảnh Bài 4–10** theo `tai-lieu/v7/HINH-ANH-CON-THIEU-V7.csv`.
4. **Gửi mẫu chữ viết chuẩn;** GV duyệt 10 bài.

## Tài liệu
| Tệp | Nội dung |
|---|---|
| `ghi-chu-cap-nhat-v7.md` | Thay đổi so với V6, kết quả kiểm tra ảnh và âm thanh |
| `bang-kiem-thu-v7.md` | Kết quả kiểm thử: Đạt / Không đạt / Chưa kiểm thử |
| `tai-lieu/v7/` | Danh mục trạng thái ảnh, âm thanh; danh sách còn thiếu |
| `tai-lieu/v6/MA-TRAN-10-BAI.docx` | Ma trận 10 bài, 17 điểm duyệt |
| `HUONG-DAN-SU-DUNG.md`, `README.md`, `CHUC-NANG.md` | Hướng dẫn, cấu trúc, chức năng |
| `backup/v6/`, `backup/v5/` | Mã nguồn các bản trước |
