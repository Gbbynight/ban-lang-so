# Bản Làng Số – Học chữ mỗi ngày

Ứng dụng web giúp **người lớn học chữ** (xóa mù chữ) tại xã Tràng Định, tỉnh Lạng Sơn. Học trên điện thoại hoặc máy tính, học được cả khi mất mạng.

**Bản V8 (gộp)** gồm: **Luyện phát âm có chấm điểm** và **đăng nhập, phân quyền 3 vai trò** (Quản trị viên, Giáo viên, Học viên) với máy chủ nhỏ Node.js + SQLite. Học viên nộp bài ghi âm và ảnh bài viết; giáo viên nghe, xem, nhận xét, **Duyệt bài** hoặc **Yêu cầu làm lại**. Mọi học liệu, giao diện, âm thanh, hình ảnh của V7.1 giữ nguyên.

> **Bản 8.0.30 (11/12/2026):** TN&XH kỳ 3 tạm **chưa mở cho học viên** (Admin mở từng bài); **nhập ảnh hàng loạt** từ ChatGPT / Google Flow / Gemini (tự nhận tên, đổi WebP, thành nháp chờ duyệt); **mẫu chữ viết theo nét** trên ô li (điểm đặt bút, thứ tự nét, mũi tên, *Xem cách viết*, tô theo mẫu / viết tự do – mẫu tham khảo chờ giáo viên duyệt); âm thanh **tách nguồn duyệt** (máy / người phụ trách / Admin hàng loạt / giáo viên nghe trực tiếp) và trang Giáo viên có mục *Nghe duyệt âm thanh*; thống kê theo môn; công cụ kiểm tra đáp án Toán, rà TN&XH kỳ 2, phân loại 341 bài. Hướng dẫn: [HUONG-DAN-TRIEN-KHAI-WEBSITE.md](HUONG-DAN-TRIEN-KHAI-WEBSITE.md), [HUONG-DAN-TRINH-DIEN-DU-THI.md](HUONG-DAN-TRINH-DIEN-DU-THI.md), [BAO-CAO-CAP-NHAT-30.md](BAO-CAO-CAP-NHAT-30.md).
>
> **Bản 8.0.29 (11/12/2026):** cả 1.290 tệp âm thanh đều *Đã duyệt* (ghi rõ nguồn duyệt), thêm nút *Duyệt tất cả* ở trang Quản trị → Âm thanh. 409/409 kiểm thử đạt. Xem [tai-lieu/v29/GHI-CHU-BAN-29.md](tai-lieu/v29/GHI-CHU-BAN-29.md).
>
> **Bản 8.0.28 (11/12/2026):** học viên không còn thấy mục *Dành cho GV*; 1.177 tệp âm thanh máy đã nghe khớp lời được đặt *Đã duyệt* (113 tệp một tiếng, tên dấu vẫn chờ thầy cô nghe). 407/407 kiểm thử đạt. Xem [tai-lieu/v28/GHI-CHU-BAN-28.md](tai-lieu/v28/GHI-CHU-BAN-28.md).
>
> **Bản 8.0.27 (11/12/2026):** **AI tạo ảnh học liệu còn thiếu** (Gemini, ảnh nháp → Admin duyệt, không ghi đè ảnh đã có, giới hạn chi phí mỗi ngày), **kiểm duyệt âm thanh**, **chống gửi bài trùng**, **biểu đồ tiến độ** từ dữ liệu thật, danh mục học liệu còn thiếu (45 ảnh, 571 lời dẫn TN&XH lớp 3, 49 mẫu chữ tạm). 9 bộ kiểm thử: **400/400** mục đạt. Xem [BAO-CAO-CAP-NHAT-27.md](BAO-CAO-CAP-NHAT-27.md).
>
> **Bản 26 (10/12/2026):** thêm **nộp bài khi mất mạng** (tự gửi khi có mạng), **sao lưu tự động hằng ngày**, **trang báo cáo in được / lưu PDF**, dải thông báo đầu trang gọn hơn. 8 bộ kiểm thử tự động: 335/335 mục đạt. Xem [tai-lieu/v26/GHI-CHU-BAN-26.md](tai-lieu/v26/GHI-CHU-BAN-26.md).
>
> **Bản 25 (10/12/2026) – hoàn thiện dự thi cấp tỉnh:** sửa lỗi mất tiến độ học lúc mất mạng, tối ưu màn hình bài học trên điện thoại, thêm **xuất báo cáo Excel (CSV)**, **dữ liệu mô phỏng có ghi rõ** để trình diễn, **lệnh khôi phục dữ liệu**. 7 bộ kiểm thử tự động: 308/308 mục đạt. Đọc [tai-lieu/v25/BAO-CAO-HOAN-THIEN-BAN-25.md](tai-lieu/v25/BAO-CAO-HOAN-THIEN-BAN-25.md) và [HUONG-DAN-3-VAI-TRO.md](HUONG-DAN-3-VAI-TRO.md).
>
> **Trạng thái:** nguyên mẫu **V8** (08/12/2026). Mới: **Luyện phát âm có chấm điểm**, **đăng nhập và phân quyền 3 vai trò**. Nội dung 10 bài đầu đang ở mức **"Dùng thử – chờ giáo viên duyệt"**. Các bài còn lại ghi "Đang phát triển".

