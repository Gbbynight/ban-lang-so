# BẢN LÀNG SỐ – HỌC CHỮ MỖI NGÀY
## Đặc tả lộ trình học tập V5 – Chương trình xóa mù chữ giai đoạn 1
**Ngày lập:** 06/12/2026 | **Trạng thái:** Danh mục tham chiếu, chờ giáo viên duyệt; chưa phải học liệu hoàn chỉnh.

### 1. Câu lệnh chính gửi Claude
Hãy kế thừa mã nguồn V4 đang hoạt động, giữ logo, banner, nhân vật, bộ ảnh, màu sắc và các tính năng. Tích hợp danh mục trong tệp này để tạo lộ trình V5 theo cấu trúc Môn học → Kỳ học → Phần/Chủ điểm/Chủ đề (nếu có) → Bài học → Hoạt động ngắn. Đây là dữ liệu mục lục từ 8 tài liệu hướng dẫn dạy học xóa mù chữ của Bộ GDĐT cung cấp; căn cứ được ghi trong tài liệu là Thông tư 33/2021/TT-BGDĐT ngày 26/11/2021. Không dùng “Lớp 1, 2, 3” thay kỳ; không biến sáu chặng kỹ năng thành các kỳ chính thức. Không làm lại giao diện V4. Tạo đủ 341 mục bài, giữ thứ tự và mã duy nhất, không tự đổi tên bài hoặc lược bỏ bài ôn tập. Chỉ công bố nội dung đã được giáo viên kiểm duyệt. Nếu có chỗ chưa chắc chắn do bản scan hoặc ký hiệu, đánh dấu cần đối chiếu trang gốc trước khi xuất bản. Trước khi biên soạn hàng loạt, lập ma trận 8–10 bài đầu phần Học vần Tiếng Việt kỳ 1, trình giáo viên duyệt. Không tự nhận hai bài minh họa cũ là bài chính thức; giữ ở khu thử nghiệm, đối chiếu nội dung rồi mới chuyển. Tất cả giao diện, hướng dẫn, lời đọc và báo cáo bằng tiếng Việt. Trực tiếp triển khai điều hướng, dữ liệu và kiểm thử; xuất ZIP mã nguồn, dữ liệu và báo cáo.

### 2. Cấu trúc bắt buộc
| Môn | Kỳ 1 | Kỳ 2 | Kỳ 3 | Tổng mục bài |
|---|---:|---:|---:|---:|
| Tiếng Việt | 114 (82 Học vần + 32 Luyện tập tổng hợp) | 35 | 34 | 183 |
| Toán | 30 | 41 | 38 | 109 |
| Tự nhiên và Xã hội | Không có | 22 | 27 | 49 |
| Tổng | 144 | 98 | 99 | 341 |
Số trên là mục bài trong mục lục (gồm ôn tập, kiểm tra, đánh giá), không phải tiết và không phải số bài đã xây dựng. Giai đoạn 1 hướng tới biết chữ mức độ 1; ứng dụng hỗ trợ học, không tự công nhận đạt chuẩn.

### 3. Quy tắc hiển thị và trải nghiệm
- Trang chủ: 3 môn chính thức (Tiếng Việt, Toán, Tự nhiên và Xã hội) và khu bổ trợ (Luyện đọc – viết, Công dân số, Học tập suốt đời). Có thể giữ sáu thẻ V4 dưới dạng lối tắt kỹ năng nếu muốn, nhưng phải liên kết tới đúng bài thuộc môn/kỳ; không lập danh mục trùng. TN&XH chỉ cho chọn kỳ 2, 3. Thẻ TN&XH cần ảnh riêng nếu chưa có.
- Tiếng Việt kỳ 1: tách Học vần và Luyện tập tổng hợp đúng tài liệu. Cả hai phần đánh số từ 1 nên mã HV/LTTH phải khác. Trong Học vần có thể chia cụm giao diện theo các mốc ôn tập; không đổi thứ tự bài. Tiếng Việt kỳ 2, 3 và TN&XH giữ chủ điểm/chủ đề theo mục lục. Toán giữ thứ tự bài; có thể gắn thẻ kỹ năng lọc nhưng không đảo trình tự.
- Lộ trình kiểu Duolingo: nút bài lớn, có biểu tượng, số bài, tên bài, thanh tiến độ; trên điện thoại hiển thị theo đường dọc, chia nhóm thu gọn để tránh phải cuộn hàng trăm mục. Có học tiếp, tìm bài, quay lại và nghe hướng dẫn tiếng Việt. Không khóa cứng bài đã có học liệu. Bài chỉ có tên hiển thị “Đang phát triển”, bấm xem trạng thái, không mở màn bài giả.
- Trạng thái học liệu tách khỏi tiến độ học viên: chưa xây dựng / chờ GV duyệt / đã duyệt, có thể học; tiến độ: chưa học / đang học / đã hoàn thành. Chỉ tính tiến độ dựa trên bài học đã cung cấp; hiển thị rõ số đã có trên tổng mục bài. Không tự đánh dấu đạt chuẩn.
- Học liệu tách khỏi giao diện, dùng JSON UTF-8, mã ổn định, đường dẫn tương đối. Không ghi đè tiến độ V4 nếu chưa có quy tắc ánh xạ mã đã xác minh. Không đưa khóa API hoặc dữ liệu cá nhân vào web công khai.

### 4. Mẫu bài học và kế hoạch biên soạn
- Tiếng Việt: mục tiêu, hoạt động nghe/nói/đọc/viết phù hợp bài cụ thể; Học vần chú trọng nhận diện, phát âm, ghép tiếng/vần, viết; Luyện tập tổng hợp và kỳ 2–3 chú trọng đọc hiểu, từ/câu, viết, nói/nghe theo yêu cầu. Không ép mọi bài dùng chung một quy trình. Bài đọc biên soạn mới phù hợp mục tiêu, không chép toàn bộ văn bản có bản quyền nếu chưa có quyền sử dụng.
- Toán: khởi động → hình thành kiến thức → luyện tập → vận dụng (theo cấu trúc sách học Toán kỳ 1, tr.4); đếm, tính, đo, xem giờ/lịch hoặc giải quyết tình huống gần gũi tùy bài; câu hỏi có đáp án được kiểm tra.
- TN&XH: quan sát, tìm hiểu, trao đổi/thực hành, vận dụng tùy bài và hướng dẫn giáo viên; thông tin sức khỏe/an toàn cần kiểm chứng. Đây là gợi ý thiết kế số, không phải tên các phần bắt buộc của từng bài trong sách.
- Mỗi bài có mã, nguồn và trang, yêu cầu cần đạt được GV đối chiếu, hoạt động học ngắn (10–15 phút gợi ý, không tương đương toàn bộ tiết học), lời hướng dẫn, bài tập và đáp án, phản hồi, tiêu chí hoàn thành, ảnh và audio, trạng thái duyệt. Không tự suy diễn phần không đọc được.
- Audio: lập CSV theo đúng cấu trúc danh mục V4 (đọc header CSV thực tế trước khi xuất); thêm danh sách liên kết mã bài–tệp. Tái sử dụng 42 tệp V4 nếu đúng lời và được duyệt; phát MP3 tiếng Việt, không thay bằng giọng Anh. Các âm/chữ/đánh vần ưu tiên giáo viên ghi âm. Chỉ tạo lời đọc mới sau khi chốt nội dung. Nếu thiếu âm thanh, báo rõ chưa có, không coi bài hoàn chỉnh.
- Đợt 1: 8–10 bài đầu Học vần TV kỳ 1 theo sách (Bài 1 là Làm quen với chữ viết, bài 2 là a b c và dấu thanh, không dùng bài mẫu a/n thay thế); trình ma trận và danh mục tài nguyên cho GV duyệt. Đợt 2: mở rộng các bài khác của TV kỳ 1, và một số bài tiêu biểu Toán/TNXH theo khả năng, rồi các kỳ còn lại. Mục tiêu dài hạn 341 mục; trước hạn dự thi ưu tiên học liệu thực chạy và kiểm duyệt, không hứa hoàn thành cả chương trình.

