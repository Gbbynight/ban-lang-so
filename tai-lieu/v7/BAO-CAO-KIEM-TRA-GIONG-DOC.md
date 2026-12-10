# Báo cáo kiểm tra giọng đọc tất cả các môn – 10/12/2026

Cách kiểm tra: máy dùng bộ nhận dạng giọng nói tiếng Việt (chạy ngay trên máy, không gửi âm thanh ra ngoài) nghe lại **từng tệp** trong app, rồi so chữ nghe được với lời đọc phải có. Tổng cộng 1.290 tệp: Tiếng Việt 597, Toán 218, TN&XH kỳ 2 475.

## Nguyên nhân lỗi "loạn loa" ở TN&XH

Tệp WAV tải từ Google AI Studio ghi sai một thông số trong phần đầu tệp (ghi tốc độ dữ liệu gấp đôi thực tế). Khi cắt, công cụ tua tới vị trí theo thông số sai này nên **bắt đầu cắt ở vị trí gấp đôi thời gian thật**. Ví dụ câu "Gia đình em có những ai?" đúng ra ở giây 12 thì máy lại cắt ở giây 24, rơi vào đoạn giới thiệu bản thân. Độ dài đoạn vẫn đúng nên khi phát thử không thấy lỗi kỹ thuật, chỉ nghe mới thấy sai câu.

Lỗi này ảnh hưởng **mọi tệp Toán và TN&XH kỳ 2** cắt từ các bản thu AI Studio (chỉ tệp đầu tiên của mỗi bản thu, bắt đầu ở giây 0, là đúng). Câu nằm ở nửa đầu bản thu thì bị phát nhầm sang câu khác; câu nằm ở nửa sau thì vị trí gấp đôi vượt quá cuối bản thu nên tệp **bị câm** (không có tiếng).

Cách sửa: cắt lại bằng cách đếm trực tiếp mẫu âm thanh trong tệp WAV, không dựa vào thông số sai. Mốc thời gian từng câu vẫn dùng như cũ (các mốc này đã đúng từ đầu).

## Kết quả theo môn

| Môn | Số tệp | Tình trạng trước | Đã sửa | Sau khi sửa |
|---|---|---|---|---|
| Toán | 218 | 111 tệp câm, phần lớn số còn lại phát nhầm câu | Cắt lại cả 218 tệp | Máy nghe lại 218/218 đúng câu |
| TN&XH kỳ 2 | 475 | 235 tệp câm, phần lớn số còn lại phát nhầm câu | Cắt lại cả 475 tệp | Máy nghe lại 475/475 đúng câu |
| Tiếng Việt | 597 | Câu, từ, tên bài đúng; **12 tệp có lỗi** (xem dưới) | Cắt lại hoặc cắt bỏ phần thừa 12 tệp | Đã nghe lại 12 tệp sửa: đúng |

### Tiếng Việt – 12 tệp đã sửa

**Lệch 1 tệp vì giọng AI đọc cả số đoạn ở đầu bản thu** (máy cắt cũ tưởng số đoạn là một mục):

| Mã | Lời đúng | Trước đây phát ra | Đã sửa |
|---|---|---|---|
| am-nh | nhờ | mờ | Cắt lại đúng "nhờ" |
| tg-me | me | nhờ | Cắt lại đúng "me" |
| tg-nho | nho | me | Cắt lại đúng "nho" |
| am-m | mờ | (đúng, cắt lại cho sạch) | Cắt lại |
| tg-ngoo | ngô | không rõ | Cắt lại đúng "ngô" |
| tg-nghes | nghé | ngô | Cắt lại đúng "nghé" |
| tg-gios | gió | nghé | Cắt lại đúng "gió" |
| dv-ngoo | ngờ – ô – ngô | gió + ngờ ô ngô | Cắt lại, bỏ chữ "gió" thừa |

**Đầu tệp có thừa câu "Đoạn …"** (giọng AI đọc cả số đoạn): đã cắt bỏ phần thừa.

| Mã | Phần thừa đã bỏ |
|---|---|
| bai-tv-k1-hv-b09 | "Đoạn 37." |
| bai-dang-phat-trien | "Đoạn 66." |
| hd-cau-so | "Đoạn 5." |
| hd-cau-thieu | "Đoạn 24." |

## Phần máy không kiểm tra chắc được

Với tệp chỉ có **một tiếng** (âm "a, ơ, ê…", tiếng "bà, bá, cỏ, cổ…"), bộ nhận dạng hay nghe nhầm dấu thanh, nên không tự kết luận được đúng sai dấu. Máy đã đối chiếu vị trí từng tệp với bản thu gốc: các tệp đều nằm đúng chỗ, không tệp nào bị lặp hay đổi chỗ (ngoài 8 tệp đã sửa ở trên). Riêng **dấu thanh** do giọng AI đọc, nhờ thầy cô nghe nhanh nhóm này khi duyệt: âm (am-*) và tiếng một chữ (tg-*).

## Tệp sao lưu

Các tệp cũ đã thay đều được giữ bản sao trong máy làm việc; bản mới đã thay cả trong gói app và trong các thư mục `am-thanh-*/da-tach` của dự án.

## Cập nhật: đã thay 109 tệp một tiếng bằng bản thu lại (10/12/2026)

Nhận 5 bản thu (tiengvietsua.rar), đủ 5 lô. Mỗi lô tách ra đúng số tiếng cần có, máy nghe lại thấy đúng thứ tự, không lệch tệp nào. Đã thay 109 tệp trong app (âm, tiếng một chữ, số 0–9, tên dấu). Bộ nhận dạng vẫn không phân biệt chắc dấu thanh của tiếng đứng một mình, nên thầy cô nghe duyệt nhanh nhóm này như ghi trong danh mục.