## Giới thiệu

Bản Làng Số bám theo chương trình xóa mù chữ mức độ 1 của Bộ GDĐT (căn cứ Thông tư 33/2021/TT-BGDĐT). Ứng dụng có:

- **Lộ trình 341 mục bài** theo Môn → Kỳ → Phần/Chủ điểm → Bài.
- **10 bài đầu Học vần, Tiếng Việt kỳ 1** (TV-K1-HV-B01 … B10) với chữ, âm, tiếng, từ, câu và lời đánh vần theo sách hướng dẫn giáo viên và tài liệu học viên.
- **Luyện phát âm có chấm điểm** (mới ở V8): đọc vào micro, máy chấm điểm từng tiếng và chỉ ra chỗ sai về âm đầu, vần, dấu thanh.
- Giao diện chữ to, nút lớn, có hình minh họa và âm thanh, phù hợp người lớn tuổi mới làm quen điện thoại.

## Đăng nhập và phân quyền

Một trang đăng nhập chung. Sau khi đăng nhập, máy chủ tự đưa mỗi người vào giao diện của mình:

| Vai trò | Vào trang | Được làm | Không được làm (máy chủ chặn) |
|---|---|---|---|
| **Quản trị viên** (Admin) | `quan-tri.html` | Thêm, sửa, xóa, khóa/mở khóa tài khoản; phân quyền; đặt lại mật khẩu; phân công học viên cho giáo viên; giám sát, duyệt, xóa bài nộp; xem kết quả học tập (cả điểm phát âm), thống kê, nhật ký; đổi tên hoặc tạm ẩn bài học; cài đặt hệ thống | Tự xóa, tự khóa, tự hạ quyền chính mình; xóa quản trị viên cuối cùng |
| **Giáo viên** | `giao-vien.html` | Xem bài của **học viên được phân công**; nghe ghi âm, xem ảnh bài viết; nhận xét; **Duyệt bài** / **Yêu cầu làm lại**; xem tiến độ, điểm phát âm học viên của mình | Quản lý tài khoản, phân quyền, sửa nội dung bài, cài đặt; xem bài học viên không được phân công |
| **Học viên** | `index.html` (ứng dụng học) | Học bài, nghe, xem, làm bài tập, luyện phát âm; **ghi âm** và **chụp ảnh bài viết** để nộp; xem kết quả, nhận xét, tiến độ của mình | Xem dữ liệu học viên khác; vào trang quản trị, trang giáo viên |

**Tài khoản thử nghiệm** (chỉ để kiểm thử, hệ thống tự tạo ở lần chạy đầu):

| Vai trò | Tên đăng nhập | Mật khẩu thử nghiệm |
|---|---|---|
| Quản trị viên | `admin` | `Admin@2026` |
| Giáo viên | `giaovien` | `GiaoVien@2026` |
| Học viên | `user` | `HocVien@2026` |