### 5. Nguồn và phạm vi đối chiếu
Danh mục dựa trên mục lục 8 cuốn hướng dẫn GV, chuẩn hóa khoảng trắng/chữ hoa-thường để nhập dữ liệu; số trang là trang in ghi trong mục lục (không mặc định là số trang PDF). Một số PDF là ảnh scan; chưa đọc toàn bộ nội dung từng bài. Tên mục, ký hiệu dấu thanh và trang phải đối chiếu lại khi biên soạn chi tiết. Các nhãn “ten_hien_thi” cho dấu thanh là cách diễn giải giao diện đề xuất, không thay tiêu đề nguồn. Cột trang học viên chỉ ghi khi đã lấy từ mục lục đã thấy; ô trống là chưa đối chiếu, không phải không có trang.

| Môn/kỳ | Hướng dẫn GV (tệp) | Mục lục | Tài liệu học viên đã cung cấp |
|---|---|---|---|
| TV K1 | 01-27-~1(2).PDF | tr.4–8 | 09-TIE~1(2).PDF |
| TV K2 | 02-202~1(1).PDF | tr.4–6 | 10-202~1(1).PDF |
| TV K3 | 03-B3-~1(1).PDF | tr.4–6 | 11-202~1(1).PDF |
| Toán K1 | 04-202~1(1).PDF | tr.5–6 | 12-202~1(1).PDF |
| Toán K2 | 05-TAI~1(1).PDF | tr.4–6 | Chưa cung cấp |
| Toán K3 | 06-B3-~1(1).PDF | tr.5–7 | Chưa cung cấp |
| TNXH K2 | 07-NOI~1(1).PDF | tr.4–5 | Chưa cung cấp |
| TNXH K3 | 08-202~1(1).PDF | tr.4–5 | Chưa cung cấp |
Không tải 12 PDF lên website công khai. Chỉ dùng làm nguồn biên soạn nội bộ. Cần bổ sung 4 tài liệu học viên còn thiếu và kiểm tra PDF TV K1 có đủ trang in như mục lục hay không.

### 6. Nghiệm thu
- Đủ 8 tổ hợp môn/kỳ; đúng 341 mã duy nhất (TV K1 có 2 dãy số riêng); giữ số thứ tự; kiểm tra các mốc bài đầu/cuối của mỗi nhóm.
- Bảo toàn V4, không lỗi điều hướng tại 360/768/1280 px; thử trực tiếp nút bài đã có và bài đang phát triển; tiến độ không tính bài trống.
- Không có tệp âm thanh giả, không công bố học offline trước khi kiểm thử thực tế trên HTTPS và thiết bị; ghi rõ các lỗi còn tồn tại.
- Bàn giao ZIP: mã nguồn V5, dữ liệu bài, ma trận 8–10 bài TV K1 chờ duyệt, danh sách ảnh/audio cần tạo, bảng kiểm thử có kết quả thực tế.

## 7. Danh mục chi tiết (341 mục)


### Tiếng Việt – Kỳ 1 – Học vần (82 mục)

