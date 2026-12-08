# Ghi chú cập nhật V7.1 (06/12/2026)

V7.1 nâng cấp trực tiếp trên V6. Những phần giữ nguyên:
- giao diện, logo, banner, Cô giáo Bản Làng, màu sắc;
- lộ trình 341 mục bài;
- 10 bài học và mọi chức năng của V6.

Mã nguồn V6 lưu ở `backup/v6/`.

## 1. Học liệu nhận được và kết quả kiểm tra

### Ảnh: 21 ảnh, đã tích hợp đủ cho Bài 1, Bài 2, Bài 3

Kết quả kiểm tra:
- **Tên tệp:** khớp đúng mã trong danh mục 64 ảnh V6.
- **Kích thước:** đúng yêu cầu (600×600, 800×600, 1200×900).
- **Định dạng:** WebP, dung lượng trong giới hạn.

| Bài | Ảnh |
|---|---|
| Bài 1 | cai-ca, qua-ca-tim, con-ca, con-ho, con-ngong, con-ngua |
| Bài 2 | tranh-b02-nghe-noi, con-ba-ba, con-ga, **cay-da**, la-cay, con-co, con-bo, qua-bi-do. Dùng chung con-ca, qua-ca-tim của Bài 1, không lưu 2 lần. |
| Bài 3 | tranh-b03-nghe-noi, bo-co, **ca-co**, mam-co, cau-b03-co-ca, cau-b03-bo-co, cau-b03-co-ba |

Xử lý riêng một số ảnh:
- **Tối ưu dung lượng:** nén lại 8 ảnh, tổng giảm từ 1 738 KB còn 1 520 KB. Ảnh nào nén lại không nhỏ hơn rõ thì giữ nguyên bản gốc.
- **Hiển thị:** ảnh hiển thị kiểu "vừa khung" (contain), không méo, không cắt mất chủ thể.
- **cay-da:** gói gửi để ở thư mục `CHO_GV_XAC_NHAN`. Theo yêu cầu V7.1, ảnh đã đặt vào bài (tranh 2, bước "Đọc" của Bài 2) và luôn hiện nhãn **"Ảnh chờ GV xác nhận"**. Lý do: chưa xác nhận tranh sách HV tr.10 là cây đa hay trăng.
- **ca-co:** hiện nhãn **"Ảnh chờ GV xác nhận"**. Con cá trong ảnh giống cá chọi (cá xiêm), GV xác nhận có dùng cho "cá cờ" không.
- **cau-b03-co-ca:** đề nghị GV xem lại. Con chim có cánh đen, mỏ và chân đỏ, giống cò châu Âu, khác con cò trắng ở ảnh `con-co`.
- Tất cả là ảnh AI, vẫn cần GV kiểm duyệt văn hóa. Không ảnh nào ghi "đã duyệt".

### Âm thanh: đã ghép đủ 12 tệp MP3

Lần gửi đầu chỉ có 3 tệp; người dùng đã gửi lại đủ 12 tệp và đã ghép xong:
- `chung/`: dung-roi, chua-dung, gioi-lam, nghe-lai-nhe, xong-bai.
- `huong-dan/`: hd-kiem-tra, hd-b01-bang-chu, hd-b01-29, hd-b01-net, hd-b01-dau, hd-b01-ten.
- `bai/`: bai-tv-k1-hv-b01 (nút "Nghe tên bài" của Bài 1).

Ghi chú lần gửi đầu (giữ lại để tra cứu):

| Tệp | Lời đọc theo danh mục | Kiểm tra kỹ thuật |
|---|---|---|
| `chung/dung-roi.mp3` | Đúng rồi! Giỏi lắm. | MP3, 24 kHz, mono, 1,9 giây |
| `chung/chua-dung.mp3` | Chưa đúng. Nghe lại và chọn lần nữa nhé. | MP3, 24 kHz, mono, 3,8 giây |
| `chung/gioi-lam.mp3` | Giỏi lắm! Bạn đã đọc được rồi. | MP3, 24 kHz, mono, 2,8 giây |

- **Đối chiếu danh mục:** tệp `DANH-MUC-AM-THANH-CAP-NHAT.csv` trong gói cũng chỉ ghi 3 dòng "Đã tạo".
- **Tích hợp:** đã gắn vào phản hồi đúng/sai của mọi bài và lời khen.
- **Kiểm tra nội dung lời đọc:** máy chỉ kiểm tra định dạng và thời lượng (thời lượng hợp lý so với lời đọc). Công cụ nhận dạng giọng nói không tải được trong môi trường làm việc, nên **chưa nghe kiểm tra được lời**. Các tệp ghi "Đã tích hợp – GV nghe duyệt trước khi dùng chính thức".

## 2. Chức năng mới, sửa đổi

