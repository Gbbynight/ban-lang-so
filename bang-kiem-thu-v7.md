# Bảng kiểm thử V7.1 (06/12/2026)

## Kết quả
- **Kiểm thử tự động: 131/131 Đạt** (cập nhật sau khi ghép đủ 12 tệp âm thanh), 0 Không đạt. Kịch bản: `kiem-thu/kiem-thu-v7.js` (Playwright + Chromium); kết quả gốc: `kiem-thu/ket-qua-tu-dong.json`; ảnh chụp: `kiem-thu/anh-chup/`.
- **Gói bàn giao** (đúng như ZIP): 29 ảnh thật (8 giao diện + 21 học liệu Bài 1–3), 12 MP3 thật do người dùng gửi.
- **Bản thử** (`kiem-thu/tao-ban-thu-v7.sh`): thêm MP3 THỬ (tiếng bíp) và ảnh THỬ cho mọi mục còn thiếu, chỉ để thử cơ chế 10 bài. Tệp thử **không** có trong ZIP.
- Cỡ màn hình: 360 px (điện thoại, có cảm ứng), 768 px, 1280 px (máy tính).

## Kiểm tra học liệu mới
| Mục | Kết quả |
|---|---|
| 21 ảnh: tên tệp, mã, đường dẫn so với danh mục 64 ảnh | **Đạt**: khớp 21/21 |
| 21 ảnh: định dạng WebP, kích thước điểm ảnh, dung lượng | **Đạt**: 21/21 đúng yêu cầu |
| Ảnh hiện trong mọi bước Bài 1–3, không méo, không cắt | **Đạt** (tự động, 2 cỡ màn hình) |
| Nội dung ảnh đúng với từ, câu của bài | Xem bằng mắt: đúng, trừ 3 ảnh cần GV xem (cây đa, cá cờ, con cò trong "Cò có cá.") |
| 12 MP3: tên tệp, mã, thư mục so với danh mục | **Đạt**: khớp 12/12 (5 lời chung, 1 tên Bài 1, 6 lời hướng dẫn) |
| 12 MP3: định dạng, phát được, đúng nút | **Đạt** (MP3 24 kHz mono, 128 kbps, 1,9–6,6 giây; tự động: 12/12 phát đúng tệp, nút loa Bài 1 phát đúng 5 lời hướng dẫn, nút "Nghe tên bài" phát đúng tệp) |
| 12 MP3: nội dung lời đọc khớp danh mục | **Chưa kiểm thử bằng máy** (không tải được công cụ nhận dạng giọng nói); thời lượng hợp lý; GV nghe duyệt |
| 12 tệp âm thanh như tin nhắn | **Đủ** (lần gửi thứ hai; 3 tệp chung trùng khớp từng byte với lần đầu) |