| Mã bài | Chủ điểm/chủ đề | Tên bài theo mục lục HD GV | Trang GV | Trang HV* |
|---|---|---|---:|---:|
| TV-K1-HV-B01 | Học vần | LÀM QUEN VỚI CHỮ VIẾT | 20 | 7 |
| TV-K1-HV-B02 | Học vần | a b c \\ / (nhãn gợi ý: a, b, c – dấu huyền, dấu sắc) | 21 | 9 |
| TV-K1-HV-B03 | Học vần | o ô ơ ? ~ (nhãn gợi ý: o, ô, ơ – dấu hỏi, dấu ngã) | 23 | 11 |
| TV-K1-HV-B04 | Học vần | d đ · (nhãn gợi ý: d, đ – dấu nặng) | 26 | 13 |
| TV-K1-HV-B05 | Học vần | e ê i | 28 | 15 |
| TV-K1-HV-B06 | Học vần | h g gh | 30 | 17 |
| TV-K1-HV-B07 | Học vần | ÔN TẬP | 32 | 19 |
| TV-K1-HV-B08 | Học vần | k kh l | 34 | 21 |
| TV-K1-HV-B09 | Học vần | m n nh | 36 | 23 |
| TV-K1-HV-B10 | Học vần | ng ngh gi | 38 | 25 |
| TV-K1-HV-B11 | Học vần | u ư | 40 | — |
| TV-K1-HV-B12 | Học vần | q-qu y ( 2 tiết) | 42 | — |
| TV-K1-HV-B13 | Học vần | p - ph v | 44 | — |
| TV-K1-HV-B14 | Học vần | ÔN TẬP k kh l m n nh ng ngh gi u ư q - qu y p - ph v | 47 | — |
| TV-K1-HV-B15 | Học vần | r s | 49 | — |
| TV-K1-HV-B16 | Học vần | t th | 51 | — |
| TV-K1-HV-B17 | Học vần | ch tr x | 53 | — |
| TV-K1-HV-B18 | Học vần | ia ua ưa | 55 | — |
| TV-K1-HV-B19 | Học vần | CHỮ HOA | 58 | — |
| TV-K1-HV-B20 | Học vần | ÔN TẬP r s t th ch tr x ia ua ưa | 59 | — |
| TV-K1-HV-B21 | Học vần | ai ay â-ây | 61 | — |
| TV-K1-HV-B22 | Học vần | oi ôi ơi | 63 | — |
| TV-K1-HV-B23 | Học vần | ui ưi | 66 | — |
| TV-K1-HV-B24 | Học vần | uôi ươi | 68 | — |
| TV-K1-HV-B25 | Học vần | ÔN TẬP ai ay ây oi ôi ơi ui ưi uôi ươi | 70 | — |
| TV-K1-HV-B26 | Học vần | ao eo | 72 | — |
| TV-K1-HV-B27 | Học vần | au âu | 74 | — |
| TV-K1-HV-B28 | Học vần | êu iu | 77 | — |
| TV-K1-HV-B29 | Học vần | ưu ươu | 79 | — |
| TV-K1-HV-B30 | Học vần | iêu yêu | 81 | — |
| TV-K1-HV-B31 | Học vần | ÔN TẬP ao, eo, êu, iu, au, âu, ưu, ươu, iêu, yêu | 84 | — |
| TV-K1-HV-B32 | Học vần | ÔN TẬP GIỮA HỌC KỲ | 86 | — |
| TV-K1-HV-B33 | Học vần | an ă - ăn ân | 88 | — |
| TV-K1-HV-B34 | Học vần | on ôn ơn | 90 | — |
| TV-K1-HV-B35 | Học vần | en ên un | 93 | — |
| TV-K1-HV-B36 | Học vần | in iên yên | 95 | — |
| TV-K1-HV-B37 | Học vần | uôn ươn | 97 | — |
| TV-K1-HV-B38 | Học vần | ÔN TẬP an ă - ăn ân on ôn ơn en ên un in iên yên uôn ươn | 100 | — |
| TV-K1-HV-B39 | Học vần | at ăt ât | 102 | — |
| TV-K1-HV-B40 | Học vần | ot ôt ơt | 104 | — |
| TV-K1-HV-B41 | Học vần | et êt it | 107 | — |
| TV-K1-HV-B42 | Học vần | ut ưt iêt yêt | 109 | — |
| TV-K1-HV-B43 | Học vần | uôt ươt | 112 | — |
| TV-K1-HV-B44 | Học vần | ÔN TẬP at ăt ât ot ôt ơt et êt it ut ưt iêt yêt uôt ươt | 114 | — |
| TV-K1-HV-B45 | Học vần | am ăm âm | 116 | — |
| TV-K1-HV-B46 | Học vần | om ôm ơm | 119 | — |
| TV-K1-HV-B47 | Học vần | em êm im | 121 | — |
| TV-K1-HV-B48 | Học vần | um uôm | 123 | — |
| TV-K1-HV-B49 | Học vần | ươm iêm yêm | 126 | — |
| TV-K1-HV-B50 | Học vần | ÔN TẬP am ăm âm om ôm ơm em êm im um uôm ươm iêm yêm | 128 | — |
| TV-K1-HV-B51 | Học vần | ap ăp âp | 130 | — |
| TV-K1-HV-B52 | Học vần | op ôp ơp | 133 | — |
| TV-K1-HV-B53 | Học vần | ep êp ip | 135 | — |
| TV-K1-HV-B54 | Học vần | up ươp iêp | 137 | — |
| TV-K1-HV-B55 | Học vần | ÔN TẬP ap ăp âp op ôp ơp ep êp ip up ươp iêp | 140 | — |
| TV-K1-HV-B56 | Học vần | ang ăng âng | 142 | — |
| TV-K1-HV-B57 | Học vần | ong ông | 144 | — |
| TV-K1-HV-B58 | Học vần | ung ưng | 146 | — |
| TV-K1-HV-B59 | Học vần | iêng uông ương | 149 | — |
| TV-K1-HV-B60 | Học vần | anh ênh inh | 151 | — |
| TV-K1-HV-B61 | Học vần | ÔN TẬP ang ăng âng ong ông ung ưng iêng uông ương anh ênh inh | 154 | — |
| TV-K1-HV-B62 | Học vần | ac ăc âc | 156 | — |
| TV-K1-HV-B63 | Học vần | oc ôc | 158 | — |
| TV-K1-HV-B64 | Học vần | uc ưc | 161 | — |
| TV-K1-HV-B65 | Học vần | iêc uôc ươc | 163 | — |
| TV-K1-HV-B66 | Học vần | ach êch ich | 166 | — |
| TV-K1-HV-B67 | Học vần | ÔN TẬP ac ăc âc oc ôc uc ưc iêc uôc ươc ach êch ich | 168 | — |
| TV-K1-HV-B68 | Học vần | oa oe | 170 | — |
| TV-K1-HV-B69 | Học vần | oai oay | 173 | — |
| TV-K1-HV-B70 | Học vần | oan oăn | 175 | — |
| TV-K1-HV-B71 | Học vần | oang oăng oanh | 177 | — |
| TV-K1-HV-B72 | Học vần | oat oăt | 180 | — |
| TV-K1-HV-B73 | Học vần | oac oăc oach | 182 | — |
| TV-K1-HV-B74 | Học vần | ÔN TẬP oa oe oai oay oan oăn oang oăng oanh oat oăt oac oăc oach | 185 | — |
| TV-K1-HV-B75 | Học vần | uê uy uơ | 187 | — |
| TV-K1-HV-B76 | Học vần | uya uây | 189 | — |
| TV-K1-HV-B77 | Học vần | uân uât | 191 | — |
| TV-K1-HV-B78 | Học vần | uyên uyêt uyt | 194 | — |
| TV-K1-HV-B79 | Học vần | VẦN ÍT DÙNG uyu uynh uych uênh uêch | 196 | — |
| TV-K1-HV-B80 | Học vần | eng ec uêu oao oeo oam oăm | 199 | — |
| TV-K1-HV-B81 | Học vần | ÔN TẬP | 201 | — |
| TV-K1-HV-B82 | Học vần | KIỂM TRA, ĐÁNH GIÁ | 203 | — |

### Tiếng Việt – Kỳ 1 – Luyện tập tổng hợp (32 mục)

