# Hướng dẫn giáo viên: nộp bài, duyệt bài, soạn và đăng bài

Bản Làng Số V8 · cập nhật 09/12/2026

## Ai làm gì

Học viên học bài và nộp bài. Giáo viên duyệt bài nộp và soạn bài mới. Chỉ Quản trị viên (Admin) được đăng bài cho học viên. Mọi quyền hạn đều do máy chủ kiểm tra, không chỉ dựa vào việc ẩn nút trên màn hình.

| Vai trò | Trang làm việc sau khi đăng nhập | Việc được làm | Việc không được làm |
| --- | --- | --- | --- |
| Học viên | Ứng dụng học (lộ trình, bài học) | Học bài, luyện tập, tự kiểm tra; nộp bài đọc (ghi âm) hoặc bài viết (ảnh) | Không thấy bài của người khác, không vào trang giáo viên hay trang quản trị |
| Giáo viên | Trang giáo viên: Bài cần duyệt, Học viên của tôi, Soạn bài | Duyệt bài của học viên được phân công; soạn bài mới và gửi Admin duyệt | Không đăng bài, không sửa bài đã đăng, không quản lý tài khoản |
| Quản trị viên (Admin) | Trang quản trị: Tổng quan, Tài khoản, Phân công, Bài nộp, Kết quả học tập, Nội dung bài học, Soạn và đăng bài, Nhật ký, Cài đặt | Tạo tài khoản, duyệt học viên tự đăng ký, phân công học viên, duyệt bài nộp, soạn bài, đăng, trả lại, gỡ bài | – |

## Học viên tự đăng ký tài khoản

1. Học viên mở trang đăng nhập, bấm **Đăng ký học viên** (hoặc mở đường link `…/dang-nhap.html?dang-ky=1` do giáo viên gửi).
2. Điền họ và tên, tên đăng nhập viết liền không dấu (ví dụ `lananh`), mật khẩu ít nhất 8 ký tự có chữ và số, thôn/bản hoặc lớp. Bấm **Gửi đăng ký**.
3. Tài khoản ở trạng thái **Chờ duyệt**, chưa đăng nhập được.
4. Admin vào trang quản trị → **Tài khoản** → lọc **Chờ duyệt**, xem họ tên và ghi chú, chọn **giáo viên phụ trách**, bấm **Duyệt**. Nếu không đúng người thì bấm **Từ chối** hai lần.
5. Học viên đăng nhập bằng tên và mật khẩu đã tự đặt, vào học ngay. Giáo viên được giao sẽ thấy học viên trong mục *Học viên của tôi*.

Giáo viên không duyệt được đăng ký: hãy báo Admin khi có học viên mới đăng ký. Admin có thể tắt đăng ký trong **Cài đặt** (bỏ chọn *Cho phép học viên tự đăng ký*); khi đó chỉ Admin tạo tài khoản như trước.

## Học viên nộp bài

Học viên nộp bài trong mục **Nộp bài** của ứng dụng học. Admin cần bật "Cho phép học viên nộp bài" ở mục Cài đặt (mặc định đang bật).

1. Đăng nhập bằng tài khoản học viên, mở mục **Nộp bài**. Trên điện thoại, mục này nằm ở thanh dưới màn hình.
2. Chọn bài học cần nộp.
3. Chọn một trong hai cách:
   - **Bài đọc**: bấm ghi âm, đọc to, bấm dừng rồi nghe lại.
   - **Bài viết**: chụp ảnh trang vở hoặc chọn ảnh có sẵn.
4. Ghi lời nhắn cho giáo viên nếu cần, rồi bấm **Nộp bài**. Bài hiện trạng thái *Chờ giáo viên duyệt*.
5. Khi giáo viên chưa xem, học viên vẫn **rút bài** được để nộp lại.
6. Xem kết quả và nhận xét trong mục Nộp bài. Kết quả là *Đã duyệt* hoặc *Cần làm lại*. Thanh dưới màn hình có số bài cần làm lại. Muốn làm lại thì nộp một bài mới.

## Giáo viên duyệt bài nộp

Giáo viên chỉ thấy bài của những học viên mà Admin đã phân công cho mình. Admin phân công ở mục Phân công trên trang quản trị.

1. Đăng nhập bằng tài khoản giáo viên. Trang mở thẳng vào mục **Bài cần duyệt**, kèm số bài đang chờ.
2. Lọc bài theo *Chờ duyệt*, *Đã yêu cầu làm lại*, *Đã duyệt* hoặc *Tất cả*.
3. Nghe bản ghi âm, hoặc bấm vào ảnh để xem to. Đọc lời nhắn của học viên nếu có.
4. Ghi nhận xét cho học viên.
5. Bấm **Duyệt bài** hoặc **Yêu cầu làm lại**. Khi chọn làm lại, giáo viên phải ghi nhận xét để học viên biết cần sửa phần nào.
6. Mục **Học viên của tôi** cho xem tiến độ của từng người: bài đã học xong, số lần tự kiểm tra, điểm luyện phát âm và số bài đã nộp.

Admin xem được mọi bài nộp ở mục **Bài nộp** trên trang quản trị và duyệt thay khi cần. Ai duyệt bài nào, lúc nào, đều xem lại được ở mục **Nhật ký**.

## Luồng soạn và đăng bài

```
GV soạn bài (nháp) → Gửi Admin duyệt → Admin xem trước ─ đạt ─→ Admin đăng bài → Học viên học bài → (khi thôi dùng) Admin gỡ bài
        ↑                                    │
        └──── GV sửa, gửi lại ←── cần sửa: Trả lại + nhận xét
```

## Giáo viên soạn bài mới

