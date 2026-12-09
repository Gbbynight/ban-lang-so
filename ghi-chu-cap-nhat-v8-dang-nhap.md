# Ghi chú cập nhật V8 – Đăng nhập và phân quyền 3 vai trò

**Ngày:** 08/12/2026 · **Dựa trên:** V8 Luyện phát âm (đã gộp; phần đăng nhập làm trên V7.1 rồi gộp vào V8).
Không tạo lại dự án, không xóa học liệu. Toàn bộ giao diện, lộ trình 341 mục bài, 10 bài dùng thử, ảnh, âm thanh, luyện phát âm giữ nguyên.

## Có gì mới
1. **Máy chủ** `may-chu/` (Node.js 22.13+, SQLite có sẵn, không thư viện ngoài): đăng nhập, phiên, phân quyền, lưu tài khoản, tiến độ, kết quả, bài nộp, trạng thái duyệt, nhật ký, cài đặt.
2. **Trang đăng nhập chung** `dang-nhap.html`, tự chuyển: Admin → `quan-tri.html`, Giáo viên → `giao-vien.html`, Học viên → `index.html`.
3. **Trang quản trị** (8 mục): Tổng quan, Tài khoản, Phân công, Bài nộp, Kết quả học tập, Nội dung bài học, Nhật ký, Cài đặt.
4. **Trang giáo viên**: Bài cần duyệt (lọc Chờ duyệt / Yêu cầu làm lại / Đã duyệt), nghe ghi âm, xem ảnh, nhận xét, **Duyệt bài**, **Yêu cầu làm lại**; Học viên của tôi (tiến độ, tự kiểm tra, điểm phát âm).
5. **Học viên**: mục mới **Nộp bài** (`#bai-nop`, thanh dưới điện thoại có số bài cần làm lại); thanh tài khoản góc trên (tên, Đổi mật khẩu, Đăng xuất); tiến độ (kể cả điểm phát âm) lưu theo tài khoản.

## Phân quyền thực sự ở máy chủ
- Mọi yêu cầu (trang, tệp học liệu, API) đều kiểm tra phiên. Chưa đăng nhập: trang → chuyển về đăng nhập; tệp, API → 401.
- `/api/qt/*` chỉ Admin; `/api/gv/*` chỉ Giáo viên; nộp bài chỉ Học viên. Sai vai trò → 403 và ghi nhật ký.
- Giáo viên chỉ đọc/duyệt bài của học viên **được phân công** (kiểm tra trong CSDL ở từng yêu cầu, cả khi mở tệp ghi âm/ảnh).
- Học viên chỉ thấy bài nộp, tiến độ của chính mình.
- Máy chủ chỉ phục vụ danh sách tệp cho phép (`css/`, `js/`, `assets/`, 4 trang HTML, manifest, sw.js); mã máy chủ, CSDL, tài liệu → 404.

## Mật khẩu
- Băm **scrypt** (N=16384, muối 16 byte riêng mỗi mật khẩu). Trong mã chỉ có chuỗi băm của 3 mật khẩu thử nghiệm.
- Quy tắc: ít nhất 8 ký tự, có chữ và số. Sai 5 lần → tạm khóa 10 phút.
- `CHE_DO=chinh-thuc`: buộc đổi mật khẩu thử nghiệm / mật khẩu tạm trước khi làm việc khác.

## Tiến độ và học khi mất mạng
- Ứng dụng vẫn lưu tiến độ trong trình duyệt (khóa cũ `banlangso-v3`) như V7.1 và gửi lên máy chủ sau mỗi thay đổi (1,5 giây).
- Lần đầu đăng nhập trên máy đã có tiến độ cũ: tiến độ đó **được giữ** và gửi lên tài khoản học viên (không mất dữ liệu cũ).
- Mất mạng: vẫn học được (service worker), có mạng lại thì tự gửi. Đăng xuất: xóa tiến độ khỏi máy dùng chung.