| Mã bài | Chủ điểm/chủ đề | Tên bài theo mục lục HD GV | Trang GV | Trang HV* |
|---|---|---|---:|---:|
| TV-K1-LTTH-B01 | GIA ĐÌNH | CHIẾC ÁO MỚI NGÀY XUÂN | 204 | — |
| TV-K1-LTTH-B02 | GIA ĐÌNH | KHÚC HÁT RU NHỮNG EM BÉ LỚN TRÊN LƯNG MẸ | 206 | — |
| TV-K1-LTTH-B03 | GIA ĐÌNH | CON YÊU BỐ | 208 | — |
| TV-K1-LTTH-B04 | THIÊN NHIÊN ĐẤT NƯỚC | SỰ TÍCH VÙNG ĐẤT ĐỎ TÂY NGUYÊN | 210 | — |
| TV-K1-LTTH-B05 | THIÊN NHIÊN ĐẤT NƯỚC | VIỆT NAM | 213 | — |
| TV-K1-LTTH-B06 | THIÊN NHIÊN ĐẤT NƯỚC | HƯƠNG RỪNG | 215 | — |
| TV-K1-LTTH-B07 | CUỘC SỐNG QUANH TA | TIẾNG THÁC LENG GUNG | 218 | — |
| TV-K1-LTTH-B08 | CUỘC SỐNG QUANH TA | LỜI CỦA CÂY | 220 | — |
| TV-K1-LTTH-B09 | CUỘC SỐNG QUANH TA | BUỔI SÁNG MÙA HÈ TRONG THUNG LŨNG | 222 | — |
| TV-K1-LTTH-B10 | CUỘC SỐNG QUANH TA | TẤM GƯƠNG HIẾU HỌC | 224 | — |
| TV-K1-LTTH-B11 | CUỘC SỐNG QUANH TA | EM YÊU NHÀ EM | 227 | — |
| TV-K1-LTTH-B12 | CUỘC SỐNG QUANH TA | CHỊ THOA CHĂM HỌC | 229 | — |
| TV-K1-LTTH-B13 | THIÊN NHIÊN – ĐẤT NƯỚC | ĐÁM MÂY ĐEN | 231 | — |
| TV-K1-LTTH-B14 | THIÊN NHIÊN – ĐẤT NƯỚC | CON CHIM CHIỀN CHIỆN | 233 | — |
| TV-K1-LTTH-B15 | THIÊN NHIÊN – ĐẤT NƯỚC | RỪNG CỌ QUÊ TÔI | 236 | — |
| TV-K1-LTTH-B16 | CUỘC SỐNG QUANH TA | LÃO NÔNG NGƯỜI MÔNG TRỒNG RỪNG | 238 | — |
| TV-K1-LTTH-B17 | CUỘC SỐNG QUANH TA | TIẾNG RU | 240 | — |
| TV-K1-LTTH-B18 | CUỘC SỐNG QUANH TA | TIẾT KIỆM NƯỚC | 243 | — |
| TV-K1-LTTH-B19 | GIA ĐÌNH | CUỘC SỐNG CỦA GIA ĐÌNH CÁ CON | 245 | — |
| TV-K1-LTTH-B20 | GIA ĐÌNH | LỬA ẤM BẢN HON | 247 | — |
| TV-K1-LTTH-B21 | GIA ĐÌNH | VỀ THĂM BÀ | 250 | — |
| TV-K1-LTTH-B22 | THIÊN NHIÊN ĐẤT NƯỚC | TÀI NGUYÊN RỪNG VIỆT NAM | 252 | — |
| TV-K1-LTTH-B23 | THIÊN NHIÊN ĐẤT NƯỚC | CA DAO VỀ QUÊ HƯƠNG ĐẤT NƯỚC | 254 | — |
| TV-K1-LTTH-B24 | THIÊN NHIÊN ĐẤT NƯỚC | LÀM SẠCH MÔI TRƯỜNG | 256 | — |
| TV-K1-LTTH-B25 | CUỘC SỐNG QUANH TA | TƯƠNG THÂN TƯƠNG ÁI | 259 | — |
| TV-K1-LTTH-B26 | CUỘC SỐNG QUANH TA | NHỚ ƠN | 261 | — |
| TV-K1-LTTH-B27 | CUỘC SỐNG QUANH TA | CÓ CÔNG MÀI SẮT CÓ NGÀY NÊN KIM | 264 | — |
| TV-K1-LTTH-B28 | XÂY DỰNG VÀ BẢO VỆ TỔ QUỐC | CHÀNG TRAI LÀNG PHÙ ỦNG | 266 | — |
| TV-K1-LTTH-B29 | XÂY DỰNG VÀ BẢO VỆ TỔ QUỐC | CỘT CỜ HÀ NỘI | 269 | — |
| TV-K1-LTTH-B30 | XÂY DỰNG VÀ BẢO VỆ TỔ QUỐC | NGƯỜI CON GÁI ANH HÙNG | 271 | — |
| TV-K1-LTTH-B31 | XÂY DỰNG VÀ BẢO VỆ TỔ QUỐC | ÔN TẬP | 274 | — |
| TV-K1-LTTH-B32 | XÂY DỰNG VÀ BẢO VỆ TỔ QUỐC | TỰ ĐÁNH GIÁ KẾT QUẢ HỌC TẬP | 275 | — |

### Tiếng Việt – Kỳ 2 (35 mục)

| Mã bài | Chủ điểm/chủ đề | Tên bài theo mục lục HD GV | Trang GV | Trang HV* |
|---|---|---|---:|---:|
| TV-K2-B01 | Tuổi trẻ, trách nhiệm và ước mơ | Một sáng thu xưa | 18 | — |
| TV-K2-B02 | Tuổi trẻ, trách nhiệm và ước mơ | Chiều biên giới | 21 | — |
| TV-K2-B03 | Tuổi trẻ, trách nhiệm và ước mơ | Bầu trời tự do | 25 | — |
| TV-K2-B04 | Chuyện học hành | Học hay, làm giỏi | 28 | — |
| TV-K2-B05 | Chuyện học hành | Khi trang sách mở ra | 31 | — |
| TV-K2-B06 | Chuyện học hành | Người thầy của muôn đời | 35 | — |
| TV-K2-B07 | Nghề nghiệp | Món quà quý nhất | 38 | — |
| TV-K2-B08 | Nghề nghiệp | Tục ngữ về nghề nghiệp | 42 | — |
| TV-K2-B09 | Nghề nghiệp | Chị Lý làm giàu | 45 | — |
| TV-K2-B10 | Bài học từ cuộc sống | Cây cầu | 49 | — |
| TV-K2-B11 | Bài học từ cuộc sống | Tục ngữ về cuộc sống | 52 | — |
| TV-K2-B12 | Bài học từ cuộc sống | Tay trái và tay phải | 55 | — |
| TV-K2-B13 | Mái ấm gia đình | Quà tặng cha | 59 | — |
| TV-K2-B14 | Mái ấm gia đình | Gấp lá cơm nếp | 62 | — |
| TV-K2-B15 | Mái ấm gia đình | Hai anh em | 66 | — |
| TV-K2-B16 | Những người quanh ta | Bàn chân kì diệu | 69 | — |
| TV-K2-B17 | Những người quanh ta | Tiếng kẻng cô nuôi cá | 72 | — |
| TV-K2-B18 | Những người quanh ta | A Cháng đi cày | 76 | — |
| TV-K2-B19 | Những người quanh ta | Ôn tập | 80 | — |
| TV-K2-B20 | Thiên nhiên muôn màu | Chiếc rễ đa tròn | 83 | — |
| TV-K2-B21 | Thiên nhiên muôn màu | Trái chín | 86 | — |
| TV-K2-B22 | Thiên nhiên muôn màu | Chim rừng Tây Nguyên | 90 | — |
| TV-K2-B23 | Thành thị và nông thôn | Mồ côi xử kiện | 94 | — |
| TV-K2-B24 | Thành thị và nông thôn | Quê mới | 97 | — |
| TV-K2-B25 | Thành thị và nông thôn | Âm thanh thành phố | 100 | — |
| TV-K2-B26 | Bảo vệ môi trường | Rừng gỗ quý | 103 | — |
| TV-K2-B27 | Bảo vệ môi trường | Tiếng chổi tre | 107 | — |
| TV-K2-B28 | Bảo vệ môi trường | Môi trường sống của chúng ta | 110 | — |
| TV-K2-B29 | Quê hương, đất nước | Sự tích Hồ Gươm | 114 | — |
| TV-K2-B30 | Quê hương, đất nước | Việt Nam quê hương ta | 117 | — |
| TV-K2-B31 | Quê hương, đất nước | Phong cảnh quê Bác | 121 | — |
| TV-K2-B32 | Nhìn ra thế giới | Từ chú bồ câu đến in-tơ-nét | 124 | — |
| TV-K2-B33 | Nhìn ra thế giới | Cá sấu sợ cá mập | 128 | — |
| TV-K2-B34 | Nhìn ra thế giới | Một số thư viện nổi tiếng trên thế giới | 131 | — |
| TV-K2-B35 | Nhìn ra thế giới | Ôn tập – Đánh giá cuối năm/cuối kì 2 | 135 | — |

