# Báo cáo cập nhật Bản Làng Số – phiên bản 8.0.27

Ngày: 11/12/2026. Nâng cấp từ 8.0.26-hoan-thien-du-thi, **sửa trên mã nguồn cũ, không xây lại**. Toàn bộ 1.290 tệp MP3, hình ảnh, học liệu, nội dung chương trình xóa mù chữ đã kiểm duyệt **giữ nguyên, không sửa một tệp nào**. Số phiên bản 8.0.27 đã đồng bộ ở `package.json`, README, trang đăng nhập, chân trang ứng dụng học, trang Quản trị, trang Giáo viên.

## 1. Kết quả chính

| Hạng mục | Kết quả |
|---|---|
| Kiểm thử tự động | **400/400 mục đạt**, chạy thật ngày 11/12/2026: 335 mục cũ (8 bộ) chạy lại + 65 mục mới. Chi tiết: `tai-lieu/v27/BANG-KIEM-THU-27.md` |
| AI tạo ảnh học liệu | Mới: trang Quản trị → **Ảnh học liệu** (tạo từng ảnh / theo bài / hàng loạt, nháp → duyệt, giới hạn chi phí) |
| Kiểm duyệt âm thanh | Mới: trang Quản trị → **Âm thanh** (nghe thử, Đạt / Cần thu lại, xuất Excel) |
| Không gửi bài trùng | Mới: mỗi bài nộp có mã gửi riêng; gửi lại cùng bài thì máy chủ trả bài đã nhận |
| Biểu đồ tiến độ | Mới: Tổng quan (Admin) và Học viên của tôi (Giáo viên), số liệu thật |
| Danh mục học liệu còn thiếu | `tai-lieu/v27/DANH-MUC-HOC-LIEU-CON-THIEU-27.md` + 3 tệp CSV, lập tự động từ mã nguồn |

## 2. Rà soát học liệu (đếm từ mã nguồn, không ước đoán)

Lệnh lập lại bất cứ lúc nào: `npm run danh-muc-hoc-lieu`.

- **341 mục bài:** 23 đủ tệp, chờ giáo viên duyệt; 17 có nội dung nhưng thiếu tệp (7 bài Học vần B04–B10 thiếu ảnh, 10 bài TN&XH lớp 3 thiếu lời dẫn ghi âm); **301 mục chưa có học liệu** (chỉ có tên bài trong lộ trình, ứng dụng ghi "Đang phát triển").
- **10 bài Học vần:** B01–B03 đủ ảnh và âm thanh. B04–B10 đủ âm thanh, **thiếu 43 ảnh** (B04: 6, B05: 7, B06: 3, B07: 10, B08: 7, B09: 6, B10: 6) – khớp con số 43. Ngoài ra còn 2 ảnh trang chủ (`qua-na.webp`, `mon-tnxh.webp`), tổng **45 ảnh thiếu**. Danh sách tên tệp, đường dẫn, kích thước, lời nhắc tạo ảnh cho Google Flow/ChatGPT: `tai-lieu/v27/ANH-CON-THIEU-27.csv`.
- **49 mẫu chữ** (B02–B10): đang là mẫu tạm vẽ bằng phông chữ máy (SVG), có ghi rõ là mẫu tạm. Mẫu chữ viết tay chuẩn cần giáo viên cung cấp; **không tạo bằng AI vẽ ảnh**, không tự bịa mẫu chữ chính thức.
- **Âm thanh:** 1.861 mục, **1.290 tệp MP3 có thật** (cả 1.290 đều được máy chủ phục vụ đúng, đã kiểm tra từng tệp). Thiếu 571 tệp, **đều là lời dẫn nhóm A của TN&XH lớp 3**; **không thiếu mục nhóm B** (mẫu đọc tiếng Việt). Danh sách lời cần thu âm: `AM-THANH-CON-THIEU-27.csv`.
- Ảnh – nội dung – âm thanh – bài tập: lời nhắc của từng ảnh lấy đúng mô tả nội dung bài trong học liệu; không dùng ảnh khác nội dung để thay thế ảnh thiếu (câu hỏi cần ảnh còn thiếu vẫn tạm ẩn như bản 26).

## 3. AI tạo ảnh học liệu (Gemini)

