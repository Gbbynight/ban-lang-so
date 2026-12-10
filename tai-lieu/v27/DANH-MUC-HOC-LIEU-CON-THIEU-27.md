# Danh mục học liệu còn thiếu – bản 8.0.27

Lập tự động bằng `node cong-cu/danh_muc_hoc_lieu_27.js` từ chính mã nguồn học liệu (js/media.js, js/lo-trinh.js, js/hoc-lieu-*.js) và kiểm tra tệp có thật trên đĩa, lúc 00:05:49 11/12/2026.
Không có số liệu ước đoán. Ảnh Admin đã duyệt trên ứng dụng được tính là đã có.

## 1. Tổng quan

| Hạng mục | Số lượng |
|---|---|
| Mục bài trong lộ trình | 341 |
| – Đủ tệp, chờ giáo viên duyệt | 23 |
| – Có nội dung nhưng thiếu tệp ảnh hoặc âm thanh | 17 |
| – Chưa có học liệu (chỉ có tên bài) | 301 |
| Ảnh trong danh mục | 74 (có 29, thiếu **45**) |
| Mục âm thanh trong danh mục | 1861 (có tệp **1290**, thiếu 571; thiếu nhóm B: 0) |
| Mẫu chữ tạm trong 10 bài Học vần | 49 |

Tệp đi kèm (mở bằng Excel): `ANH-CON-THIEU-27.csv` (tên tệp, đường dẫn, lời nhắc tạo ảnh), `AM-THANH-CON-THIEU-27.csv`, `TRANG-THAI-341-BAI-27.csv`.

## 2. Ưu tiên: 10 bài Học vần (TV-K1-HV-B01 … B10)

| Bài | Tên | Ảnh có/cần | Âm thanh có/cần | Mẫu chữ tạm | Trạng thái |
|---|---|---|---|---|---|
| TV-K1-HV-B01 | LÀM QUEN VỚI CHỮ VIẾT | 6/6 | 48/48 | – | Đủ tệp, chờ duyệt |
| TV-K1-HV-B02 | a, b, c – dấu huyền, dấu sắc | 10/10 | 32/32 | 6 | Đủ tệp, chờ duyệt |
| TV-K1-HV-B03 | o, ô, ơ – dấu hỏi, dấu ngã | 7/7 | 36/36 | 6 | Đủ tệp, chờ duyệt |
| TV-K1-HV-B04 | d, đ – dấu nặng | 0/6 | 29/29 | 4 | Thiếu ảnh |
| TV-K1-HV-B05 | e ê i | 0/7 | 35/35 | 6 | Thiếu ảnh |
| TV-K1-HV-B06 | h g gh | 2/5 | 29/29 | 6 | Thiếu ảnh |
| TV-K1-HV-B07 | ÔN TẬP | 0/10 | 35/35 | 3 | Thiếu ảnh |
| TV-K1-HV-B08 | k kh l | 0/7 | 35/35 | 6 | Thiếu ảnh |
| TV-K1-HV-B09 | m n nh | 0/6 | 33/33 | 6 | Thiếu ảnh |
| TV-K1-HV-B10 | ng ngh gi | 1/7 | 31/31 | 6 | Thiếu ảnh |

**Mẫu chữ (49 mục):** ứng dụng đang vẽ mẫu chữ tạm bằng phông chữ máy tính (SVG), có ghi rõ là mẫu tạm. Mẫu chữ viết tay chuẩn phải do giáo viên viết hoặc lấy từ tài liệu đã kiểm duyệt; **không tạo bằng AI vẽ ảnh** và không tự bịa mẫu chữ chính thức.

## 3. Ảnh còn thiếu (45 ảnh)

Lưu đúng tên và đường dẫn dưới đây (WebP, đúng kích thước). Có 2 cách: (1) trang Quản trị → **Ảnh học liệu** → tạo bằng AI, xem trước, Duyệt; (2) tạo ở Google Flow / ChatGPT bằng lời nhắc trong `ANH-CON-THIEU-27.csv`, đổi sang WebP rồi chép vào đúng đường dẫn. Không dùng ảnh khác nội dung để thay thế.

