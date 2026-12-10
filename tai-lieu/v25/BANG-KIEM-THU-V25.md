# Bảng kiểm thử Bản Làng Số – bản 25 và bản 26 (10/12/2026)

> **Cập nhật bản 26:** chạy lại cả 7 bộ dưới đây trên mã bản 26 (308/308 đạt) và thêm bộ `npm run kiem-thu-v26` (27/27 đạt). **Tổng bản 26: 335/335 mục đạt.** Các mục mới ở cuối bảng.

**Cách thử:** 7 bộ kiểm thử tự động chạy lại toàn bộ trên mã bản 25, máy chủ tạm Node.js 22 + SQLite, trình duyệt Chromium (Playwright). Mỗi bộ dùng CSDL riêng trong thư mục tạm, không đụng dữ liệu thật.

**Kết quả chung: 308/308 mục đạt.** Trước khi sửa, bản 24 đạt 221/221 mục ở 4 bộ cũ; bộ mới về ngoại tuyến phát hiện 2 mục **không đạt** (mất tiến độ học lúc mất mạng), đã sửa ở bản 25.

| Bộ kiểm thử | Lệnh | Kết quả bản 25 | Tệp kết quả |
|---|---|---|---|
| Đăng nhập, phân quyền 3 vai trò, nộp bài, duyệt bài, giao diện | `npm run kiem-thu` | 82/82 đạt | `kiem-thu/ket-qua-v8-dang-nhap.json` |
| Học viên tự đăng ký, Admin duyệt | `npm run kiem-thu-dang-ky` | 60/60 đạt | `kiem-thu/ket-qua-v8-dang-ky.json` |
| AI tự soạn bài từ PDF (khóa API, hết hạn mức, kiểm duyệt) | `npm run kiem-thu-soan-ai` | 56/56 đạt | (in ra màn hình) |
| Bảo mật (mật khẩu thử nghiệm, chống dò, tiêu đề bảo mật) | `npm run kiem-thu-bao-mat` | 23/23 đạt | `kiem-thu/ket-qua-bao-mat.json` |
| Giáo viên soạn bài, Admin duyệt và đăng | `npm run kiem-thu-soan-bai` | 34/34 đạt | (in ra màn hình) |
| **Mới:** điện thoại Android, iPhone (giả lập), máy tính; ngoại tuyến và đồng bộ | `npm run kiem-thu-v25` | 21/21 đạt | `kiem-thu/ket-qua-v25-di-dong-ngoai-tuyen.json` |
| **Mới:** xuất báo cáo, dữ liệu mô phỏng, sao lưu và khôi phục | `npm run kiem-thu-v25-bao-cao` | 32/32 đạt | `kiem-thu/ket-qua-v25-bao-cao-mo-phong.json` |

Chạy tất cả (cần Chromium cho Playwright): `MK_ADMIN='Admin@2026' MK_GIAOVIEN='GiaoVien@2026' MK_HOCVIEN='HocVien@2026' npm run <lệnh>`.

## Bảng theo chức năng (12 nhiệm vụ)

