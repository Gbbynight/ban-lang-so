# Kiểm tra 20 đoạn âm thanh (Đ1–Đ20) – 08/12/2026

Nguồn: `20 đoạn 1 -20.rar` (Đ1–Đ5 trùng hoàn toàn với `audio.rar` gửi trước).

## Kết quả
| Mục | Kết quả |
|---|---|
| Giải nén | 19/20 tệp; Đ18 hỏng trong tệp nén, **đã nhận lại Đ18 riêng: tốt** (5,2 giây). Đủ 20/20 |
| Định dạng | MP3, 44,1 kHz, 2 kênh, 192 kbps; không lỗi giải mã |
| Âm lượng | Đỉnh −3 đến −6 dB, không bị rè/vỡ tiếng, không có tệp câm |
| Phát trên trình duyệt (Chromium) | 20/20 phát được |
| **Vấn đề 1: im lặng đầu tệp** | Đ2: 8,5 giây, Đ3: 14,8 giây, Đ4: 19,5 giây, Đ5: 22,5 giây, Đ20: 8 giây im lặng trước khi có tiếng (Đ2–Đ5 trông như cắt từ một bản ghi dài nhưng giữ nguyên vị trí thời gian). Học viên bấm loa sẽ phải chờ lâu |
| Đã xử lý | Thư mục `da-cat/`: cắt im lặng đầu và cuối, đổi sang 1 kênh 128 kbps (từ 3,9 MB còn khoảng 0,6 MB), tên `doan-01.mp3` … `doan-20.mp3`. Đã phát thử 20/20 tệp |
| **Vấn đề 2: tên tệp không khớp danh mục** | Ứng dụng tìm tệp theo mã (ví dụ `assets/audio/dau/dau-huyen.mp3`). Tên Đ1–Đ20 không cho biết mỗi đoạn đọc câu nào, nên **chưa đưa vào ứng dụng**. Máy không tự nghe được lời (không có công cụ nhận dạng tiếng Việt trong môi trường này) |

## Cần anh/chị gửi
1. Danh sách “Đ1 = lời đọc gì” (hoặc đoạn văn bản đã đọc theo thứ tự), để đối chiếu với `tai-lieu/v7/DANH-MUC-AM-THANH-V7.csv` và đặt đúng tên, đúng thư mục.

## Đã gắn vào ứng dụng (bản ban-lang-so-v8-dang-nhap-am-thanh.zip)
Lời đọc người dùng gửi khớp **nguyên văn 20/20** với danh mục `tai-lieu/v7/DANH-MUC-AM-THANH-V7.csv`.

| Đoạn | Mã (tên tệp) | Thư mục |
|---|---|---|
| Đ1 | `hd-to-net.mp3` | `assets/audio/huong-dan/` |
| Đ2 | `hd-so.mp3` | `assets/audio/huong-dan/` |
| Đ3 | `hd-to-so.mp3` | `assets/audio/huong-dan/` |
| Đ4 | `hd-cau-dau.mp3` | `assets/audio/huong-dan/` |
| Đ5 | `hd-cau-so.mp3` | `assets/audio/huong-dan/` |
| Đ6 | `hd-cau-net.mp3` | `assets/audio/huong-dan/` |
| Đ7 | `hd-lam-quen.mp3` | `assets/audio/huong-dan/` |
| Đ8 | `hd-cau-nghe.mp3` | `assets/audio/huong-dan/` |
| Đ9 | `hd-cau-hinh.mp3` | `assets/audio/huong-dan/` |
| Đ10 | `bai-tv-k1-hv-b02.mp3` | `assets/audio/bai/` |
| Đ11 | `hoi-b02.mp3` | `assets/audio/huong-dan/` |
| Đ12 | `hd-nghe-noi.mp3` | `assets/audio/huong-dan/` |
| Đ13 | `hd-danh-van.mp3` | `assets/audio/huong-dan/` |
| Đ14 | `hd-tao-tieng.mp3` | `assets/audio/huong-dan/` |
| Đ15 | `hd-doc-tu.mp3` | `assets/audio/huong-dan/` |
| Đ16 | `hd-viet.mp3` | `assets/audio/huong-dan/` |
| Đ17 | `hd-b02-noi-tieng.mp3` | `assets/audio/huong-dan/` |
| Đ18 | `hd-van-dung.mp3` | `assets/audio/huong-dan/` |
| Đ19 | `hd-cau-tao-tieng.mp3` | `assets/audio/huong-dan/` |
| Đ20 | `bai-tv-k1-hv-b03.mp3` | `assets/audio/bai/` |

