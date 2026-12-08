# Ghi chú cập nhật V5 – Bản Làng Số

Ngày: 06/12/2026 · Nâng cấp **trên nền V4** (giao diện đã được duyệt cơ bản). Mã V4 giữ ở `backup/v4/`.
Căn cứ: đặc tả `du-lieu/goc/Lo_trinh_XMC_muc_1_Ban_Lang_So_V5.md` và danh mục `du-lieu/goc/Danh_muc_341_bai_V5.json` do người dùng cung cấp.

## 1. Giữ nguyên từ V4
Logo, banner, Cô giáo Bản Làng, 8 ảnh, màu sắc, menu 7 mục, 6 thẻ chặng, khu Xem nhanh, trình phát MP3, tập viết, luyện tập, tự kiểm tra, tiến độ, trang GV, Trợ giúp, học khi mất mạng.

## 2. Lộ trình chương trình 341 mục bài
- Cấu trúc **Môn học → Kỳ học → Phần/Chủ điểm → Bài**. Tiếng Việt kỳ 1, 2, 3; Toán kỳ 1, 2, 3; Tự nhiên và Xã hội kỳ 2, 3. Dùng "Kỳ học", không dùng "Lớp".
- Tiếng Việt kỳ 1 chia **Học vần (82)** và **Luyện tập tổng hợp (32)**, mã riêng `TV-K1-HV-Bxx` / `TV-K1-LTTH-Bxx`.
- Đủ 341 mục, giữ đúng mã, thứ tự, tên bài, chủ điểm/chủ đề, số trang như tệp gốc (có kiểm thử tự động so từng trường).
- Giao diện kiểu đường đi: nút bài tròn lớn có số bài, biểu tượng ngôi sao cho ôn tập/luyện tập chung, lá cờ cho kiểm tra/đánh giá; nhóm thu gọn (Học vần chia cụm theo mốc ôn tập; Toán 10 bài một nhóm; các phần khác theo chủ điểm/chủ đề), không đổi thứ tự.
- Có thanh tiến độ, nút **Học tiếp**, **Tìm bài** (không cần gõ dấu), **Nghe hướng dẫn**.
- Trạng thái học liệu tách khỏi tiến độ học viên: Đang phát triển / Chờ GV duyệt / Có thể học; Chưa học / Đang học / Đã hoàn thành. Tiến độ chỉ tính trên bài đã có học liệu được duyệt.
- Hiện **0/341** mục có học liệu: mọi bài ghi "Đang phát triển", bấm vào chỉ xem thông tin (mã, trang, số tiết), nghe tên bài; không mở màn bài giả.

## 3. Trang chủ
- Thêm khu **Học theo chương trình**: 3 thẻ môn (nút chọn kỳ, số mục bài) và **Khu bổ trợ** (Luyện đọc – viết, Công dân số, Học tập suốt đời: Đang phát triển).
- 6 thẻ chặng giữ nguyên hình, nay là **lối tắt kỹ năng** dẫn tới đúng môn/kỳ (Chặng 1–2: Tiếng Việt kỳ 1 Học vần; Chặng 3: Luyện tập tổng hợp; Chặng 4: Toán kỳ 1; Chặng 5–6: Bổ trợ).
- Nút BẮT ĐẦU HỌC / HỌC TIẾP đưa tới bài đang xem gần nhất trong lộ trình.
- Hai bài minh họa MẪU-A, MẪU-B chuyển vào **Khu thử nghiệm**, không tính vào lộ trình.

## 4. Dữ liệu tách khỏi giao diện
- `du-lieu/goc/` (tệp gốc, không sửa) → `cong-cu/tao-du-lieu.py` → `du-lieu/lo-trinh-v5.json` và `js/lo-trinh.js`.
- Thêm bài chính thức: thêm vào `js/data.js` một mục có `id` đúng mã bài, `loai: "chinh-thuc"`. Lộ trình tự nhận, không phải sửa mã giao diện (đã kiểm thử bằng bài giả trong bản thử).

## 5. Ma trận, âm thanh, hình ảnh
- `du-lieu/ma-tran-tv-k1-hv-b01-b10.(md|csv|docx)`: khung ma trận 10 bài đầu Học vần. Các ô nội dung ghi "CẦN ĐỐI CHIẾU" vì chưa có PDF sách.
- `tai-lieu/LOI-DOC-V5-GOOGLE-AI-STUDIO.csv`: 366 dòng lời đọc (2 lời giao diện mới, 23 âm/dấu của 10 bài đầu, 341 tên bài), đúng cấu trúc cột danh mục V4.
- `tai-lieu/LIEN-KET-BAI-AM-THANH.csv`, `tai-lieu/DANH-MUC-TAI-NGUYEN-THEO-BAI.csv`: tài nguyên cần cho từng bài, tận dụng 9 tệp V4 (am-a, am-c, am-n, am-o, am-o-tron, gt-chu-a/c/n/o).
- Ảnh mới cần: `mon-tnxh.webp` (thẻ môn TN&XH).

## 6. Điểm cần đối chiếu tài liệu gốc
- Mục lục Toán kỳ 2 bài 41 ghi "ÔN TẬP CỐI KỲ": giữ nguyên tên, nghi lỗi đánh máy; lời đọc dùng "cuối kỳ".
- Ký hiệu dấu thanh trong tên bài Học vần 2–4 (\ / ? ~ ·) cần đối chiếu bản in.
- Trang tài liệu học viên mới có cho TV kỳ 1 bài 1–10 và Toán kỳ 1; còn lại "Chưa đối chiếu".
- Cách đọc âm (b "bờ", k "cờ", gh "gờ", gi "giờ"...) là đề xuất, GV xác nhận.

## 7. Sửa lỗi phát hiện khi kiểm thử
- Điện thoại: thông báo "Chưa có tệp âm thanh" che bảng tập viết và chặn nét vẽ. Đã sửa để thông báo không chặn thao tác chạm.
