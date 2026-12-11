# Báo cáo kiểm thử thực tế – bản 8.0.30

Chạy thật ngày 11/12/2026 trên máy kiểm thử (Linux, Node.js 22, trình duyệt **Chromium** qua Playwright). Mỗi bộ dùng CSDL tạm, không đụng dữ liệu thật.
Lệnh: `MK_ADMIN=… MK_GIAOVIEN=… MK_HOCVIEN=… PW=<playwright> npm run <bộ kiểm thử>`.

## 1. Tổng hợp

| Bộ kiểm thử | Lệnh | Kết quả |
|---|---|---|
| Đăng nhập, phân quyền, học viên (V8) | `npm run kiem-thu` | 82/82 đạt |
| Đăng ký tài khoản | `npm run kiem-thu-dang-ky` | 60/60 đạt |
| AI soạn bài từ PDF (Gemini **giả**) | `npm run kiem-thu-soan-ai` | 56/56 đạt (lần 1: 51/52 – xem mục 3) |
| Bảo mật | `npm run kiem-thu-bao-mat` | 23/23 đạt |
| Soạn và đăng bài | `npm run kiem-thu-soan-bai` | 34/34 đạt |
| Điện thoại, ngoại tuyến (bản 25) | `npm run kiem-thu-v25` | 21/21 đạt |
| Báo cáo, dữ liệu mô phỏng (bản 25) | `npm run kiem-thu-v25-bao-cao` | 32/32 đạt |
| Nộp bài khi mất mạng, sao lưu (bản 26) | `npm run kiem-thu-v26` | 27/27 đạt |
| AI tạo ảnh (Gemini **giả**), âm thanh, biểu đồ (bản 27–29) | `npm run kiem-thu-v27` | 74/74 đạt |
| **Mới – bản 30** | `npm run kiem-thu-v30` | **38/38 đạt** |
| **Tổng** | | **447/447 đạt** (409 mục cũ + 38 mục mới) |

Công cụ rà soát (chạy thật, không sửa học liệu):

| Công cụ | Lệnh | Kết quả |
|---|---|---|
| Kiểm tra 1.290 tệp âm thanh bằng ffmpeg | `npm run kiem-tra-am-thanh` | 0 hỏng, 0 câm; âm lượng trung vị −17,9 dB (−23,2 đến −12,7); **51 tệp chạm đỉnh 0 dB cần nghe lại** |
| Tính lại đáp án 10 bài Toán | `npm run kiem-tra-toan` | 494 mục, 0 sai; 5 câu hình học cần kiểm bằng mắt |
| Rà 10 bài TN&XH kỳ 2 | `npm run kiem-tra-tnxh` | 85 câu hỏi, 421 lời đọc, 0 lỗi |
| Phân loại 341 bài | `npm run danh-muc-30` | Nhóm 2: 23, nhóm 3: 7, nhóm 6: 301, nhóm 7: 10, các nhóm khác 0 |
| Cú pháp JavaScript (`node --check`) | | Tất cả tệp js/, may-chu/, cong-cu/ đạt |

## 2. Phân loại theo yêu cầu

| Loại | Nội dung |
|---|---|
| **Đã thực hiện và đạt** | Toàn bộ 447 mục trên; các công cụ rà soát trên |
| **Đã thực hiện nhưng không đạt** | Không còn mục nào. Lần chạy đầu có 1 mục không đạt (xem mục 3), đã sửa và chạy lại đạt |
| **Kiểm thử bằng API mô phỏng** | AI soạn bài và AI tạo ảnh: dùng máy chủ Gemini **giả** chạy trong máy kiểm thử |
| **Kiểm thử bằng API thật** | **Không có.** Chưa gọi Gemini thật (cần khóa có bật thanh toán và sự đồng ý của người phụ trách) |
| **Chưa thực hiện** | iPhone/Safari thật (máy kiểm thử không có WebKit); Android cấu hình thấp thật; website trên địa chỉ Internet thật; nghe bằng tai chất lượng 1.290 tệp âm thanh; kiểm duyệt chuyên môn nội dung và mẫu chữ (việc của giáo viên) |

## 3. Lỗi phát hiện khi kiểm thử và cách xử lý

- `kiem-thu-soan-ai`, mục "Chạy hết kịch bản": bài TN&XH kỳ 3 do Admin soạn bằng AI và **đã đăng** cũng bị ẩn với học viên (do thay đổi ẩn TN&XH kỳ 3 của bản 30). Đã sửa: chỉ ẩn 10 bài kỳ 3 có sẵn (B01–B10) chưa đủ âm thanh; bài Admin soạn và đăng hiện bình thường. Chạy lại: 56/56 đạt; chạy lại `kiem-thu-v30` 38/38 và `kiem-thu-v27` 74/74 sau khi sửa.

## 4. Chi tiết 38 mục mới của bản 30