> ⚠️ **Phải đổi cả 3 mật khẩu trước khi dùng chính thức.** Trong mã nguồn chỉ có **chuỗi băm scrypt** của các mật khẩu này, không có mật khẩu dạng chữ. Khi chạy với `CHE_DO=chinh-thuc`, máy chủ **bắt buộc** đổi mật khẩu thử nghiệm trước khi làm bất cứ việc gì khác. Có thể đặt mật khẩu riêng ngay từ lần chạy đầu bằng biến môi trường `MK_ADMIN`, `MK_GIAOVIEN`, `MK_HOCVIEN` (xem [HUONG-DAN-TRIEN-KHAI.md](HUONG-DAN-TRIEN-KHAI.md)).

**Học viên tự đăng ký:** trang đăng nhập có nút *Đăng ký học viên*. Tài khoản mới luôn là Học viên và phải được Admin duyệt (mục *Tài khoản* → *Chờ duyệt*, chọn giáo viên phụ trách) mới đăng nhập được. Admin bật, tắt đăng ký trong *Cài đặt*. Mỗi máy tối đa 3 lần đăng ký trong 10 phút.

**Bảo mật:** mật khẩu băm scrypt có muối riêng; phiên đăng nhập bằng cookie `HttpOnly`, `SameSite=Lax` (thêm `Secure` khi chạy HTTPS); nhập sai 5 lần thì tạm khóa 10 phút; mọi thao tác ghi cần tiêu đề chống giả mạo; tệp nộp được kiểm tra loại bằng nội dung, đặt tên ngẫu nhiên, chỉ chủ bài, giáo viên được phân công và Admin mở được; máy chủ chỉ phục vụ các thư mục giao diện, không lộ mã máy chủ hay CSDL; có nhật ký thao tác và truy cập bị từ chối.

## Chức năng chính

| Nhóm | Chức năng |
|---|---|
| Lộ trình | 341 mục bài, tìm bài gõ không dấu, nút **Học tiếp**, **Nghe hướng dẫn** |
| Học liệu dùng thử | 40 bài: 10 bài đầu Học vần, 10 bài đầu Toán kỳ 1, 10 bài đầu Tự nhiên và Xã hội kỳ 2, 10 bài đầu Tự nhiên và Xã hội kỳ 3 (chờ GV duyệt) |
| Trình học | Thanh bước, Bước trước / Tiếp tục / Thoát, ghi nhớ bước đang học, nút **Bài tiếp** |
| Hoạt động | Đánh vần, tạo tiếng, ghép thẻ với tranh, ghép câu với tranh, chọn dấu thanh, đọc từ/câu chọn tranh đúng |
| Phát âm (V8) | Đọc vào micro, chấm 0–100 điểm, tô màu từng tiếng, chỉ lỗi âm đầu/vần/dấu thanh; nút micro ngay trong bài; dự phòng ghi âm – nghe lại khi trình duyệt không hỗ trợ |
| Tập viết | Bảng ô li vẽ bằng ngón tay, chuột hoặc bút; Xóa, Ẩn/hiện mẫu |
| Kiểm tra | Luyện tập và Tự kiểm tra 5 câu mỗi bài, đúng từ 4/5 là Đạt, không tính giờ |
| Âm thanh | Phát MP3 theo mã, thanh "Đang phát" có Dừng và Nghe lại, không phát chồng tiếng |
| Tiến độ | Bảng tiến độ 10 bài và điểm phát âm, lưu trên máy **và theo tài khoản** trên máy chủ, đổi máy vẫn còn |
| Nộp bài | Ghi âm bài đọc ngay trên điện thoại, chụp ảnh bài viết, xem trạng thái duyệt và nhận xét |
| Giáo viên | Trang **Dành cho GV**: kiểm tra tệp ảnh và âm thanh còn thiếu |
| Ngoại tuyến | PWA: cài lên màn hình chính, **Tải bài về máy** để học khi mất mạng |

Danh sách đầy đủ và mức hoàn thiện từng phần: [CHUC-NANG.md](CHUC-NANG.md).

## Cách chạy (có đăng nhập)

Cần **Node.js 22.13 trở lên** (tải bản LTS tại nodejs.org). Không cần cài thêm thư viện nào.

```bash
npm start
```

Mở `http://localhost:8080`, đăng nhập bằng một trong 3 tài khoản thử nghiệm. Dữ liệu (CSDL SQLite và tệp bài nộp) nằm ở `may-chu/du-lieu/` – thư mục này **không** đưa lên GitHub.