## Tệp thay đổi (để gộp với nhánh khác)
| Tệp | Thay đổi |
|---|---|
| `index.html` | Thêm `css/tai-khoan.css`; mục menu và tab **Nộp bài**; biểu tượng `i-nop`; khung `#v-bai-nop`; 3 thẻ `<script>` trước `app.js` (`api/khoi-dong.js`, `js/api.js`, `js/tai-khoan.js`); sửa vài câu “không đăng nhập / chỉ lưu trên máy” cho đúng thực tế |
| `js/app.js` | `save()` gọi `BLS_DONG_BO`; `hlState` tôn trọng bài Admin tạm ẩn (`BLS_AN`); thêm `bai-nop` vào `ROUTES`; sửa câu chữ trang Tiến độ, ô Dành cho GV, bảng chức năng |
| `sw.js` | Đổi tên bộ nhớ đệm `banlangso-shell-v8-dn-5`; lưu sẵn tệp mới; **không** lưu đệm `/api/` và trang quản trị/giáo viên/đăng nhập |
| Tệp mới | `may-chu/*`, `package.json`, `Dockerfile`, `.dockerignore`, `.gitignore`, `dang-nhap.html`, `quan-tri.html`, `giao-vien.html`, `js/api.js`, `js/tai-khoan.js`, `js/dang-nhap.js`, `js/quan-tri.js`, `js/giao-vien.js`, `css/tai-khoan.css`, `kiem-thu/kiem-thu-v8-dang-nhap.js`, `HUONG-DAN-TRIEN-KHAI.md` |
| Không đổi | Toàn bộ học liệu, `js/bai-hoc-v6.js`, `js/phat-am-v8.js`, `js/hoc-lieu-*.js`, `js/lo-trinh.js`, `css/style.css`, ảnh, âm thanh |

## Sửa lỗi 09/12/2026: báo “Đang học khi mất mạng” khi vẫn có mạng
- Nguyên nhân: thanh tài khoản hiện chữ “Đang học khi mất mạng” mỗi khi trang không lấy được phiên đăng nhập, kể cả khi máy có mạng nhưng trang được mở **không qua máy chủ của ứng dụng** (bấm đúp `index.html`, Live Server, GitHub Pages, `python -m http.server`) hoặc phiên vừa hết hạn.
- Sửa (`js/tai-khoan.js`): kiểm tra đúng lý do. Mất mạng thật thì giữ chữ “Đang học khi mất mạng”. Hết phiên thì chuyển về trang đăng nhập. Phải đổi mật khẩu thì chuyển sang trang đổi mật khẩu. Không có máy chủ thì hiện “Chưa chạy máy chủ: chưa đăng nhập”. Có mạng trở lại thì tự kiểm tra lại.
- `sw.js`: đổi tên bộ nhớ đệm sang `banlangso-shell-v8-dn-5` để máy đã cài bản cũ nhận tệp mới.

## Sửa 09/12/2026: giọng đọc có lúc đổi vùng miền
- Khi một tệp MP3 tải lỗi (kể cả lỗi mạng chập chờn), bản cũ đánh dấu tệp là "thiếu" và đọc bằng giọng máy của điện thoại cho đến hết buổi. Giọng máy tùy điện thoại, nhiều máy là giọng miền Nam. Bản mới tải lại tệp một lần trước khi dùng giọng máy (`js/app.js`, hàm `play`).
- Khi phải dùng giọng máy, thanh "Đang phát" ghi rõ "(giọng máy tạm thời, chưa có tệp ghi âm)" để giáo viên phân biệt với tệp ghi âm.
- `sw.js`: bộ nhớ đệm `banlangso-shell-v8-dn-5`.

