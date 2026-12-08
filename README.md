# Bản Làng Số – Học chữ mỗi ngày

Ứng dụng web giúp **người lớn học chữ** (xóa mù chữ) tại xã Tràng Định, tỉnh Lạng Sơn. Học trên điện thoại hoặc máy tính, không cần đăng nhập, học được cả khi mất mạng.

> **Trạng thái:** nguyên mẫu **V8** (08/12/2026). Mới: **Luyện phát âm có chấm điểm**. Nội dung 10 bài đầu đang ở mức **"Dùng thử – chờ giáo viên duyệt"**. Các bài còn lại ghi "Đang phát triển".

## Giới thiệu

Bản Làng Số bám theo chương trình xóa mù chữ mức độ 1 của Bộ GDĐT (căn cứ Thông tư 33/2021/TT-BGDĐT). Ứng dụng có:

- **Lộ trình 341 mục bài** theo Môn → Kỳ → Phần/Chủ điểm → Bài.
- **10 bài đầu Học vần, Tiếng Việt kỳ 1** (TV-K1-HV-B01 … B10) với chữ, âm, tiếng, từ, câu và lời đánh vần theo sách hướng dẫn giáo viên và tài liệu học viên.
- **Luyện phát âm có chấm điểm** (mới ở V8): đọc vào micro, máy chấm điểm từng tiếng và chỉ ra chỗ sai về âm đầu, vần, dấu thanh.
- Giao diện chữ to, nút lớn, có hình minh họa và âm thanh, phù hợp người lớn tuổi mới làm quen điện thoại.

## Chức năng chính

| Nhóm | Chức năng |
|---|---|
| Lộ trình | 341 mục bài, tìm bài gõ không dấu, nút **Học tiếp**, **Nghe hướng dẫn** |
| Trình học | Thanh bước, Bước trước / Tiếp tục / Thoát, ghi nhớ bước đang học, nút **Bài tiếp** |
| Hoạt động | Đánh vần, tạo tiếng, ghép thẻ với tranh, ghép câu với tranh, chọn dấu thanh, đọc từ/câu chọn tranh đúng |
| Phát âm (V8) | Đọc vào micro, chấm 0–100 điểm, tô màu từng tiếng, chỉ lỗi âm đầu/vần/dấu thanh; nút micro ngay trong bài; dự phòng ghi âm – nghe lại khi trình duyệt không hỗ trợ |
| Tập viết | Bảng ô li vẽ bằng ngón tay, chuột hoặc bút; Xóa, Ẩn/hiện mẫu |
| Kiểm tra | Luyện tập và Tự kiểm tra 5 câu mỗi bài, đúng từ 4/5 là Đạt, không tính giờ |
| Âm thanh | Phát MP3 theo mã, thanh "Đang phát" có Dừng và Nghe lại, không phát chồng tiếng |
| Tiến độ | Bảng tiến độ 10 bài, lưu trên máy (không lưu tên) |
| Giáo viên | Trang **Dành cho GV**: kiểm tra tệp ảnh và âm thanh còn thiếu |
| Ngoại tuyến | PWA: cài lên màn hình chính, **Tải bài về máy** để học khi mất mạng |

Danh sách đầy đủ và mức hoàn thiện từng phần: [CHUC-NANG.md](CHUC-NANG.md).

## Cách chạy

**Cách nhanh:** tải kho về, nhấp đúp `index.html`. Mọi chức năng học đều chạy, trừ học khi mất mạng.

**Cách đầy đủ (có học khi mất mạng):** mở terminal trong thư mục kho rồi chạy một trong hai lệnh:

```bash
python3 -m http.server 8080
# hoặc
npx http-server -p 8080
```

Sau đó mở `http://localhost:8080` trên trình duyệt.

**Đưa lên mạng bằng GitHub Pages:** vào **Settings → Pages → Deploy from a branch**, chọn `main` / `(root)` rồi **Save**. Sau vài phút, trang chạy tại `https://<tên-tài-khoản>.github.io/<tên-kho>/`. Mọi đường dẫn trong mã là đường dẫn tương đối nên chạy được trong thư mục con.

Ứng dụng chỉ gồm HTML, CSS và JavaScript thuần, không cần cài đặt hay biên dịch.

## Luyện phát âm (V8)

Mở mục **Phát âm** (`#phat-am`), chọn bài và một tiếng/từ/câu, bấm **Nghe mẫu**, rồi bấm **micro** và đọc to.

- **Cách chấm:** trình duyệt chuyển giọng nói thành chữ bằng Web Speech API (`vi-VN`); ứng dụng so từng tiếng với chữ mẫu theo âm đầu (30), vần (45), dấu thanh (25). Từ 85: Rất tốt; 60–84: Gần đúng; dưới 60: Cần luyện thêm. Cặp đọc giống nhau ở giọng miền Bắc (d/gi/r, ch/tr, s/x) không tính lỗi; lẫn l/n vẫn tính lỗi.
- **Cần:** mở qua **HTTPS** (GitHub Pages) hoặc `localhost`, có **mạng**, trình duyệt **Chrome / Edge / Safari**. Firefox hoặc mở bằng tệp `index.html` thì chỉ có chế độ dự phòng: ghi âm, nghe lại, tự so sánh.
- **Quyền riêng tư:** ứng dụng không lưu, không gửi giọng nói. Riêng bước nhận dạng do trình duyệt làm và gửi âm thanh tới dịch vụ của hãng (Google, Microsoft, Apple). Lần đầu dùng, người học phải bấm đồng ý.
- **Giới hạn:** chấm dựa trên chữ máy nghe được, không phải phân tích âm vị chuyên sâu; không chấm âm/chữ cái đứng riêng ("bờ", "cờ"); điểm chỉ để tham khảo, giáo viên vẫn là người nghe và sửa chính. Chưa thử với giọng người thật trên điện thoại.

