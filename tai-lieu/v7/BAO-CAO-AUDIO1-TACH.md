# Báo cáo tách và gắn audio1 (Đ41–Đ254)

Ngày 08/12/2026. Nguồn: audio1.rar (11 tệp WAV gộp, 24 kHz, 1 kênh) và danh sách lời đọc trong tệp "Gói tối ưu tạo âm thanh còn thiếu cho Google AI Studio1 (1).docx".

## Kết quả

- Danh sách trong docx có 214 đoạn (Đ41–Đ254). Mã tệp, thư mục và lời đọc khớp đủ 214/214 với danh mục `tai-lieu/v7/AM-THANH-CON-THIEU-V7.csv` (bảng mã Đ239–Đ254 trong docx bị trống, đã đối chiếu theo lời đọc).
- Đã tách đủ 214 đoạn. **Đã gắn 211 tệp vào ứng dụng**, thử phát trong app 211/211 đúng mã. **Giữ lại 3 tệp** (Đ219, Đ223, Đ239) vì nghi đọc thừa; để trong thư mục `can-nghe-lai/`.
- Ứng dụng hiện có 263 tệp MP3. Danh sách còn thiếu giảm từ 545 xuống 334 dòng (gồm 3 tệp đang giữ lại).
- Kiểm thử lại: đăng nhập và phân quyền 82/82, phát âm 41/41.

## Cách tách

Máy không nghe hiểu được lời nên không nhận ra chữ. Cách làm: dò khoảng lặng giữa các đoạn, rồi đối chiếu độ dài từng đoạn với số tiếng của lời đọc dự kiến. Tệp nào số đoạn và độ dài khớp đều thì mới gắn. Mỗi tệp được giữ 0,2 giây trước và 0,3 giây sau lời đọc, chuyển MP3 44,1 kHz, 1 kênh, 128 kbps.

Những điều phát hiện khi tách:

- Tệp Đ41–66 và Đ67–86: đầu tệp máy **đọc luôn câu hướng dẫn** ("Đọc chậm rãi…", "Đọc chậm, phát âm chuẩn…"). Đã bỏ phần này.
- Tệp Đ67–86: trước mỗi dòng máy **đọc thêm một cụm dài khoảng 0,9 giây** (nhiều khả năng là số thứ tự Đ67, Đ68…). Đã cắt bỏ, chỉ giữ lời đọc. Thầy cô nên nghe 20 tệp này trước.
- Các tệp còn lại không có phần thừa; câu hai vế (Đ185, Đ194) đã giữ trọn cả hai câu.

## Cần giáo viên nghe

Tài liệu gốc đã ghi: âm đơn, đánh vần do AI đọc **dễ sai** (đọc c thành "xê", nuốt dấu hỏi, ngã). Vì vậy tất cả 188 tệp Đ67–Đ254 đều cần nghe duyệt. Ưu tiên nghe trước:

| Đoạn | Tệp | Lời đọc | Lý do |
|---|---|---|---|
| Đ219 | can-nghe-lai/am-m.mp3 (**chưa gắn**) | mờ | Đoạn đầu tệp dài khoảng 1,7 giây, có 3 cụm âm, trong khi lời đọc chỉ là "mờ". Có thể máy đọc thêm chữ ở đầu tệp. |
| Đ223 | can-nghe-lai/dv-me.mp3 (**chưa gắn**) | mờ, e, me | Có 4 cụm tiếng, trong khi lời đọc "mờ, e, me" chỉ có 3. Có thể máy đọc lặp hoặc đọc thừa. |
| Đ239 | can-nghe-lai/tg-ngoo.mp3 (**chưa gắn**) | ngô | Đoạn đầu tệp dài khoảng 1,5 giây, có 3 cụm âm, trong khi lời đọc chỉ là "ngô". Giống trường hợp Đ219. |
| Đ177 | ghep/dv-hef.mp3 | hờ, e, he, huyền, hè | đánh vần đọc nhanh, ngắt nhịp ngắn |
| Đ178 | ghep/dv-goox.mp3 | gờ, ô, gô, ngã, gỗ | đánh vần đọc nhanh, ngắt nhịp ngắn |
| Đ215 | tieng/tg-ker.mp3 | kẻ | tiếng rất ngắn, nghe xem có đủ dấu hỏi |
| Đ67–Đ86 | 20 tệp nét chữ, dấu thanh | | đã cắt bỏ phần đọc số thứ tự |

