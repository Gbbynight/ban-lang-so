# ĐỌC TRƯỚC – Bản Làng Số V8

**Bản Làng Số – Học chữ mỗi ngày**, nguyên mẫu V8, 08/12/2026, xã Tràng Định, tỉnh Lạng Sơn.

V8 thêm **Luyện phát âm có chấm điểm** trên nền V7.1. Mọi thứ của V7.1 giữ nguyên: giao diện, lộ trình 341 mục bài, 10 bài dùng thử, ảnh, âm thanh.

## Bản 26 (10/12/2026)
- Thêm nộp bài khi mất mạng, sao lưu tự động hằng ngày, trang báo cáo in được, dải thông báo gọn. Xem **[tai-lieu/v26/GHI-CHU-BAN-26.md](tai-lieu/v26/GHI-CHU-BAN-26.md)**.

## Bản 25 (10/12/2026): hoàn thiện dự thi cấp tỉnh
- Đọc **[tai-lieu/v25/BAO-CAO-HOAN-THIEN-BAN-25.md](tai-lieu/v25/BAO-CAO-HOAN-THIEN-BAN-25.md)** (tóm tắt, tệp đã sửa) và **[HUONG-DAN-3-VAI-TRO.md](HUONG-DAN-3-VAI-TRO.md)** (hướng dẫn và kịch bản trình diễn).
- Còn thiếu, chưa kiểm chứng: **[tai-lieu/v25/DANH-MUC-CHUA-HOAN-THIEN.md](tai-lieu/v25/DANH-MUC-CHUA-HOAN-THIEN.md)**. Mục "Cần anh/chị làm tiếp" bên dưới là của bản V8, xem danh mục mới để biết số liệu hiện tại (âm thanh 10 bài Học vần đã đủ tệp).

## Phần đăng nhập và phân quyền (gộp vào V8)
- **Một trang đăng nhập chung**, tự chuyển đến giao diện theo vai trò: Admin → `quan-tri.html`, Giáo viên → `giao-vien.html`, Học viên → ứng dụng học.
- **Phân quyền kiểm tra ở máy chủ** (Node.js + SQLite, thư mục `may-chu/`), không chỉ ẩn nút.
- Học viên **nộp ghi âm và ảnh bài viết**; giáo viên **Duyệt bài / Yêu cầu làm lại** kèm nhận xét; Admin quản lý tài khoản, phân công, nội dung, cài đặt, thống kê, nhật ký.
- Tài khoản thử nghiệm: `admin` / `Admin@2026`, `giaovien` / `GiaoVien@2026`, `user` / `HocVien@2026`. **Đổi mật khẩu trước khi dùng chính thức.**
- Chạy: `npm start` (cần Node.js 22.13+). Hướng dẫn đưa lên mạng: [HUONG-DAN-TRIEN-KHAI.md](HUONG-DAN-TRIEN-KHAI.md).
- Kiểm thử: [bang-kiem-thu-v8-dang-nhap.md](bang-kiem-thu-v8-dang-nhap.md).

## V8 có gì mới
1. **Mục "Phát âm"** (thanh dưới điện thoại, menu máy tính): chọn tiếng/từ/câu của Bài 2–10, nghe mẫu, bấm micro đọc to.
2. **Chấm 0–100 điểm**, tô màu từng tiếng, chỉ ra chỗ sai: **âm đầu, vần hay dấu thanh**, kèm gợi ý cách đọc.
3. **Nút "Đọc, chấm điểm" trong bài** ở các bước Đánh vần, Đọc từ, Đọc câu.
4. **Dự phòng** khi máy không chấm được: ghi âm, nghe lại giọng mình, so với giọng cô, tự đánh giá.
5. **Xin đồng ý trước khi dùng micro**, vì trình duyệt gửi âm thanh tới dịch vụ nhận dạng của hãng (ứng dụng không lưu giọng nói).

## Trạng thái thật
- **Kiểm thử tự động:** xem `bang-kiem-thu-v8.md`. Phần phát âm thử bằng bộ nhận dạng GIẢ (máy kiểm thử không có micro, không có giọng người).
- **Chưa thử với giọng người thật**, trên điện thoại thật, trên GitHub Pages. Đây là việc cần làm đầu tiên.
- **Chấm điểm chỉ để tham khảo:** máy chấm theo chữ mà bộ nhận dạng nghe được, không phân tích âm vị chuyên sâu; có thể nghe nhầm khi ồn hoặc giọng địa phương đậm.
- **Cần HTTPS + mạng**; Chrome/Edge/Safari. Firefox chưa hỗ trợ (chỉ có chế độ ghi âm).
- Ảnh, âm thanh, 10 bài: như V7.1 (xem `tai-lieu/lich-su-cap-nhat/ghi-chu-cap-nhat-v7.md`).

## Cần anh/chị làm tiếp
0. **Thử Luyện phát âm trên điện thoại thật** qua đường link GitHub Pages: 1 máy Android (Chrome), 1 iPhone (Safari). Nhờ 2–3 học viên đọc thử; ghi lại chỗ máy chấm sai để chỉnh.
1. **Xác nhận ảnh:**
   - Ảnh cây đa (tranh 2 Bài 2) và ảnh cá cờ.
   - Xem lại ảnh con cò trong câu "Cò có cá.". Chim trong ảnh giống cò châu Âu, cánh đen, mỏ đỏ.
2. **Tạo âm thanh** theo `tai-lieu/v7/AM-THANH-CON-THIEU-V7.csv`, làm trước các dòng ưu tiên P1 (Bài 1–3).
3. **Tạo ảnh Bài 4–10** theo `tai-lieu/v7/HINH-ANH-CON-THIEU-V7.csv`.
4. **Gửi mẫu chữ viết chuẩn;** GV duyệt 10 bài.

## Tài liệu
| Tệp | Nội dung |
|---|---|
| `ghi-chu-cap-nhat-v8.md` | Thay đổi so với V7.1, cách chấm điểm, giới hạn |
| `bang-kiem-thu-v8.md` | Kết quả kiểm thử V8 |
| `tai-lieu/lich-su-cap-nhat/` | Ghi chú, kiểm thử các bản trước |
| `tai-lieu/v7/` | Danh mục trạng thái ảnh, âm thanh; danh sách còn thiếu |
| `tai-lieu/v6/MA-TRAN-10-BAI.docx` | Ma trận 10 bài, 17 điểm duyệt |
| `HUONG-DAN-SU-DUNG.md`, `README.md`, `CHUC-NANG.md` | Hướng dẫn, cấu trúc, chức năng |