Chi tiết: [ghi-chu-cap-nhat-v8.md](ghi-chu-cap-nhat-v8.md).

## Cấu trúc thư mục

```
index.html              Trang duy nhất của ứng dụng (mọi màn hình)
manifest.webmanifest    Khai báo PWA (cài lên màn hình chính)
sw.js                   Service worker, học khi mất mạng
css/style.css           Giao diện
js/
  app.js                Điều hướng, lộ trình, tiến độ, phát MP3, trang GV
  lo-trinh.js           Lộ trình 341 mục bài (sinh tự động, không sửa tay)
  hoc-lieu-v6.js        Học liệu 10 bài đầu (sinh tự động, không sửa tay)
  hoc-lieu-v7.js        Danh sách ảnh chờ GV xác nhận
  bai-hoc-v6.js         Trình học: các bước, đánh vần, ghép thẻ, ô li, tự kiểm tra
  phat-am-v8.js         Luyện phát âm: nhận dạng giọng nói, chấm điểm, chỉ lỗi, dự phòng ghi âm
  data.js               Bài minh họa MẪU-A, MẪU-B, câu luyện tập chung, 6 chặng
  media.js              Danh mục mã âm thanh và ảnh giao diện
assets/
  images/               Ảnh giao diện (banner, Cô giáo Bản Làng, 6 chặng)
  images/hoc-lieu/      Ảnh học liệu Bài 1–3
  audio/<nhóm>/         Tệp MP3 theo nhóm: chung, huong-dan, chu, am, dau, tieng, ghep, cau, bai
du-lieu/                Dữ liệu lộ trình (JSON) và tệp gốc
cong-cu/                Công cụ Python sinh dữ liệu, kiểm tra chính tả theo chữ đã học, lập danh mục
kiem-thu/               Kịch bản kiểm thử tự động (Playwright) và ảnh chụp
tai-lieu/               Ma trận bài, danh mục ảnh/âm thanh, danh sách còn thiếu, lịch sử cập nhật
```

## Tài liệu kèm theo

| Tệp | Nội dung |
|---|---|
| [DOC-TRUOC.md](DOC-TRUOC.md) | Tóm tắt bản V8 và việc cần làm tiếp |
| [HUONG-DAN-SU-DUNG.md](HUONG-DAN-SU-DUNG.md) | Hướng dẫn dùng cho học viên và giáo viên |
| [CHUC-NANG.md](CHUC-NANG.md) | Danh sách chức năng theo mức hoàn thiện |
| [tai-lieu/HUONG-DAN-BAO-TRI.md](tai-lieu/HUONG-DAN-BAO-TRI.md) | Sửa bài, thêm âm thanh, thay ảnh, sinh lại dữ liệu |
| [ghi-chu-cap-nhat-v8.md](ghi-chu-cap-nhat-v8.md) | Thay đổi so với V7.1 (Luyện phát âm) |
| [bang-kiem-thu-v8.md](bang-kiem-thu-v8.md) | Kết quả kiểm thử V8 |
| [tai-lieu/lich-su-cap-nhat/](tai-lieu/lich-su-cap-nhat/) | Ghi chú cập nhật, kiểm thử các bản trước (V3–V7.1) |

## Dữ liệu và quyền riêng tư

- Không đăng nhập, không thu tên, số điện thoại, ảnh hay bất kỳ dữ liệu cá nhân nào.
- Ứng dụng không lưu, không gửi giọng nói. Khi dùng **Luyện phát âm**, trình duyệt gửi âm thanh lúc đọc tới dịch vụ nhận dạng giọng nói của hãng làm trình duyệt; người học được báo trước và phải bấm đồng ý.
- Tiến độ và điểm phát âm chỉ lưu trong trình duyệt của máy đang dùng (`localStorage`). Đổi máy hoặc xóa dữ liệu trình duyệt thì tiến độ mất.

## Nguồn tài nguyên và khai báo AI

- Nội dung bài học lấy từ tài liệu xóa mù chữ của Bộ GDĐT. Kho này **không** chứa các tệp PDF gốc.
- Ảnh minh họa được tạo bằng ChatGPT, là ảnh AI chứ không phải ảnh chụp thực địa, đang chờ kiểm duyệt văn hóa.
- Phông chữ Be Vietnam Pro (giấy phép SIL Open Font License).
- Mã nguồn được viết với hỗ trợ của công cụ AI Claude (Anthropic).
- Chi tiết: [tai-lieu/NGUON-TAI-NGUYEN.md](tai-lieu/NGUON-TAI-NGUYEN.md).