## Bổ sung 09/12/2026: 10 bài đầu Toán kỳ 1 (TOAN-K1-B01 … B10)
- Soạn bám **Tài liệu hướng dẫn GV môn Toán – Kỳ 1**, tr.39–69 (Bài 1 Các số từ 1 đến 9 … Bài 10 Các số trong phạm vi 20). Mỗi bài theo đúng trình tự của tài liệu: khởi động, hình thành kiến thức, luyện tập (Bài 1, 2, 3…), vận dụng; cuối bài có luyện tập (biết đúng sai ngay) và tự kiểm tra 8 câu.
- Dùng đúng ví dụ của tài liệu: 6 dê, 3 vịt, 2 cây (Bài 1); hai đĩa 5 và 0 quả (Bài 2); ca, thìa, đĩa, bát so với 6 người (Bài 3); hạt ngô, que tính, nhím, gà con, thỏ (Bài 4); anh Lâm 6 + 4 con bò (Bài 5); 5 chú mèo bớt 1, chị Lan 10 − 3 con gà (Bài 6); anh Lâm 6 − 4 (Bài 7); phép tính hai dấu 3 + 2 − 1 (Bài 8); mặt đồng hồ, gạch hoa, khung ảnh, biển báo, ghép hình (Bài 9); 10 là 1 chục, “mười lăm” không đọc “mười năm” (Bài 10).
- **Chưa có tài liệu học viên Toán**: số đồ vật trong tranh là số minh họa; hình vẽ bằng máy (SVG), không dùng ảnh. Bài để trạng thái “Dùng thử – chờ GV duyệt”.
- Dạng bài: đếm, số còn thiếu, so sánh (> < =), chọn bên/chậu nhiều hơn ít hơn, tính, tính hai dấu, số trong ô trống, chọn phép tính cùng kết quả, tranh và phép tính, lớn nhất bé nhất, tên hình, chọn hình, đếm hình, tìm hình, chục và đơn vị; bảng cộng, bảng trừ có nút “Che kết quả”; bước vận dụng không chấm điểm.
- Âm thanh: 218 lời đọc mới (đọc số 10–20, phép tính, so sánh, tên hình, tên dấu, hướng dẫn, tình huống). Chưa có tệp thì đọc tạm bằng giọng máy. Gói thu âm: `tai-lieu/v7/GOI-THU-AM-TOAN-10-BAI.csv` (Đ586–Đ803, 15 lô); đã thêm vào `DANH-MUC-AM-THANH-V7.csv` và `AM-THANH-CON-THIEU-V7.csv`. Câu “nghe cô đọc số 15” trong tự kiểm tra Bài 10 chỉ hiện khi đã có tệp ghi âm `so-15.mp3`.
- Tệp: mới `js/hoc-lieu-toan.js`, `css/toan.css`; sửa `js/bai-hoc-v6.js` (vẽ đồ vật, hình, các dạng bài Toán), `js/app.js` (bảng tiến độ tách Tiếng Việt / Toán, bảng chức năng), `index.html` (nạp 2 tệp mới), `sw.js` (bộ nhớ đệm `banlangso-shell-v8-dn-7`).

## Bổ sung 09/12/2026: soạn và đăng bài ngay trên ứng dụng
- **Giáo viên** (trang giáo viên → mục *Soạn bài*): chọn một mục bài trong lộ trình chưa có học liệu, soạn các bước (chữ, ảnh minh họa) và 2–12 câu hỏi trắc nghiệm, xem trước, lưu nháp, **gửi Admin duyệt**, rút lại khi chưa duyệt, sửa khi bị trả lại. Giáo viên **không đăng được** và **không sửa được bài đã đăng** (giữ đúng yêu cầu giáo viên không sửa nội dung bài học).
- **Admin** (trang quản trị → mục *Soạn và đăng bài*): xem trước, **Đăng bài**, **Trả lại** (bắt buộc nhận xét), **Gỡ bài**, sửa, soạn bài. Đăng và gỡ phải bấm hai lần để xác nhận. Tổng quan có số bài soạn chờ duyệt.
- **Học viên**: bài đã đăng hiện ngay trong lộ trình, học bằng trình học có sẵn (các bước, luyện tập, tự kiểm tra, tiến độ). Lời đọc bằng giọng máy. Mất mạng: dùng bản đã nhận lần gần nhất.
- Phân quyền ở máy chủ (`may-chu/soan-bai.js`): học viên gọi API soạn bài → 403; giáo viên gọi API đăng → 403; không soạn đè 20 bài có học liệu sẵn; mỗi mục bài tối đa 1 bài đang đăng; mọi thao tác ghi Nhật ký.
- Dữ liệu: bảng mới `bai_soan` trong CSDL; ảnh ở `DU_LIEU/anh-bai-soan/`; `npm run sao-luu` đã sao lưu cả hai.
- Tệp: mới `may-chu/soan-bai.js`, `js/soan-bai.js`, `js/bai-dang.js`, `kiem-thu/kiem-thu-v8-soan-bai.js`, `HUONG-DAN-GIAO-VIEN.md`; sửa `may-chu/server.js`, `may-chu/csdl.js`, `may-chu/sao-luu.js`, `quan-tri.html`, `giao-vien.html`, `js/quan-tri.js`, `js/giao-vien.js`, `js/bai-hoc-v6.js`, `js/app.js`, `index.html`, `css/tai-khoan.css`, `css/toan.css`, `sw.js` (bộ nhớ đệm `banlangso-shell-v8-dn-8`).
- Kiểm thử: `kiem-thu/kiem-thu-v8-soan-bai.js` chạy cả luồng giáo viên soạn → Admin trả lại → sửa, gửi lại → Admin đăng → học viên học → Admin gỡ.