### Tiếng Việt – Kỳ 3 (34 mục)

| Mã bài | Chủ điểm/chủ đề | Tên bài theo mục lục HD GV | Trang GV | Trang HV* |
|---|---|---|---:|---:|
| TV-K3-B01 | Cuộc sống thường ngày | Gieo ngày mới | 19 | — |
| TV-K3-B02 | Cuộc sống thường ngày | Những ngọn hải đăng | 24 | — |
| TV-K3-B03 | Cuộc sống thường ngày | Ngày như thế nào là đẹp? | 28 | — |
| TV-K3-B04 | Những bài học trong trang sách | Vườn trong thư viện | 32 | — |
| TV-K3-B05 | Những bài học trong trang sách | Thầy giáo của tôi | 37 | — |
| TV-K3-B06 | Những bài học trong trang sách | Nhà bác học không ngừng học | 41 | — |
| TV-K3-B07 | Lao động và việc làm | Nghề dệt thổ cẩm ở xóm Chiềng | 44 | — |
| TV-K3-B08 | Lao động và việc làm | Đoàn thuyền đánh cá | 48 | — |
| TV-K3-B09 | Lao động và việc làm | Vào nghề | 53 | — |
| TV-K3-B10 | Ý thức công dân | Trách nhiệm của thanh niên đối với nhà nước và xã hội | 57 | — |
| TV-K3-B11 | Ý thức công dân | Thơ tình người lính biển | 61 | — |
| TV-K3-B12 | Ý thức công dân | Những bậc đá chạm mây | 65 | — |
| TV-K3-B13 | Gia đình và dòng họ | Đạo làm con | 68 | — |
| TV-K3-B14 | Gia đình và dòng họ | Câu chuyện của Kiến anh | 72 | — |
| TV-K3-B15 | Gia đình và dòng họ | Bà cháu | 75 | — |
| TV-K3-B16 | Tình làng nghĩa xóm | Tiếng ru | 79 | — |
| TV-K3-B17 | Tình làng nghĩa xóm | Người làm đồ chơi | 83 | — |
| TV-K3-B18 | Tình làng nghĩa xóm | Ba điều ước | 87 | — |
| TV-K3-B19 | Tình làng nghĩa xóm | Ôn tập – Tự đánh giá giữa kì 3 | 90 | — |
| TV-K3-B20 | Các mùa trong năm | Mùa hạ đi đâu | 91 | — |
| TV-K3-B21 | Các mùa trong năm | Gió lạnh đầu mùa | 96 | — |
| TV-K3-B22 | Các mùa trong năm | Chuyện bốn mùa | 99 | — |
| TV-K3-B23 | Phong tục, tập quán | Nhà rông ở Tây Nguyên | 103 | — |
| TV-K3-B24 | Phong tục, tập quán | Lễ hội xuống đồng | 106 | — |
| TV-K3-B25 | Phong tục, tập quán | Bánh chưng, bánh giầy | 110 | — |
| TV-K3-B26 | Thắng cảnh đất nước | Đà Lạt | 113 | — |
| TV-K3-B27 | Thắng cảnh đất nước | Vàm Cỏ Đông | 117 | — |
| TV-K3-B28 | Thắng cảnh đất nước | Sự tích hồ Ba Bể | 121 | — |
| TV-K3-B29 | Việt Nam – Đất nước – Con người | Khắp miền đất nước | 125 | — |
| TV-K3-B30 | Việt Nam – Đất nước – Con người | Cây và hoa bên lăng Bác | 128 | — |
| TV-K3-B31 | Việt Nam – Đất nước – Con người | Hai Bà Trưng | 132 | — |
| TV-K3-B32 | Ngôi nhà chung | Một mái nhà chung | 136 | — |
| TV-K3-B33 | Ngôi nhà chung | Chuyện quả bầu | 140 | — |
| TV-K3-B34 | Ngôi nhà chung | Ôn tập – Đánh giá cuối năm/cuối kì 3 | 144 | — |

### Toán – Kỳ 1 (30 mục)

