# BẢN LÀNG SỐ – HỌC CHỮ MỖI NGÀY · Nguyên mẫu V7.1

Ứng dụng web hỗ trợ người lớn học chữ tại xã Tràng Định, tỉnh Lạng Sơn. Đây là **nguyên mẫu**. V6 giữ nguyên giao diện, ảnh, màu và lộ trình 341 mục bài của V5, và thêm **10 bài đầu Học vần, Tiếng Việt kỳ 1 (TV-K1-HV-B01 … B10)** ở trạng thái **"Dùng thử – chờ GV duyệt"**. Các bài còn lại vẫn "Đang phát triển". Hai bài MẪU-A, MẪU-B vẫn ở Khu thử nghiệm.

**V8** (08/12/2026) thêm Luyện phát âm có chấm điểm (`js/phat-am-v8.js`, xem `ghi-chu-cap-nhat-v8.md`). **V7.1** (06/12/2026) thêm 21 ảnh học liệu Bài 1–3, 12 tệp MP3 (lời phản hồi, lời hướng dẫn Bài 1, tên Bài 1), thanh "Đang phát" (Dừng, Nghe lại), trò đọc từ/câu chọn tranh, danh mục học liệu theo trạng thái (`tai-lieu/v7/`). Xem `tai-lieu/lich-su-cap-nhat/ghi-chu-cap-nhat-v7.md`.

## Cấu trúc thư mục

```
index.html              Trang duy nhất của ứng dụng (mọi màn hình)
css/style.css           Giao diện; khối cuối tệp là phần thêm cho bài học V6
js/lo-trinh.js          LỘ TRÌNH 341 MỤC BÀI (sinh tự động từ du-lieu/lo-trinh-v5.json, không sửa tay)
js/hoc-lieu-v6.js       HỌC LIỆU 10 BÀI ĐẦU (sinh tự động bằng cong-cu/tao_v6_duyet.py, không sửa tay)
js/hoc-lieu-v7.js       V7.1: danh sách ảnh đã có nhưng chờ GV xác nhận (hiện nhãn trên ảnh)
js/bai-hoc-v6.js        Trình học 10 bài: các bước học, đánh vần, tạo tiếng, ghép thẻ, bảng ô li, luyện tập, tự kiểm tra
js/data.js              Bài minh họa MẪU-A, MẪU-B, câu hỏi luyện tập chung, 6 chặng (lối tắt)
js/media.js             DANH MỤC TỆP giao diện: 44 mã âm thanh, 11 ảnh (V5)
js/app.js               Xử lý chung: điều hướng, lộ trình, tiến độ, phát MP3, trang GV
assets/images/          8 ảnh WebP (banner, Cô giáo, 6 thẻ chặng)
assets/images/hoc-lieu/ Ảnh học liệu 10 bài: đã có 20 ảnh Bài 1–3 (cùng cai-ca.webp ở assets/images/), còn thiếu 43
assets/audio/<nhóm>/    MP3 (chung, huong-dan, chu, am, dau, tieng, ghep, cau, bai); hiện có 12 tệp (xem tai-lieu/v7/DANH-MUC-AM-THANH-V7.csv)
manifest.webmanifest, sw.js   PWA và học khi mất mạng
tai-lieu/v7/            DANH MỤC TRẠNG THÁI V7.1: ảnh, âm thanh (Đã tích hợp / Chưa có học liệu / Chờ GV duyệt / Có lỗi) và 2 tệp CÒN THIẾU
tai-lieu/v6/            MA-TRAN-10-BAI.docx/.md (ma trận đã duyệt kèm ý kiến), DANH-MUC-AM-THANH-V6.csv,
                        DANH-MUC-HINH-ANH-V6.csv
tai-lieu/               HUONG-DAN-TAO-AM-THANH.md (V6), danh mục V4/V5 cũ, NGUON-TAI-NGUYEN.md,
                        lich-su-cap-nhat/ (ghi chú V3–V5, ma trận khung V5)
du-lieu/goc/            Tệp gốc người dùng gửi (Danh_muc_341_bai_V5.json…), không sửa
du-lieu/lo-trinh-v5.json      Dữ liệu lộ trình (UTF-8)
du-lieu/v6/             Bản JSON học liệu 10 bài (dự thảo, để đối chiếu; ứng dụng không đọc tệp này)
cong-cu/hoc_lieu_v6.py  NỘI DUNG 10 BÀI theo sách (chữ, tiếng, từ, câu, đánh vần, câu hỏi, trang GV/HV)
cong-cu/tao_danh_muc_v7.py  Lập lại danh mục trạng thái tai-lieu/v7/ theo tệp thật trong assets/
cong-cu/tao_v6_duyet.py Kiểm tra chính tả theo chữ đã học, sinh ma trận, 2 CSV và js/hoc-lieu-v6.js
kiem-thu/               kiem-thu-v7.js (Playwright), tao-ban-thu-v7.sh (bản sao có tệp thử), ket-qua-tu-dong.json
(Các bản V3–V6 không đưa lên kho này; xem tai-lieu/lich-su-cap-nhat/)
DOC-TRUOC.md, HUONG-DAN-SU-DUNG.md, CHUC-NANG.md, ghi-chu-cap-nhat-v8.md, bang-kiem-thu-v8.md
```
Mọi đường dẫn là **đường dẫn tương đối**, chạy được trong thư mục con của GitHub Pages.

