# Bảng kiểm thử V8 – 08/12/2026

Máy kiểm thử: Chromium (Playwright), cửa sổ 360 px (điện thoại) và 1280 px (máy tính), chạy qua `localhost`.

## Tóm tắt
| Phần | Kết quả |
|---|---|
| Phần mới: Luyện phát âm (`kiem-thu/kiem-thu-v8.js`) | **41/41 Đạt** |
| Phần cũ V7.1 chạy lại trên V8 (`kiem-thu/kiem-thu-v7.js`) | **131/131 Đạt** |
| Nhận dạng giọng nói THẬT, giọng người thật | **Chưa kiểm thử** |
| Điện thoại thật (Android Chrome, iPhone Safari), GitHub Pages | **Chưa kiểm thử** |

**Lưu ý quan trọng:** máy kiểm thử không có micro và giọng người, nên phần phát âm được thử bằng **bộ nhận dạng GIẢ**
(trả về câu chữ định sẵn, ví dụ "bố đỡ đồ"). Kiểm thử này chứng minh phần chấm điểm, chỉ lỗi, giao diện và dự phòng chạy đúng;
**chưa** chứng minh máy nhận dạng đúng giọng học viên. Việc đó cần thử trên điện thoại thật.

Kịch bản V7.1 được sửa một chỗ: đọc tên bộ nhớ đệm từ `sw.js` thay vì ghi cứng `banlangso-shell-v7-1-2`.

