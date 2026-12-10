# Báo cáo tách và gắn audio Toán lần 6 (5 tệp, 10h51–10h59 ngày 10/12/2026)

Nguồn: 5 tệp Google AI Studio (WAV 24 kHz, 1 kênh), đối chiếu theo `tai-lieu/v7/GOI-THU-AM-TOAN-10-BAI.csv`.

## Kết quả

| Tệp | Dài | Nội dung nhận ra | Dùng |
|---|---|---|---|
| 10h51 | 1 phút 56 giây | Đ697–Đ718 (22 đoạn) | Đã gắn |
| 10h55 | 1 phút 55 giây | Đ719–Đ740 (22 đoạn) | Đã gắn |
| 10h56 | 1 phút 33 giây | Đ741–Đ761 (21 phép trừ) | **Trùng** với tệp 10h58, không dùng |
| 10h58 | 1 phút 13 giây | Đ741–Đ761 (21 phép trừ) | Đã gắn (bản thu sau) |
| 10h59 | 1 phút 45 giây | Đ762–Đ782 (21 đoạn) | Đã gắn |

- **Đã gắn 86 tệp, Đ697–Đ782.** Thử phát trong app (đăng nhập học viên) cả 197 tệp Toán của sáu lần: **197/197 đúng mã, đúng tệp**.
- Tệp 10h56 và 10h58 cùng là 21 phép trừ Đ741–Đ761 (cùng số đoạn, cùng nhịp). Đã dùng bản 10h58 vì thu sau. Nếu thầy cô muốn dùng bản 10h56, báo lại để thay.
- Có thể thầy cô định thu Đ783–Đ803 ở một trong hai tệp này nhưng dán nhầm lời. **Chưa có tệp nào chứa Đ783–Đ803.**
- Cuối mỗi tệp có chữ đệm ngắn ("Hết."), đã bỏ. Không đoạn nào bị cắt cuối.
- Môn Toán: đã gắn **197/218**, còn thiếu **21 đoạn: Đ783–Đ803** (cuối Lô T14 và Lô T15). Danh sách còn thiếu `AM-THANH-CON-THIEU-V7.csv` còn 1067 dòng.

## Cách khớp

Ngắt theo khoảng lặng dài (1–2,7 giây giữa hai đoạn), rồi khớp từng cụm âm với từng vế câu. Các câu dài khớp rõ, ví dụ Đ723 "Kể một chuyện có bớt đi, cho đi, hái đi, bán đi" tách đúng 4 cụm; Đ732 và Đ776 dài 10–13 giây ở đúng chỗ giữa các phép tính. Máy không nghe hiểu lời nên không kiểm tra được phát âm.

## Cần giáo viên nghe trước

| Đoạn | Tệp | Lý do |
|---|---|---|
| Đ777–Đ780 | toan/hinh-vuong, hinh-tron, hinh-tam-giac, hinh-chu-nhat | mỗi đoạn chỉ 2–3 tiếng, khớp theo thứ tự |
| Đ721, Đ724 | huong-dan/hd-t-b06-l5.mp3, toan/vd-b06-2.mp3 | giữa các câu nghỉ dài |
| Đ733–Đ761 | 29 phép trừ | các câu cùng nhịp, khớp theo thứ tự; nghe lướt xem số đọc đúng |

## Lần thu tiếp theo

Còn **Đ783–Đ803** (21 đoạn): bắt đầu từ Đ783 "Nhìn hình, chọn tên hình đúng." đến Đ803 "Mười tám lớn hơn mười hai.". Gồm 10 số đếm ngắn Đ791–Đ800 (Mười một … Hai mươi): nên để máy nghỉ rõ giữa các số.

## Danh sách 86 đoạn