| Mã bài | Chủ điểm/chủ đề | Tên bài theo mục lục HD GV | Trang GV | Trang HV* |
|---|---|---|---:|---:|
| TOAN-K1-B01 | — | CÁC SỐ TỪ 1 ĐẾN 9 | 39 | 7 |
| TOAN-K1-B02 | — | CÁC SỐ 0 VÀ SỐ 10 | 42 | 12 |
| TOAN-K1-B03 | — | SO SÁNH CÁC SỐ TRONG PHẠM VI 10 | 45 | 15 |
| TOAN-K1-B04 | — | PHÉP CỘNG TRONG PHẠM VI 10 | 48 | 21 |
| TOAN-K1-B05 | — | BẢNG CỘNG TRONG PHẠM VI 10 | 51 | 25 |
| TOAN-K1-B06 | — | PHÉP TRỪ TRONG PHẠM VI 10 | 52 | 28 |
| TOAN-K1-B07 | — | BẢNG TRỪ TRONG PHẠM VI 10 | 55 | 31 |
| TOAN-K1-B08 | — | LUYỆN TẬP CHUNG | 61 | 34 |
| TOAN-K1-B09 | — | HÌNH VUÔNG, HÌNH TRÒN, HÌNH TAM GIÁC, HÌNH CHỮ NHẬT | 64 | 36 |
| TOAN-K1-B10 | — | CÁC SỐ TRONG PHẠM VI 20 | 67 | 39 |
| TOAN-K1-B11 | — | CÁC SỐ CÓ HAI CHỮ SỐ TỪ 21 ĐẾN 99 | 70 | 43 |
| TOAN-K1-B12 | — | CHỤC VÀ ĐƠN VỊ | 74 | 47 |
| TOAN-K1-B13 | — | BẢNG CÁC SỐ TỪ 1 ĐẾN 100 | 79 | 51 |
| TOAN-K1-B14 | — | SO SÁNH CÁC SỐ TRONG PHẠM VI 100 | 82 | 55 |
| TOAN-K1-B15 | — | KHỐI HỘP CHỮ NHẬT, KHỐI LẬP PHƯƠNG | 85 | 58 |
| TOAN-K1-B16 | — | PHÉP CỘNG (không nhớ) TRONG PHẠM VI 20 | 88 | 61 |
| TOAN-K1-B17 | — | PHÉP TRỪ (không nhớ) TRONG PHẠM VI 20 | 91 | 65 |
| TOAN-K1-B18 | — | ĐO DỘ DÀI | 94 | 68 |
| TOAN-K1-B19 | — | CÁC NGÀY TRONG TUẦN. THỰC HÀNH XEM LỊCH | 98 | 72 |
| TOAN-K1-B20 | — | ĐỒNG HỒ THỜI GIAN | 102 | 76 |
| TOAN-K1-B21 | — | PHÉP CỘNG (không nhớ) TRONG PHẠM VI 100 | 105 | 80 |
| TOAN-K1-B22 | — | PHÉP TRỪ (không nhớ) TRONG PHẠM VI 100 | 109 | 83 |
| TOAN-K1-B23 | — | LUYỆN TẬP CHUNG | 112 | 86 |
| TOAN-K1-B24 | — | CỘNG, TRỪ CÁC SỐ TRÒN CHỤC | 115 | 89 |
| TOAN-K1-B25 | — | PHÉP CỘNG (có nhớ) TRONG PHẠM VI 20 | 119 | 92 |
| TOAN-K1-B26 | — | PHÉP TRỪ (có nhớ) TRONG PHẠM VI 20 | 123 | 97 |
| TOAN-K1-B27 | — | PHÉP CỘNG (có nhớ) TRONG PHẠM VI 100 | 127 | 103 |
| TOAN-K1-B28 | — | PHÉP TRỪ (có nhớ) TRONG PHẠM VI 100 | 131 | 106 |
| TOAN-K1-B29 | — | LUYỆN TẬP CHUNG | 135 | 109 |
| TOAN-K1-B30 | — | ÔN TẬP CUỐI KỲ | 140 | 114 |

### Toán – Kỳ 2 (41 mục)

| Mã bài | Chủ điểm/chủ đề | Tên bài theo mục lục HD GV | Trang GV | Trang HV* |
|---|---|---|---:|---:|
| TOAN-K2-B01 | — | ÔN TẬP CÁC SỐ TRONG PHẠM VI 100 | 41 | — |
| TOAN-K2-B02 | — | ÔN TẬP VỀ PHÉP CỘNG, PHÉP TRỪ CÁC SỐ TRONG PHẠM VI 100 | 45 | — |
| TOAN-K2-B03 | — | TIA SỐ. SỐ LIỀN TRƯỚC, SỐ LIỀN SAU | 48 | — |
| TOAN-K2-B04 | — | SỐ HẠNG, TỔNG. SỐ BỊ TRỪ, SỐ TRỪ, HIỆU | 52 | — |
| TOAN-K2-B05 | — | BÀI TOÁN VỀ NHIỀU HƠN. BÀI TOÁN VỀ ÍT HƠN | 55 | — |
| TOAN-K2-B06 | — | HÌNH TỨ GIÁC | 59 | — |
| TOAN-K2-B07 | — | ĐIỂM, ĐOẠN THẲNG, ĐƯỜNG THẲNG, ĐƯỜNG CONG, ĐƯỜNG GẤP KHÚC | 62 | — |
| TOAN-K2-B08 | — | ĐỘ DÀI ĐOẠN THẲNG, ĐỘ DÀI ĐƯỜNG GẤP KHÚC | 67 | — |
| TOAN-K2-B09 | — | GIỜ, PHÚT. THỰC HÀNH XEM ĐỒNG HỒ | 71 | — |
| TOAN-K2-B10 | — | NGÀY, THÁNG, NĂM. THỰC HÀNH XEM LỊCH | 76 | — |
| TOAN-K2-B11 | — | PHÉP NHÂN. THỪA SỐ, TÍCH | 81 | — |
| TOAN-K2-B12 | — | BẢNG NHÂN 2. BẢNG NHÂN 5 | 85 | — |
| TOAN-K2-B13 | — | BẢNG NHÂN 3. BẢNG NHÂN 4 | 89 | — |
| TOAN-K2-B14 | — | BẢNG NHÂN 6. BẢNG NHÂN 7 | 93 | — |
| TOAN-K2-B15 | — | BẢNG NHÂN 8. BẢNG NHÂN 9 | 98 | — |
| TOAN-K2-B16 | — | LUYỆN TẬP CHUNG | 102 | — |
| TOAN-K2-B17 | — | PHÉP CHIA, SỐ BỊ CHIA, SỐ CHIA, THƯƠNG | 106 | — |
| TOAN-K2-B18 | — | BẢNG CHIA 2. BẢNG CHIA 5 | 111 | — |
| TOAN-K2-B19 | — | BẢNG CHIA 3. BẢNG CHIA 4 | 115 | — |
| TOAN-K2-B20 | — | BẢNG CHIA 6. BẢNG CHIA 7 | 118 | — |
| TOAN-K2-B21 | — | BẢNG CHIA 8. BẢNG CHIA 9 | 121 | — |
| TOAN-K2-B22 | — | LUYỆN TẬP CHUNG | 125 | — |
| TOAN-K2-B23 | — | KHỐI TRỤ. KHỐI CẦU | 129 | — |
| TOAN-K2-B24 | — | ĐƠN VỊ, CHỤC, TRĂM, NGHÌN | 132 | — |
| TOAN-K2-B25 | — | CÁC SỐ CÓ BA CHỮ SỐ | 136 | — |
| TOAN-K2-B26 | — | SO SÁNH CÁC SỐ CÓ BA CHỮ SỐ | 140 | — |
| TOAN-K2-B27 | — | CỘNG TRỪ CÁC SỐ TRÒN CHỤC, TRÒN TRĂM TRONG PHẠM VI 1000 | 144 | — |
| TOAN-K2-B28 | — | ĐỀ-XI-MÉT, MI-LI-MÉT | 147 | — |
| TOAN-K2-B29 | — | MÉT, KI-LÔ-MÉT | 151 | — |
| TOAN-K2-B30 | — | KI-LÔ-GAM, GAM | 155 | — |
| TOAN-K2-B31 | — | LÍT, MI-LI-LÍT | 159 | — |
| TOAN-K2-B32 | — | PHÉP CỘNG (không nhớ) TRONG PHẠM VI 1000 | 163 | — |
| TOAN-K2-B33 | — | PHÉP TRỪ (không nhớ) TRONG PHẠM VI 1000 | 167 | — |
| TOAN-K2-B34 | — | PHÉP CỘNG (có nhớ) TRONG PHẠM VI 1000 | 171 | — |
| TOAN-K2-B35 | — | PHÉP TRỪ (có nhớ) TRONG PHẠM VI 1000 | 175 | — |
| TOAN-K2-B36 | — | LUYỆN TẬP CHUNG | 179 | — |
| TOAN-K2-B37 | — | TIỀN VIỆT NAM | 182 | — |
| TOAN-K2-B38 | — | THU THẬP, PHÂN LOẠI, KIỂM ĐẾM | 187 | — |
| TOAN-K2-B39 | — | BIỂU ĐỒ TRANH | 190 | — |
| TOAN-K2-B40 | — | CHẮC CHẮN, CÓ THỂ, KHÔNG THỂ | 194 | — |
| TOAN-K2-B41 | — | ÔN TẬP CỐI KỲ | 197 | — |