- Dùng **chung khóa Gemini** với "Tự soạn từ PDF". Khóa chỉ ở máy chủ, gửi bằng tiêu đề `x-goog-api-key`, không nằm trên đường link, không bao giờ trả về trình duyệt (đã kiểm thử).
- **Kiểm tra mô hình tạo ảnh:** ứng dụng hỏi Google danh sách mô hình khóa được dùng, chỉ lấy mô hình tạo ảnh, tự chọn loại rẻ (Flash Lite / Flash). Không có mô hình nào thì báo rõ và gợi ý tạo bằng Google Flow/ChatGPT theo danh mục.
- **Lời nhắc tự động** cho từng ảnh: nội dung bài + phong cách chung (tranh minh họa người lớn, không hoạt hình trẻ con, không chữ, bối cảnh miền núi Lạng Sơn, người Tày – Nùng – Dao, trang phục đời thường) + khung hình đúng tỉ lệ. Admin thêm được yêu cầu riêng.
- **Nháp → duyệt:** ảnh AI là bản nháp, chỉ Admin xem được. Bấm **Duyệt** thì trình duyệt thu nhỏ đúng kích thước bài cần (ví dụ 800×600), nén **WebP ≤ 120 KB**, máy chủ kiểm tra đúng tệp WebP rồi lưu vào `may-chu/du-lieu/anh-duyet/<đúng đường dẫn assets/images/…>`. Bài học tự hiện ảnh, không phải sửa mã. **Từ chối** thì xóa nháp, ghi lý do. **Tạo lại** được nhiều lần.
- **Không ghi đè:** ảnh đã có tệp (do người làm hoặc đã duyệt) không tạo lại, không ghi đè; duyệt lần hai bị từ chối. Ảnh AI **không ghi vào thư mục mã nguồn**.
- **Không tự công bố:** học viên, giáo viên không thấy ảnh nháp (403); ảnh chỉ vào bài sau khi Admin duyệt.
- **Chi phí:** trước mỗi lần tạo hiện số ảnh và **chi phí ước tính** (giá mỗi ảnh Admin nhập, mặc định 0,04 USD), phải bấm Đồng ý. **Giới hạn số ảnh mỗi ngày** (mặc định 20). Tiến độ, số thành công/lỗi hiện trực tiếp, bấm Dừng được.
- **Hết hạn mức / khóa sai / chưa bật thanh toán:** lô ảnh **dừng ngay**, báo rõ bằng tiếng Việt, không thử lại liên tục; lần Google từ chối không tính vào số ảnh trong ngày. Nội dung bị bộ lọc an toàn chặn: báo lý do, gợi ý sửa yêu cầu.
- Mẫu chữ, ô li, nét viết, hình học, phép tính **không đưa vào danh sách tạo ảnh AI** (đang vẽ bằng SVG).
- Tải **Danh mục ảnh thiếu và lời nhắc** (Excel) ngay trên trang.

## 4. Âm thanh

- Rà soát nút phát: ứng dụng ưu tiên tệp MP3; **chỉ dùng giọng tiếng Việt** của máy (lọc mã `vi`), **không bao giờ dùng giọng nước ngoài**, không bắt cài giọng đọc.
- Sửa: trước đây khi không có MP3 và máy không có giọng Việt, chỉ báo **một lần** cho cả buổi, các lần bấm loa sau im lặng (người học tưởng hỏng). Nay mỗi lần bấm đều hiện lời nhắc ngắn "🔇 Mục này chưa có tiếng đọc trên máy này. Nhờ người hỗ trợ đọc giúp rồi học tiếp."; bài học không bị dừng.
- Âm thanh ngoại tuyến: tệp MP3 đã nghe một lần vẫn phát khi mất mạng (đã kiểm thử).
- Mục **Âm thanh** trên trang Quản trị: lọc thiếu nhóm B / mọi mục thiếu / có tệp chưa nghe / cần thu lại / đã duyệt, nghe thử, đánh dấu **Đạt** hoặc **Cần thu lại** (bắt buộc ghi lý do), xuất Excel để giao việc thu âm.

## 5. Hệ thống

- **Không gửi bài trùng:** máy học viên tạo mã gửi cho mỗi bài (cả bài gửi thẳng và bài chờ mạng). Trường hợp mạng đứt đúng lúc máy chủ đã nhận bài rồi máy gửi lại, máy chủ trả bài cũ, không tạo bài thứ hai, không để tệp thừa. CSDL cũ tự thêm cột, không mất dữ liệu.
- **Biểu đồ tiến độ** (SVG, nhẹ cho máy yếu): lượt học xong bài và bài nộp theo ngày (14 ngày), số học viên học xong từng bài Học vần B01–B10. Ghi rõ ngày là ngày máy chủ nhận được; có cảnh báo nếu có dữ liệu mô phỏng. Giáo viên chỉ thấy học viên của mình.
- **Sao lưu / khôi phục** có thêm ảnh AI đã duyệt và ảnh nháp.
- **Phân quyền** (kiểm thử trên máy chủ): mọi API ảnh AI, âm thanh, biểu đồ toàn hệ thống chỉ Admin; giáo viên, học viên bị chặn 403; chưa đăng nhập 401.
- Đã kiểm tra lại (chạy lại bộ cũ): học ngoại tuyến, đồng bộ tiến độ, nộp bài khi mất mạng, xuất CSV, trang in/PDF, AI soạn bài từ PDF (máy chủ Gemini giả), bảo mật khóa API và mật khẩu.
- Giao diện người học: **giữ nguyên** (đã có nút to, biểu tượng, lời đọc hướng dẫn, chữ ngắn); bản này không đổi bố cục để tránh làm hỏng phần đang chạy tốt.