| Đoạn | Tệp gộp | Tệp | Lời đọc | Dài (giây) | Vị trí trong tệp gộp (giây) | Trạng thái |
|---|---|---|---|---|---|---|
| Đ697 | 10:51 | huong-dan/hd-t-b05-l2.mp3 | Một cộng bốn, hai cộng ba, ba cộng hai, bốn cộng một đều bằng năm. Các phép tính trong cùng một cột có kết quả bằng nhau. | 14.4 | 0.0–14.1 | Đã gắn |
| Đ698 | 10:51 | huong-dan/hd-t-cau-kq.mp3 | Tính nhẩm từng phép tính, rồi chọn phép tính có kết quả như câu hỏi. | 5.5 | 15.0–20.0 | Đã gắn |
| Đ699 | 10:51 | toan/vd-b05-1.mp3 | Kể một chuyện có phép cộng trong nhà hoặc khi lao động sản xuất. | 4.7 | 20.9–25.0 | Đã gắn |
| Đ700 | 10:51 | toan/vd-b05-2.mp3 | Ví dụ: Anh Lâm có sáu con bò, vừa mua thêm bốn con bò. Anh Lâm có mười con bò. Sáu cộng bốn bằng mười. | 10.4 | 25.9–35.8 | Đã gắn |
| Đ701 | 10:51 | huong-dan/hd-t-b06-ht.mp3 | Có năm chấm, bớt đi hai chấm, gạch đi hai chấm. Còn lại ba chấm. Ta viết năm trừ hai bằng ba. | 10.4 | 36.6–46.5 | Đã gắn |
| Đ702 | 10:51 | toan/tk-b06-1.mp3 | Có năm chấm tròn, bớt đi hai chấm. Còn lại mấy chấm tròn? | 5.3 | 47.5–52.3 | Đã gắn |
| Đ703 | 10:51 | toan/pt-5-t-2.mp3 | Năm trừ hai bằng ba. | 2.8 | 53.1–55.5 | Đã gắn |
| Đ704 | 10:51 | toan/tk-b06-2.mp3 | Có bốn quả bưởi, bớt đi hai quả. Còn lại mấy quả bưởi? | 5.0 | 56.2–60.7 | Đã gắn |
| Đ705 | 10:51 | toan/pt-4-t-2.mp3 | Bốn trừ hai bằng hai. | 2.7 | 61.5–63.7 | Đã gắn |
| Đ706 | 10:51 | toan/tk-b06-3.mp3 | Có năm quả bưởi, bớt đi một quả. Còn lại mấy quả bưởi? | 5.1 | 64.4–69.0 | Đã gắn |
| Đ707 | 10:51 | toan/pt-5-t-1.mp3 | Năm trừ một bằng bốn. | 2.6 | 69.7–71.8 | Đã gắn |
| Đ708 | 10:51 | toan/tk-b06-4.mp3 | Có bốn que tính, bớt đi ba que. Còn lại mấy que tính? | 5.1 | 72.5–77.1 | Đã gắn |
| Đ709 | 10:51 | toan/pt-4-t-3.mp3 | Bốn trừ ba bằng một. | 2.8 | 77.8–80.1 | Đã gắn |
| Đ710 | 10:51 | huong-dan/hd-t-dau-tru.mp3 | Đây là dấu trừ. Bốn trừ ba bằng một. Năm trừ hai bằng ba. | 7.7 | 80.6–87.9 | Đã gắn |
| Đ711 | 10:51 | huong-dan/hd-t-b06-l1.mp3 | Hình bị gạch là phần bớt đi. Đếm số còn lại, rồi chọn số. | 5.5 | 88.7–93.7 | Đã gắn |
| Đ712 | 10:51 | toan/pt-3-t-1.mp3 | Ba trừ một bằng hai. | 2.6 | 94.5–96.5 | Đã gắn |
| Đ713 | 10:51 | toan/pt-6-t-2.mp3 | Sáu trừ hai bằng bốn. | 2.7 | 97.3–99.5 | Đã gắn |
| Đ714 | 10:51 | toan/pt-5-t-4.mp3 | Năm trừ bốn bằng một. | 2.7 | 100.3–102.5 | Đã gắn |
| Đ715 | 10:51 | toan/pt-7-t-3.mp3 | Bảy trừ ba bằng bốn. | 2.7 | 103.3–105.5 | Đã gắn |
| Đ716 | 10:51 | toan/pt-8-t-2.mp3 | Tám trừ hai bằng sáu. | 2.7 | 106.4–108.6 | Đã gắn |
| Đ717 | 10:51 | toan/pt-9-t-5.mp3 | Chín trừ năm bằng bốn. | 2.8 | 109.4–111.7 | Đã gắn |
| Đ718 | 10:51 | toan/pt-7-t-0.mp3 | Bảy trừ không bằng bảy. | 2.8 | 112.5–114.8 | Đã gắn |
| Đ719 | 10:55 | toan/pt-6-t-6.mp3 | Sáu trừ sáu bằng không. | 3.2 | 0.0–2.9 | Đã gắn |
| Đ720 | 10:55 | toan/pt-10-t-3.mp3 | Mười trừ ba bằng bảy. | 3.4 | 4.3–7.1 | Đã gắn |
| Đ721 | 10:55 | huong-dan/hd-t-b06-l5.mp3 | Nhìn tranh, nói tình huống, rồi chọn phép tính thích hợp. Có năm chú mèo con, một chú bỏ đi. Còn lại mấy chú mèo? | 12.2 | 8.6–20.3 | Đã gắn |
| Đ722 | 10:55 | toan/pt-6-t-3.mp3 | Sáu trừ ba bằng ba. | 3.3 | 22.2–25.0 | Đã gắn |
| Đ723 | 10:55 | toan/vd-b06-1.mp3 | Kể một chuyện có bớt đi, cho đi, hái đi, bán đi. | 5.9 | 26.3–31.8 | Đã gắn |
| Đ724 | 10:55 | toan/vd-b06-2.mp3 | Ví dụ: Chị Lan nuôi mười con gà, bán đi ba con. Chị Lan còn lại bảy con gà. Mười trừ ba bằng bảy. | 11.7 | 33.1–44.4 | Đã gắn |
| Đ725 | 10:55 | toan/vd-b06-3.mp3 | Bước này chỉ kể, chưa cần làm phép tính. | 3.3 | 45.2–48.0 | Đã gắn |
| Đ726 | 10:55 | toan/pt-6-t-4.mp3 | Sáu trừ bốn bằng hai. | 3.2 | 49.1–51.9 | Đã gắn |
| Đ727 | 10:55 | toan/pt-8-t-0.mp3 | Tám trừ không bằng tám. | 3.2 | 53.2–55.9 | Đã gắn |
| Đ728 | 10:55 | toan/pt-5-t-5.mp3 | Năm trừ năm bằng không. | 3.2 | 57.4–60.1 | Đã gắn |
| Đ729 | 10:55 | toan/pt-5-t-3.mp3 | Năm trừ ba bằng hai. | 3.2 | 61.5–64.3 | Đã gắn |
| Đ730 | 10:55 | toan/pt-9-t-4.mp3 | Chín trừ bốn bằng năm. | 3.1 | 65.6–68.2 | Đã gắn |
| Đ731 | 10:55 | toan/pt-10-t-6.mp3 | Mười trừ sáu bằng bốn. | 3.2 | 69.6–72.2 | Đã gắn |
| Đ732 | 10:55 | huong-dan/hd-t-bang-tru.mp3 | Đây là bảng trừ trong phạm vi mười. Kết quả giảm dần theo từng cột. Bấm vào phép tính để nghe đọc. Bấm Che kết quả để tự nhẩm. | 10.9 | 73.1–83.5 | Đã gắn |
| Đ733 | 10:55 | toan/pt-2-t-1.mp3 | Hai trừ một bằng một. | 2.9 | 84.5–86.9 | Đã gắn |
| Đ734 | 10:55 | toan/pt-3-t-2.mp3 | Ba trừ hai bằng một. | 3.1 | 88.1–90.7 | Đã gắn |
| Đ735 | 10:55 | toan/pt-4-t-1.mp3 | Bốn trừ một bằng ba. | 3.0 | 92.0–94.6 | Đã gắn |
| Đ736 | 10:55 | toan/pt-6-t-1.mp3 | Sáu trừ một bằng năm. | 3.1 | 95.8–98.4 | Đã gắn |
| Đ737 | 10:55 | toan/pt-6-t-5.mp3 | Sáu trừ năm bằng một. | 3.0 | 99.5–102.1 | Đã gắn |
| Đ738 | 10:55 | toan/pt-7-t-1.mp3 | Bảy trừ một bằng sáu. | 3.1 | 103.3–105.9 | Đã gắn |
| Đ739 | 10:55 | toan/pt-7-t-2.mp3 | Bảy trừ hai bằng năm. | 3.2 | 106.9–109.6 | Đã gắn |
| Đ740 | 10:55 | toan/pt-7-t-4.mp3 | Bảy trừ bốn bằng ba. | 3.0 | 110.8–113.2 | Đã gắn |
| Đ741 | 10:58 | toan/pt-7-t-5.mp3 | Bảy trừ năm bằng hai. | 2.4 | 0.0–2.1 | Đã gắn |
| Đ742 | 10:58 | toan/pt-7-t-6.mp3 | Bảy trừ sáu bằng một. | 2.6 | 3.9–6.0 | Đã gắn |
| Đ743 | 10:58 | toan/pt-8-t-1.mp3 | Tám trừ một bằng bảy. | 2.5 | 7.5–9.5 | Đã gắn |
| Đ744 | 10:58 | toan/pt-8-t-3.mp3 | Tám trừ ba bằng năm. | 2.5 | 10.9–12.9 | Đã gắn |
| Đ745 | 10:58 | toan/pt-8-t-4.mp3 | Tám trừ bốn bằng bốn. | 2.7 | 14.4–16.6 | Đã gắn |
| Đ746 | 10:58 | toan/pt-8-t-5.mp3 | Tám trừ năm bằng ba. | 2.8 | 17.9–20.2 | Đã gắn |
| Đ747 | 10:58 | toan/pt-8-t-6.mp3 | Tám trừ sáu bằng hai. | 2.7 | 21.4–23.6 | Đã gắn |
| Đ748 | 10:58 | toan/pt-8-t-7.mp3 | Tám trừ bảy bằng một. | 2.7 | 24.6–26.8 | Đã gắn |
| Đ749 | 10:58 | toan/pt-9-t-1.mp3 | Chín trừ một bằng tám. | 2.9 | 28.3–30.8 | Đã gắn |
| Đ750 | 10:58 | toan/pt-9-t-2.mp3 | Chín trừ hai bằng bảy. | 2.9 | 31.8–34.2 | Đã gắn |
| Đ751 | 10:58 | toan/pt-9-t-3.mp3 | Chín trừ ba bằng sáu. | 3.0 | 35.2–37.7 | Đã gắn |
| Đ752 | 10:58 | toan/pt-9-t-6.mp3 | Chín trừ sáu bằng ba. | 3.2 | 38.7–41.4 | Đã gắn |
| Đ753 | 10:58 | toan/pt-9-t-7.mp3 | Chín trừ bảy bằng hai. | 2.9 | 42.1–44.5 | Đã gắn |
| Đ754 | 10:58 | toan/pt-9-t-8.mp3 | Chín trừ tám bằng một. | 2.7 | 45.5–47.7 | Đã gắn |
| Đ755 | 10:58 | toan/pt-10-t-1.mp3 | Mười trừ một bằng chín. | 2.7 | 49.1–51.3 | Đã gắn |
| Đ756 | 10:58 | toan/pt-10-t-2.mp3 | Mười trừ hai bằng tám. | 3.0 | 52.3–54.8 | Đã gắn |
| Đ757 | 10:58 | toan/pt-10-t-4.mp3 | Mười trừ bốn bằng sáu. | 2.9 | 55.9–58.3 | Đã gắn |
| Đ758 | 10:58 | toan/pt-10-t-5.mp3 | Mười trừ năm bằng năm. | 2.9 | 59.5–61.9 | Đã gắn |
| Đ759 | 10:58 | toan/pt-10-t-7.mp3 | Mười trừ bảy bằng ba. | 2.9 | 63.0–65.5 | Đã gắn |
| Đ760 | 10:58 | toan/pt-10-t-8.mp3 | Mười trừ tám bằng hai. | 3.0 | 66.4–68.9 | Đã gắn |
| Đ761 | 10:58 | toan/pt-10-t-9.mp3 | Mười trừ chín bằng một. | 2.9 | 69.9–72.3 | Đã gắn |
| Đ762 | 10:59 | huong-dan/hd-t-b07-l1.mp3 | Dùng bảng trừ để tính nhẩm, rồi chọn kết quả. | 4.2 | 0.0–3.9 | Đã gắn |
| Đ763 | 10:59 | huong-dan/hd-t-cau-o.mp3 | Tìm số thích hợp điền vào ô trống để được phép tính đúng. | 4.3 | 5.8–9.5 | Đã gắn |
| Đ764 | 10:59 | toan/vd-b07-1.mp3 | Kể một chuyện có phép trừ trong nhà hoặc khi lao động sản xuất. | 4.9 | 10.7–15.2 | Đã gắn |
| Đ765 | 10:59 | toan/vd-b07-2.mp3 | Ví dụ: Anh Lâm có sáu con bò, vừa bán đi bốn con. Anh Lâm còn hai con bò. Sáu trừ bốn bằng hai. | 10.1 | 16.3–25.9 | Đã gắn |
| Đ766 | 10:59 | huong-dan/hd-t-b08-l1.mp3 | Tính các phép cộng, phép trừ từ trái qua phải. | 4.1 | 27.0–30.6 | Đã gắn |
| Đ767 | 10:59 | toan/pt-0-c-9.mp3 | Không cộng chín bằng chín. | 2.4 | 31.7–33.6 | Đã gắn |
| Đ768 | 10:59 | huong-dan/hd-t-b08-ht.mp3 | Tính từ trái sang phải. Ba cộng hai bằng năm, năm trừ một bằng bốn. Vậy ba cộng hai trừ một bằng bốn. | 10.7 | 34.8–45.0 | Đã gắn |
| Đ769 | 10:59 | huong-dan/hd-t-cau-tinh2.mp3 | Tính từ trái sang phải: tính phép thứ nhất trước, rồi lấy kết quả tính tiếp. | 5.5 | 46.2–51.2 | Đã gắn |
| Đ770 | 10:59 | toan/pt-3-c-2-t-1.mp3 | Ba cộng hai trừ một bằng bốn. | 3.1 | 52.2–54.8 | Đã gắn |
| Đ771 | 10:59 | toan/pt-6-t-2-c-3.mp3 | Sáu trừ hai cộng ba bằng bảy. | 3.2 | 56.0–58.7 | Đã gắn |
| Đ772 | 10:59 | toan/pt-2-c-4-c-1.mp3 | Hai cộng bốn cộng một bằng bảy. | 3.0 | 59.9–62.4 | Đã gắn |
| Đ773 | 10:59 | toan/pt-9-t-3-t-2.mp3 | Chín trừ ba trừ hai bằng bốn. | 3.4 | 63.4–66.3 | Đã gắn |
| Đ774 | 10:59 | toan/pt-4-c-3-t-2.mp3 | Bốn cộng ba trừ hai bằng năm. | 3.2 | 67.4–70.1 | Đã gắn |
| Đ775 | 10:59 | toan/pt-10-t-5-c-2.mp3 | Mười trừ năm cộng hai bằng bảy. | 3.2 | 71.3–74.0 | Đã gắn |
| Đ776 | 10:59 | huong-dan/hd-t-hinh.mp3 | Bấm vào từng hình để nghe tên hình. Mặt đồng hồ là hình tròn, viên gạch hoa là hình vuông, khung ảnh là hình chữ nhật, biển báo nguy hiểm là hình tam giác. | 13.1 | 75.3–87.9 | Đã gắn |
| Đ777 | 10:59 | toan/hinh-vuong.mp3 | Hình vuông. | 1.2 | 89.2–89.8 | Đã gắn |
| Đ778 | 10:59 | toan/hinh-tron.mp3 | Hình tròn. | 1.1 | 90.8–91.4 | Đã gắn |
| Đ779 | 10:59 | toan/hinh-tam-giac.mp3 | Hình tam giác. | 1.2 | 92.4–93.0 | Đã gắn |
| Đ780 | 10:59 | toan/hinh-chu-nhat.mp3 | Hình chữ nhật. | 1.3 | 93.9–94.7 | Đã gắn |
| Đ781 | 10:59 | huong-dan/hd-t-tim-hinh.mp3 | Nghe tên hình, rồi bấm vào tất cả các hình đó. | 3.3 | 95.9–98.7 | Đã gắn |
| Đ782 | 10:59 | huong-dan/hd-t-b09-l5.mp3 | Nhìn biển báo giao thông, nói biển báo có hình gì. | 3.8 | 99.9–103.2 | Đã gắn |