## Mở thử trên máy tính

- Cách nhanh: nhấp đúp `index.html`. Mọi chức năng học chạy được, **trừ** PWA/offline (service worker không chạy với `file://`).
- Cách đầy đủ (có PWA): mở terminal trong thư mục này, chạy `npx http-server -p 8080` hoặc `python -m http.server 8080`, rồi vào `http://localhost:8080`.

## Đưa lên GitHub Pages

1. Tạo kho (repository) tên `Ban-Lang-So` trên github.com.
2. Tải toàn bộ nội dung thư mục này lên (index.html nằm ở gốc). Không tải hồ sơ cá nhân, phiếu khảo sát, ảnh học viên.
3. Settings → Pages → Deploy from a branch → `main` / `(root)` → Save.
4. Mở đường link được cấp (dạng `https://<tên-tài-khoản>.github.io/Ban-Lang-So/`), thử trên điện thoại, rồi tạo mã QR.

## Sửa danh mục 341 mục bài

1. Chỉ sửa tệp gốc `du-lieu/goc/Danh_muc_341_bai_V5.json` (giữ mã bài ổn định).
2. Chạy `python3 cong-cu/tao-du-lieu.py` để sinh lại `du-lieu/lo-trinh-v5.json`, `js/lo-trinh.js` và các CSV âm thanh/tài nguyên.
3. Chạy lại kiểm thử (`kiem-thu/kiem-thu-v6.js`).

## Sửa nội dung 10 bài đầu (V6)

1. Chỉ sửa `cong-cu/hoc_lieu_v6.py` (mỗi bài một khối B01…B10: chữ mới, tiếng mẫu kèm lời đánh vần, từ, câu, nội dung viết, câu hỏi, trang GV/HV).
2. Chạy `python3 cong-cu/tao_v6_duyet.py tai-lieu/v6 .` (sau đó chạy lại `cong-cu/tao_danh_muc_v7.py`) trong thư mục gốc. Công cụ:
   - kiểm tra mọi chữ hiện cho học viên chỉ dùng âm, vần, dấu **đã học** đến bài đó, đúng luật c/k, g/gh, ng/ngh; báo lỗi nếu sai;
   - sinh lại `tai-lieu/v6/MA-TRAN-10-BAI.(md|docx)`, 2 tệp CSV và `js/hoc-lieu-v6.js`.
3. Chạy lại kiểm thử (`kiem-thu/kiem-thu-v7.js`). Không cần sửa `js/app.js` hay `js/bai-hoc-v6.js`.