Đưa lên mạng thật, chạy trên máy của xã/trường, sao lưu, khôi phục, quên mật khẩu Admin: xem **[HUONG-DAN-TRIEN-KHAI.md](HUONG-DAN-TRIEN-KHAI.md)**.

> GitHub Pages chỉ chạy được trang tĩnh nên **không** có đăng nhập. Mở bản này trên GitHub Pages thì ứng dụng học chạy như trước (không đăng nhập, không nộp bài).

## Cách chạy bản tĩnh (không đăng nhập, như V7.1)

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
index.html              Ứng dụng học (mọi màn hình học viên), có mục Nộp bài
dang-nhap.html          Trang đăng nhập chung, đổi mật khẩu
quan-tri.html           Trang quản trị (chỉ Admin)
giao-vien.html          Trang giáo viên (chỉ Giáo viên)
package.json            Lệnh: npm start, npm run sao-luu, npm run dat-mat-khau, npm run kiem-thu
Dockerfile              Chạy bằng Docker (không bắt buộc)
may-chu/                Máy chủ: server.js (API, phân quyền), csdl.js (SQLite), bao-mat.js (băm mật khẩu),
                        sao-luu.js, dat-mat-khau.js; du-lieu/ (CSDL + tệp nộp, không đưa lên GitHub)
manifest.webmanifest    Khai báo PWA (cài lên màn hình chính)
sw.js                   Service worker, học khi mất mạng
css/style.css           Giao diện
css/tai-khoan.css       Giao diện đăng nhập, quản trị, giáo viên, nộp bài
js/
  app.js                Điều hướng, lộ trình, tiến độ, phát MP3, trang GV
  api.js                Gọi API máy chủ, thẻ bài nộp dùng chung
  tai-khoan.js          Đồng bộ tiến độ theo tài khoản, thanh tài khoản, mục Nộp bài
  dang-nhap.js, quan-tri.js, giao-vien.js   Mã của 3 trang đăng nhập, quản trị, giáo viên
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
| [tai-lieu/v26/GHI-CHU-BAN-26.md](tai-lieu/v26/GHI-CHU-BAN-26.md) | **Mới (bản 26):** nộp bài khi mất mạng, sao lưu tự động, báo cáo in được |
| [tai-lieu/v25/BAO-CAO-HOAN-THIEN-BAN-25.md](tai-lieu/v25/BAO-CAO-HOAN-THIEN-BAN-25.md) | **Mới (bản 25):** báo cáo rà soát 12 nhiệm vụ, tệp đã sửa |
| [HUONG-DAN-3-VAI-TRO.md](HUONG-DAN-3-VAI-TRO.md) | **Mới (bản 25):** hướng dẫn Học viên, Giáo viên, Admin và kịch bản trình diễn |
| [tai-lieu/v25/BANG-KIEM-THU-V25.md](tai-lieu/v25/BANG-KIEM-THU-V25.md) | **Mới (bản 25):** bảng kiểm thử từng chức năng, kết quả thực tế |
| [tai-lieu/v25/DANH-MUC-CHUA-HOAN-THIEN.md](tai-lieu/v25/DANH-MUC-CHUA-HOAN-THIEN.md) | **Mới (bản 25):** nội dung còn thiếu, chưa kiểm chứng |
| [HUONG-DAN-TU-SOAN-PDF.md](HUONG-DAN-TU-SOAN-PDF.md) | **Mới (-13):** Admin tự soạn bài từ tài liệu PDF bằng Gemini miễn phí |
| [ghi-chu-cap-nhat-v13-tu-soan-pdf.md](ghi-chu-cap-nhat-v13-tu-soan-pdf.md) | Thay đổi bản -13, kết quả kiểm thử |
| [HUONG-DAN-TRIEN-KHAI.md](HUONG-DAN-TRIEN-KHAI.md) | Chạy máy chủ, đưa lên mạng, đổi mật khẩu thử nghiệm, sao lưu |
| [ghi-chu-cap-nhat-v8-dang-nhap.md](ghi-chu-cap-nhat-v8-dang-nhap.md) | Phần đăng nhập, phân quyền: thay đổi, tệp đã sửa |
| [bang-kiem-thu-v8-dang-nhap.md](bang-kiem-thu-v8-dang-nhap.md) | Kết quả kiểm thử đăng nhập và phân quyền |
| [DOC-TRUOC.md](DOC-TRUOC.md) | Tóm tắt bản V8 và việc cần làm tiếp |
| [HUONG-DAN-SU-DUNG.md](HUONG-DAN-SU-DUNG.md) | Hướng dẫn dùng cho học viên và giáo viên |
| [CHUC-NANG.md](CHUC-NANG.md) | Danh sách chức năng theo mức hoàn thiện |
| [tai-lieu/HUONG-DAN-BAO-TRI.md](tai-lieu/HUONG-DAN-BAO-TRI.md) | Sửa bài, thêm âm thanh, thay ảnh, sinh lại dữ liệu |
| [ghi-chu-cap-nhat-v8.md](ghi-chu-cap-nhat-v8.md) | Thay đổi so với V7.1 (Luyện phát âm) |
| [bang-kiem-thu-v8.md](bang-kiem-thu-v8.md) | Kết quả kiểm thử V8 |
| [tai-lieu/lich-su-cap-nhat/](tai-lieu/lich-su-cap-nhat/) | Ghi chú cập nhật, kiểm thử các bản trước (V3–V7.1) |