## Bổ sung 09/12/2026: học viên tự đăng ký (sign up)
- **Trang đăng nhập** có thêm nút **Đăng ký học viên** (chỉ hiện khi Admin đang cho phép). Học viên điền họ tên, tên đăng nhập, mật khẩu (nhập 2 lần), thôn/bản hoặc lớp (không bắt buộc). Có thể gửi thẳng đường link `…/dang-nhap.html?dang-ky=1` cho học viên để mở ngay biểu mẫu.
- Tài khoản tự đăng ký **luôn là Học viên** (gửi kèm vai trò khác cũng bị bỏ qua) và ở trạng thái **Chờ duyệt**: đúng mật khẩu vẫn chưa đăng nhập được, không được cấp phiên. Sai mật khẩu thì chỉ báo sai mật khẩu, không lộ tài khoản có đang chờ duyệt hay không.
- **Admin** (trang quản trị): Tổng quan có thông báo và ô đếm đăng ký chờ duyệt, nút *Xem và duyệt*; mục *Tài khoản* có số đếm trên tab, bộ lọc **Chờ duyệt**, mỗi thẻ có ô chọn **giáo viên phụ trách**, nút **Duyệt**, **Sửa thông tin**, **Từ chối** (bấm hai lần, xóa đăng ký). Duyệt xong học viên đăng nhập được ngay, không phải đổi mật khẩu (mật khẩu do chính họ đặt). Chỉ Admin duyệt được; giáo viên, học viên gọi API duyệt → 403.
- **Cài đặt**: ô *Cho phép học viên tự đăng ký* (mặc định bật). Tắt thì nút Đăng ký biến mất và máy chủ từ chối mọi đăng ký mới (403).
- **Chống đăng ký ồ ạt** (vì app mở ra mạng qua Cloudflare): mỗi máy tối đa 3 lần đăng ký trong 10 phút; ô bẫy ẩn để loại máy tự điền; tối đa 300 tài khoản cùng chờ duyệt; mọi thao tác (đăng ký, đăng nhập khi chờ duyệt, duyệt, từ chối) ghi Nhật ký. Khi chạy sau Cloudflare cần `TIN_PROXY=1` (DUA-LEN-MANG đã đặt sẵn) để tính đúng theo từng máy. Máy chủ lấy địa chỉ cuối trong `X-Forwarded-For` (do Cloudflare thêm vào), nên máy khách không lách được giới hạn đăng nhập, đăng ký bằng cách tự ghi địa chỉ giả.
- Mật khẩu đăng ký băm scrypt như mọi tài khoản khác, không lưu dạng chữ.
- **CSDL cũ tự nâng cấp** khi khởi động: thêm cột `cho_duyet`, `tu_dang_ky` vào bảng `nguoi_dung` (tài khoản cũ giữ nguyên, không bị chuyển sang chờ duyệt) và cài đặt `cho_phep_dang_ky`. Không mất dữ liệu.
- Tệp: mới `kiem-thu/kiem-thu-v8-dang-ky.js`; sửa `may-chu/server.js`, `may-chu/csdl.js`, `dang-nhap.html`, `js/dang-nhap.js`, `quan-tri.html`, `js/quan-tri.js`, `css/tai-khoan.css`, `package.json` (lệnh `npm run kiem-thu-dang-ky`), `sw.js` (bộ nhớ đệm `banlangso-shell-v8-dn-9`).
- Kiểm thử: `kiem-thu/kiem-thu-v8-dang-ky.js` 60/60 mục đạt (đăng ký → chặn khi chờ duyệt → Admin duyệt, giao giáo viên → đăng nhập được; từ chối; giới hạn số lần; ô bẫy; tắt/bật đăng ký; quyền; nâng cấp CSDL cũ; màn hình 390px và 360px; không lỗi JavaScript).