| Bài | Tên tệp | Đường dẫn | Kích thước | Nội dung cần vẽ |
|---|---|---|---|---|
| TV-K1-HV-B04 | cau-b04-bo-do.webp | assets/images/hoc-lieu/cau-b04-bo-do.webp | 800×600 px, WebP, ≤ 120 KB | Một phụ nữ (cô Ba) mặc bộ quần áo màu đỏ. |
| TV-K1-HV-B04 | cau-b04-do-do.webp | assets/images/hoc-lieu/cau-b04-do-do.webp | 800×600 px, WebP, ≤ 120 KB | Người bố đang dỡ thùng đồ từ thùng xe tải nhỏ xuống. |
| TV-K1-HV-B04 | cay-co.webp | assets/images/hoc-lieu/cay-co.webp | 600×600 px, WebP, ≤ 80 KB | Cây cọ có tán lá xòe hình quạt. |
| TV-K1-HV-B04 | do-be.webp | assets/images/hoc-lieu/do-be.webp | 600×600 px, WebP, ≤ 80 KB | Người mẹ đang dỗ em bé đang khóc. |
| TV-K1-HV-B04 | do-do.webp | assets/images/hoc-lieu/do-do.webp | 600×600 px, WebP, ≤ 80 KB | Một nắm hạt đỗ đỏ đựng trong bát. |
| TV-K1-HV-B04 | tranh-b04-nghe-noi.webp | assets/images/hoc-lieu/tranh-b04-nghe-noi.webp | 1200×900 px, WebP, ≤ 180 KB | Bến sông ở bản: cây đa lớn, con đò đậu bến, con dê trên bờ, cây cọ, mấy thanh niên đá bóng trên bãi. |
| TV-K1-HV-B05 | be-be.webp | assets/images/hoc-lieu/be-be.webp | 600×600 px, WebP, ≤ 80 KB | Người mẹ bế em bé, nhìn gần. |
| TV-K1-HV-B05 | bo-de.webp | assets/images/hoc-lieu/bo-de.webp | 600×600 px, WebP, ≤ 80 KB | Bờ đê cỏ xanh bên sông, có lối đi nhỏ. |
| TV-K1-HV-B05 TV-K1-HV-B07 | cau-b05-be-ca.webp | assets/images/hoc-lieu/cau-b05-be-ca.webp | 800×600 px, WebP, ≤ 120 KB | Người bố ngồi bên bể cá cảnh trong nhà. (Dùng lại cho Bài 7: "Bố có bể cá.") |
| TV-K1-HV-B05 | cau-b05-bi.webp | assets/images/hoc-lieu/cau-b05-bi.webp | 800×600 px, WebP, ≤ 120 KB | Em bé chơi bi (viên bi thủy tinh) trên sân. |
| TV-K1-HV-B05 | cau-b05-bi-do.webp | assets/images/hoc-lieu/cau-b05-bi-do.webp | 800×600 px, WebP, ≤ 120 KB | Bà cụ ôm quả bí đỏ lớn trước hiên nhà. |
| TV-K1-HV-B05 | di-do.webp | assets/images/hoc-lieu/di-do.webp | 600×600 px, WebP, ≤ 80 KB | Mấy người ngồi trên con đò qua sông. |
| TV-K1-HV-B05 | tranh-b05-nghe-noi.webp | assets/images/hoc-lieu/tranh-b05-nghe-noi.webp | 1200×900 px, WebP, ≤ 180 KB | Trước ngôi nhà ở bản (nhà sàn hoặc nhà đất), người mẹ bế em bé đi chơi. |
| TV-K1-HV-B06 | con-ghe.webp | assets/images/hoc-lieu/con-ghe.webp | 600×600 px, WebP, ≤ 80 KB | Con ghẹ (cua biển vỏ có hoa văn) nhìn từ trên xuống. |
| TV-K1-HV-B06 TV-K1-HV-B07 | ghe-go.webp | assets/images/hoc-lieu/ghe-go.webp | 600×600 px, WebP, ≤ 80 KB | Một chiếc ghế gỗ có tựa lưng. |
| TV-K1-HV-B06 | tranh-b06-nghe-noi.webp | assets/images/hoc-lieu/tranh-b06-nghe-noi.webp | 1200×900 px, WebP, ≤ 180 KB | Bờ hồ ở thị trấn/thành phố vùng núi, có ghế gỗ ven hồ; người bố bế con đi dạo. Không vẽ biển tên, không vẽ danh thắng có chữ. (Dùng chung cho đoạn đọc "Bố bế bé đi bộ ở bờ hồ. Bờ hồ có ghế gỗ.") |
| TV-K1-HV-B07 | be-ca.webp | assets/images/hoc-lieu/be-ca.webp | 600×600 px, WebP, ≤ 80 KB | Bể cá cảnh nhỏ có vài con cá vàng. |
| TV-K1-HV-B07 | cau-b07-ba-be-be.webp | assets/images/hoc-lieu/cau-b07-ba-be-be.webp | 800×600 px, WebP, ≤ 120 KB | Bà cụ bế cháu nhỏ. |
| TV-K1-HV-B07 | cau-b07-doc-bai.webp | assets/images/hoc-lieu/cau-b07-doc-bai.webp | 800×600 px, WebP, ≤ 120 KB | Bà bế bé gái (bé Hà); bé cầm túi nước có con cá cờ. |
| TV-K1-HV-B07 | cau-b07-ghe-go.webp | assets/images/hoc-lieu/cau-b07-ghe-go.webp | 800×600 px, WebP, ≤ 120 KB | Người bố đứng cạnh chiếc ghế gỗ. |
| TV-K1-HV-B07 | da-bo.webp | assets/images/hoc-lieu/da-bo.webp | 600×600 px, WebP, ≤ 80 KB | Tấm da bò thuộc (màu nâu) trải trên sàn. GV xem nghĩa "da bò" trong sách trước khi tạo. |
| TV-K1-HV-B07 | di-ghe.webp | assets/images/hoc-lieu/di-ghe.webp | 600×600 px, WebP, ≤ 80 KB | Một người chèo chiếc ghe nhỏ trên sông. |
| TV-K1-HV-B07 | do-da.webp | assets/images/hoc-lieu/do-da.webp | 600×600 px, WebP, ≤ 80 KB | Túi xách và ví bằng da màu nâu. |
| TV-K1-HV-B07 | nha-ga.webp | assets/images/hoc-lieu/nha-ga.webp | 600×600 px, WebP, ≤ 80 KB | Nhà ga xe lửa vùng biên (gợi ý cảnh ga Đồng Đăng), đường ray phía trước. Không có biển tên chữ. |
| TV-K1-HV-B08 | cau-b08-be-ca.webp | assets/images/hoc-lieu/cau-b08-be-ca.webp | 800×600 px, WebP, ≤ 120 KB | Cô gái trẻ (Hà) ngồi ngắm bể cá cảnh. |
| TV-K1-HV-B08 | cau-b08-ho-ca.webp | assets/images/hoc-lieu/cau-b08-ho-ca.webp | 800×600 px, WebP, ≤ 120 KB | Người bố và con trai ngồi bên hồ cá ngoài vườn. |
| TV-K1-HV-B08 | cau-b08-la-he.webp | assets/images/hoc-lieu/cau-b08-la-he.webp | 800×600 px, WebP, ≤ 120 KB | Bà cụ cầm bó lá hẹ trong vườn. |
| TV-K1-HV-B08 | ke-go.webp | assets/images/hoc-lieu/ke-go.webp | 600×600 px, WebP, ≤ 80 KB | Kệ gỗ nhiều ngăn đựng đồ trong nhà. |
| TV-K1-HV-B08 | kho-ca.webp | assets/images/hoc-lieu/kho-ca.webp | 600×600 px, WebP, ≤ 80 KB | Nồi cá kho trên bếp. |
| TV-K1-HV-B08 | la-he.webp | assets/images/hoc-lieu/la-he.webp | 600×600 px, WebP, ≤ 80 KB | Một bó lá hẹ xanh. |
| TV-K1-HV-B08 | tranh-b08-nghe-noi.webp | assets/images/hoc-lieu/tranh-b08-nghe-noi.webp | 1200×900 px, WebP, ≤ 180 KB | Cây khế sai quả trong vườn nhà; mọi người đang hái khế bỏ vào rổ. |
| TV-K1-HV-B09 | ca-no.webp | assets/images/hoc-lieu/ca-no.webp | 600×600 px, WebP, ≤ 80 KB | Chiếc ca nô chạy trên sông. |
| TV-K1-HV-B09 | cau-b09-ca-me.webp | assets/images/hoc-lieu/cau-b09-ca-me.webp | 800×600 px, WebP, ≤ 120 KB | Hồ cá của gia đình, có cá mè bơi. |
| TV-K1-HV-B09 | cau-b09-ca-no.webp | assets/images/hoc-lieu/cau-b09-ca-no.webp | 800×600 px, WebP, ≤ 120 KB | Cả nhà (bố, mẹ, con) ngồi trên ca nô. |
| TV-K1-HV-B09 | la-me.webp | assets/images/hoc-lieu/la-me.webp | 600×600 px, WebP, ≤ 80 KB | Một đĩa lá me non xanh. |
| TV-K1-HV-B09 | nha-go.webp | assets/images/hoc-lieu/nha-go.webp | 600×600 px, WebP, ≤ 80 KB | Ngôi nhà gỗ (nhà sàn gỗ vùng núi). |
| TV-K1-HV-B09 | tranh-b09-nghe-noi.webp | assets/images/hoc-lieu/tranh-b09-nghe-noi.webp | 1200×900 px, WebP, ≤ 180 KB | Vườn nhà vùng núi: cây na sai quả, giàn nho, cây me; mẹ và con đang hái quả. |
| TV-K1-HV-B10 | cau-b10-gia-gio.webp | assets/images/hoc-lieu/cau-b10-gia-gio.webp | 800×600 px, WebP, ≤ 120 KB | Một phụ nữ (cô Nghị) đang giã giò bằng cối và chày. |
| TV-K1-HV-B10 | cau-b10-nga.webp | assets/images/hoc-lieu/cau-b10-nga.webp | 800×600 px, WebP, ≤ 120 KB | Bé gái (Nga) bị ngã xe đạp, ngồi ôm đầu gối. |
| TV-K1-HV-B10 | con-nghe.webp | assets/images/hoc-lieu/con-nghe.webp | 600×600 px, WebP, ≤ 80 KB | Con nghé (trâu con) đứng trên bãi cỏ. |
| TV-K1-HV-B10 | cu-nghe.webp | assets/images/hoc-lieu/cu-nghe.webp | 600×600 px, WebP, ≤ 80 KB | Mấy củ nghệ vàng, một củ cắt đôi. |
| TV-K1-HV-B10 | gio-ca.webp | assets/images/hoc-lieu/gio-ca.webp | 600×600 px, WebP, ≤ 80 KB | Giỏ tre đựng cá. |
| TV-K1-HV-B10 | tranh-b10-nghe-noi.webp | assets/images/hoc-lieu/tranh-b10-nghe-noi.webp | 1200×900 px, WebP, ≤ 180 KB | Đê làng lộng gió: bò, bê, trâu, nghé gặm cỏ; bãi ngô bên đê, cây ngô nghiêng trong gió. |
| – | mon-tnxh.webp | assets/images/mon-tnxh.webp | 800×600, ≤ 150 KB | Trang chủ – thẻ môn Tự nhiên và Xã hội (V5) |
| – | qua-na.webp | assets/images/qua-na.webp | 600×600, ≤ 80 KB | MẪU-A, câu hỏi, trang chủ |