Giáo viên soạn bài cho một mục bài trong lộ trình 341 mục mà chưa có học liệu. Có 20 bài đã có học liệu sẵn (10 bài đầu Học vần và 10 bài đầu Toán). Các bài này bị khóa, không soạn đè được.

1. Ở trang giáo viên, mở mục **Soạn bài**, rồi bấm **+ Soạn bài mới**.
2. Gõ tên hoặc mã bài vào ô tìm, ví dụ "TNXH-K2" hoặc "gia đình". Sau đó chọn **Mục bài**.
3. Nhập thời lượng học trên máy (từ 5 đến 60 phút) và mục tiêu bài học, mỗi dòng một mục tiêu.
4. Soạn **các bước học**, tối đa 12 bước. Mỗi bước gồm:
   - tên bước;
   - nội dung, mỗi dòng một câu (học viên bấm loa để nghe giọng máy đọc từng câu);
   - ảnh minh họa nếu có: bấm **Thêm ảnh** để chụp hoặc chọn ảnh, ảnh lớn được tự thu nhỏ.
   Dùng nút Lên và Xuống để đổi thứ tự các bước.
5. Soạn **câu hỏi luyện tập**: ít nhất 2 câu, tối đa 12 câu. Mỗi câu có từ 2 đến 4 phương án. Chọn ô tròn ở phương án đúng.
6. Bấm **Xem trước** để xem bài giống như học viên sẽ thấy, rồi bấm **Quay lại** để sửa tiếp.
7. Bấm **Lưu nháp** nếu muốn làm tiếp vào lúc khác. Khi đã soạn xong, bấm **Lưu và gửi Admin duyệt**.
8. Theo dõi bài bằng các nút lọc: *Chờ duyệt*, *Nháp*, *Bị trả lại*, *Đã đăng*, *Đã gỡ*.
9. Với bài **bị trả lại**: đọc nhận xét của Admin, bấm **Sửa**, sửa xong thì bấm **Lưu và gửi Admin duyệt** lần nữa.
10. Bài đang chờ duyệt mà muốn sửa: bấm **Rút lại để sửa**, bài sẽ trở về Nháp.

Máy chủ không cho gửi duyệt khi bài còn thiếu. Ví dụ: một bước chưa có nội dung, bài có dưới 2 câu hỏi, câu hỏi thiếu phương án hoặc chưa chọn đáp án đúng.

## Admin duyệt và đăng bài

1. Ở trang quản trị, mở mục **Soạn và đăng bài**. Con số trên mục là số bài đang chờ duyệt. Mục Tổng quan cũng hiện con số này.
2. Bấm **Xem trước** để đọc từng bước và từng câu hỏi. Đáp án đúng có dấu ✓.
3. Quyết định:
   - **Đăng bài**: bấm nút, rồi bấm lần nữa để xác nhận. Lần sau học viên mở ứng dụng sẽ thấy bài trong lộ trình, kèm nhãn "Admin đã đăng".
   - **Trả lại**: ghi nhận xét vào ô, rồi bấm Trả lại. Nếu chưa có nhận xét, máy chủ không cho trả lại.
4. Bài đã đăng cần sửa nhỏ: Admin bấm **Sửa**. Lưu xong, học viên thấy nội dung mới ngay.
5. Bài cần thôi dùng: lọc *Đã đăng*, bấm **Gỡ bài** rồi bấm lần nữa. Học viên sẽ không còn thấy bài. Bài vẫn được giữ ở mục *Đã gỡ* và đăng lại được.
6. Admin cũng soạn được bài giống giáo viên, với nút **Lưu và đăng bài**.

Mỗi mục bài chỉ có một bài đang đăng. Muốn thay bằng bài khác cho cùng mục bài, hãy gỡ bài cũ trước. Mọi thao tác tạo, gửi duyệt, trả lại, đăng và gỡ đều được ghi vào **Nhật ký**.

## Trạng thái bài soạn

| Trạng thái | Nghĩa là | Giáo viên (người soạn) làm được | Admin làm được |
| --- | --- | --- | --- |
| Nháp | Đang soạn, chưa gửi | Sửa, Xem trước, Gửi Admin duyệt, Xóa | Sửa, Đăng bài, Xóa |
| Chờ Admin duyệt | Đã gửi, đang chờ Admin xem | Xem trước, Rút lại để sửa | Sửa, Đăng bài, Trả lại, Xóa |
| Bị trả lại | Admin yêu cầu sửa, có nhận xét | Sửa, Gửi lại, Xóa | Sửa, Đăng bài, Xóa |
| Đã đăng | Học viên đang học được | Xem trước | Sửa, Gỡ bài |
| Đã gỡ | Học viên không còn thấy | Xem trước | Sửa, Đăng lại, Xóa |

## Lưu ý

- Lời đọc trong bài soạn trên ứng dụng dùng giọng tiếng Việt của điện thoại. Nếu máy không có giọng tiếng Việt, học viên đọc chữ trên màn hình hoặc nhờ người hỗ trợ.
- Khi mất mạng, học viên vẫn học được bài đã đăng, với điều kiện máy đã mở ứng dụng lúc có mạng sau khi bài được đăng. Ảnh minh họa thì cần có mạng mới hiện.
- Ảnh nhận các định dạng JPG, PNG, WEBP, tối đa 3 MB mỗi ảnh. Chỉ dùng ảnh tự chụp hoặc ảnh được phép dùng, và ảnh không được có thông tin cá nhân của học viên.
- Giáo viên không sửa được bài đã đăng, theo đúng quy định giáo viên không sửa nội dung bài học. Nếu cần sửa, hãy báo Admin hoặc soạn bài mới để Admin thay.
- Muốn tạm ẩn một bài trong lộ trình, kể cả bài có sẵn, Admin vào mục **Nội dung bài học** và chọn "Tạm ẩn với học viên".