## Bổ sung 09/12/2026: 10 bài đầu Tự nhiên và Xã hội kỳ 3 (TNXH-K3-B01 … B10)
- Soạn bám **Tài liệu hướng dẫn dạy học xóa mù chữ Tự nhiên và Xã hội – Kỳ 3**, tr.11–50: Bài 1 Các thế hệ trong gia đình và họ hàng nội ngoại … Bài 10 Ôn tập chủ đề Cộng đồng địa phương. Mỗi bài theo đúng trình tự của tài liệu: mở đầu, khám phá, thực hành, vận dụng, hướng dẫn về nhà; cuối bài có luyện tập (biết đúng sai ngay) và tự kiểm tra 8 câu.
- Dùng đúng ví dụ, kết luận của tài liệu: gia đình bạn A Chứ (2 thế hệ), bạn Lan (3 thế hệ), họ nội – họ ngoại, “cô/o” (Bài 1); lễ mừng thọ, lễ hội có phần lễ và phần hội (Bài 2); 4 nguyên nhân gây cháy, cách thoát hiểm, úp chum vại tránh muỗi (Bài 3); ngày hội an toàn giao thông (Bài 5); 3 cột sản phẩm nông nghiệp của trò chơi “Ai nhanh, ai đúng” (Bài 6); 2 bảng hoạt động – sản phẩm công nghiệp, thủ công (Bài 7); việc làm tiết kiệm (Bài 8); Kinh thành Huế, Văn Miếu, nhà tù Phú Quốc, bến Nhà Rồng, vịnh Hạ Long (Bài 9).
- **Chưa có sách học viên TN&XH**: không dựng lại tranh trong sách; bài học bằng chữ, sơ đồ (thế hệ, họ nội – họ ngoại, bảng hoạt động – sản phẩm), câu hỏi chọn đáp án, câu gợi ý thảo luận (không chấm). Bài để trạng thái “Dùng thử – chờ GV duyệt”.
- **GV cần xem kỹ** (ghi trong “Thông tin cho giáo viên” của từng bài): Bài 3 tài liệu ghi gọi hỗ trợ số 115, ứng dụng ghi **114 báo cháy, 115 cấp cứu**; những tình huống ứng dụng tự đặt (đánh dấu trong ghi chú); tên tỉnh của các di tích Bài 9; chưa có di tích, sản phẩm của Tràng Định – Lạng Sơn (GV gửi để bổ sung).
- Âm thanh: 571 lời đọc mới (lời dẫn, câu đọc, câu gợi ý, đọc sơ đồ, câu hỏi, lời giải); lời đọc trùng nhau dùng chung một tệp. Chưa có tệp thì đọc tạm bằng giọng máy. Gói thu âm: `tai-lieu/v7/GOI-THU-AM-TNXH-K3-10-BAI.csv` (**Đ804–Đ1374**, 10 lô X1–X10 theo bài, thư mục `assets/audio/tnxh/`); đã thêm vào `DANH-MUC-AM-THANH-V7.csv` và `AM-THANH-CON-THIEU-V7.csv`.
- Đối chiếu tài liệu: `tai-lieu/v7/DOI-CHIEU-TNXH-K3-10-BAI.md` (ghi chép từng bài, số trang).
- Tệp: mới `js/hoc-lieu-tnxh.js`; sửa `js/bai-hoc-v6.js` (bước sơ đồ, nút nghe câu hỏi trong trò chơi, đáp án dài xếp một hàng), `js/app.js` (bảng tiến độ có TN&XH, bảng học liệu), `index.html`, `css/toan.css`, `sw.js` (bộ nhớ đệm `banlangso-shell-v8-dn-10`).
- Đã chạy thử cả 10 bài trên Chromium màn hình 390px và 360px: học hết các bước, giải đúng mọi trò chơi, luyện tập 8/8 mỗi bài, không tràn ngang, không lỗi JavaScript.