### Toán – Kỳ 3 (38 mục)

| Mã bài | Chủ điểm/chủ đề | Tên bài theo mục lục HD GV | Trang GV | Trang HV* |
|---|---|---|---:|---:|
| TOAN-K3-B01 | — | ÔN TẬP CÁC SỐ TRONG PHẠM VI 1 000 | 45 | — |
| TOAN-K3-B02 | — | ÔN TẬP VỀ PHÉP CỘNG, PHÉP TRỪ CÁC SỐ TRONG PHẠM VI 1 000 | 49 | — |
| TOAN-K3-B03 | — | ÔN TẬP VỀ PHÉP NHÂN, PHÉP CHIA | 53 | — |
| TOAN-K3-B04 | — | ÔN TẬP VỀ HÌNH HỌC VÀ ĐO LƯỜNG | 55 | — |
| TOAN-K3-B05 | — | CÁC SỐ TRONG PHẠM VI 10 000 | 59 | — |
| TOAN-K3-B06 | — | CÁC SỐ TRONG PHẠM VI 100 000 | 63 | — |
| TOAN-K3-B07 | — | SO SÁNH CÁC SỐ TRONG PHẠM VI 100 000 | 67 | — |
| TOAN-K3-B08 | — | LÀM TRÒN SỐ | 70 | — |
| TOAN-K3-B09 | — | LÀM QUEN VỚI CHỮ SỐ LA MÃ | 72 | — |
| TOAN-K3-B10 | — | PHÉP CỘNG TRONG PHẠM VI 100 000 | 75 | — |
| TOAN-K3-B11 | — | PHÉP TRỪ TRONG PHẠM VI 100 000 | 79 | — |
| TOAN-K3-B12 | — | NHÂN VỚI SỐ CÓ MỘT CHỮ SỐ (không nhớ) | 83 | — |
| TOAN-K3-B13 | — | NHÂN VỚI SỐ CÓ MỘT CHỮ SỐ (có nhớ) | 86 | — |
| TOAN-K3-B14 | — | PHÉP CHIA HẾT, PHÉP CHIA CÓ DƯ | 90 | — |
| TOAN-K3-B15 | — | CHIA SỐ CÓ NHIỀU CHỮ SỐ CHO SỐ CÓ MỘT CHỮ SỐ | 94 | — |
| TOAN-K3-B16 | — | CHIA SỐ CÓ NHIỀU CHỮ SỐ CHO SỐ CÓ MỘT CHỮ SỐ (tiếp theo) | 98 | — |
| TOAN-K3-B17 | — | LUYỆN TẬP CHUNG | 102 | — |
| TOAN-K3-B18 | — | GẤP MỘT SỐ LÊN MỘT SỐ LẦN | 105 | — |
| TOAN-K3-B19 | — | GIẢM MỘT SỐ ĐI MỘT SỐ LẦN | 109 | — |
| TOAN-K3-B20 | — | MỘT PHẦN MẤY | 112 | — |
| TOAN-K3-B21 | — | SO SÁNH SỐ LỚN GẤP MẤY LẦN SỐ BÉ | 114 | — |
| TOAN-K3-B22 | — | LÀM QUEN VỚI BIỂU THỨC SỐ. TÍNH GIÁ TRỊ CỦA BIỂU THỨC SỐ | 118 | — |
| TOAN-K3-B23 | — | TÌM THÀNH PHẦN CHƯA BIẾT CỦA PHÉP TÍNH | 122 | — |
| TOAN-K3-B24 | — | LUYỆN TẬP CHUNG | 126 | — |
| TOAN-K3-B25 | — | NHIỆT ĐỘ | 129 | — |
| TOAN-K3-B26 | — | GÓC VUÔNG, GÓC KHÔNG VUÔNG | 132 | — |
| TOAN-K3-B27 | — | TAM GIÁC, TỨ GIÁC. HÌNH CHỮ NHẬT, HÌNH VUÔNG | 135 | — |
| TOAN-K3-B28 | — | CHU VI HÌNH TAM GIÁC, CHU VI HÌNH TỨ GIÁC. CHU VI HÌNH CHỮ NHẬT, CHU VI HÌNH VUÔNG | 138 | — |
| TOAN-K3-B29 | — | ĐIỂM Ở GIỮA. TRUNG ĐIỂM CỦA ĐOẠN THẲNG | 143 | — |
| TOAN-K3-B30 | — | HÌNH TRÒN, TÂM, ĐƯỜNG KÍNH, BÁN KÍNH. VẼ TRANG TRÍ HÌNH TRÒN | 146 | — |
| TOAN-K3-B31 | — | KHỐI HỘP CHỮ NHẬT. KHỐI LẬP PHƯƠNG | 149 | — |
| TOAN-K3-B32 | — | THỰC HÀNH XEM ĐỒNG HỒ | 152 | — |
| TOAN-K3-B33 | — | THÁNG-NĂM | 154 | — |
| TOAN-K3-B34 | — | DIỆN TÍCH. ĐƠN VỊ ĐO DIỆN TÍCH. XĂNG-TI-MÉT VUÔNG. MÉT VUÔNG | 157 | — |
| TOAN-K3-B35 | — | DIỆN TÍCH HÌNH CHỮ NHẬT. DIỆN TÍCH HÌNH VUÔNG | 160 | — |
| TOAN-K3-B36 | — | BẢNG THỐNG KÊ SỐ LIỆU | 164 | — |
| TOAN-K3-B37 | — | KHẢ NĂNG XẢY RA CỦA MỘT SỰ KIỆN | 167 | — |
| TOAN-K3-B38 | — | ÔN TẬP CUỐI KỲ | 169 | — |

### Tự nhiên và Xã hội – Kỳ 2 (22 mục)