## Phần mới: Luyện phát âm
| Mục | Kết quả | Ghi chú |
|---|---|---|
| Chấm điểm: «cọ» / máy nghe «cọ» (đọc đúng) → 100 điểm | Đạt | được 100, lỗi: không |
| Chấm điểm: «cọ» / máy nghe «co» (sai dấu thanh) → 75 điểm | Đạt | được 75, lỗi: thanh |
| Chấm điểm: «đa» / máy nghe «da» (sai âm đầu đ/d) → 70 điểm | Đạt | được 70, lỗi: dau |
| Chấm điểm: «lá» / máy nghe «ná» (lẫn l/n) → 70 điểm | Đạt | được 70, lỗi: dau |
| Chấm điểm: «da» / máy nghe «gia» (d/gi đọc giống nhau (giọng Bắc)) → 100 điểm | Đạt | được 100, lỗi: không |
| Chấm điểm: «ghế» / máy nghe «gế» (g/gh cùng âm) → 100 điểm | Đạt | được 100, lỗi: không |
| Chấm điểm: «Bố dỡ đồ.» / máy nghe «bố dỡ đồ» (câu đúng, bỏ dấu câu, không phân biệt hoa thường) → 100 điểm | Đạt | được 100, lỗi: không |
| Chấm điểm: «Cô Ba có bộ đồ đỏ.» / máy nghe «cô ba có bộ đồ» (thiếu 1 tiếng cuối) → 83 điểm | Đạt | được 83, lỗi: thieu |
| Chấm điểm: «cá» / máy nghe «» (không nghe thấy) → 0 điểm | Đạt | được 0, lỗi: thieu |
| Chấm điểm: chọn phương án khớp nhất trong các phương án máy đưa ra | Đạt |  |
| 360px: menu có mục Phát âm, mở được màn Luyện phát âm | Đạt |  |
| 360px: báo "Máy này chấm điểm được" khi trình duyệt có nhận dạng giọng nói | Đạt |  |
| 360px: có nút chọn bài (Bài 2–10, bài 1 không có tiếng/từ/câu) | Đạt | 9 bài |
| 360px: lần đầu bấm micro hiện lời giải thích quyền riêng tư và nút đồng ý | Đạt |  |
| 360px: chấm điểm câu "Bố dỡ đồ." khi máy nghe "bố đỡ đồ": 90 điểm, chỉ ra lỗi âm đầu ở tiếng «dỡ» | Đạt | 90/100 Rất tốt! Bạn đọc rõ ràng. Máy nghe được: «bố đỡ đồ» Tiếng «dỡ» (máy nghe ra «đỡ»): Âm đầu: cần đọc d, máy nghe giống đ.  |
| 360px: nhận dạng dùng tiếng Việt (vi-VN) | Đạt |  |
| 360px: tô màu từng tiếng (xanh đúng, vàng gần đúng) | Đạt | m-tot,m-kha,m-tot |
| 360px: lưu điểm cao nhất và ngày đồng ý trên máy (localStorage, không lưu giọng nói) | Đạt |  |
| 360px: không tràn ngang | Đạt |  |
| 360px: trang Tiến độ có mục Luyện phát âm | Đạt |  |
| 360px: không có lỗi JavaScript | Đạt |  |
| 1280px: menu có mục Phát âm, mở được màn Luyện phát âm | Đạt |  |
| 1280px: báo "Máy này chấm điểm được" khi trình duyệt có nhận dạng giọng nói | Đạt |  |
| 1280px: có nút chọn bài (Bài 2–10, bài 1 không có tiếng/từ/câu) | Đạt | 9 bài |
| 1280px: lần đầu bấm micro hiện lời giải thích quyền riêng tư và nút đồng ý | Đạt |  |
| 1280px: chấm điểm câu "Bố dỡ đồ." khi máy nghe "bố đỡ đồ": 90 điểm, chỉ ra lỗi âm đầu ở tiếng «dỡ» | Đạt | 90/100 Rất tốt! Bạn đọc rõ ràng. Máy nghe được: «bố đỡ đồ» Tiếng «dỡ» (máy nghe ra «đỡ»): Âm đầu: cần đọc d, máy nghe giống đ.  |
| 1280px: nhận dạng dùng tiếng Việt (vi-VN) | Đạt |  |
| 1280px: tô màu từng tiếng (xanh đúng, vàng gần đúng) | Đạt | m-tot,m-kha,m-tot |
| 1280px: lưu điểm cao nhất và ngày đồng ý trên máy (localStorage, không lưu giọng nói) | Đạt |  |
| 1280px: không tràn ngang | Đạt |  |
| 1280px: trang Tiến độ có mục Luyện phát âm | Đạt |  |
| 1280px: không có lỗi JavaScript | Đạt |  |
| Bài 4, bước Đánh vần: mỗi tiếng có nút "Đọc, chấm điểm" | Đạt | cọ,da,đa |
| Trong bài: đọc «cọ» thành «co» → 75 điểm, nhắc dấu nặng | Đạt | 75/100 Gần đúng rồi! Sửa thêm chỗ màu vàng nhé. Máy nghe được: «co» Tiếng «cọ» (máy nghe ra «co»): Thanh: cần dấu nặng (giọng xuống thấp, ng |
| Bài 4, bước Đọc từ: có nút micro cho từng mục | Đạt | cọ / dỗ / đỗ đỏ |
| Bài 4, bước Đọc câu: có nút micro cho từng mục | Đạt | Bố dỡ đồ. / Cô Ba có bộ đồ đỏ. |
| Trong bài: không có lỗi JavaScript | Đạt |  |
| Không có nhận dạng giọng nói (như Firefox): báo rõ, chuyển sang "Ghi âm giọng tôi" | Đạt |  |
| Lỗi "không nghe thấy": nhắc đọc to, gần micro | Đạt |  |
| Dịch vụ nhận dạng bị tắt (iPhone tắt Siri/Đọc chính tả): chuyển sang chế độ ghi âm, có hướng dẫn | Đạt |  |
| Service worker: bộ nhớ đệm banlangso-shell-v8-0 có js/phat-am-v8.js (mở được mục Phát âm khi mất mạng; chấm điểm vẫn cần mạng) | Đạt |  |

## Phần cũ V7.1 (chạy lại)
| Mục | Kết quả | Ghi chú |
|---|---|---|
| Dữ liệu: 341 mục bài V5 giữ nguyên mã, thứ tự, tên bài, chủ điểm, trang so với tệp gốc | Đạt | 341 mục |
| Dữ liệu: số mục theo môn/kỳ đúng (82+32, 35, 34, 30, 41, 38, 22, 27) | Đạt | tv1HV:82 tv1LTTH:32 tv2:35 tv3:34 toan1:30 toan2:41 toan3:38 tnxh2:22 tnxh3:27 |
| Dữ liệu V6: đúng 10 bài TV-K1-HV-B01…B10, mã có trong lộ trình 341 mục | Đạt | TV-K1-HV-B01,TV-K1-HV-B02,TV-K1-HV-B03,TV-K1-HV-B04,TV-K1-HV-B05,TV-K1-HV-B06,TV-K1-HV-B07,TV-K1-HV-B08,TV-K1-HV-B09,TV-K1-HV-B10 |
| Dữ liệu V6: tên bài trên lộ trình không bị đổi (lấy từ danh mục V5) | Đạt |  |
| Dữ liệu V6: mọi mã âm thanh, hình ảnh dùng trong 10 bài đều có trong danh mục | Đạt |  |
| Dữ liệu V6: mỗi bài có đủ hoạt động nghe–nói (tranh/nghe), đọc, viết, luyện tập, vận dụng | Đạt | 7,9,9,9,9,9,7,9,9,9 |
| Dữ liệu V6: thời lượng ước tính mỗi bài 5–15 phút | Đạt | 15,15,15,15,15,15,15,15,15,15 |
| Dữ liệu V6: mọi câu hỏi có đáp án nằm trong các lựa chọn, không trùng lựa chọn | Đạt | 50 câu |
| Dữ liệu V6: mỗi bài có ≥5 câu tự kiểm tra (để xét Đạt 4/5) | Đạt | 5,5,5,5,5,5,5,5,5,5 |
| Dữ liệu V6: lời đánh vần theo ý kiến duyệt (k "cờ", kh "khờ", l "lờ", gi "giờ") | Đạt | có đủ 4 mẫu |
| Dữ liệu V6: không có lời đọc "ca" cho chữ k, "giê"/"di" cho gi trong nhóm B | Đạt |  |
| Dữ liệu V6: không tự xác nhận đã duyệt (trạng thái ghi rõ chờ giáo viên duyệt) | Đạt | Dùng thử – chờ GV duyệt |
| Dữ liệu V6: âm thanh nhóm B (âm, tiếng, từ, câu, đánh vần) đánh dấu GV ghi âm/duyệt | Đạt | 188 mã nhóm B |
| 360px: 7 trang không tràn ngang | Đạt | trang-chu:360, lo-trinh:360, luyen-tap:360, tien-do:360, danh-cho-gv:360, gioi-thieu:360, tro-giup:360 |
| 360px: lộ trình 9 tổ hợp môn/kỳ/phần không tràn ngang, đủ số nút bài (tổng 341) | Đạt | 82+32+35+34+30+41+38+22+27 |
| 360px: Tự nhiên và Xã hội chỉ có Kỳ 2, Kỳ 3 | Đạt | Kỳ 2,Kỳ 3 |
| 360px: 10 bài đầu Học vần có nhãn "Dùng thử", bài 11 trở đi vẫn "Đang phát triển" | Đạt | 10/10 |
| 360px: bấm bài 11 (Đang phát triển) chỉ hiện thông tin, không mở bài giả | Đạt | ×TV-K1-HV-B11 · ĐANG PHÁT TRIỂNBài 11. u ư   Bài này chưa có |
| 360px: hộp bài V6 ghi "Dùng thử – chờ GV duyệt", có Học bài, Luyện tập, Tự kiểm tra | Đạt |  |
| 360px: bài 4 trong gói: đi hết 9 bước, không bước nào tràn ngang | Đạt |  |
| 360px: thiếu tệp thì nút nghe ghi "chưa có âm thanh", ảnh thiếu ghi "Chưa có ảnh" (không ảnh vỡ) | Đạt | 29 nút, 6 ô ảnh |
| 360px: bước tập viết ghi rõ "Mẫu tạm – Chờ giáo viên duyệt" | Đạt |  |
| 360px: âm thanh nhóm B chưa có tệp: không đọc máy, báo "Chưa có tệp ghi âm của giáo viên" | Đạt | Chưa có tệp ghi âm của giáo viên cho mục này. Nhờ giáo viên hoặc người hỗ trợ đọc mẫu. |
| 360px: bấm Hoàn thành → "Bạn đã học xong bài", có nút Bài tiếp: Bài 5 | Đạt |  |
| 360px: luyện tập khi thiếu tệp: chỉ dùng câu không cần âm thanh/ảnh, báo "Tạm bỏ qua N câu" | Đạt | Tạm bỏ qua 3 câu |
| 360px: tiến độ sau tải lại: đủ 341 mục; Học vần: 10 đã soạn, 10 học được, 0 GV đã duyệt, 1 hoàn thành | Đạt | Tiếng Việt · Kỳ 1 · Học vần/82/10/10/0/1 |
| 360px: bảng 10 bài ở trang tiến độ ghi bài 4 "Đã học xong" | Đạt | Đã học xong 6/12/2026 |
| 360px: GV bấm Kiểm tra tệp → báo đúng 12/266 âm thanh, 29/74 ảnh (đếm theo tệp thật trong gói) | Đạt | Âm thanh: 12/266 tệp đã có · Hình ảnh: 29/74 tệp đã có |
| 360px: không lỗi JavaScript (bỏ qua báo 404 do chưa có tệp) | Đạt |  |
| 768px: 7 trang không tràn ngang | Đạt | trang-chu:768, lo-trinh:768, luyen-tap:768, tien-do:768, danh-cho-gv:768, gioi-thieu:768, tro-giup:768 |
| 768px: lộ trình 9 tổ hợp môn/kỳ/phần không tràn ngang, đủ số nút bài (tổng 341) | Đạt | 82+32+35+34+30+41+38+22+27 |
| 768px: Tự nhiên và Xã hội chỉ có Kỳ 2, Kỳ 3 | Đạt | Kỳ 2,Kỳ 3 |
| 768px: 10 bài đầu Học vần có nhãn "Dùng thử", bài 11 trở đi vẫn "Đang phát triển" | Đạt | 10/10 |
| 768px: bấm bài 11 (Đang phát triển) chỉ hiện thông tin, không mở bài giả | Đạt | ×TV-K1-HV-B11 · ĐANG PHÁT TRIỂNBài 11. u ư   Bài này chưa có |
| 768px: hộp bài V6 ghi "Dùng thử – chờ GV duyệt", có Học bài, Luyện tập, Tự kiểm tra | Đạt |  |
| 768px: bài 4 trong gói: đi hết 9 bước, không bước nào tràn ngang | Đạt |  |
| 768px: thiếu tệp thì nút nghe ghi "chưa có âm thanh", ảnh thiếu ghi "Chưa có ảnh" (không ảnh vỡ) | Đạt | 29 nút, 6 ô ảnh |
| 768px: bước tập viết ghi rõ "Mẫu tạm – Chờ giáo viên duyệt" | Đạt |  |
| 768px: âm thanh nhóm B chưa có tệp: không đọc máy, báo "Chưa có tệp ghi âm của giáo viên" | Đạt | Chưa có tệp ghi âm của giáo viên cho mục này. Nhờ giáo viên hoặc người hỗ trợ đọc mẫu. |
| 768px: bấm Hoàn thành → "Bạn đã học xong bài", có nút Bài tiếp: Bài 5 | Đạt |  |
| 768px: luyện tập khi thiếu tệp: chỉ dùng câu không cần âm thanh/ảnh, báo "Tạm bỏ qua N câu" | Đạt | Tạm bỏ qua 3 câu |
| 768px: tiến độ sau tải lại: đủ 341 mục; Học vần: 10 đã soạn, 10 học được, 0 GV đã duyệt, 1 hoàn thành | Đạt | Tiếng Việt · Kỳ 1 · Học vần/82/10/10/0/1 |
| 768px: bảng 10 bài ở trang tiến độ ghi bài 4 "Đã học xong" | Đạt | Đã học xong 6/12/2026 |
| 768px: GV bấm Kiểm tra tệp → báo đúng 12/266 âm thanh, 29/74 ảnh (đếm theo tệp thật trong gói) | Đạt | Âm thanh: 12/266 tệp đã có · Hình ảnh: 29/74 tệp đã có |
| 768px: không lỗi JavaScript (bỏ qua báo 404 do chưa có tệp) | Đạt |  |
| 1280px: 7 trang không tràn ngang | Đạt | trang-chu:1280, lo-trinh:1280, luyen-tap:1280, tien-do:1280, danh-cho-gv:1280, gioi-thieu:1280, tro-giup:1280 |
| 1280px: lộ trình 9 tổ hợp môn/kỳ/phần không tràn ngang, đủ số nút bài (tổng 341) | Đạt | 82+32+35+34+30+41+38+22+27 |
| 1280px: Tự nhiên và Xã hội chỉ có Kỳ 2, Kỳ 3 | Đạt | Kỳ 2,Kỳ 3 |
| 1280px: 10 bài đầu Học vần có nhãn "Dùng thử", bài 11 trở đi vẫn "Đang phát triển" | Đạt | 10/10 |
| 1280px: bấm bài 11 (Đang phát triển) chỉ hiện thông tin, không mở bài giả | Đạt | ×TV-K1-HV-B11 · ĐANG PHÁT TRIỂNBài 11. u ư   Bài này chưa có |
| 1280px: hộp bài V6 ghi "Dùng thử – chờ GV duyệt", có Học bài, Luyện tập, Tự kiểm tra | Đạt |  |
| 1280px: bài 4 trong gói: đi hết 9 bước, không bước nào tràn ngang | Đạt |  |
| 1280px: thiếu tệp thì nút nghe ghi "chưa có âm thanh", ảnh thiếu ghi "Chưa có ảnh" (không ảnh vỡ) | Đạt | 29 nút, 6 ô ảnh |
| 1280px: bước tập viết ghi rõ "Mẫu tạm – Chờ giáo viên duyệt" | Đạt |  |
| 1280px: âm thanh nhóm B chưa có tệp: không đọc máy, báo "Chưa có tệp ghi âm của giáo viên" | Đạt | Chưa có tệp ghi âm của giáo viên cho mục này. Nhờ giáo viên hoặc người hỗ trợ đọc mẫu. |
| 1280px: bấm Hoàn thành → "Bạn đã học xong bài", có nút Bài tiếp: Bài 5 | Đạt |  |
| 1280px: luyện tập khi thiếu tệp: chỉ dùng câu không cần âm thanh/ảnh, báo "Tạm bỏ qua N câu" | Đạt | Tạm bỏ qua 3 câu |
| 1280px: tiến độ sau tải lại: đủ 341 mục; Học vần: 10 đã soạn, 10 học được, 0 GV đã duyệt, 1 hoàn thành | Đạt | Tiếng Việt · Kỳ 1 · Học vần/82/10/10/0/1 |
| 1280px: bảng 10 bài ở trang tiến độ ghi bài 4 "Đã học xong" | Đạt | Đã học xong 6/12/2026 |
| 1280px: GV bấm Kiểm tra tệp → báo đúng 12/266 âm thanh, 29/74 ảnh (đếm theo tệp thật trong gói) | Đạt | Âm thanh: 12/266 tệp đã có · Hình ảnh: 29/74 tệp đã có |
| 1280px: không lỗi JavaScript (bỏ qua báo 404 do chưa có tệp) | Đạt |  |
| 360px V7.1: mọi ô ảnh ở các bước Bài 1–3 hiện ảnh thật (không ô "Chưa có ảnh"), hiển thị không méo, không cắt (contain) | Đạt | 18 ô ảnh |
| 360px V7.1: ảnh cây đa và cá cờ hiện nhãn "Ảnh chờ GV xác nhận" | Đạt | cay-da:Ảnh chờ GV xác nhận, ca-co:Ảnh chờ GV xác nhận |
| 360px V7.1: Bài 2 – Đọc từ, chọn tranh đúng: chọn sai báo "Chưa đúng" + phát chua-dung.mp3, chọn đúng báo "Đúng rồi" + phát dung-roi.mp3, xong hiện lời khen | Đạt | Đọc từ, chọn tranh đúngGiỏi lắm! Bạn đã chọn đúng ngay lần đầu 0/3 từ.Chơi lại |
| 360px V7.1: Bài 3 – Đọc từ, chọn tranh đúng: chọn sai báo "Chưa đúng" + phát chua-dung.mp3, chọn đúng báo "Đúng rồi" + phát dung-roi.mp3, xong hiện lời khen | Đạt | Đọc từ, chọn tranh đúngGiỏi lắm! Bạn đã chọn đúng ngay lần đầu 0/3 từ.Chơi lại |
| 360px V7.1: Bài 3 – Đọc câu, chọn tranh đúng: chọn sai báo "Chưa đúng" + phát chua-dung.mp3, chọn đúng báo "Đúng rồi" + phát dung-roi.mp3, xong hiện lời khen | Đạt | Đọc câu, chọn tranh đúngGiỏi lắm! Bạn đã chọn đúng ngay lần đầu 0/3 câu.Chơi lại |
| 360px V7.1: thanh "Đang phát" hiện lời đang đọc; nút Dừng dừng tiếng; Nghe lại phát lại từ đầu; bấm tiếng mới thì tiếng cũ dừng (không chồng) | Đạt | Đang phát: Đúng rồi! Giỏi lắm.DừngNghe lại× / playing/pause/Vừa nghe: Đúng rồi! Giỏi lắm.DừngNghe lại× / chung/dung-roi.mp3:playing/pause,chung/dung-roi.mp3:playing / chung/chua-dung.mp3:playing/pause,chung/gioi-lam.mp3: |
| 360px V7.1: 3 tệp MP3 thật (dung-roi, chua-dung, gioi-lam) mở và phát được trong trình duyệt | Đạt | chung/chua-dung.mp3:playing/pause,chung/gioi-lam.mp3:playing |
| 360px V7.1: đủ 12 tệp MP3 thật phát đúng tệp, đúng thư mục, không dùng giọng máy | Đạt | 12/12 |
| 360px V7.1: Bài 1: bấm nút loa ở từng bước phát đúng 5 tệp lời hướng dẫn (bảng chữ, 29 chữ cái, nét chữ, dấu thanh, tên của tôi) | Đạt | hd-b01-bang-chu, hd-b01-29, hd-b01-net, hd-b01-dau, hd-b01-ten |
| 360px V7.1: nút "Nghe tên bài" của Bài 1 phát tệp bai-tv-k1-hv-b01.mp3 | Đạt | bai/bai-tv-k1-hv-b01.mp3:playing |
| 360px V7.1: không lỗi JavaScript | Đạt |  |
| 1280px V7.1: mọi ô ảnh ở các bước Bài 1–3 hiện ảnh thật (không ô "Chưa có ảnh"), hiển thị không méo, không cắt (contain) | Đạt | 18 ô ảnh |
| 1280px V7.1: ảnh cây đa và cá cờ hiện nhãn "Ảnh chờ GV xác nhận" | Đạt | cay-da:Ảnh chờ GV xác nhận, ca-co:Ảnh chờ GV xác nhận |
| 1280px V7.1: Bài 2 – Đọc từ, chọn tranh đúng: chọn sai báo "Chưa đúng" + phát chua-dung.mp3, chọn đúng báo "Đúng rồi" + phát dung-roi.mp3, xong hiện lời khen | Đạt | Đọc từ, chọn tranh đúngGiỏi lắm! Bạn đã chọn đúng ngay lần đầu 0/3 từ.Chơi lại |
| 1280px V7.1: Bài 3 – Đọc từ, chọn tranh đúng: chọn sai báo "Chưa đúng" + phát chua-dung.mp3, chọn đúng báo "Đúng rồi" + phát dung-roi.mp3, xong hiện lời khen | Đạt | Đọc từ, chọn tranh đúngGiỏi lắm! Bạn đã chọn đúng ngay lần đầu 0/3 từ.Chơi lại |
| 1280px V7.1: Bài 3 – Đọc câu, chọn tranh đúng: chọn sai báo "Chưa đúng" + phát chua-dung.mp3, chọn đúng báo "Đúng rồi" + phát dung-roi.mp3, xong hiện lời khen | Đạt | Đọc câu, chọn tranh đúngGiỏi lắm! Bạn đã chọn đúng ngay lần đầu 0/3 câu.Chơi lại |
| 1280px V7.1: thanh "Đang phát" hiện lời đang đọc; nút Dừng dừng tiếng; Nghe lại phát lại từ đầu; bấm tiếng mới thì tiếng cũ dừng (không chồng) | Đạt | Đang phát: Đúng rồi! Giỏi lắm.DừngNghe lại× / playing/pause/Vừa nghe: Đúng rồi! Giỏi lắm.DừngNghe lại× / chung/dung-roi.mp3:playing/pause,chung/dung-roi.mp3:playing / chung/chua-dung.mp3:playing/pause,chung/gioi-lam.mp3: |
| 1280px V7.1: 3 tệp MP3 thật (dung-roi, chua-dung, gioi-lam) mở và phát được trong trình duyệt | Đạt | chung/chua-dung.mp3:playing/pause,chung/gioi-lam.mp3:playing |
| 1280px V7.1: đủ 12 tệp MP3 thật phát đúng tệp, đúng thư mục, không dùng giọng máy | Đạt | 12/12 |
| 1280px V7.1: Bài 1: bấm nút loa ở từng bước phát đúng 5 tệp lời hướng dẫn (bảng chữ, 29 chữ cái, nét chữ, dấu thanh, tên của tôi) | Đạt | hd-b01-bang-chu, hd-b01-29, hd-b01-net, hd-b01-dau, hd-b01-ten |
| 1280px V7.1: nút "Nghe tên bài" của Bài 1 phát tệp bai-tv-k1-hv-b01.mp3 | Đạt | bai/bai-tv-k1-hv-b01.mp3:playing |
| 1280px V7.1: không lỗi JavaScript | Đạt |  |
| Bản thử TV-K1-HV-B01: đi hết 7 bước; mọi nút nghe phát đúng tệp; ảnh hiện; tương tác đúng/sai đúng; hoàn thành | Đạt | 29 mã âm thanh đã bấm; thiếu âm 0; ảnh lỗi 0;  |
| Bản thử TV-K1-HV-B01: luyện tập 5 câu, báo đúng/chưa đúng ngay, đủ câu (không bỏ câu) | Đạt |  |
| Bản thử TV-K1-HV-B01: tự kiểm tra không báo đúng/sai hay phát âm khi chọn; nộp bài hiện 5/5, lưu kết quả | Đạt | 5/5; {"r":5,"n":5,"d":"14:42 6/12/26","bo":0} |
| Bản thử TV-K1-HV-B02: đi hết 9 bước; mọi nút nghe phát đúng tệp; ảnh hiện; tương tác đúng/sai đúng; hoàn thành | Đạt | 18 mã âm thanh đã bấm; thiếu âm 0; ảnh lỗi 0;  |
| Bản thử TV-K1-HV-B02: luyện tập 5 câu, báo đúng/chưa đúng ngay, đủ câu (không bỏ câu) | Đạt |  |
| Bản thử TV-K1-HV-B02: tự kiểm tra không báo đúng/sai hay phát âm khi chọn; nộp bài hiện 5/5, lưu kết quả | Đạt | 5/5; {"r":5,"n":5,"d":"14:43 6/12/26","bo":0} |
| Bản thử TV-K1-HV-B03: đi hết 9 bước; mọi nút nghe phát đúng tệp; ảnh hiện; tương tác đúng/sai đúng; hoàn thành | Đạt | 23 mã âm thanh đã bấm; thiếu âm 0; ảnh lỗi 0;  |
| Bản thử TV-K1-HV-B03: luyện tập 5 câu, báo đúng/chưa đúng ngay, đủ câu (không bỏ câu) | Đạt |  |
| Bản thử TV-K1-HV-B03: tự kiểm tra không báo đúng/sai hay phát âm khi chọn; nộp bài hiện 5/5, lưu kết quả | Đạt | 5/5; {"r":5,"n":5,"d":"14:43 6/12/26","bo":0} |
| Bản thử TV-K1-HV-B04: đi hết 9 bước; mọi nút nghe phát đúng tệp; ảnh hiện; tương tác đúng/sai đúng; hoàn thành | Đạt | 17 mã âm thanh đã bấm; thiếu âm 0; ảnh lỗi 0;  |
| Bản thử TV-K1-HV-B04: luyện tập 5 câu, báo đúng/chưa đúng ngay, đủ câu (không bỏ câu) | Đạt |  |
| Bản thử TV-K1-HV-B04: tự kiểm tra không báo đúng/sai hay phát âm khi chọn; nộp bài hiện 0/5, lưu kết quả | Đạt | 0/5; {"r":0,"n":5,"d":"14:44 6/12/26","bo":0} |
| Bản thử TV-K1-HV-B05: đi hết 9 bước; mọi nút nghe phát đúng tệp; ảnh hiện; tương tác đúng/sai đúng; hoàn thành | Đạt | 21 mã âm thanh đã bấm; thiếu âm 0; ảnh lỗi 0;  |
| Bản thử TV-K1-HV-B05: luyện tập 5 câu, báo đúng/chưa đúng ngay, đủ câu (không bỏ câu) | Đạt |  |
| Bản thử TV-K1-HV-B05: tự kiểm tra không báo đúng/sai hay phát âm khi chọn; nộp bài hiện 5/5, lưu kết quả | Đạt | 5/5; {"r":5,"n":5,"d":"14:44 6/12/26","bo":0} |
| Bản thử TV-K1-HV-B06: đi hết 9 bước; mọi nút nghe phát đúng tệp; ảnh hiện; tương tác đúng/sai đúng; hoàn thành | Đạt | 16 mã âm thanh đã bấm; thiếu âm 0; ảnh lỗi 0;  |
| Bản thử TV-K1-HV-B06: luyện tập 5 câu, báo đúng/chưa đúng ngay, đủ câu (không bỏ câu) | Đạt |  |
| Bản thử TV-K1-HV-B06: tự kiểm tra không báo đúng/sai hay phát âm khi chọn; nộp bài hiện 5/5, lưu kết quả | Đạt | 5/5; {"r":5,"n":5,"d":"14:45 6/12/26","bo":0} |
| Bản thử TV-K1-HV-B07: đi hết 7 bước; mọi nút nghe phát đúng tệp; ảnh hiện; tương tác đúng/sai đúng; hoàn thành | Đạt | 20 mã âm thanh đã bấm; thiếu âm 0; ảnh lỗi 0;  |
| Bản thử TV-K1-HV-B07: luyện tập 5 câu, báo đúng/chưa đúng ngay, đủ câu (không bỏ câu) | Đạt |  |
| Bản thử TV-K1-HV-B07: tự kiểm tra không báo đúng/sai hay phát âm khi chọn; nộp bài hiện 5/5, lưu kết quả | Đạt | 5/5; {"r":5,"n":5,"d":"14:45 6/12/26","bo":0} |
| Bản thử TV-K1-HV-B08: đi hết 9 bước; mọi nút nghe phát đúng tệp; ảnh hiện; tương tác đúng/sai đúng; hoàn thành | Đạt | 21 mã âm thanh đã bấm; thiếu âm 0; ảnh lỗi 0;  |
| Bản thử TV-K1-HV-B08: luyện tập 5 câu, báo đúng/chưa đúng ngay, đủ câu (không bỏ câu) | Đạt |  |
| Bản thử TV-K1-HV-B08: tự kiểm tra không báo đúng/sai hay phát âm khi chọn; nộp bài hiện 5/5, lưu kết quả | Đạt | 5/5; {"r":5,"n":5,"d":"14:46 6/12/26","bo":0} |
| Bản thử TV-K1-HV-B09: đi hết 9 bước; mọi nút nghe phát đúng tệp; ảnh hiện; tương tác đúng/sai đúng; hoàn thành | Đạt | 19 mã âm thanh đã bấm; thiếu âm 0; ảnh lỗi 0;  |
| Bản thử TV-K1-HV-B09: luyện tập 5 câu, báo đúng/chưa đúng ngay, đủ câu (không bỏ câu) | Đạt |  |
| Bản thử TV-K1-HV-B09: tự kiểm tra không báo đúng/sai hay phát âm khi chọn; nộp bài hiện 5/5, lưu kết quả | Đạt | 5/5; {"r":5,"n":5,"d":"14:46 6/12/26","bo":0} |
| Bản thử TV-K1-HV-B10: đi hết 9 bước; mọi nút nghe phát đúng tệp; ảnh hiện; tương tác đúng/sai đúng; hoàn thành | Đạt | 18 mã âm thanh đã bấm; thiếu âm 0; ảnh lỗi 0;  |
| Bản thử TV-K1-HV-B10: luyện tập 5 câu, báo đúng/chưa đúng ngay, đủ câu (không bỏ câu) | Đạt |  |
| Bản thử TV-K1-HV-B10: tự kiểm tra không báo đúng/sai hay phát âm khi chọn; nộp bài hiện 5/5, lưu kết quả | Đạt | 5/5; {"r":5,"n":5,"d":"14:47 6/12/26","bo":0} |
| Bản thử: không lỗi JavaScript, không tệp 404 khi đủ tệp | Đạt |  |
| Tiến độ: 10 bài V6 ghi "Đã học xong" và điểm tự kiểm tra gần nhất; lịch sử tự kiểm tra có tối đa 10 lần | Đạt | Bài 4. d, đ – dấu nặngTV-K1-HV-B04Đã học xong 6/12/20260/5 · Chưa đạtMở bài |
| Không lưu tên người học trong dữ liệu máy | Đạt |  |
| Thanh tiến độ Học vần tính 10/82 hoàn thành, 10/10 bài học được | Đạt | Tiếng Việt · Kỳ 1 · Học vầnCó học liệu 10/82 mục bài · Đã hoàn thành 10/10 bài có học liệuHọc tiếp |
| Thoát giữa bài, tải lại: hộp bài ghi "Học tiếp từ bước 3" và mở đúng bước 3 | Đạt | TV-K1-HV-B05 · Bài 5. e ê i · Bước 3/9: Đánh vần, đọc trơn |
| Nút Bước trước quay lại bước 2 | Đạt |  |
| Màn xong bài 9 → nút "Bài tiếp" mở hộp bài 10 | Đạt |  |
| Rời bài sang trang khác rồi quay lại: bài hiện lại đúng bước, không lỗi | Đạt | TV-K1-HV-B02 · Bài 2. a, b, c – dấu huyền, dấu sắc · Bước 1/9: Nghe – nói |
| Bàn phím: Enter mở bài, tiêu đề bước nhận tiêu điểm, Tab tới đáp án có viền tiêu điểm, Enter chọn được, thoát bài bằng bàn phím | Đạt | tiêu đề true, viền true, chọn opt w sm right |
| Tương phản chữ/nền màn bài V6, hộp bài, tự kiểm tra, tiến độ đạt WCAG AA (4,5:1; chữ lớn 3:1) | Đạt | hộp TV-K1-HV-B01 min 5.38; TV-K1-HV-B01 bước 1 min 5.98; hộp TV-K1-HV-B02 min 5.38; TV-K1-HV-B02 bước 2 min 5.98; hộp TV-K1-HV-B07 min 5.38; TV-K1-HV-B07 bước 4 min 5.98; hộp TV-K1-HV-B10 min 5.38; TV-K1-HV-B10 bước 5 mi |
| 360px (có tệp thử): mọi bước của 10 bài không tràn ngang | Đạt |  |
| 360px: nút bấm trong bài cao/rộng ≥ 40px (dễ chạm) | Đạt |  |
| 360px cảm ứng: vuốt ngón tay trên bảng ô li thì vẽ được nét | Đạt | điểm mực 1376 |
| Ngoại tuyến (localhost, máy thử): tải bài về máy, tắt mạng: mở được bài V6, ảnh và MP3 đã tải vẫn chạy | Đạt | Đã lưu 340 tệp âm thanh và hình ảnh vào máy. Đủ tất cả tệp.  / bộ nhớ: banlangso-shell-v7-1-2,banlangso-media-v4 / ảnh 7 / phát playing,pause |
| Service worker: tệp MP3 không tồn tại trả 404 của máy chủ, không trả trang ứng dụng (index.html) | Đạt | 404 không phải trang ứng dụng |
| Service worker V7.1: bộ nhớ đệm banlangso-shell-v7-1-2 có đủ tệp JS của bài học | Đạt |  |
| Dữ liệu tiến độ V3–V5 (khóa banlangso-v3, chưa có v6kq) vẫn đọc được, mở bài V6 không lỗi | Đạt |  |
| Nâng cấp từ V5/V6: service worker V7.1 xóa bộ nhớ giao diện cũ, giữ bộ nhớ âm thanh/ảnh đã tải (media-v4) và bộ nhớ của trang khác | Đạt | banlangso-media-v4,banlangso-shell-v7-1-2,trang-khac |

## Ảnh chụp
`kiem-thu/anh-chup/v8-360-phat-am.webp`, `v8-1280-phat-am.webp`, `v8-360-trong-bai.webp`, `v8-360-du-phong.webp`.

## Cần thử tiếp bằng tay
1. Android + Chrome qua GitHub Pages: cho phép micro, đọc "cọ", "đỗ đỏ", "Cô Ba có bộ đồ đỏ.", cố ý đọc sai dấu thanh, sai l/n.
2. iPhone + Safari: như trên; thử khi tắt Siri/Đọc chính tả (phải chuyển sang Ghi âm).
3. Thử chỗ ồn (chợ, sân), giọng người lớn tuổi, giọng Tày/Nùng nói tiếng Việt: ghi lại các trường hợp máy chấm sai.
4. Firefox: phải hiện "Máy này chưa chấm điểm được" và nút Ghi âm.