## Chi tiết từng mục tự động
| # | Mục kiểm thử | Kết quả | Ghi chú |
|---|---|---|---|
| 1 | Dữ liệu: 341 mục bài V5 giữ nguyên mã, thứ tự, tên bài, chủ điểm, trang so với tệp gốc | **Đạt** | 341 mục |
| 2 | Dữ liệu: số mục theo môn/kỳ đúng (82+32, 35, 34, 30, 41, 38, 22, 27) | **Đạt** | tv1HV:82 tv1LTTH:32 tv2:35 tv3:34 toan1:30 toan2:41 toan3:38 tnxh2:22 tnxh3:27 |
| 3 | Dữ liệu V6: đúng 10 bài TV-K1-HV-B01…B10, mã có trong lộ trình 341 mục | **Đạt** | TV-K1-HV-B01,TV-K1-HV-B02,TV-K1-HV-B03,TV-K1-HV-B04,TV-K1-HV-B05,TV-K1-HV-B06,TV-K1-HV-B07,TV-K1-HV-B08,TV-K1-HV-B09,TV-K1-HV-B10 |
| 4 | Dữ liệu V6: tên bài trên lộ trình không bị đổi (lấy từ danh mục V5) | **Đạt** |  |
| 5 | Dữ liệu V6: mọi mã âm thanh, hình ảnh dùng trong 10 bài đều có trong danh mục | **Đạt** |  |
| 6 | Dữ liệu V6: mỗi bài có đủ hoạt động nghe–nói (tranh/nghe), đọc, viết, luyện tập, vận dụng | **Đạt** | 7,9,9,9,9,9,7,9,9,9 |
| 7 | Dữ liệu V6: thời lượng ước tính mỗi bài 5–15 phút | **Đạt** | 15,15,15,15,15,15,15,15,15,15 |
| 8 | Dữ liệu V6: mọi câu hỏi có đáp án nằm trong các lựa chọn, không trùng lựa chọn | **Đạt** | 50 câu |
| 9 | Dữ liệu V6: mỗi bài có ≥5 câu tự kiểm tra (để xét Đạt 4/5) | **Đạt** | 5,5,5,5,5,5,5,5,5,5 |
| 10 | Dữ liệu V6: lời đánh vần theo ý kiến duyệt (k "cờ", kh "khờ", l "lờ", gi "giờ") | **Đạt** | có đủ 4 mẫu |
| 11 | Dữ liệu V6: không có lời đọc "ca" cho chữ k, "giê"/"di" cho gi trong nhóm B | **Đạt** |  |
| 12 | Dữ liệu V6: không tự xác nhận đã duyệt (trạng thái ghi rõ chờ giáo viên duyệt) | **Đạt** | Dùng thử – chờ GV duyệt |
| 13 | Dữ liệu V6: âm thanh nhóm B (âm, tiếng, từ, câu, đánh vần) đánh dấu GV ghi âm/duyệt | **Đạt** | 188 mã nhóm B |
| 14 | 360px: 7 trang không tràn ngang | **Đạt** | trang-chu:360, lo-trinh:360, luyen-tap:360, tien-do:360, danh-cho-gv:360, gioi-thieu:360, tro-giup:360 |
| 15 | 360px: lộ trình 9 tổ hợp môn/kỳ/phần không tràn ngang, đủ số nút bài (tổng 341) | **Đạt** | 82+32+35+34+30+41+38+22+27 |
| 16 | 360px: Tự nhiên và Xã hội chỉ có Kỳ 2, Kỳ 3 | **Đạt** | Kỳ 2,Kỳ 3 |
| 17 | 360px: 10 bài đầu Học vần có nhãn "Dùng thử", bài 11 trở đi vẫn "Đang phát triển" | **Đạt** | 10/10 |
| 18 | 360px: bấm bài 11 (Đang phát triển) chỉ hiện thông tin, không mở bài giả | **Đạt** | ×TV-K1-HV-B11 · ĐANG PHÁT TRIỂNBài 11. u ư   Bài này chưa có |
| 19 | 360px: hộp bài V6 ghi "Dùng thử – chờ GV duyệt", có Học bài, Luyện tập, Tự kiểm tra | **Đạt** |  |
| 20 | 360px: bài 4 trong gói: đi hết 9 bước, không bước nào tràn ngang | **Đạt** |  |
| 21 | 360px: thiếu tệp thì nút nghe ghi "chưa có âm thanh", ảnh thiếu ghi "Chưa có ảnh" (không ảnh vỡ) | **Đạt** | 29 nút, 6 ô ảnh |
| 22 | 360px: bước tập viết ghi rõ "Mẫu tạm – Chờ giáo viên duyệt" | **Đạt** |  |
| 23 | 360px: âm thanh nhóm B chưa có tệp: không đọc máy, báo "Chưa có tệp ghi âm của giáo viên" | **Đạt** | Chưa có tệp ghi âm của giáo viên cho mục này. Nhờ giáo viên hoặc người hỗ trợ đọc mẫu. |
| 24 | 360px: bấm Hoàn thành → "Bạn đã học xong bài", có nút Bài tiếp: Bài 5 | **Đạt** |  |
| 25 | 360px: luyện tập khi thiếu tệp: chỉ dùng câu không cần âm thanh/ảnh, báo "Tạm bỏ qua N câu" | **Đạt** | Tạm bỏ qua 3 câu |
| 26 | 360px: tiến độ sau tải lại: đủ 341 mục; Học vần: 10 đã soạn, 10 học được, 0 GV đã duyệt, 1 hoàn thành | **Đạt** | Tiếng Việt · Kỳ 1 · Học vần\|82\|10\|10\|0\|1 |
| 27 | 360px: bảng 10 bài ở trang tiến độ ghi bài 4 "Đã học xong" | **Đạt** | Đã học xong 6/12/2026 |
| 28 | 360px: GV bấm Kiểm tra tệp → báo đúng 12/266 âm thanh, 29/74 ảnh (đếm theo tệp thật trong gói) | **Đạt** | Âm thanh: 12/266 tệp đã có · Hình ảnh: 29/74 tệp đã có |
| 29 | 360px: không lỗi JavaScript (bỏ qua báo 404 do chưa có tệp) | **Đạt** |  |
| 30 | 768px: 7 trang không tràn ngang | **Đạt** | trang-chu:768, lo-trinh:768, luyen-tap:768, tien-do:768, danh-cho-gv:768, gioi-thieu:768, tro-giup:768 |
| 31 | 768px: lộ trình 9 tổ hợp môn/kỳ/phần không tràn ngang, đủ số nút bài (tổng 341) | **Đạt** | 82+32+35+34+30+41+38+22+27 |
| 32 | 768px: Tự nhiên và Xã hội chỉ có Kỳ 2, Kỳ 3 | **Đạt** | Kỳ 2,Kỳ 3 |
| 33 | 768px: 10 bài đầu Học vần có nhãn "Dùng thử", bài 11 trở đi vẫn "Đang phát triển" | **Đạt** | 10/10 |
| 34 | 768px: bấm bài 11 (Đang phát triển) chỉ hiện thông tin, không mở bài giả | **Đạt** | ×TV-K1-HV-B11 · ĐANG PHÁT TRIỂNBài 11. u ư   Bài này chưa có |
| 35 | 768px: hộp bài V6 ghi "Dùng thử – chờ GV duyệt", có Học bài, Luyện tập, Tự kiểm tra | **Đạt** |  |
| 36 | 768px: bài 4 trong gói: đi hết 9 bước, không bước nào tràn ngang | **Đạt** |  |
| 37 | 768px: thiếu tệp thì nút nghe ghi "chưa có âm thanh", ảnh thiếu ghi "Chưa có ảnh" (không ảnh vỡ) | **Đạt** | 29 nút, 6 ô ảnh |
| 38 | 768px: bước tập viết ghi rõ "Mẫu tạm – Chờ giáo viên duyệt" | **Đạt** |  |
| 39 | 768px: âm thanh nhóm B chưa có tệp: không đọc máy, báo "Chưa có tệp ghi âm của giáo viên" | **Đạt** | Chưa có tệp ghi âm của giáo viên cho mục này. Nhờ giáo viên hoặc người hỗ trợ đọc mẫu. |
| 40 | 768px: bấm Hoàn thành → "Bạn đã học xong bài", có nút Bài tiếp: Bài 5 | **Đạt** |  |
| 41 | 768px: luyện tập khi thiếu tệp: chỉ dùng câu không cần âm thanh/ảnh, báo "Tạm bỏ qua N câu" | **Đạt** | Tạm bỏ qua 3 câu |
| 42 | 768px: tiến độ sau tải lại: đủ 341 mục; Học vần: 10 đã soạn, 10 học được, 0 GV đã duyệt, 1 hoàn thành | **Đạt** | Tiếng Việt · Kỳ 1 · Học vần\|82\|10\|10\|0\|1 |
| 43 | 768px: bảng 10 bài ở trang tiến độ ghi bài 4 "Đã học xong" | **Đạt** | Đã học xong 6/12/2026 |
| 44 | 768px: GV bấm Kiểm tra tệp → báo đúng 12/266 âm thanh, 29/74 ảnh (đếm theo tệp thật trong gói) | **Đạt** | Âm thanh: 12/266 tệp đã có · Hình ảnh: 29/74 tệp đã có |
| 45 | 768px: không lỗi JavaScript (bỏ qua báo 404 do chưa có tệp) | **Đạt** |  |
| 46 | 1280px: 7 trang không tràn ngang | **Đạt** | trang-chu:1280, lo-trinh:1280, luyen-tap:1280, tien-do:1280, danh-cho-gv:1280, gioi-thieu:1280, tro-giup:1280 |
| 47 | 1280px: lộ trình 9 tổ hợp môn/kỳ/phần không tràn ngang, đủ số nút bài (tổng 341) | **Đạt** | 82+32+35+34+30+41+38+22+27 |
| 48 | 1280px: Tự nhiên và Xã hội chỉ có Kỳ 2, Kỳ 3 | **Đạt** | Kỳ 2,Kỳ 3 |
| 49 | 1280px: 10 bài đầu Học vần có nhãn "Dùng thử", bài 11 trở đi vẫn "Đang phát triển" | **Đạt** | 10/10 |
| 50 | 1280px: bấm bài 11 (Đang phát triển) chỉ hiện thông tin, không mở bài giả | **Đạt** | ×TV-K1-HV-B11 · ĐANG PHÁT TRIỂNBài 11. u ư   Bài này chưa có |
| 51 | 1280px: hộp bài V6 ghi "Dùng thử – chờ GV duyệt", có Học bài, Luyện tập, Tự kiểm tra | **Đạt** |  |
| 52 | 1280px: bài 4 trong gói: đi hết 9 bước, không bước nào tràn ngang | **Đạt** |  |
| 53 | 1280px: thiếu tệp thì nút nghe ghi "chưa có âm thanh", ảnh thiếu ghi "Chưa có ảnh" (không ảnh vỡ) | **Đạt** | 29 nút, 6 ô ảnh |
| 54 | 1280px: bước tập viết ghi rõ "Mẫu tạm – Chờ giáo viên duyệt" | **Đạt** |  |
| 55 | 1280px: âm thanh nhóm B chưa có tệp: không đọc máy, báo "Chưa có tệp ghi âm của giáo viên" | **Đạt** | Chưa có tệp ghi âm của giáo viên cho mục này. Nhờ giáo viên hoặc người hỗ trợ đọc mẫu. |
| 56 | 1280px: bấm Hoàn thành → "Bạn đã học xong bài", có nút Bài tiếp: Bài 5 | **Đạt** |  |
| 57 | 1280px: luyện tập khi thiếu tệp: chỉ dùng câu không cần âm thanh/ảnh, báo "Tạm bỏ qua N câu" | **Đạt** | Tạm bỏ qua 3 câu |
| 58 | 1280px: tiến độ sau tải lại: đủ 341 mục; Học vần: 10 đã soạn, 10 học được, 0 GV đã duyệt, 1 hoàn thành | **Đạt** | Tiếng Việt · Kỳ 1 · Học vần\|82\|10\|10\|0\|1 |
| 59 | 1280px: bảng 10 bài ở trang tiến độ ghi bài 4 "Đã học xong" | **Đạt** | Đã học xong 6/12/2026 |
| 60 | 1280px: GV bấm Kiểm tra tệp → báo đúng 12/266 âm thanh, 29/74 ảnh (đếm theo tệp thật trong gói) | **Đạt** | Âm thanh: 12/266 tệp đã có · Hình ảnh: 29/74 tệp đã có |
| 61 | 1280px: không lỗi JavaScript (bỏ qua báo 404 do chưa có tệp) | **Đạt** |  |
| 62 | 360px V7.1: mọi ô ảnh ở các bước Bài 1–3 hiện ảnh thật (không ô "Chưa có ảnh"), hiển thị không méo, không cắt (contain) | **Đạt** | 18 ô ảnh |
| 63 | 360px V7.1: ảnh cây đa và cá cờ hiện nhãn "Ảnh chờ GV xác nhận" | **Đạt** | cay-da:Ảnh chờ GV xác nhận, ca-co:Ảnh chờ GV xác nhận |
| 64 | 360px V7.1: Bài 2 – Đọc từ, chọn tranh đúng: chọn sai báo "Chưa đúng" + phát chua-dung.mp3, chọn đúng báo "Đúng rồi" + phát dung-roi.mp3, xong hiện lời khen | **Đạt** | Đọc từ, chọn tranh đúngGiỏi lắm! Bạn đã chọn đúng ngay lần đầu 0/3 từ.Chơi lại |
| 65 | 360px V7.1: Bài 3 – Đọc từ, chọn tranh đúng: chọn sai báo "Chưa đúng" + phát chua-dung.mp3, chọn đúng báo "Đúng rồi" + phát dung-roi.mp3, xong hiện lời khen | **Đạt** | Đọc từ, chọn tranh đúngGiỏi lắm! Bạn đã chọn đúng ngay lần đầu 0/3 từ.Chơi lại |
| 66 | 360px V7.1: Bài 3 – Đọc câu, chọn tranh đúng: chọn sai báo "Chưa đúng" + phát chua-dung.mp3, chọn đúng báo "Đúng rồi" + phát dung-roi.mp3, xong hiện lời khen | **Đạt** | Đọc câu, chọn tranh đúngGiỏi lắm! Bạn đã chọn đúng ngay lần đầu 0/3 câu.Chơi lại |
| 67 | 360px V7.1: thanh "Đang phát" hiện lời đang đọc; nút Dừng dừng tiếng; Nghe lại phát lại từ đầu; bấm tiếng mới thì tiếng cũ dừng (không chồng) | **Đạt** | Đang phát: Đúng rồi! Giỏi lắm.DừngNghe lại× \| playing/pause\|Vừa nghe: Đúng rồi! Giỏi lắm.DừngNghe lại× \| chung/dung-roi.mp3:playing/pause,chung/dung-roi.mp3: |
| 68 | 360px V7.1: 3 tệp MP3 thật (dung-roi, chua-dung, gioi-lam) mở và phát được trong trình duyệt | **Đạt** | chung/chua-dung.mp3:playing/pause,chung/gioi-lam.mp3:playing |
| 69 | 360px V7.1: đủ 12 tệp MP3 thật phát đúng tệp, đúng thư mục, không dùng giọng máy | **Đạt** | 12/12 |
| 70 | 360px V7.1: Bài 1: bấm nút loa ở từng bước phát đúng 5 tệp lời hướng dẫn (bảng chữ, 29 chữ cái, nét chữ, dấu thanh, tên của tôi) | **Đạt** | hd-b01-bang-chu, hd-b01-29, hd-b01-net, hd-b01-dau, hd-b01-ten |
| 71 | 360px V7.1: nút "Nghe tên bài" của Bài 1 phát tệp bai-tv-k1-hv-b01.mp3 | **Đạt** | bai/bai-tv-k1-hv-b01.mp3:playing |
| 72 | 360px V7.1: không lỗi JavaScript | **Đạt** |  |
| 73 | 1280px V7.1: mọi ô ảnh ở các bước Bài 1–3 hiện ảnh thật (không ô "Chưa có ảnh"), hiển thị không méo, không cắt (contain) | **Đạt** | 18 ô ảnh |
| 74 | 1280px V7.1: ảnh cây đa và cá cờ hiện nhãn "Ảnh chờ GV xác nhận" | **Đạt** | cay-da:Ảnh chờ GV xác nhận, ca-co:Ảnh chờ GV xác nhận |
| 75 | 1280px V7.1: Bài 2 – Đọc từ, chọn tranh đúng: chọn sai báo "Chưa đúng" + phát chua-dung.mp3, chọn đúng báo "Đúng rồi" + phát dung-roi.mp3, xong hiện lời khen | **Đạt** | Đọc từ, chọn tranh đúngGiỏi lắm! Bạn đã chọn đúng ngay lần đầu 0/3 từ.Chơi lại |
| 76 | 1280px V7.1: Bài 3 – Đọc từ, chọn tranh đúng: chọn sai báo "Chưa đúng" + phát chua-dung.mp3, chọn đúng báo "Đúng rồi" + phát dung-roi.mp3, xong hiện lời khen | **Đạt** | Đọc từ, chọn tranh đúngGiỏi lắm! Bạn đã chọn đúng ngay lần đầu 0/3 từ.Chơi lại |
| 77 | 1280px V7.1: Bài 3 – Đọc câu, chọn tranh đúng: chọn sai báo "Chưa đúng" + phát chua-dung.mp3, chọn đúng báo "Đúng rồi" + phát dung-roi.mp3, xong hiện lời khen | **Đạt** | Đọc câu, chọn tranh đúngGiỏi lắm! Bạn đã chọn đúng ngay lần đầu 0/3 câu.Chơi lại |
| 78 | 1280px V7.1: thanh "Đang phát" hiện lời đang đọc; nút Dừng dừng tiếng; Nghe lại phát lại từ đầu; bấm tiếng mới thì tiếng cũ dừng (không chồng) | **Đạt** | Đang phát: Đúng rồi! Giỏi lắm.DừngNghe lại× \| playing/pause\|Vừa nghe: Đúng rồi! Giỏi lắm.DừngNghe lại× \| chung/dung-roi.mp3:playing/pause,chung/dung-roi.mp3: |
| 79 | 1280px V7.1: 3 tệp MP3 thật (dung-roi, chua-dung, gioi-lam) mở và phát được trong trình duyệt | **Đạt** | chung/chua-dung.mp3:playing/pause,chung/gioi-lam.mp3:playing |
| 80 | 1280px V7.1: đủ 12 tệp MP3 thật phát đúng tệp, đúng thư mục, không dùng giọng máy | **Đạt** | 12/12 |
| 81 | 1280px V7.1: Bài 1: bấm nút loa ở từng bước phát đúng 5 tệp lời hướng dẫn (bảng chữ, 29 chữ cái, nét chữ, dấu thanh, tên của tôi) | **Đạt** | hd-b01-bang-chu, hd-b01-29, hd-b01-net, hd-b01-dau, hd-b01-ten |
| 82 | 1280px V7.1: nút "Nghe tên bài" của Bài 1 phát tệp bai-tv-k1-hv-b01.mp3 | **Đạt** | bai/bai-tv-k1-hv-b01.mp3:playing |
| 83 | 1280px V7.1: không lỗi JavaScript | **Đạt** |  |
| 84 | Bản thử TV-K1-HV-B01: đi hết 7 bước; mọi nút nghe phát đúng tệp; ảnh hiện; tương tác đúng/sai đúng; hoàn thành | **Đạt** | 29 mã âm thanh đã bấm; thiếu âm 0; ảnh lỗi 0;  |
| 85 | Bản thử TV-K1-HV-B01: luyện tập 5 câu, báo đúng/chưa đúng ngay, đủ câu (không bỏ câu) | **Đạt** |  |
| 86 | Bản thử TV-K1-HV-B01: tự kiểm tra không báo đúng/sai hay phát âm khi chọn; nộp bài hiện 5/5, lưu kết quả | **Đạt** | 5/5; {"r":5,"n":5,"d":"14:42 6/12/26","bo":0} |
| 87 | Bản thử TV-K1-HV-B02: đi hết 9 bước; mọi nút nghe phát đúng tệp; ảnh hiện; tương tác đúng/sai đúng; hoàn thành | **Đạt** | 18 mã âm thanh đã bấm; thiếu âm 0; ảnh lỗi 0;  |
| 88 | Bản thử TV-K1-HV-B02: luyện tập 5 câu, báo đúng/chưa đúng ngay, đủ câu (không bỏ câu) | **Đạt** |  |
| 89 | Bản thử TV-K1-HV-B02: tự kiểm tra không báo đúng/sai hay phát âm khi chọn; nộp bài hiện 5/5, lưu kết quả | **Đạt** | 5/5; {"r":5,"n":5,"d":"14:43 6/12/26","bo":0} |
| 90 | Bản thử TV-K1-HV-B03: đi hết 9 bước; mọi nút nghe phát đúng tệp; ảnh hiện; tương tác đúng/sai đúng; hoàn thành | **Đạt** | 23 mã âm thanh đã bấm; thiếu âm 0; ảnh lỗi 0;  |
| 91 | Bản thử TV-K1-HV-B03: luyện tập 5 câu, báo đúng/chưa đúng ngay, đủ câu (không bỏ câu) | **Đạt** |  |
| 92 | Bản thử TV-K1-HV-B03: tự kiểm tra không báo đúng/sai hay phát âm khi chọn; nộp bài hiện 5/5, lưu kết quả | **Đạt** | 5/5; {"r":5,"n":5,"d":"14:43 6/12/26","bo":0} |
| 93 | Bản thử TV-K1-HV-B04: đi hết 9 bước; mọi nút nghe phát đúng tệp; ảnh hiện; tương tác đúng/sai đúng; hoàn thành | **Đạt** | 17 mã âm thanh đã bấm; thiếu âm 0; ảnh lỗi 0;  |
| 94 | Bản thử TV-K1-HV-B04: luyện tập 5 câu, báo đúng/chưa đúng ngay, đủ câu (không bỏ câu) | **Đạt** |  |
| 95 | Bản thử TV-K1-HV-B04: tự kiểm tra không báo đúng/sai hay phát âm khi chọn; nộp bài hiện 0/5, lưu kết quả | **Đạt** | 0/5; {"r":0,"n":5,"d":"14:44 6/12/26","bo":0} |
| 96 | Bản thử TV-K1-HV-B05: đi hết 9 bước; mọi nút nghe phát đúng tệp; ảnh hiện; tương tác đúng/sai đúng; hoàn thành | **Đạt** | 21 mã âm thanh đã bấm; thiếu âm 0; ảnh lỗi 0;  |
| 97 | Bản thử TV-K1-HV-B05: luyện tập 5 câu, báo đúng/chưa đúng ngay, đủ câu (không bỏ câu) | **Đạt** |  |
| 98 | Bản thử TV-K1-HV-B05: tự kiểm tra không báo đúng/sai hay phát âm khi chọn; nộp bài hiện 5/5, lưu kết quả | **Đạt** | 5/5; {"r":5,"n":5,"d":"14:44 6/12/26","bo":0} |
| 99 | Bản thử TV-K1-HV-B06: đi hết 9 bước; mọi nút nghe phát đúng tệp; ảnh hiện; tương tác đúng/sai đúng; hoàn thành | **Đạt** | 16 mã âm thanh đã bấm; thiếu âm 0; ảnh lỗi 0;  |
| 100 | Bản thử TV-K1-HV-B06: luyện tập 5 câu, báo đúng/chưa đúng ngay, đủ câu (không bỏ câu) | **Đạt** |  |
| 101 | Bản thử TV-K1-HV-B06: tự kiểm tra không báo đúng/sai hay phát âm khi chọn; nộp bài hiện 5/5, lưu kết quả | **Đạt** | 5/5; {"r":5,"n":5,"d":"14:45 6/12/26","bo":0} |
| 102 | Bản thử TV-K1-HV-B07: đi hết 7 bước; mọi nút nghe phát đúng tệp; ảnh hiện; tương tác đúng/sai đúng; hoàn thành | **Đạt** | 20 mã âm thanh đã bấm; thiếu âm 0; ảnh lỗi 0;  |
| 103 | Bản thử TV-K1-HV-B07: luyện tập 5 câu, báo đúng/chưa đúng ngay, đủ câu (không bỏ câu) | **Đạt** |  |
| 104 | Bản thử TV-K1-HV-B07: tự kiểm tra không báo đúng/sai hay phát âm khi chọn; nộp bài hiện 5/5, lưu kết quả | **Đạt** | 5/5; {"r":5,"n":5,"d":"14:45 6/12/26","bo":0} |
| 105 | Bản thử TV-K1-HV-B08: đi hết 9 bước; mọi nút nghe phát đúng tệp; ảnh hiện; tương tác đúng/sai đúng; hoàn thành | **Đạt** | 21 mã âm thanh đã bấm; thiếu âm 0; ảnh lỗi 0;  |
| 106 | Bản thử TV-K1-HV-B08: luyện tập 5 câu, báo đúng/chưa đúng ngay, đủ câu (không bỏ câu) | **Đạt** |  |
| 107 | Bản thử TV-K1-HV-B08: tự kiểm tra không báo đúng/sai hay phát âm khi chọn; nộp bài hiện 5/5, lưu kết quả | **Đạt** | 5/5; {"r":5,"n":5,"d":"14:46 6/12/26","bo":0} |
| 108 | Bản thử TV-K1-HV-B09: đi hết 9 bước; mọi nút nghe phát đúng tệp; ảnh hiện; tương tác đúng/sai đúng; hoàn thành | **Đạt** | 19 mã âm thanh đã bấm; thiếu âm 0; ảnh lỗi 0;  |
| 109 | Bản thử TV-K1-HV-B09: luyện tập 5 câu, báo đúng/chưa đúng ngay, đủ câu (không bỏ câu) | **Đạt** |  |
| 110 | Bản thử TV-K1-HV-B09: tự kiểm tra không báo đúng/sai hay phát âm khi chọn; nộp bài hiện 5/5, lưu kết quả | **Đạt** | 5/5; {"r":5,"n":5,"d":"14:46 6/12/26","bo":0} |
| 111 | Bản thử TV-K1-HV-B10: đi hết 9 bước; mọi nút nghe phát đúng tệp; ảnh hiện; tương tác đúng/sai đúng; hoàn thành | **Đạt** | 18 mã âm thanh đã bấm; thiếu âm 0; ảnh lỗi 0;  |
| 112 | Bản thử TV-K1-HV-B10: luyện tập 5 câu, báo đúng/chưa đúng ngay, đủ câu (không bỏ câu) | **Đạt** |  |
| 113 | Bản thử TV-K1-HV-B10: tự kiểm tra không báo đúng/sai hay phát âm khi chọn; nộp bài hiện 5/5, lưu kết quả | **Đạt** | 5/5; {"r":5,"n":5,"d":"14:47 6/12/26","bo":0} |
| 114 | Bản thử: không lỗi JavaScript, không tệp 404 khi đủ tệp | **Đạt** |  |
| 115 | Tiến độ: 10 bài V6 ghi "Đã học xong" và điểm tự kiểm tra gần nhất; lịch sử tự kiểm tra có tối đa 10 lần | **Đạt** | Bài 4. d, đ – dấu nặngTV-K1-HV-B04Đã học xong 6/12/20260/5 · Chưa đạtMở bài |
| 116 | Không lưu tên người học trong dữ liệu máy | **Đạt** |  |
| 117 | Thanh tiến độ Học vần tính 10/82 hoàn thành, 10/10 bài học được | **Đạt** | Tiếng Việt · Kỳ 1 · Học vầnCó học liệu 10/82 mục bài · Đã hoàn thành 10/10 bài có học liệuHọc tiếp |
| 118 | Thoát giữa bài, tải lại: hộp bài ghi "Học tiếp từ bước 3" và mở đúng bước 3 | **Đạt** | TV-K1-HV-B05 · Bài 5. e ê i · Bước 3/9: Đánh vần, đọc trơn |
| 119 | Nút Bước trước quay lại bước 2 | **Đạt** |  |
| 120 | Màn xong bài 9 → nút "Bài tiếp" mở hộp bài 10 | **Đạt** |  |
| 121 | Rời bài sang trang khác rồi quay lại: bài hiện lại đúng bước, không lỗi | **Đạt** | TV-K1-HV-B02 · Bài 2. a, b, c – dấu huyền, dấu sắc · Bước 1/9: Nghe – nói |
| 122 | Bàn phím: Enter mở bài, tiêu đề bước nhận tiêu điểm, Tab tới đáp án có viền tiêu điểm, Enter chọn được, thoát bài bằng bàn phím | **Đạt** | tiêu đề true, viền true, chọn opt w sm right |
| 123 | Tương phản chữ/nền màn bài V6, hộp bài, tự kiểm tra, tiến độ đạt WCAG AA (4,5:1; chữ lớn 3:1) | **Đạt** | hộp TV-K1-HV-B01 min 5.38; TV-K1-HV-B01 bước 1 min 5.98; hộp TV-K1-HV-B02 min 5.38; TV-K1-HV-B02 bước 2 min 5.98; hộp TV-K1-HV-B07 min 5.38; TV-K1-HV-B07 bước 4 |
| 124 | 360px (có tệp thử): mọi bước của 10 bài không tràn ngang | **Đạt** |  |
| 125 | 360px: nút bấm trong bài cao/rộng ≥ 40px (dễ chạm) | **Đạt** |  |
| 126 | 360px cảm ứng: vuốt ngón tay trên bảng ô li thì vẽ được nét | **Đạt** | điểm mực 1376 |
| 127 | Ngoại tuyến (localhost, máy thử): tải bài về máy, tắt mạng: mở được bài V6, ảnh và MP3 đã tải vẫn chạy | **Đạt** | Đã lưu 340 tệp âm thanh và hình ảnh vào máy. Đủ tất cả tệp.  \| bộ nhớ: banlangso-shell-v7-1-2,banlangso-media-v4 \| ảnh 7 \| phát playing,pause |
| 128 | Service worker: tệp MP3 không tồn tại trả 404 của máy chủ, không trả trang ứng dụng (index.html) | **Đạt** | 404 không phải trang ứng dụng |
| 129 | Service worker V7.1: bộ nhớ đệm banlangso-shell-v7-1-2 có đủ tệp JS của bài học | **Đạt** |  |
| 130 | Dữ liệu tiến độ V3–V5 (khóa banlangso-v3, chưa có v6kq) vẫn đọc được, mở bài V6 không lỗi | **Đạt** |  |
| 131 | Nâng cấp từ V5/V6: service worker V7.1 xóa bộ nhớ giao diện cũ, giữ bộ nhớ âm thanh/ảnh đã tải (media-v4) và bộ nhớ của trang khác | **Đạt** | banlangso-media-v4,banlangso-shell-v7-1-2,trang-khac |