Khi GV đã duyệt chính thức một bài: báo lại để đổi trạng thái (hiện cả 10 bài là "dung-thu"). Ứng dụng **không tự ghi "đã duyệt"**.

## Thêm học liệu cho các bài khác

Bài 11 trở đi: lập ma trận theo `du-lieu/mau-ma-tran-bai.md`, đối chiếu sách, GV duyệt, rồi bổ sung vào `cong-cu/hoc_lieu_v6.py` theo đúng khuôn 10 bài đầu. Bài minh họa kiểu V5 (mảng `LESSONS` trong `js/data.js`, `trangThai: 'cho-gv-duyet'`/`'da-duyet'`) vẫn dùng được.

## Thêm tệp âm thanh MP3

1. Mở `tai-lieu/v6/DANH-MUC-AM-THANH-V6.csv` (600 dòng; 240 mã dùng trong 10 bài). Cách làm chi tiết: `tai-lieu/HUONG-DAN-TAO-AM-THANH.md`.
2. **Loại A** (lời dẫn): có thể tạo bằng Google AI Studio. **Loại B** (âm, tiếng, từ, câu, đánh vần): GV ghi âm hoặc nghe duyệt từng tệp.
3. Đặt tên **đúng mã**, đúng thư mục, ví dụ `assets/audio/ghep/dv-kee.mp3`. Không cần sửa mã nguồn.
4. Mở ứng dụng → **Dành cho GV** → **Kiểm tra tệp**.
5. Chạy `python3 cong-cu/tao_danh_muc_v7.py` để cập nhật danh mục trạng thái và danh sách còn thiếu trong `tai-lieu/v7/`.

Cách phát: mỗi nút loa gọi một mã, ứng dụng phát tệp MP3 tương ứng (dừng tiếng cũ trước khi phát tiếng mới). Thiếu tệp loại A: dùng giọng tiếng Việt của máy nếu có. Thiếu tệp loại B: **không đọc bằng giọng máy**, nút ghi "chưa có âm thanh". Không bao giờ dùng giọng nước ngoài.

## Thay ảnh

- Ảnh giao diện: đặt WebP vào `assets/images/` đúng tên trong `tai-lieu/DANH-MUC-HINH-ANH.md`.
- Ảnh học liệu 10 bài: làm theo `tai-lieu/v7/HINH-ANH-CON-THIEU-V7.csv` (còn 43 ảnh; cột "Mô tả để tạo ảnh" dùng được cho ChatGPT; cột "Thư mục" ghi nơi đặt, phần lớn là `assets/images/hoc-lieu/`).
- Ảnh nội dung còn chờ GV xác nhận: thêm mã ảnh vào `js/hoc-lieu-v7.js` để hiện nhãn "Ảnh chờ GV xác nhận"; GV xác nhận xong thì xóa dòng đó.
- Ảnh tự hiện. Thiếu ảnh thì ô ghi "Chưa có ảnh", không hiện ảnh vỡ. Câu hỏi cần ảnh sẽ tạm bỏ qua.
- Ảnh tạo bằng AI phải được kiểm duyệt văn hóa. Không dùng ảnh có chữ, số, tiền.

## Thay bài minh họa bằng bài chính thức

Chỉ sửa `js/data.js` (và `js/media.js` nếu thêm mã âm thanh), sau khi ma trận bài đã được GV duyệt:
- Mỗi bài có `id`, `loai` (`minh-hoa`/`chinh-thuc`), `trangThai` (`cho-gv-duyet`/`da-duyet`), `mon`, `ky`, `chang`, `title`, `mucTieu`, `steps`.
- Mỗi bước có `t`: `intro` (làm quen chữ), `listen` (nghe chọn), `build` (ghép tiếng), `write` (tập viết), `read` (đọc).
- Trường `audio`/`hd`: **mã âm thanh** (ví dụ `am-a`), khai báo trong `js/media.js`.
- Bảng `LETTERS` ghi tên chữ và âm: phải được GV kiểm chứng.