| Mã bài | Chủ điểm/chủ đề | Tên bài theo mục lục HD GV | Trang GV | Trang HV* |
|---|---|---|---:|---:|
| TNXH-K2-B01 | Gia đình | Gia đình | 13 | — |
| TNXH-K2-B02 | Gia đình | Nghề nghiệp của các thành viên trong gia đình | 17 | — |
| TNXH-K2-B03 | Gia đình | Nhà ở và đồ dùng trong gia đình | 20 | — |
| TNXH-K2-B04 | Gia đình | Giữ vệ sinh nhà ở và phòng tránh ngộ độc khi ở nhà | 24 | — |
| TNXH-K2-B05 | Gia đình | Ôn tập chủ đề Gia đình | 29 | — |
| TNXH-K2-B06 | Cộng đồng địa phương | Các thành viên, nhiệm vụ của một số thành viên trong lớp học | 32 | — |
| TNXH-K2-B07 | Cộng đồng địa phương | Một số công việc của người dân trong cộng đồng | 36 | — |
| TNXH-K2-B08 | Cộng đồng địa phương | Một số hoạt động mua bán hàng hóa, lễ hội ở địa phương | 39 | — |
| TNXH-K2-B09 | Cộng đồng địa phương | An toàn khi tham gia giao thông | 42 | — |
| TNXH-K2-B10 | Cộng đồng địa phương | Ôn tập chủ đề Cộng đồng địa phương | 46 | — |
| TNXH-K2-B11 | Thực vật và động vật | Môi trường sống của thực vật và động vật | 48 | — |
| TNXH-K2-B12 | Thực vật và động vật | Bảo vệ môi trường sống của thực vật và động vật | 52 | — |
| TNXH-K2-B13 | Thực vật và động vật | Thực hành tìm hiểu môi trường sống của thực vật và động vật | 56 | — |
| TNXH-K2-B14 | Thực vật và động vật | Chăm sóc, bảo vệ cây trồng, vật nuôi | 59 | — |
| TNXH-K2-B15 | Thực vật và động vật | Ôn tập chủ đề Thực vật và động vật | 63 | — |
| TNXH-K2-B16 | Con người và sức khỏe | Giữ vệ sinh và chăm sóc cơ thể | 65 | — |
| TNXH-K2-B17 | Con người và sức khỏe | Ăn uống, vận động và nghỉ ngơi hợp lý | 77 | — |
| TNXH-K2-B18 | Con người và sức khỏe | Giữ an toàn cho cơ thể | 84 | — |
| TNXH-K2-B19 | Con người và sức khỏe | Ôn tập chủ đề Con người và sức khỏe | 88 | — |
| TNXH-K2-B20 | Trái Đất và bầu trời | Thời tiết và các mùa trong năm | 91 | — |
| TNXH-K2-B21 | Trái Đất và bầu trời | Một số thiên tai thường gặp | 98 | — |
| TNXH-K2-B22 | Trái Đất và bầu trời | Ôn tập chủ đề Trái Đất và bầu trời | 108 | — |

### Tự nhiên và Xã hội – Kỳ 3 (27 mục)

| Mã bài | Chủ điểm/chủ đề | Tên bài theo mục lục HD GV | Trang GV | Trang HV* |
|---|---|---|---:|---:|
| TNXH-K3-B01 | Gia đình | Các thế hệ trong gia đình và họ hàng nội ngoại | 11 | — |
| TNXH-K3-B02 | Gia đình | Một số kỉ niệm đáng nhớ của gia đình | 16 | — |
| TNXH-K3-B03 | Gia đình | Phòng tránh hỏa hoạn khi ở nhà và vệ sinh xung quanh nhà | 20 | — |
| TNXH-K3-B04 | Gia đình | Ôn tập chủ đề Gia đình | 25 | — |
| TNXH-K3-B05 | Cộng đồng địa phương | Hoạt động kết nối với xã hội | 27 | — |
| TNXH-K3-B06 | Cộng đồng địa phương | Hoạt động sản xuất nông nghiệp | 31 | — |
| TNXH-K3-B07 | Cộng đồng địa phương | Hoạt động sản xuất công nghiệp và thủ công | 35 | — |
| TNXH-K3-B08 | Cộng đồng địa phương | Tiêu dùng tiết kiệm, bảo vệ môi trường | 41 | — |
| TNXH-K3-B09 | Cộng đồng địa phương | Di tích lịch sử – văn hóa và cảnh quan thiên nhiên | 44 | — |
| TNXH-K3-B10 | Cộng đồng địa phương | Ôn tập chủ đề Cộng đồng địa phương | 48 | — |
| TNXH-K3-B11 | Thực vật và động vật | Các bộ phận của thực vật | 51 | — |
| TNXH-K3-B12 | Thực vật và động vật | Các bộ phận của động vật | 57 | — |
| TNXH-K3-B13 | Thực vật và động vật | Sử dụng hợp lí thực vật và động vật | 60 | — |
| TNXH-K3-B14 | Thực vật và động vật | Ôn tập chủ đề Thực vật và động vật | 64 | — |
| TNXH-K3-B15 | Con người và sức khỏe | Cơ quan vận động | 66 | — |
| TNXH-K3-B16 | Con người và sức khỏe | Cơ quan hô hấp | 70 | — |
| TNXH-K3-B17 | Con người và sức khỏe | Cơ quan bài tiết nước tiểu | 74 | — |
| TNXH-K3-B18 | Con người và sức khỏe | Cơ quan tiêu hóa | 78 | — |
| TNXH-K3-B19 | Con người và sức khỏe | Cơ quan tuần hoàn | 82 | — |
| TNXH-K3-B20 | Con người và sức khỏe | Cơ quan thần kinh | 86 | — |
| TNXH-K3-B21 | Con người và sức khỏe | Thức ăn, đồ uống có lợi cho sức khỏe và một số chất gây hại đối với cơ thể | 90 | — |
| TNXH-K3-B22 | Con người và sức khỏe | Ôn tập chủ đề Con người và sức khỏe | 93 | — |
| TNXH-K3-B23 | Trái Đất và bầu trời | Bốn phương trong không gian | 95 | — |
| TNXH-K3-B24 | Trái Đất và bầu trời | Các đới khí hậu trên Trái Đất | 99 | — |
| TNXH-K3-B25 | Trái Đất và bầu trời | Bề mặt Trái Đất | 100 | — |
| TNXH-K3-B26 | Trái Đất và bầu trời | Trái Đất trong hệ Mặt Trời | 104 | — |
| TNXH-K3-B27 | Trái Đất và bầu trời | Ôn tập chủ đề Trái Đất và bầu trời | 107 | — |

*Trang HV: chỉ ghi các trang đã đối chiếu từ mục lục tài liệu học viên, cần kiểm tra lại trước khi biên soạn. Mặc định mọi mục chưa xây dựng học liệu/chưa được GV duyệt.