## Chưa kiểm thử hoặc chờ duyệt
| Mục | Trạng thái | Ghi chú |
|---|---|---|
| Điện thoại Android thật, iPhone/Safari | **Chưa kiểm thử** | Đã giả lập 360 px có cảm ứng trong Chromium |
| GitHub Pages, học ngoại tuyến trên điện thoại | **Chưa kiểm thử** | Ngoại tuyến đã thử trên localhost |
| Nội dung lời đọc 12 MP3 | **Chờ GV nghe duyệt** | 5 lời hướng dẫn Bài 1 (hd-b01-…) là lời đọc mới V6, ghi "Chờ giáo viên duyệt" trong danh mục |
| Ảnh cây đa, cá cờ | **Chờ GV xác nhận** | Đang hiện nhãn trên ảnh |
| Nội dung chuyên môn 10 bài | **Chờ GV duyệt** | |
| Trình đọc màn hình (TalkBack, VoiceOver) | **Chưa kiểm thử** | Có nhãn aria, đã thử bàn phím |

## Chạy lại kiểm thử
```
python3 -m http.server 8781            # trong thư mục gói
kiem-thu/tao-ban-thu-v7.sh .           # tạo /tmp/v7fix, rồi:
cd /tmp/v7fix && python3 -m http.server 8782
PW=<đường dẫn playwright> SHOT=<thư mục ảnh> node kiem-thu/kiem-thu-v7.js
```
