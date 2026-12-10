# Ghi chú cập nhật – Bản Làng Số, bản 26 (10/12/2026)

Bản 26 sửa trên bản 25 (bản 25 và bản 24 giữ nguyên làm bản sao lưu). Không sửa học liệu, ảnh, âm thanh.

**Kiểm thử:** 8 bộ tự động, **335/335 mục đạt** (7 bộ của bản 25 chạy lại: 308/308; bộ mới `npm run kiem-thu-v26`: 27/27).

## 1. Nộp bài khi mất mạng
- Học viên bấm **Nộp bài** lúc mất mạng: bài ghi âm hoặc ảnh bài viết được **lưu trên máy** (bộ nhớ trình duyệt), hiện nhãn **"Chờ có mạng để gửi"**. Có mạng lại và đúng tài khoản đó đang đăng nhập thì ứng dụng **tự gửi** cho giáo viên.
- Mở ứng dụng lúc mất mạng vẫn thấy mục **Nộp bài** (trước đây mục này bị ẩn khi mất mạng).
- Tối đa 20 bài chờ. Có nút **Bỏ bài này**. Nếu máy chủ từ chối (tệp quá lớn, đang tạm dừng nhận bài), bài chờ ghi rõ lý do và có nút **Gửi lại**.
- Máy dùng chung: bài chờ gắn với tài khoản, không hiện và không gửi dưới tên người khác.
- Giới hạn: bài chờ nằm trong trình duyệt của máy đó. Xóa dữ liệu trình duyệt hoặc gỡ ứng dụng trước khi có mạng thì bài chờ mất. Chưa thử trên Safari/iPhone thật.
- Tệp sửa: `js/tai-khoan.js`, `js/api.js`.

## 2. Sao lưu tự động hằng ngày
- Máy chủ tự sao lưu **mỗi ngày một lần** vào `may-chu/du-lieu/sao-luu/tu-dong-<ngày-giờ>/`, **giữ 7 bản mới nhất** (bản bấm tay `npm run sao-luu` không bị xóa).
- Trang quản trị, mục Tổng quan, hiện thời điểm sao lưu gần nhất. Nhật ký ghi mỗi lần sao lưu tự động.
- Tắt: `SAO_LUU_TU_DONG=0`. Đổi số bản giữ: `SAO_LUU_GIU=14`.
- **Lưu ý:** bản tự động nằm cùng ổ đĩa với dữ liệu. Hỏng ổ đĩa là mất cả hai, nên vẫn chép thư mục `sao-luu` ra USB mỗi tuần.
- Khôi phục như cũ: `npm run khoi-phuc -- tu-dong-<ngày-giờ>`.
- Tệp sửa: `may-chu/sao-luu.js`, `may-chu/server.js`, `js/quan-tri.js`.

## 3. Trang báo cáo in được
- Admin (mục **Kết quả học tập**) và giáo viên (mục **Học viên của tôi**) có nút **🖨 Báo cáo để in hoặc lưu PDF**. Trang báo cáo có tên đơn vị, ngày lập, bảng kết quả, chỗ ký; bấm **In hoặc lưu PDF** (khổ A4 ngang).
- Admin thấy toàn bộ học viên; giáo viên chỉ thấy học viên được phân công; học viên không vào được trang này.
- Học viên mô phỏng được tô nền vàng, ghi **[MÔ PHỎNG]**; đầu báo cáo có khung cảnh báo và tách riêng số học viên thật, số mô phỏng.
- Tệp mới: `bao-cao.html`, `js/bao-cao.js`, `css/bao-cao.css`. Tệp sửa: `may-chu/server.js`, `quan-tri.html`, `giao-vien.html`, `sw.js`.

## 4. Dải thông báo đầu trang
- Trước: "Nguyên mẫu V8 (có đăng nhập). Mới: Luyện phát âm có chấm điểm. Lộ trình 341 mục bài; …" (4 dòng trên điện thoại).
- Nay: **"Bản dùng thử. Học liệu đang chờ giáo viên duyệt. Xem chi tiết"** (1–2 dòng). Vẫn nói đúng trạng thái học liệu; chi tiết ở mục Giới thiệu như cũ.
- Tệp sửa: `index.html`.

## Tệp khác
`package.json` (phiên bản 8.0.26, lệnh `kiem-thu-v26`), `kiem-thu/kiem-thu-v26.js`, `kiem-thu/ket-qua-v26.json`, tài liệu (README, DOC-TRUOC, CHUC-NANG, HUONG-DAN-3-VAI-TRO, HUONG-DAN-TRIEN-KHAI, tai-lieu/v25/BANG-KIEM-THU-V25.md, tai-lieu/v25/DANH-MUC-CHUA-HOAN-THIEN.md).