| # | Chức năng | Cách kiểm tra | Kết quả thực tế | Ghi chú |
|---|---|---|---|---|
| 1 | Máy tính 1366 px: 8 màn hình học viên, trang GV, trang Admin | Tự động, đo tràn ngang, lỗi JavaScript | Đạt: không tràn, không lỗi | |
| 1 | Android 360 px (Chromium giả lập Pixel) | Tự động như trên | Đạt | Chưa thử trên máy Android thật |
| 1 | iPhone 390 px | Chromium giả lập kích thước và trình duyệt iPhone 13 | Đạt | **Chưa thử trên Safari/iPhone thật** (máy kiểm thử không có Safari) |
| 2 | Chữ lớn, nút lớn | Đo cỡ chữ, vùng chạm trên 8 màn hình | Nút học chính cao 52–110 px, chữ bài học 19–58 px. Sửa: đường dẫn nhỏ trong dải thông báo được nới vùng chạm | Nhãn thanh dưới cùng 12–13 px (7 mục trên 360 px), có biểu tượng đi kèm |
| 2 | Bài học trên điện thoại chiếm trọn màn hình | Ảnh chụp trước/sau | Đạt: tranh bài học hiện ngay màn hình đầu (trước đây bị 2 dải thông báo đẩy xuống) | Chỉ ẩn khi đang học bài, trên màn hình ≤ 600 px |
| 2 | Thanh "Đang phát" | Ảnh chụp | Sửa: bỏ dòng chữ bị cắt cụt "Đ… p…", giữ chấm báo, nút Dừng, Nghe lại | Màn hình ≤ 520 px |
| 3 | 10 bài Học vần: ảnh, âm thanh, mẫu chữ | `npm run thong-ke-10-bai` (chỉ đọc, không sửa học liệu) | 234/234 âm thanh có tệp; 21/64 ảnh có tệp; 49 mẫu chữ đều là mẫu tạm | Chi tiết: `tai-lieu/v25/THONG-KE-10-BAI-HOC-VAN.csv` |
| 4 | Mở app khi mất mạng | Tự động: tắt mạng, tải lại trang | Đạt: mở được, báo "Đang học khi mất mạng" | |
| 4 | Học lúc mất mạng rồi có mạng lại | Tự động | **Bản 24: KHÔNG ĐẠT** (bài học xong lúc mất mạng bị bản trên máy chủ ghi đè). **Bản 25: Đạt** | Sửa ở `js/tai-khoan.js` |
| 4 | Gộp tiến độ khi học trên 2 máy | Tự động | Đạt: bài học xong trên máy chủ và trên máy đều được giữ | |
| 5 | Luyện phát âm, ghi âm micrô, nộp ghi âm, nộp ảnh bài viết | Tự động (micrô giả, bộ nhận dạng giả) | Đạt | **Chưa thử giọng người thật** trên điện thoại thật |
| 5 | Tập viết (bảng ô li), tự đánh giá | Tự động mở bước, ảnh chụp | Đạt | Mẫu chữ là mẫu tạm, ứng dụng không chấm chữ viết |
| 5 | Giáo viên nhận xét, Duyệt bài, Yêu cầu làm lại; học viên thấy nhận xét | Tự động | Đạt | |
| 6 | Học viên gọi 11 API quản trị/GV | Tự động | Đạt: đều bị máy chủ từ chối | |
| 6 | Giáo viên chỉ xem, nghe, duyệt bài học viên được phân công | Tự động | Đạt | |
| 6 | Admin quản lý tài khoản, phân quyền, phân công, nội dung, cài đặt | Tự động | Đạt | |
| 7 | Bảng thống kê Admin, tiến độ học viên cho GV | Tự động | Đạt | |
| 7 | **Mới:** xuất báo cáo CSV (mở bằng Excel) | Tự động | Đạt: Admin xuất toàn hệ thống, GV chỉ học viên của mình, học viên bị chặn, chống chèn công thức Excel, ghi nhật ký | |
| 8 | AI soạn bài từ PDF: khóa API không gửi về trình duyệt, tệp khóa quyền 600, hết lượt ngày/phút, Gemini bận | Tự động (Gemini giả lập) | Đạt | **Chưa gọi Gemini thật** trong lần rà soát này |
| 8 | Bài AI soạn chỉ là bản nháp, Admin duyệt mới đăng | Tự động | Đạt | |
| 9 | Mật khẩu thử nghiệm không đăng nhập được qua mạng, buộc đổi ở chế độ chính thức | Tự động | Đạt | |
| 9 | Không lộ mã máy chủ, CSDL; mã nguồn không chứa mật khẩu dạng chữ, không chứa khóa API thật | Tự động + rà tay | Đạt | |
| 9 | **Mới:** khôi phục dữ liệu (`npm run khoi-phuc`) | Tự động | Đạt: từ chối khi máy chủ đang chạy, từ chối bản hỏng, tự giữ dữ liệu hiện tại trước khi chép đè, tệp bài nộp mở được sau khôi phục | |
| 10 | **Mới:** dữ liệu mô phỏng (`npm run mo-phong`) | Tự động | Đạt: ghi rõ "(mô phỏng)" ở tên, ghi chú, báo cáo; Admin thấy cảnh báo; xóa sạch bằng `--xoa`, không đụng dữ liệu thật; từ chối chạy ở chế độ chính thức | |
| 11 | Chạy máy chủ Node.js + SQLite, chế độ sau proxy (Cloudflare) | Tự động (giả lập tiêu đề proxy) | Đạt | **Chưa kiểm chứng trên đường link trực tuyến thật** |
| 12 | Tài liệu | Rà tay | Đã cập nhật | Xem `BAO-CAO-HOAN-THIEN-BAN-25.md` |
| 4, 5 | **Bản 26:** nộp bài khi mất mạng | Tự động: tắt mạng, nộp ảnh, tải lại trang, bật mạng | Đạt: bài lưu trên máy, còn sau khi tải lại, tự gửi khi có mạng; bài chờ của tài khoản khác không bị gửi nhầm | Chưa thử trên điện thoại thật |
| 9 | **Bản 26:** sao lưu tự động hằng ngày | Tự động | Đạt: tạo bản đầu, không lặp trong 24 giờ, giữ 7 bản, không xóa bản bấm tay, khôi phục được từ bản tự động | Bản sao lưu nằm cùng ổ đĩa |
| 7 | **Bản 26:** trang báo cáo in được | Tự động, có xuất thử PDF | Đạt: Admin toàn bộ, GV chỉ học viên của mình, học viên và người chưa đăng nhập bị chặn, ghi rõ MÔ PHỎNG | |
| 2 | **Bản 26:** dải thông báo đầu trang | Đo chiều cao trên 360 px | Đạt: cao 55 px (trước khoảng 100 px), vẫn ghi "dùng thử, chờ giáo viên duyệt" | |