Nếu tệp nào sai, chỉ cần thu lại riêng đoạn đó (ghi rõ số Đ) và gửi lại; ứng dụng sẽ được thay đúng tệp.

## Danh sách 214 đoạn

| Đoạn | Tệp gộp | Thư mục | Mã tệp | Lời đọc | Dài (giây) | Trạng thái |
|---|---|---|---|---|---|---|
| Đ41 | 41–66 | chung/ | chao-mung | Chào bạn. Cô là Cô giáo Bản Làng. Cùng nhau học chữ mỗi ngày nhé. | 4.9 | Đã gắn |
| Đ42 | 41–66 | chung/ | huong-dan | Chào mừng bạn đến với Bản Làng Số. Bấm nút màu xanh để bắt đầu học. Mỗi bài có Cô giáo Bản Làng đọc mẫu. Bấm nút loa màu vàng để nghe lại. Bấm Bước trước nếu muốn làm lại bước trước. | 13.9 | Đã gắn |
| Đ43 | 41–66 | chung/ | chua-dung-ghep | Chưa đúng. Bấm Xếp lại để thử lần nữa nhé. | 3.7 | Đã gắn |
| Đ44 | 41–66 | chung/ | xong-luyen-tap | Bạn đã làm xong phần luyện tập. Chưa đúng thì thử lại là được. | 4.4 | Đã gắn |
| Đ45 | 41–66 | chung/ | da-nop-bai | Bạn đã nộp bài. Hãy xem kết quả trên màn hình, rồi ôn lại các câu chưa đúng nhé. | 5.5 | Đã gắn |
| Đ46 | 41–66 | chung/ | thu-am-thanh | Xin chào. Đây là âm thanh thử của Bản Làng Số. Nếu bạn nghe rõ, loa đã hoạt động tốt. | 6.6 | Đã gắn |
| Đ47 | 41–66 | huong-dan/ | hd-nghe-chon | Nghe rồi chọn chữ có âm cô vừa đọc. | 3.0 | Đã gắn |
| Đ48 | 41–66 | huong-dan/ | hd-ghep-na | Bấm lần lượt các chữ để ghép thành tiếng na. | 3.3 | Đã gắn |
| Đ49 | 41–66 | huong-dan/ | hd-ghep-co | Bấm lần lượt các chữ để ghép thành tiếng cô. | 3.2 | Đã gắn |
| Đ50 | 41–66 | huong-dan/ | hd-ghep-ca | Bấm lần lượt các chữ để ghép thành tiếng ca. | 3.3 | Đã gắn |
| Đ51 | 41–66 | huong-dan/ | hd-viet-a | Tập viết chữ a. Dùng ngón tay tô theo chữ mờ. | 3.9 | Đã gắn |
| Đ52 | 41–66 | huong-dan/ | hd-viet-o | Tập viết chữ ô. Dùng ngón tay tô theo chữ mờ. | 4.0 | Đã gắn |
| Đ53 | 41–66 | huong-dan/ | hd-doc | Bấm từng tiếng để nghe, rồi đọc to theo cô. | 3.2 | Đã gắn |
| Đ54 | 41–66 | huong-dan/ | hd-luyen-tap | Chọn đáp án. Cô sẽ báo đúng hay chưa đúng ngay. | 3.8 | Đã gắn |
| Đ55 | 41–66 | huong-dan/ | hd-cau-mau | Chọn chữ giống với chữ mẫu. | 2.2 | Đã gắn |
| Đ56 | 41–66 | chu/ | gt-chu-a | Đây là chữ a. Đọc là: a. | 2.9 | Đã gắn |
| Đ57 | 41–66 | chu/ | gt-chu-n | Đây là chữ n. Đọc là: nờ. | 3.1 | Đã gắn |
| Đ58 | 41–66 | chu/ | gt-chu-c | Đây là chữ c. Đọc là: cờ. | 3.2 | Đã gắn |
| Đ59 | 41–66 | chu/ | gt-chu-o | Đây là chữ ô. Đọc là: ô. | 3.1 | Đã gắn |
| Đ60 | 41–66 | tieng/ | tu-qua-na | quả na | 1.1 | Đã gắn |
| Đ61 | 41–66 | tieng/ | tu-cai-ca | cái ca | 1.1 | Đã gắn |
| Đ62 | 41–66 | ghep/ | ghep-na | nờ, a, na. Quả na. | 2.7 | Đã gắn |
| Đ63 | 41–66 | ghep/ | ghep-co | cờ, ô, cô. Cô giáo. | 2.7 | Đã gắn |
| Đ64 | 41–66 | ghep/ | ghep-ca | cờ, a, ca. Cái ca. | 2.6 | Đã gắn |
| Đ65 | 41–66 | huong-dan/ | hd-lo-trinh | Đây là lộ trình học. Chọn môn học, rồi chọn kỳ học. Mỗi vòng tròn là một bài. Bài ghi Đang phát triển là bài chưa có học liệu, giáo viên sẽ bổ sung sau. Bấm Học tiếp để quay lại bài đang xem. | 16.2 | Đã gắn |
| Đ66 | 41–66 | chung/ | bai-dang-phat-trien | Bài này đang được chuẩn bị học liệu. Giáo viên sẽ bổ sung sau. Bạn có thể nghe tên bài, hoặc chọn bài khác. | 10.1 | Đã gắn |
| Đ67 | 67–86 | tieng/ | tieng-ca | ca | 0.9 | Đã gắn, nghe kỹ |
| Đ68 | 67–86 | dau/ | dau-huyen | dấu huyền | 1.4 | Đã gắn, nghe kỹ |
| Đ69 | 67–86 | dau/ | dau-sac | dấu sắc | 1.1 | Đã gắn, nghe kỹ |
| Đ70 | 67–86 | dau/ | dau-hoi | dấu hỏi | 1.3 | Đã gắn, nghe kỹ |
| Đ71 | 67–86 | dau/ | dau-nga | dấu ngã | 1.3 | Đã gắn, nghe kỹ |
| Đ72 | 67–86 | dau/ | dau-nang | dấu nặng | 1.1 | Đã gắn, nghe kỹ |
| Đ73 | 67–86 | chu/ | net-ngang | nét ngang | 1.3 | Đã gắn, nghe kỹ |
| Đ74 | 67–86 | chu/ | net-so | nét sổ | 1.3 | Đã gắn, nghe kỹ |
| Đ75 | 67–86 | chu/ | net-xien-phai | nét xiên phải | 1.6 | Đã gắn, nghe kỹ |
| Đ76 | 67–86 | chu/ | net-xien-trai | nét xiên trái | 1.7 | Đã gắn, nghe kỹ |
| Đ77 | 67–86 | chu/ | net-moc-xuoi | nét móc xuôi | 1.6 | Đã gắn, nghe kỹ |
| Đ78 | 67–86 | chu/ | net-moc-nguoc | nét móc ngược | 1.4 | Đã gắn, nghe kỹ |
| Đ79 | 67–86 | chu/ | net-moc-hai-dau | nét móc hai đầu | 1.8 | Đã gắn, nghe kỹ |
| Đ80 | 67–86 | chu/ | net-cong-ho-phai | nét cong hở phải | 1.8 | Đã gắn, nghe kỹ |
| Đ81 | 67–86 | chu/ | net-cong-ho-trai | nét cong hở trái | 1.9 | Đã gắn, nghe kỹ |
| Đ82 | 67–86 | chu/ | net-cong-kin | nét cong kín | 1.6 | Đã gắn, nghe kỹ |
| Đ83 | 67–86 | chu/ | net-khuyet-tren | nét khuyết trên | 1.6 | Đã gắn, nghe kỹ |
| Đ84 | 67–86 | chu/ | net-khuyet-duoi | nét khuyết dưới | 1.6 | Đã gắn, nghe kỹ |
| Đ85 | 67–86 | chu/ | net-that-tren | nét thắt trên | 1.5 | Đã gắn, nghe kỹ |
| Đ86 | 67–86 | chu/ | net-that-giua | nét thắt giữa | 1.4 | Đã gắn, nghe kỹ |
| Đ87 | 87–106 | tieng/ | tg-caf | cà | 0.8 | Đã gắn |
| Đ88 | 87–106 | tieng/ | tg-cas | cá | 0.9 | Đã gắn |
| Đ89 | 87–106 | tieng/ | tg-hoor | hổ | 1.0 | Đã gắn |
| Đ90 | 87–106 | tieng/ | tg-ngoongx | ngỗng | 1.0 | Đã gắn |
| Đ91 | 87–106 | tieng/ | tg-nguwaj | ngựa | 0.9 | Đã gắn |
| Đ92 | 87–106 | tieng/ | dong-la | la, là, lá, lả, lã, lạ | 9.1 | Đã gắn |
| Đ93 | 87–106 | tieng/ | dong-be | be, bè, bé, bẻ, bẽ, bẹ | 8.7 | Đã gắn |
| Đ94 | 87–106 | chu/ | so-0 | không | 1.0 | Đã gắn |
| Đ95 | 87–106 | chu/ | so-1 | một | 0.8 | Đã gắn |
| Đ96 | 87–106 | chu/ | so-2 | hai | 1.0 | Đã gắn |
| Đ97 | 87–106 | chu/ | so-3 | ba | 0.9 | Đã gắn |
| Đ98 | 87–106 | chu/ | so-4 | bốn | 0.9 | Đã gắn |
| Đ99 | 87–106 | chu/ | so-5 | năm | 0.9 | Đã gắn |
| Đ100 | 87–106 | chu/ | so-6 | sáu | 1.1 | Đã gắn |
| Đ101 | 87–106 | chu/ | so-7 | bảy | 0.8 | Đã gắn |
| Đ102 | 87–106 | chu/ | so-8 | tám | 0.9 | Đã gắn |
| Đ103 | 87–106 | chu/ | so-9 | chín | 1.0 | Đã gắn |
| Đ104 | 87–106 | am/ | am-a | a | 0.9 | Đã gắn |
| Đ105 | 87–106 | am/ | am-c | cờ | 0.9 | Đã gắn |
| Đ106 | 87–106 | am/ | am-b | bờ | 0.9 | Đã gắn |
| Đ107 | 107–126 | tieng/ | tg-baf | bà | 0.8 | Đã gắn |
| Đ108 | 107–126 | ghep/ | dv-baf | bờ, a, ba, huyền, bà | 3.1 | Đã gắn |
| Đ109 | 107–126 | ghep/ | dv-cas | cờ, a, ca, sắc, cá | 3.1 | Đã gắn |
| Đ110 | 107–126 | tieng/ | tg-ba | ba | 1.0 | Đã gắn |
| Đ111 | 107–126 | tieng/ | tg-bas | bá | 1.1 | Đã gắn |
| Đ112 | 107–126 | tieng/ | tu-ba-ba | ba ba | 1.3 | Đã gắn |
| Đ113 | 107–126 | tieng/ | tg-gaf | gà | 1.1 | Đã gắn |
| Đ114 | 107–126 | tieng/ | tg-dda | đa | 1.0 | Đã gắn |
| Đ115 | 107–126 | tieng/ | tg-las | lá | 1.1 | Đã gắn |
| Đ116 | 107–126 | tieng/ | tg-cof | cò | 1.0 | Đã gắn |
| Đ117 | 107–126 | tieng/ | tg-bof | bò | 1.1 | Đã gắn |
| Đ118 | 107–126 | tieng/ | tg-bis | bí | 1.0 | Đã gắn |
| Đ119 | 107–126 | am/ | am-o | ô | 1.0 | Đã gắn |
| Đ120 | 107–126 | am/ | am-o-tron | o | 1.0 | Đã gắn |
| Đ121 | 107–126 | tieng/ | tieng-co | cô | 1.0 | Đã gắn |
| Đ122 | 107–126 | am/ | am-o-moc | ơ | 0.9 | Đã gắn |
| Đ123 | 107–126 | tieng/ | tg-cor | cỏ | 0.9 | Đã gắn |
| Đ124 | 107–126 | tieng/ | tg-coox | cỗ | 0.9 | Đã gắn |
| Đ125 | 107–126 | ghep/ | dv-cor | cờ, o, co, hỏi, cỏ | 3.0 | Đã gắn |
| Đ126 | 107–126 | ghep/ | dv-cowf | cờ, ơ, cơ, huyền, cờ | 2.9 | Đã gắn |
| Đ127 | 127–138 | ghep/ | dv-coox | cờ, ô, cô, ngã, cỗ | 3.0 | Đã gắn |
| Đ128 | 127–138 | tieng/ | tg-co | co | 0.9 | Đã gắn |
| Đ129 | 127–138 | tieng/ | tg-cow | cơ | 0.9 | Đã gắn |
| Đ130 | 127–138 | tieng/ | tu-bos-cor | bó cỏ | 1.5 | Đã gắn |
| Đ131 | 127–138 | tieng/ | tu-cas-cowf | cá cờ | 1.6 | Đã gắn |
| Đ132 | 127–138 | cau/ | cau-b03-1 | Cò có cá. | 1.8 | Đã gắn |
| Đ133 | 127–138 | cau/ | cau-b03-2 | Bò có cỏ. | 1.9 | Đã gắn |
| Đ134 | 127–138 | cau/ | cau-b03-3 | Cô Ba có bơ. | 1.8 | Đã gắn |
| Đ135 | 127–138 | tieng/ | tg-car | cả | 0.9 | Đã gắn |
| Đ136 | 127–138 | tieng/ | tg-coor | cổ | 0.9 | Đã gắn |
| Đ137 | 127–138 | tieng/ | tg-cowx | cỡ | 0.9 | Đã gắn |
| Đ138 | 127–138 | tieng/ | tg-coof | cồ | 0.7 | Đã gắn |
| Đ139 | 139–158 | am/ | am-d | dờ | 0.9 | Đã gắn |
| Đ140 | 139–158 | am/ | am-dd | đờ | 1.0 | Đã gắn |
| Đ141 | 139–158 | tieng/ | tg-coj | cọ | 0.8 | Đã gắn |
| Đ142 | 139–158 | tieng/ | tg-da | da | 1.1 | Đã gắn |
| Đ143 | 139–158 | ghep/ | dv-coj | cờ, o, co, nặng, cọ | 2.9 | Đã gắn |
| Đ144 | 139–158 | ghep/ | dv-da | dờ, a, da | 2.2 | Đã gắn |
| Đ145 | 139–158 | ghep/ | dv-dda | đờ, a, đa | 2.1 | Đã gắn |
| Đ146 | 139–158 | tieng/ | tg-doox | dỗ | 1.0 | Đã gắn |
| Đ147 | 139–158 | tieng/ | tu-ddoox-ddor | đỗ đỏ | 1.5 | Đã gắn |
| Đ148 | 139–158 | cau/ | cau-b04-1 | Bố dỡ đồ. | 1.9 | Đã gắn |
| Đ149 | 139–158 | cau/ | cau-b04-2 | Cô Ba có bộ đồ đỏ. | 3.5 | Đã gắn |
| Đ150 | 139–158 | tieng/ | tg-daj | dạ | 0.9 | Đã gắn |
| Đ151 | 139–158 | am/ | am-e | e | 0.9 | Đã gắn |
| Đ152 | 139–158 | am/ | am-ee | ê | 0.9 | Đã gắn |
| Đ153 | 139–158 | am/ | am-i | i | 0.9 | Đã gắn |
| Đ154 | 139–158 | tieng/ | tg-bes | bé | 0.9 | Đã gắn |
| Đ155 | 139–158 | tieng/ | tg-bees | bế | 1.0 | Đã gắn |
| Đ156 | 139–158 | tieng/ | tg-ddi | đi | 0.9 | Đã gắn |
| Đ157 | 139–158 | ghep/ | dv-bes | bờ, e, be, sắc, bé | 2.9 | Đã gắn |
| Đ158 | 139–158 | ghep/ | dv-bees | bờ, ê, bê, sắc, bế | 2.8 | Đã gắn |
| Đ159 | 159–178 | ghep/ | dv-ddi | đờ, i, đi | 3.0 | Đã gắn |
| Đ160 | 159–178 | tieng/ | tg-be | be | 1.0 | Đã gắn |
| Đ161 | 159–178 | tieng/ | tg-ber | bẻ | 1.0 | Đã gắn |
| Đ162 | 159–178 | tieng/ | tg-dee | dê | 1.1 | Đã gắn |
| Đ163 | 159–178 | tieng/ | tg-ddeer | để | 1.0 | Đã gắn |
| Đ164 | 159–178 | tieng/ | tg-bi | bi | 0.9 | Đã gắn |
| Đ165 | 159–178 | tieng/ | tu-bees-bes | bế bé | 1.5 | Đã gắn |
| Đ166 | 159–178 | tieng/ | tu-bowf-ddee | bờ đê | 1.6 | Đã gắn |
| Đ167 | 159–178 | tieng/ | tu-ddi-ddof | đi đò | 1.6 | Đã gắn |
| Đ168 | 159–178 | cau/ | cau-b05-1 | Bố có bể cá. | 2.9 | Đã gắn |
| Đ169 | 159–178 | cau/ | cau-b05-2 | Bà có bí đỏ. | 3.1 | Đã gắn |
| Đ170 | 159–178 | cau/ | cau-b05-3 | Bé có bi. | 2.2 | Đã gắn |
| Đ171 | 159–178 | tieng/ | tg-ddee | đê | 0.9 | Đã gắn |
| Đ172 | 159–178 | am/ | am-h | hờ | 1.0 | Đã gắn |
| Đ173 | 159–178 | am/ | am-g | gờ | 1.0 | Đã gắn |
| Đ174 | 159–178 | tieng/ | tg-hef | hè | 1.0 | Đã gắn |
| Đ175 | 159–178 | tieng/ | tg-goox | gỗ | 1.0 | Đã gắn |
| Đ176 | 159–178 | tieng/ | tg-ghees | ghế | 0.9 | Đã gắn |
| Đ177 | 159–178 | ghep/ | dv-hef | hờ, e, he, huyền, hè | 2.6 | Đã gắn, nghe kỹ |
| Đ178 | 159–178 | ghep/ | dv-goox | gờ, ô, gô, ngã, gỗ | 2.1 | Đã gắn, nghe kỹ |
| Đ179 | 179–198 | ghep/ | dv-ghees | gờ, ê, ghê, sắc, ghế | 3.1 | Đã gắn |
| Đ180 | 179–198 | tieng/ | tg-his | hí | 1.0 | Đã gắn |
| Đ181 | 179–198 | tieng/ | tg-gox | gõ | 1.0 | Đã gắn |
| Đ182 | 179–198 | tieng/ | tg-ghe | ghe | 1.0 | Đã gắn |
| Đ183 | 179–198 | tieng/ | tg-ghi | ghi | 1.0 | Đã gắn |
| Đ184 | 179–198 | tieng/ | tg-ghej | ghẹ | 0.9 | Đã gắn |
| Đ185 | 179–198 | cau/ | cau-b06-1 | Bố bế bé đi bộ ở bờ hồ. Bờ hồ có ghế gỗ. | 7.6 | Đã gắn |
| Đ186 | 179–198 | tieng/ | tu-ghees-goox | ghế gỗ | 1.3 | Đã gắn |
| Đ187 | 179–198 | tieng/ | tu-beer-cas | bể cá | 1.3 | Đã gắn |
| Đ188 | 179–198 | tieng/ | tu-ddoof-da | đồ da | 1.3 | Đã gắn |
| Đ189 | 179–198 | tieng/ | tu-da-bof | da bò | 1.4 | Đã gắn |
| Đ190 | 179–198 | tieng/ | tg-ga | ga | 0.9 | Đã gắn |
| Đ191 | 179–198 | tieng/ | tu-ddi-ghe | đi ghe | 1.2 | Đã gắn |
| Đ192 | 179–198 | cau/ | cau-b07-1 | Bà bế bé. | 1.9 | Đã gắn |
| Đ193 | 179–198 | cau/ | cau-b07-2 | Bố có ghế gỗ. | 2.1 | Đã gắn |
| Đ194 | 179–198 | cau/ | cau-b07-4 | Bé có cá cờ. Bà bế bé Hà. | 5.2 | Đã gắn |
| Đ195 | 179–198 | tieng/ | tg-bow | bơ | 0.9 | Đã gắn |
| Đ196 | 179–198 | tieng/ | tg-ho | ho | 1.0 | Đã gắn |
| Đ197 | 179–198 | am/ | am-kh | khờ | 1.0 | Đã gắn |
| Đ198 | 179–198 | am/ | am-l | lờ | 0.8 | Đã gắn |
| Đ199 | 199–218 | tieng/ | tg-kee | kê | 0.8 | Đã gắn |
| Đ200 | 199–218 | tieng/ | tg-khees | khế | 1.1 | Đã gắn |
| Đ201 | 199–218 | tieng/ | tg-lee | lê | 1.0 | Đã gắn |
| Đ202 | 199–218 | ghep/ | dv-kee | cờ, ê, kê | 2.7 | Đã gắn |
| Đ203 | 199–218 | ghep/ | dv-khees | khờ, ê, khê, sắc, khế | 3.8 | Đã gắn |
| Đ204 | 199–218 | ghep/ | dv-lee | lờ, ê, lê | 2.7 | Đã gắn |
| Đ205 | 199–218 | tieng/ | tg-khas | khá | 1.0 | Đã gắn |
| Đ206 | 199–218 | tieng/ | tg-kees | kế | 0.9 | Đã gắn |
| Đ207 | 199–218 | tieng/ | tg-khoor | khổ | 0.9 | Đã gắn |
| Đ208 | 199–218 | tieng/ | tg-lo | lo | 0.9 | Đã gắn |
| Đ209 | 199–218 | tieng/ | tu-keej-goox | kệ gỗ | 1.1 | Đã gắn |
| Đ210 | 199–218 | tieng/ | tu-kho-cas | kho cá | 1.3 | Đã gắn |
| Đ211 | 199–218 | tieng/ | tu-las-hej | lá hẹ | 1.1 | Đã gắn |
| Đ212 | 199–218 | cau/ | cau-b08-1 | Bố có hồ cá. | 2.0 | Đã gắn |
| Đ213 | 199–218 | cau/ | cau-b08-2 | Hà có bể cá. | 2.1 | Đã gắn |
| Đ214 | 199–218 | cau/ | cau-b08-3 | Bà có lá hẹ. | 1.9 | Đã gắn |
| Đ215 | 199–218 | tieng/ | tg-ker | kẻ | 0.7 | Đã gắn, nghe kỹ |
| Đ216 | 199–218 | tieng/ | tg-khe | khe | 0.9 | Đã gắn |
| Đ217 | 199–218 | am/ | am-n | nờ | 1.0 | Đã gắn |
| Đ218 | 199–218 | tieng/ | tieng-na | na | 0.7 | Đã gắn |
| Đ219 | 219–238 | am/ | am-m | mờ | 2.0 | Giữ lại, cần nghe |
| Đ220 | 219–238 | am/ | am-nh | nhờ | 1.0 | Đã gắn |
| Đ221 | 219–238 | tieng/ | tg-me | me | 1.1 | Đã gắn |
| Đ222 | 219–238 | tieng/ | tg-nho | nho | 1.0 | Đã gắn |
| Đ223 | 219–238 | ghep/ | dv-me | mờ, e, me | 4.6 | Giữ lại, cần nghe |
| Đ224 | 219–238 | ghep/ | dv-na | nờ, a, na | 2.6 | Đã gắn |
| Đ225 | 219–238 | ghep/ | dv-nho | nhờ, o, nho | 2.6 | Đã gắn |
| Đ226 | 219–238 | tieng/ | tg-mej | mẹ | 0.9 | Đã gắn |
| Đ227 | 219–238 | tieng/ | tg-nowr | nở | 0.9 | Đã gắn |
| Đ228 | 219–238 | tieng/ | tg-nhaf | nhà | 1.0 | Đã gắn |
| Đ229 | 219–238 | tieng/ | tg-mow | mơ | 1.0 | Đã gắn |
| Đ230 | 219–238 | tieng/ | tg-neer | nể | 0.9 | Đã gắn |
| Đ231 | 219–238 | tieng/ | tg-nhows | nhớ | 1.0 | Đã gắn |
| Đ232 | 219–238 | tieng/ | tu-las-me | lá me | 1.5 | Đã gắn |
| Đ233 | 219–238 | tieng/ | tu-ca-noo | ca nô | 1.4 | Đã gắn |
| Đ234 | 219–238 | tieng/ | tu-nhaf-goox | nhà gỗ | 1.4 | Đã gắn |
| Đ235 | 219–238 | cau/ | cau-b09-1 | Hồ cá nhà Hà có cá mè. | 4.0 | Đã gắn |
| Đ236 | 219–238 | cau/ | cau-b09-2 | Cả nhà Hà đi ca nô. | 3.1 | Đã gắn |
| Đ237 | 219–238 | am/ | am-ng | ngờ | 1.0 | Đã gắn |
| Đ238 | 219–238 | am/ | am-gi | giờ | 0.9 | Đã gắn |
| Đ239 | 239–254 | tieng/ | tg-ngoo | ngô | 2.0 | Giữ lại, cần nghe |
| Đ240 | 239–254 | tieng/ | tg-nghes | nghé | 1.2 | Đã gắn |
| Đ241 | 239–254 | tieng/ | tg-gios | gió | 1.0 | Đã gắn |
| Đ242 | 239–254 | ghep/ | dv-ngoo | ngờ, ô, ngô | 3.9 | Đã gắn |
| Đ243 | 239–254 | ghep/ | dv-nghes | ngờ, e, nghe, sắc, nghé | 3.4 | Đã gắn |
| Đ244 | 239–254 | ghep/ | dv-gios | giờ, o, gio, sắc, gió | 3.6 | Đã gắn |
| Đ245 | 239–254 | tieng/ | tg-ngaf | ngà | 1.2 | Đã gắn |
| Đ246 | 239–254 | tieng/ | tg-nghe | nghe | 1.1 | Đã gắn |
| Đ247 | 239–254 | tieng/ | tg-giax | giã | 1.0 | Đã gắn |
| Đ248 | 239–254 | tieng/ | tg-ngox | ngõ | 1.0 | Đã gắn |
| Đ249 | 239–254 | tieng/ | tg-ngheef | nghề | 1.0 | Đã gắn |
| Đ250 | 239–254 | tieng/ | tu-bis-ngoo | bí ngô | 1.4 | Đã gắn |
| Đ251 | 239–254 | tieng/ | tu-cur-ngheej | củ nghệ | 1.1 | Đã gắn |
| Đ252 | 239–254 | tieng/ | tu-gior-cas | giỏ cá | 1.4 | Đã gắn |
| Đ253 | 239–254 | cau/ | cau-b10-1 | Cô Nghị giã giò. | 2.2 | Đã gắn |
| Đ254 | 239–254 | cau/ | cau-b10-2 | Nga bị ngã. | 1.6 | Đã gắn |