| # | Mục kiểm thử | Kết quả |
|---|---|---|
| 1 | Toán: máy tính lại toàn bộ đáp án 10 bài, không có đáp án sai | Đạt |
| 2 | TN&XH kỳ 2: mọi câu hỏi có đáp án nằm trong phương án, đủ tệp âm thanh và ảnh | Đạt |
| 3 | Phân loại 341 mục bài vào 7 nhóm (tổng đúng 341; 30 bài ưu tiên không rơi vào nhóm chưa xây dựng / chưa mở) | Đạt |
| 4 | Mẫu chữ: mọi chữ tập viết của 30 bài ưu tiên có mẫu nét (không còn chữ in tạm) | Đạt |
| 5 | package.json: phiên bản 8.0.30 | Đạt |
| 6 | PWA: đổi tên bộ nhớ đệm (dn-19) và lưu sẵn js/mau-chu.js để tập viết khi mất mạng | Đạt |
| 7 | Các trang đều ghi phiên bản 8.0.30 | Đạt |
| 8 | Nguồn duyệt âm thanh tách riêng: 1.177 máy kiểm tra, 113 người phụ trách duyệt cả nhóm, 0 hàng loạt, 0 nghe trực tiếp | Đạt |
| 9 | Mỗi tệp ghi tên nguồn duyệt rõ ràng (không đánh đồng) | Đạt |
| 10 | Giáo viên mở được danh sách âm thanh để nghe duyệt (api/gv/am-thanh) | Đạt |
| 11 | Giáo viên nghe và bấm Đạt: ghi "nghe trực tiếp" kèm tên giáo viên, số người phụ trách giảm 1 | Đạt |
| 12 | Giáo viên KHÔNG được duyệt hàng loạt (máy chủ chặn 403) | Đạt |
| 13 | Admin duyệt hàng loạt: ghi nguồn "Admin duyệt hàng loạt", không ghi là nghe trực tiếp | Đạt |
| 14 | Học viên không vào được âm thanh của giáo viên; giáo viên không vào được API quản trị | Đạt |
| 15 | Danh sách âm thanh (Excel) có cột "Nguồn duyệt" | Đạt |
| 16 | Giáo viên, học viên không nhập được ảnh (403) | Đạt |
| 17 | Nhập ảnh trùng mã ảnh đã có: từ chối, không ghi đè (409) | Đạt |
| 18 | Tệp không phải WebP bị từ chối | Đạt |
| 19 | Admin nhập ảnh WebP: thành BẢN NHÁP chờ duyệt (chưa vào bài học), ghi nguồn "nhập từ Google Flow" | Đạt |
| 20 | Ảnh nhập từ ngoài không bị tính vào lượt tạo ảnh AI trong ngày | Đạt |
| 21 | Thống kê theo môn (Tiếng Việt, Toán, TN&XH kỳ 2) và chỉ số tổng hợp lấy từ CSDL | Đạt |
| 22 | Thống kê ghi rõ không phải kết quả công nhận đạt chuẩn xóa mù chữ | Đạt |
| 23 | Học viên: bài TN&XH kỳ 3 hiện "Đang phát triển", không có nút bắt đầu học, không mở màn hình trống | Đạt |
| 24 | Tập viết Học vần: có nút "Xem cách viết", ghi rõ "Mẫu tham khảo – Chờ giáo viên kiểm duyệt" | Đạt |
| 25 | Bấm "Xem cách viết": nét chữ được tô dần (hoạt hình) đến hết chữ | Đạt |
| 26 | Viết bằng ngón tay lên ô li được, bấm "Xóa, viết lại" thì xóa nét | Đạt |
| 27 | Chuyển "Tô theo mẫu / Viết tự do": viết tự do thì ẩn mẫu, bấm lại thì hiện mẫu | Đạt |
| 28 | Tập viết số (Toán): có mẫu nét và nút "Xem cách viết" | Đạt |
| 29 | Bấm loa liên tiếp: chỉ một âm thanh phát; chuyển màn hình thì âm thanh dừng | Đạt |
| 30 | Giáo viên vẫn xem và học thử được bài TN&XH kỳ 3 | Đạt |
| 31 | Trang Giáo viên có mục "Nghe duyệt âm thanh": lọc "Chưa nghe trực tiếp", ghi nguồn duyệt, KHÔNG có nút Duyệt tất cả | Đạt |
| 32 | Giáo viên bấm "Đạt" trên giao diện: tệp ghi "nghe trực tiếp" kèm tên giáo viên | Đạt |
| 33 | Tổng quan Admin: có ô chỉ số tổng hợp và bảng tiến độ theo môn | Đạt |
| 34 | Admin → Âm thanh: hiện số theo từng nguồn duyệt (máy, người phụ trách, hàng loạt, nghe trực tiếp) | Đạt |
| 35 | Nhập ảnh trên giao diện: tự nhận tên tệp do-be.png đúng ảnh học liệu | Đạt |
| 36 | Lưu: ảnh PNG được đổi sang WebP, thu nhỏ, thành bản nháp chờ duyệt | Đạt |
| 37 | Admin chọn "Mở cho học viên" bài TN&XH kỳ 3 B01 thì học viên học được bài đó | Đạt |
| 38 | Không có lỗi JavaScript trên các trang đã mở | Đạt |