## Bổ sung 09/12/2026: 10 bài đầu Tự nhiên và Xã hội kỳ 2 (TNXH-K2-B01 … B10)
- Soạn bám **Tài liệu hướng dẫn dạy học xóa mù chữ Tự nhiên và Xã hội – Kỳ 2**, tr.13–47: Bài 1 Gia đình … Bài 10 Ôn tập chủ đề Cộng đồng địa phương. Cùng cách làm với 10 bài kỳ 3: mỗi bài theo trình tự mở đầu, khám phá, thực hành, vận dụng, hướng dẫn về nhà; cuối bài có luyện tập và tự kiểm tra 8 câu.
- Dùng đúng ví dụ, kết luận của tài liệu: gia đình bạn An, bạn A Páo (Bài 1); nghề nông, hải quân, nghề rèn, dệt thổ cẩm, làm muối và các công việc tình nguyện (Bài 2); 4 kiểu nhà ở, đồ dùng có thể gây nguy hiểm (Bài 3); “Nhà sạch thì mát, bát sạch ngon cơm”, nguyên nhân và cách phòng tránh ngộ độc (Bài 4); lời chốt Mặt Trời về lớp học (Bài 6); giá, chất lượng, hạn sử dụng khi chọn hàng (Bài 8); 3 loại biển báo, mũ bảo hiểm (Bài 9); 4 sơ đồ ôn tập, phiên chợ vùng cao (Bài 10).
- **Chưa có tài liệu học (TLH) của học viên kỳ 2**: không dựng lại tranh; bài học bằng chữ, sơ đồ, câu hỏi chọn đáp án, câu gợi ý thảo luận. Trạng thái “Dùng thử – chờ GV duyệt”.
- **GV cần xem kỹ** (ghi trong “Thông tin cho giáo viên” của từng bài và cuối `tai-lieu/v7/DOI-CHIEU-TNXH-K2-10-BAI.md`): hình dạng, màu biển báo và ý nghĩa đèn tín hiệu Bài 9 (ứng dụng ghi thêm, đã đối chiếu QCVN 41:2024 và Luật Trật tự, an toàn giao thông đường bộ 2024); cách xử lý ngộ độc Bài 4 (báo người lớn, gọi 115); các tình huống, câu đố tự đặt.
- Âm thanh: 475 lời đọc mới, thư mục `assets/audio/tnxh/`, mã `tn2-…`. Gói thu âm: `tai-lieu/v7/GOI-THU-AM-TNXH-K2-10-BAI.csv` (**Đ1375–Đ1849**, 10 lô Y1–Y10 theo bài); đã thêm vào `DANH-MUC-AM-THANH-V7.csv` (dòng 1390–1864) và `AM-THANH-CON-THIEU-V7.csv` (dòng 790–1264).
- Tệp: mới `js/hoc-lieu-tnxh-k2.js` (nạp trước `js/hoc-lieu-tnxh.js` để kỳ 2 đứng trước kỳ 3); sửa `js/bai-hoc-v6.js` (dòng trạng thái ghi đúng kỳ), `js/app.js` (bảng tiến độ “kỳ 2 và kỳ 3”, bảng học liệu, 40 bài dùng thử), `index.html`, `sw.js` (bộ nhớ đệm `banlangso-shell-v8-dn-11`), `README.md`.
- **Sửa lỗi của bản -10**: máy chủ chưa coi 10 bài TN&XH kỳ 3 là “đã có học liệu sẵn”, nên giáo viên vẫn soạn được bài lên các mục này (bài đăng sẽ bị ẩn). Nay `may-chu/soan-bai.js` đọc thêm `js/hoc-lieu-tnxh-k2.js` và `js/hoc-lieu-tnxh.js`: 20 bài TN&XH bị khóa trong danh sách soạn. Bộ kiểm thử soạn bài chuyển sang mục trống TNXH-K2-B11 và thêm 2 mục kiểm tra (34 mục).
- Đã chạy thử cả 10 bài trên Chromium màn hình 390px và 360px: học hết các bước, giải đúng mọi trò chơi, luyện tập 8/8 mỗi bài, không tràn ngang, không lỗi JavaScript.