Kiểm thử trong ứng dụng (đăng nhập học viên): 20/20 mã phát đúng tệp MP3, không dùng giọng máy; thanh "Đang phát" hiện đúng lời. Bấm vào Bài 2 → nút loa tên bài phát `bai-tv-k1-hv-b02.mp3`; vào bước 1 Bài 2 tự phát `hd-nghe-noi.mp3`. Kiểm thử đăng nhập 82/82, kiểm thử phát âm 41/41 vẫn đạt.
Danh mục đã cập nhật: 20 dòng trong DANH-MUC-AM-THANH-V7.csv ghi "Đã tích hợp", bỏ 20 dòng khỏi AM-THANH-CON-THIEU-V7.csv. Các tệp vẫn **chờ GV nghe duyệt** trước khi dùng chính thức.

---
# Đợt 2: Đ21–Đ40 (08/12/2026)

- Tệp nén `20 Đoạn từ 21-40.rar`: **20/20 tệp tốt**. (Đ29, Đ35 lúc đầu tưởng hỏng là do công cụ giải nén; giải nén bằng công cụ khác thì đủ và tốt. Đ18 đợt 1 cũng do lỗi này, không phải tệp của anh/chị hỏng.)
- MP3 44,1 kHz, không lỗi giải mã, không rè, không câm. Đã cắt khoảng lặng (dài nhất: Đ26 lặng khoảng 11 giây, Đ35 khoảng 8 giây, Đ39 khoảng 7 giây).
- Lời đọc khớp nguyên văn 20/20 với danh mục. Phát thử trong ứng dụng 20/20 đúng tệp.

| Đoạn | Mã (tên tệp) | Thư mục |
|---|---|---|
| Đ21 | `hoi-b03.mp3` | `assets/audio/huong-dan/` |
| Đ22 | `hd-doc-cau.mp3` | `assets/audio/huong-dan/` |
| Đ23 | `hd-ghep-cau-tranh.mp3` | `assets/audio/huong-dan/` |
| Đ24 | `hd-cau-thieu.mp3` | `assets/audio/huong-dan/` |
| Đ25 | `bai-tv-k1-hv-b04.mp3` | `assets/audio/bai/` |
| Đ26 | `hoi-b04.mp3` | `assets/audio/huong-dan/` |
| Đ27 | `bai-tv-k1-hv-b05.mp3` | `assets/audio/bai/` |
| Đ28 | `hoi-b05.mp3` | `assets/audio/huong-dan/` |
| Đ29 | `bai-tv-k1-hv-b06.mp3` | `assets/audio/bai/` |
| Đ30 | `hoi-b06.mp3` | `assets/audio/huong-dan/` |
| Đ31 | `bai-tv-k1-hv-b07.mp3` | `assets/audio/bai/` |
| Đ32 | `hd-b07-mo-dau.mp3` | `assets/audio/huong-dan/` |
| Đ33 | `hd-b07-the-tu.mp3` | `assets/audio/huong-dan/` |
| Đ34 | `hd-b07-viet-hoa.mp3` | `assets/audio/huong-dan/` |
| Đ35 | `bai-tv-k1-hv-b08.mp3` | `assets/audio/bai/` |
| Đ36 | `hoi-b08.mp3` | `assets/audio/huong-dan/` |
| Đ37 | `bai-tv-k1-hv-b09.mp3` | `assets/audio/bai/` |
| Đ38 | `hoi-b09.mp3` | `assets/audio/huong-dan/` |
| Đ39 | `bai-tv-k1-hv-b10.mp3` | `assets/audio/bai/` |
| Đ40 | `hoi-b10.mp3` | `assets/audio/huong-dan/` |