## Dữ liệu và quyền riêng tư

- Khi chạy có máy chủ, CSDL lưu: tên đăng nhập, họ tên, vai trò, mật khẩu đã băm, tiến độ, kết quả tự kiểm tra, điểm phát âm, bài nộp (ghi âm, ảnh bài viết), nhận xét, trạng thái duyệt, nhật ký thao tác (có địa chỉ IP). Không thu số điện thoại, địa chỉ; không gửi cho bên thứ ba.
- Chức năng Tự soạn từ PDF chỉ gửi tài liệu dạy học và yêu cầu soạn bài cho Google Gemini, không gửi thông tin học viên.
- Bài nộp (giọng đọc, ảnh vở) là dữ liệu cá nhân: cần thông báo và xin đồng ý của học viên. Chỉ học viên đó, giáo viên được phân công và Admin xem được.
- **Dữ liệu mô phỏng** (`npm run mo-phong`) chỉ để trình diễn: tên đăng nhập "mophong-…", họ tên ghi "(mô phỏng)", báo cáo ghi "MÔ PHỎNG", tệp ghi âm là tệp im lặng. Xóa bằng `npm run mo-phong -- --xoa` trước khi dùng thật. Ứng dụng không chứa số liệu khảo sát nào.
- Báo cáo CSV có họ tên và kết quả học viên: chỉ Admin (toàn bộ) và giáo viên (học viên của mình) tải được; mỗi lần tải được ghi nhật ký. Giữ tệp cẩn thận, không gửi công khai.
- Khi đăng xuất, tiến độ được xóa khỏi trình duyệt (máy dùng chung không lộ của người trước).
- Ứng dụng không lưu, không gửi giọng nói. Khi dùng **Luyện phát âm**, trình duyệt gửi âm thanh lúc đọc tới dịch vụ nhận dạng giọng nói của hãng làm trình duyệt; người học được báo trước và phải bấm đồng ý.
- Phần **Luyện phát âm** không lưu bản ghi lên máy chủ (chỉ lưu điểm). Bản ghi âm chỉ được lưu khi học viên chủ động bấm **Nộp bài**.

## Nguồn tài nguyên và khai báo AI

- Nội dung bài học lấy từ tài liệu xóa mù chữ của Bộ GDĐT. Kho này **không** chứa các tệp PDF gốc.
- Ảnh minh họa được tạo bằng ChatGPT, là ảnh AI chứ không phải ảnh chụp thực địa, đang chờ kiểm duyệt văn hóa.
- Phông chữ Be Vietnam Pro (giấy phép SIL Open Font License).
- Mã nguồn được viết với hỗ trợ của công cụ AI Claude (Anthropic).
- Chi tiết: [tai-lieu/NGUON-TAI-NGUYEN.md](tai-lieu/NGUON-TAI-NGUYEN.md).