## Rà soát bảo mật 10/12/2026 (bản -12)
- Tài khoản còn mật khẩu thử nghiệm công khai: chỉ đăng nhập được trên chính máy chủ (localhost), qua Cloudflare bị từ chối; không cho đặt lại hoặc đổi sang mật khẩu thử nghiệm công khai.
- `TIN_PROXY=1` tự bật chế độ chính thức; DUA-LEN-MANG chạy máy chủ ở `127.0.0.1` (biến mới `BLS_HOST`), cloudflared nối `127.0.0.1:8080`.
- Giới hạn: 20 lần sai đăng nhập mỗi máy, 5 lần sai mật khẩu hiện tại khi đổi mật khẩu, dò tên khi đăng ký, 20 bài nộp/giờ và 100 bài chờ duyệt mỗi học viên, 60 ảnh bài soạn/giờ, 5 000 dòng kết quả mỗi tài khoản.
- Học liệu `Cache-Control: private`; chặn trang lạ đọc API (`Sec-Fetch-Site: cross-site`); thêm HSTS, COOP, CORP, CSP sandbox cho tệp nộp và ảnh soạn; cắt kết nối treo; không gửi ghi chú nội bộ của Admin xuống máy học viên.
- Tệp: `may-chu/server.js`, `may-chu/csdl.js`, `may-chu/soan-bai.js`, `may-chu/dat-mat-khau.js`, `cong-cu/DUA-LEN-MANG.ps1`, `package.json`, `HUONG-DAN-TRIEN-KHAI.md`, `kiem-thu/kiem-thu-v8-dang-ky.js` (máy chủ thử dùng mật khẩu riêng vì TIN_PROXY nay chặn mật khẩu thử nghiệm qua proxy); mới `kiem-thu/kiem-thu-bao-mat.js`, `tai-lieu/v7/BAO-CAO-RA-SOAT-BAO-MAT-VA-AM-THANH.md`. Không đổi tệp giao diện nên không cần đổi bộ nhớ đệm `sw.js`.
- Kiểm thử: bảo mật 23/23, đăng nhập 82/82, đăng ký 60/60, soạn bài 34/34.
- Âm thanh 10 bài đầu: Tiếng Việt 234/234 có tệp, đúng mã, cùng một giọng nữ; Toán còn 218 lời, TN&XH kỳ 2 còn 475 lời chưa thu (đúng gói Đ586–Đ803, Đ1375–Đ1849). Chi tiết: `tai-lieu/v7/BAO-CAO-RA-SOAT-BAO-MAT-VA-AM-THANH.md`.

## Giới hạn (nói thật)
- **Chưa thử trên điện thoại thật** và trên máy chủ thật có HTTPS; đã thử tự động bằng Chromium ở màn hình 360px và 1280px, micro giả lập.
- Kết quả tự kiểm tra do trình duyệt học viên gửi lên (dùng để theo dõi, không phải bài thi). Phần **duyệt bài** do giáo viên quyết định ở máy chủ.
- “Tạm ẩn bài” chỉ ẩn với học viên trong ứng dụng; tệp học liệu tĩnh vẫn nằm trên máy chủ (người đã đăng nhập vẫn tải được nếu biết đường dẫn).
- Chưa có tự phục hồi mật khẩu qua điện thoại/email. Đăng ký không xác minh số điện thoại/email: Admin nhận diện học viên qua họ tên và ghi chú thôn/bản, lớp trước khi duyệt.
- Ảnh HEIC của iPhone: ứng dụng tự đổi sang JPG khi trình duyệt đọc được; nếu không đổi được, ảnh HEIC vẫn nộp được nhưng chỉ xem được trên Safari.