1. **Thanh "Đang phát"** (đầu màn hình) khi phát bất kỳ âm thanh nào:
   - Hiện lời đang đọc.
   - Nút **Dừng**, **Nghe lại** (phát lại từ đầu), nút đóng.
   - Khi phát xong, thanh hiện "Vừa nghe: …" thêm 6 giây để bấm Nghe lại.
   - Chỉ một âm thanh phát một lúc: bấm tiếng mới thì tiếng cũ dừng.
2. **Trò "Đọc từ, chọn tranh đúng"** ở bước Đọc từ ngữ, và **"Đọc câu, chọn tranh đúng"** ở bước Đọc câu:
   - Chỉ dùng từ, câu của sách. Không cần âm thanh.
   - Chọn sai: khung rung, chữ đỏ "Chưa đúng…" và tiếng chua-dung. Chọn đúng: khung xanh, "Đúng rồi! Giỏi lắm." và tiếng dung-roi. Xong hiện số câu đúng ngay lần đầu, có nút Chơi lại.
   - Trò **chỉ hiện khi đủ ảnh**. Hiện chạy ở Bài 2, Bài 3; các bài khác tự bật khi có ảnh.
3. **Câu hỏi cần ảnh nay dùng được.** Vì đã có ảnh, luyện tập và tự kiểm tra Bài 1–3 dùng thêm các câu "Nhìn hình", "Đọc câu, chọn tranh", "Chọn dấu theo tranh". Câu cần âm thanh nhóm B vẫn tạm bỏ qua và có ghi rõ.
4. **Phản hồi khớp với âm thanh:**
   - Chữ "Chưa đúng" đổi thành "Chưa đúng. Nghe lại và chọn lần nữa nhé.", đúng lời trong tệp MP3.
   - Nút tự đánh giá ở bước Tập viết không còn phát câu "Bạn đã đọc được rồi" (sai ngữ cảnh). Nút nay hiện chữ "Giỏi lắm! Bạn đã viết được." hoặc xóa bảng để viết lại.
5. **Thông báo thiếu tệp lời hướng dẫn:** không hiện mã kỹ thuật cho học viên và chỉ báo 1 lần mỗi phiên. Nút thiếu tệp vẫn ghi "chưa có âm thanh".
6. **Học ngoại tuyến:**
   - Bộ nhớ đệm giao diện `banlangso-shell-v7-1-2` thêm `js/hoc-lieu-v7.js`.
   - Nút "Tải bài về máy" lưu cả 21 ảnh và 12 MP3 mới.
   - Bộ nhớ V5, V6 được xóa, giữ bộ nhớ ảnh/âm thanh đã tải.
7. **Tệp mới:**
   - `js/hoc-lieu-v7.js`: danh sách ảnh chờ GV xác nhận.
   - `cong-cu/tao_danh_muc_v7.py`: tự lập danh mục trạng thái theo tệp thật có trong `assets/`.

## 3. Danh mục học liệu V7.1 (`tai-lieu/v7/`)

Mỗi dòng có trạng thái: **Đã tích hợp**, **Chưa có học liệu**, **Chờ giáo viên duyệt**, **Có lỗi cần khắc phục**.

| Tệp | Nội dung |
|---|---|
| `DANH-MUC-HINH-ANH-V7.csv` | 64 ảnh: 19 đã tích hợp, 2 chờ GV duyệt (cay-da, ca-co), 43 chưa có, 0 lỗi |
| `HINH-ANH-CON-THIEU-V7.csv` | 43 ảnh còn thiếu (Bài 4–10), giữ nguyên mã, tên tệp, thư mục, mô tả |
| `DANH-MUC-AM-THANH-V7.csv` | 600 dòng: 7 đã tích hợp, 5 chờ GV duyệt (tệp đã gắn, lời hướng dẫn Bài 1 mới V6), 3 không thu riêng (dùng chung tệp), 585 chưa có, 0 lỗi. Có cột Ưu tiên |
| `AM-THANH-CON-THIEU-V7.csv` | 585 tệp còn thiếu, sắp theo ưu tiên: P1 Bài 1–3 (95 tệp), P2 Bài 4–10, P3 tên bài và bài minh họa |

Trong 240 âm thanh 10 bài dùng: đã có 3, còn thiếu 237.

## 4. Còn chờ
- **GV xác nhận ảnh:** cây đa, cá cờ; xem lại ảnh con cò trong câu "Cò có cá."
- **Âm thanh Bài 1–3:** 95 tệp còn thiếu, xem phần ưu tiên P1 trong danh mục.
- **Ảnh Bài 4–10:** 43 ảnh còn thiếu.
- **Mẫu chữ viết chuẩn:** chờ GV gửi.
- **GV duyệt:** chưa duyệt 10 bài.
- **Thử trên thiết bị thật:** chưa thử trên điện thoại thật, iPhone, GitHub Pages.