### Phong cách chung cho mọi ảnh (đã ghép sẵn vào từng lời nhắc)

Phong cách: tranh minh họa kỹ thuật số màu tươi, nét rõ, ánh sáng ban ngày tự nhiên, giống tranh sách học cho người lớn (không hoạt hình trẻ con, không chữ, không số, không logo, không khung viền). Bối cảnh miền núi Lạng Sơn, Việt Nam: nhà sàn, ruộng bậc thang, núi đá vôi, đồi chè, bản làng người Tày, Nùng, Dao. Nếu có người: người Việt Nam vùng cao, trang phục thường ngày giản dị (áo chàm Tày – Nùng khi phù hợp), dáng vẻ tôn trọng, đời thường. Một chủ thể chính ở giữa, dễ nhận ra ngay, nền gọn để người mới học chữ nhìn rõ.

## 4. Âm thanh còn thiếu (571 mục)

| Thư mục | Số tệp thiếu |
|---|---|
| assets/audio/tnxh/ | 571 |

Nhóm B (mẫu đọc tiếng Việt, chỉ phát bằng tệp ghi âm) thiếu: **0** mục. Các mục thiếu đều thuộc nhóm A (lời dẫn): ứng dụng đọc bằng giọng tiếng Việt có sẵn trên máy, **không dùng giọng nước ngoài**; máy không có giọng Việt thì hiện lời nhắc "Nhờ người hỗ trợ đọc giúp", bài học không bị dừng.
Danh sách đầy đủ lời cần thu âm: `AM-THANH-CON-THIEU-27.csv`.
