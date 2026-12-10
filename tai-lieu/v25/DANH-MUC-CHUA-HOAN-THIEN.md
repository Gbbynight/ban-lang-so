# Danh mục nội dung còn thiếu hoặc chưa kiểm chứng – bản 25, cập nhật bản 26 (10/12/2026)

Danh mục này nói đúng hiện trạng, không tính những gì chưa làm thật. Học liệu đã duyệt không bị thay đổi ở bản 25.

## A. Học liệu 10 bài đầu Học vần (TV-K1-HV-B01 … B10)
Số liệu lấy bằng lệnh `npm run thong-ke-10-bai`; chi tiết từng tệp: `tai-lieu/v25/THONG-KE-10-BAI-HOC-VAN.csv`.

| Bài | Âm thanh có tệp | Ảnh có tệp / cần | Ảnh chờ GV xác nhận | Mẫu chữ tập viết |
|---|---|---|---|---|
| B01 | đủ | 6/6 | – | nét chữ vẽ tạm |
| B02 | đủ | 10/10 | cây đa | 6 mẫu tạm |
| B03 | đủ | 7/7 | cá cờ | 6 mẫu tạm |
| B04 | đủ | 0/6 | – | 4 mẫu tạm |
| B05 | đủ | 0/7 | – | 6 mẫu tạm |
| B06 | đủ | 2/5 | – | 6 mẫu tạm |
| B07 | đủ | 0/10 | – | 3 mẫu tạm |
| B08 | đủ | 0/7 | – | 6 mẫu tạm |
| B09 | đủ | 0/6 | – | 6 mẫu tạm |
| B10 | đủ | 1/7 | – | 6 mẫu tạm |
| **Tổng (không trùng)** | **234/234** | **21/64 (thiếu 43)** | **2** | **49 mẫu tạm** |

Việc còn phải làm (cần giáo viên, không tự làm thay):
1. **43 ảnh Bài 4–10** theo mô tả trong `tai-lieu/v7/HINH-ANH-CON-THIEU-V7.csv`. Bài thiếu ảnh vẫn học được, hiện hình vẽ tạm.
2. **Xác nhận 2 ảnh:** cây đa (tranh 2 Bài 2), cá cờ (Bài 3).
3. **Giáo viên nghe duyệt âm thanh:** đủ tệp nhưng danh sách "GV đã duyệt" trong `js/media.js` (mục `DUYET`) vẫn trống, nên ứng dụng ghi "Dùng thử – chờ GV duyệt".
4. **Mẫu chữ viết chuẩn** (ô li, điểm đặt bút, hướng nét, điểm dừng bút): chưa có. Ứng dụng đang dùng chữ in mờ, ghi "Mẫu tạm – Chờ giáo viên duyệt", không chấm chữ viết.
5. **Giáo viên duyệt nội dung 10 bài** theo ma trận 17 điểm (`tai-lieu/v6/MA-TRAN-10-BAI.docx`).

## B. Chưa kiểm chứng trên thiết bị và môi trường thật
| Việc | Vì sao chưa | Cách làm |
|---|---|---|
| Safari trên iPhone thật | Máy kiểm thử chỉ có Chromium | Mở đường link trên 1 iPhone, thử: đăng nhập, nghe âm thanh, ghi âm nộp bài, luyện phát âm, mất mạng (bật chế độ máy bay) |
| Android thật (Chrome) | Như trên | Như trên với 1 máy Android |
| Luyện phát âm với giọng người thật | Máy kiểm thử không có micrô, không có giọng người | Nhờ 2–3 học viên đọc thử, ghi lại chỗ máy chấm sai |
| Gọi Gemini thật để soạn bài từ PDF | Không dùng khóa API thật trong rà soát | Admin nhập khóa, soạn thử 1 bài, đọc kỹ bản nháp trước khi đăng |
| Website trực tuyến (Cloudflare Tunnel, VPS hoặc Docker) | Rà soát chạy trên máy kiểm thử | Làm theo `HUONG-DAN-TRIEN-KHAI.md`, mục "Kiểm tra sau khi đưa lên mạng" |
| Docker | Máy kiểm thử không có Docker | Thử `docker build` trên máy có Docker |
| Nộp bài khi mất mạng trên điện thoại thật (bản 26) | Chỉ thử trên Chromium | Bật chế độ máy bay, nộp 1 bài ghi âm và 1 ảnh, tắt chế độ máy bay, xem giáo viên có nhận được không |
| Học ngoại tuyến nhiều ngày, dung lượng bộ nhớ máy yếu | Chỉ thử ngắn trên Chromium | Bấm "Tải bài về máy", tắt mạng 1 ngày rồi học |

## C. Chức năng chưa có (không làm giả)
- Khu bổ trợ: Luyện đọc – viết, Công dân số, Học tập suốt đời: ghi "Đang phát triển".
- Học liệu từ bài 11 trở đi của các môn: ghi "Đang phát triển".
- Chấm chữ viết tự động: không có. Chấm phát âm chỉ để tham khảo.
- Tiếng Tày/Nùng: chỉ làm khi có bản dịch và giọng đọc đã kiểm chứng.
- Báo cáo: có tệp CSV (Excel) và trang in được / lưu PDF (bản 26); chưa có biểu đồ.
- Sao lưu tự động (bản 26) chỉ lưu trên chính máy chủ; chép ra USB hoặc nơi khác vẫn phải làm tay mỗi tuần.
- Nộp bài khi mất mạng (bản 26): bài chờ nằm trong trình duyệt của máy; xóa dữ liệu trình duyệt trước khi có mạng thì mất bài chờ.

## D. Số liệu
- **Không có số liệu khảo sát nào trong ứng dụng.** Mọi số trên trang Admin là số thật trong CSDL đang chạy.
- Muốn trình diễn có số liệu: dùng `npm run mo-phong`. Mọi tài khoản tạo ra có tên đăng nhập "mophong-…", họ tên ghi "(mô phỏng)", trang Admin và báo cáo CSV ghi rõ "MÔ PHỎNG". Xóa bằng `npm run mo-phong -- --xoa` trước khi dùng thật.