## Học khi mất mạng

- Chỉ chạy khi mở qua `https://` (GitHub Pages) hoặc `http://localhost`, không chạy khi nhấp đúp `index.html`.
- Lần đầu mở có mạng, ứng dụng lưu sẵn giao diện. Vào **Trợ giúp** → **Tải bài về máy** để lưu toàn bộ ảnh và MP3 đang có.
- Service worker chỉ xóa bộ nhớ của Bản Làng Số, không trả trang HTML thay cho tệp thiếu; thiếu một tệp không làm hỏng việc cài.

## Dữ liệu và an toàn

- Không đăng nhập, không API key, không thu tên, số điện thoại, ảnh hay dữ liệu cá nhân.
- Tiến độ lưu trong `localStorage` (khóa `banlangso-v3`, giữ nguyên từ V3 để không mất tiến độ; V6 thêm kết quả tự kiểm tra từng bài, không lưu tên) của trình duyệt trên máy đang dùng. Đổi máy, dùng chế độ ẩn danh hoặc xóa dữ liệu trình duyệt thì tiến độ mất.
- Không có quản lý học viên, giao bài từ xa, đồng bộ đám mây, AI chấm chữ/phát âm ở bản này.

## Khai báo nguồn và AI

- Nội dung 10 bài đầu: lấy từ Hướng dẫn GV Tiếng Việt kỳ 1 (tr.20–40) và Tài liệu học viên Tiếng Việt kỳ 1 (tr.7–26) của Bộ GDĐT; các chỗ chưa chắc chắn ghi "Chờ GV duyệt". Không đưa PDF lên website.
- Danh mục 341 mục bài: người dùng dự án lập từ mục lục 8 tài liệu hướng dẫn GV xóa mù chữ của Bộ GDĐT (căn cứ Thông tư 33/2021/TT-BGDĐT). Không đưa các tệp PDF lên website.
- **8 ảnh** trong `assets/images/` do người dùng dự án tạo bằng **ChatGPT** (06/12/2026) và cung cấp. Đây là ảnh minh họa AI, **không phải ảnh chụp thực địa**; trang phục, địa danh cần kiểm duyệt văn hóa; chữ cái và tiền xuất hiện trong ảnh **không** dùng làm căn cứ bài tập.
- Logo, biểu tượng, hình vẽ dự phòng, 14 hình nét chữ Bài 1 (SVG, vẽ tạm, chờ GV duyệt) do Claude vẽ bằng mã cho nguyên mẫu.
- Chưa có tệp âm thanh nào; không dùng giọng máy tổng hợp làm tệp MP3 (đã thử công cụ Piper, giọng đọc sai dấu thanh nên loại bỏ).
- Phông chữ Be Vietnam Pro (Google Fonts, giấy phép SIL Open Font License).
- Mã nguồn được viết với hỗ trợ của công cụ AI Claude (Anthropic); cần khai báo theo Điều 16 Thể lệ.
- Chi tiết: `tai-lieu/NGUON-TAI-NGUYEN.md`.


## Luyện phát âm (V8)
- Danh sách tiếng/từ/câu được lấy **tự động** từ các bước `danhvan`, `tu`, `cau` trong `js/hoc-lieu-v6.js`. Sửa bài ở đó là mục phát âm tự cập nhật; không cần sửa `js/phat-am-v8.js`.
- Muốn đổi cách chấm: sửa trọng số trong hàm `soTieng` (âm đầu .3, vần .45, thanh .25), ngưỡng xếp loại trong `xep` (85/60), các cặp không tính lỗi trong `CUNG_AM`, `DONG_AM_BAC`.
- Sau khi sửa, chạy `kiem-thu/kiem-thu-v8.js` (hướng dẫn ở đầu tệp) và đổi tên bộ nhớ đệm `SHELL` trong `sw.js` để máy học viên tải bản mới.
