# Báo cáo rà soát và hoàn thiện – Bản Làng Số, bản 25

**Ngày:** 10/12/2026 · **Căn cứ:** bản 24 (`ban-lang-so-v8-dang-nhap-am-thanh-24.zip`) · **Mục đích:** chuẩn bị dự thi cấp tỉnh Lạng Sơn năm 2026.

## 1. Tóm tắt
- **Sao lưu:** bản 24 giữ nguyên trong thư mục chung, không sửa. Bản 25 là bản sửa trên bản 24, không viết lại.
- **Không đổi** học liệu, ảnh, âm thanh, nội dung chương trình xóa mù chữ. Không có tệp nào trong `assets/`, `js/hoc-lieu-*.js`, `js/lo-trinh.js`, `js/media.js`, `du-lieu/` bị sửa.
- **Sửa 1 lỗi thật:** học lúc mất mạng rồi có mạng lại thì bài vừa học xong bị bản cũ trên máy chủ ghi đè (mất tiến độ). Đã sửa và có kiểm thử tự động.
- **Thêm** (không ảnh hưởng chức năng cũ): xuất báo cáo CSV, dữ liệu mô phỏng có ghi rõ, lệnh khôi phục dữ liệu, tối ưu màn hình bài học trên điện thoại.
- **Kiểm thử:** 7 bộ tự động, **308/308 mục đạt** (bản 24: 221/221 ở 4 bộ cũ, bộ ngoại tuyến mới phát hiện 2 mục không đạt). Chi tiết: [BANG-KIEM-THU-V25.md](BANG-KIEM-THU-V25.md).
- **Chưa kiểm chứng:** iPhone/Safari thật, Android thật, giọng người thật, Gemini thật, đường link trực tuyến thật. Xem [DANH-MUC-CHUA-HOAN-THIEN.md](DANH-MUC-CHUA-HOAN-THIEN.md).

## 2. Kết quả theo 12 nhiệm vụ
| # | Nhiệm vụ | Kết quả |
|---|---|---|
| 1 | Sửa lỗi trên máy tính, Android, iPhone | Đo tự động 8 màn hình học viên + trang GV, Admin ở 3 cỡ màn hình: không tràn ngang, không lỗi JavaScript. iPhone mới giả lập trên Chromium |
| 2 | Giao diện cho người lớn chưa biết chữ | Nút học chính 52–110 px, chữ bài học 19–58 px, có loa hướng dẫn ở mọi bước (đã có từ trước). Bản 25: bài học trên điện thoại chiếm trọn màn hình, thanh "Đang phát" bỏ chữ bị cắt, đường dẫn nhỏ có vùng chạm lớn hơn |
| 3 | Rà soát 10 bài Học vần | Âm thanh 234/234 có tệp (chờ GV nghe duyệt); ảnh 21/64 (thiếu 43, Bài 4–10); 2 ảnh chờ xác nhận; 49 mẫu chữ đều là mẫu tạm. Không sửa học liệu. Lệnh thống kê: `npm run thong-ke-10-bai` |
| 4 | Ngoại tuyến, lưu tiến độ, đồng bộ | **Sửa lỗi mất tiến độ.** Tiến độ trên máy và máy chủ được gộp, không mất bài đã học xong |
| 5 | Phát âm, ghi âm, tập viết, nộp bài, nhận xét | Đạt kiểm thử tự động (micrô giả). Chưa thử giọng người thật |
| 6 | Phân quyền 3 vai trò | Đạt: máy chủ chặn mọi API sai quyền; giáo viên chỉ thấy, nghe, duyệt học viên được phân công |
| 7 | Thống kê, xuất báo cáo | Thêm **tải báo cáo CSV** (mở bằng Excel): Admin toàn hệ thống, GV học viên của mình. Không đổi bảng thống kê cũ |
| 8 | AI soạn bài từ PDF | Đạt: khóa API không gửi về trình duyệt, tệp khóa quyền 600, báo hết lượt ngày/phút, Gemini bận; bài AI chỉ là nháp, Admin duyệt mới đăng |
| 9 | Bảo mật, sao lưu, khôi phục | Đạt các kiểm thử bảo mật cũ. Thêm `npm run khoi-phuc` an toàn (tự giữ dữ liệu hiện tại, từ chối khi máy chủ đang chạy, từ chối bản hỏng). Báo cáo CSV chống chèn công thức Excel |
| 10 | Bản trình diễn, dữ liệu mô phỏng, hướng dẫn 3 nhóm | `npm run mo-phong` tạo 2 GV, 6 HV **mô phỏng**, ghi rõ ở mọi nơi; [HUONG-DAN-3-VAI-TRO.md](../../HUONG-DAN-3-VAI-TRO.md) có kịch bản trình diễn 10 phút |
| 11 | Triển khai trực tuyến Node.js + SQLite | Máy chủ chạy tốt ở chế độ thử nghiệm và chế độ sau proxy. Thêm bảng "Kiểm tra sau khi đưa lên mạng" trong `HUONG-DAN-TRIEN-KHAI.md`. Chưa thử trên đường link thật |
| 12 | Tài liệu | Cập nhật README, DOC-TRUOC, CHUC-NANG, HUONG-DAN-TRIEN-KHAI; thêm 4 tài liệu mới |