## 6. Cần kiểm chứng bằng tay (máy đám mây không làm được)

1. **Gọi Gemini thật để tạo ảnh:** kiểm thử dùng máy chủ Gemini giả. Cần một khóa có **bật thanh toán**, bấm *Kiểm tra mô hình tạo ảnh*, tạo 1 ảnh, kiểm tra chất lượng và chi phí thực tế trên Google Cloud. Tên mô hình và giá có thể thay đổi (giá tham khảo tháng 12/2026: khoảng 0,03–0,13 USD/ảnh).
2. **Kiểm duyệt văn hóa** từng ảnh AI (trang phục, nhà ở, cảnh vật Tày – Nùng – Dao) trước khi bấm Duyệt.
3. **iPhone/Safari thật và Android thật:** máy đám mây chỉ có Chromium. Lưu ý: nút **Duyệt ảnh** cần trình duyệt nén được WebP – dùng Chrome, Edge hoặc Cốc Cốc trên máy tính (Safari cũ sẽ báo không nén được).
4. **Máy không có giọng tiếng Việt** (một số điện thoại Android rẻ): bấm loa ở bài TN&XH lớp 3 → phải thấy lời nhắc, không có giọng nước ngoài.
5. **Mạng yếu thật ở thôn bản:** nộp bài, mất mạng giữa chừng, có mạng lại → giáo viên chỉ thấy một bài.
6. **Link trực tuyến thật** (Cloudflare/VPS) sau khi cập nhật: đăng nhập 3 vai trò, ảnh, âm thanh, in báo cáo.

## 7. Tệp thay đổi

- Mới: `may-chu/hoc-lieu.js` (đọc danh mục học liệu từ mã nguồn), `may-chu/anh-ai.js` (ảnh AI, kiểm duyệt âm thanh), `js/hoc-lieu-qt.js`, `js/bieu-do.js`, `cong-cu/danh_muc_hoc_lieu_27.js`, `kiem-thu/kiem-thu-v27.js`, `tai-lieu/v27/*`.
- Sửa: `may-chu/server.js` (nối mô-đun mới, chống gửi trùng, biểu đồ, phục vụ ảnh đã duyệt), `may-chu/csdl.js` (cột mã gửi), `may-chu/soan-ai.js` (dùng chung hàm gọi Gemini), `may-chu/sao-luu.js`, `may-chu/khoi-phuc.js`, `js/tai-khoan.js` (mã gửi), `js/app.js` (lời nhắc thiếu tiếng), `js/quan-tri.js`, `js/giao-vien.js`, `quan-tri.html`, `giao-vien.html`, `dang-nhap.html`, `index.html` (số phiên bản), `css/tai-khoan.css`, `sw.js` (đổi tên bộ nhớ đệm để máy học viên nhận bản mới), `package.json`, tài liệu hướng dẫn.
- **Không sửa:** học liệu (`js/hoc-lieu-*.js`, `js/media.js`, `js/lo-trinh.js`), toàn bộ `assets/` (ảnh, MP3).
- Tệp ZIP không chứa `node_modules`, `.git`, thư mục dữ liệu `may-chu/du-lieu` (CSDL, khóa API, bài nộp, thông tin cá nhân).

## 8. Tài liệu đi kèm

- `HUONG-DAN-3-VAI-TRO.md` – hướng dẫn Admin / Giáo viên / Học viên (đã cập nhật bản 27).
- `tai-lieu/v27/TRINH-DIEN-5-PHUT.md` – kịch bản trình diễn 5 phút cho Ban giám khảo.
- `tai-lieu/v27/BANG-KIEM-THU-27.md` – danh sách kiểm thử và kết quả thật.
- `tai-lieu/v27/DANH-MUC-HOC-LIEU-CON-THIEU-27.md` + CSV – học liệu còn thiếu.
- `HUONG-DAN-TRIEN-KHAI.md` – triển khai, biến môi trường, sao lưu, lưu ý chi phí tạo ảnh.