## 3. Danh sách tệp đã chỉnh sửa
**Mã nguồn sửa:**
| Tệp | Thay đổi |
|---|---|
| `js/tai-khoan.js` | Sửa lỗi mất tiến độ ngoại tuyến: đánh dấu "chưa đồng bộ" cả khi mở app lúc mất mạng; gộp tiến độ máy và máy chủ |
| `sw.js` | Đổi tên bộ nhớ đệm (`…-dn-14`) để điện thoại nhận bản sửa |
| `css/style.css` | Thêm 1 khối cuối tệp (bản 25): vùng chạm đường dẫn, ẩn dải thông báo khi đang học trên điện thoại, thanh "Đang phát" gọn |
| `may-chu/server.js` | Thêm 2 đường xuất báo cáo CSV (`/api/qt/xuat-ket-qua.csv`, `/api/gv/xuat-ket-qua.csv`); thống kê thêm số tài khoản mô phỏng |
| `quan-tri.html`, `giao-vien.html` | Thêm nút "Tải báo cáo kết quả" |
| `js/quan-tri.js` | Tổng quan hiện cảnh báo khi có dữ liệu mô phỏng |
| `package.json` | Phiên bản `8.0.25-hoan-thien-du-thi`; thêm lệnh `khoi-phuc`, `mo-phong`, `thong-ke-10-bai`, `kiem-thu-v25`, `kiem-thu-v25-bao-cao`, `kiem-thu-soan-bai` |

**Tệp mới:** `may-chu/khoi-phuc.js`, `may-chu/tao-du-lieu-mo-phong.js`, `cong-cu/thong_ke_10_bai_hv.js`, `kiem-thu/kiem-thu-v25-di-dong-ngoai-tuyen.js`, `kiem-thu/kiem-thu-v25-bao-cao-mo-phong.js` (+ 2 tệp kết quả JSON), `HUONG-DAN-3-VAI-TRO.md`, `tai-lieu/v25/` (báo cáo này, bảng kiểm thử, danh mục chưa hoàn thiện, thống kê 10 bài CSV).

**Tài liệu sửa:** `README.md`, `DOC-TRUOC.md`, `CHUC-NANG.md` (bỏ các dòng đã cũ: "12 tệp MP3", "không làm đăng nhập"), `HUONG-DAN-TRIEN-KHAI.md` (khôi phục, kiểm tra sau khi lên mạng, kiểm thử bản 25). Ba tệp kết quả kiểm thử cũ (`kiem-thu/ket-qua-*.json`) được ghi lại sau lần chạy mới.

## 4. Hướng dẫn triển khai website trực tuyến (tóm tắt)
Chi tiết đầy đủ: [HUONG-DAN-TRIEN-KHAI.md](../../HUONG-DAN-TRIEN-KHAI.md).
1. Cài **Node.js 22.13 trở lên** (không cần cài thêm thư viện). Giải nén bản 25.
2. **Nếu đang chạy bản cũ:** `npm run sao-luu`, rồi thay mã nguồn, **giữ nguyên** thư mục `may-chu/du-lieu/`.
3. Đặt mật khẩu riêng ngay từ đầu: `MK_ADMIN=… MK_GIAOVIEN=… MK_HOCVIEN=… npm start`, hoặc chạy `npm start` rồi đổi mật khẩu trên `http://localhost:8080`.
4. Đưa lên mạng, chọn một cách: **A.** máy tính của xã + Cloudflare Tunnel (chạy `DUA-LEN-MANG.bat`, dễ nhất); **B.** máy chủ thuê Linux + Nginx/Caddy HTTPS, đặt `TIN_PROXY=1`; **C.** dịch vụ Docker (Render, Railway, Fly.io…), gắn ổ đĩa vào `/du-lieu`.
5. Làm bảng **"Kiểm tra sau khi đưa lên mạng"** (9 bước, mục 6b trong hướng dẫn), có thử trên 1 Android và 1 iPhone thật.
6. Sao lưu mỗi tuần: `npm run sao-luu`, chép ra USB.
