# Hướng dẫn: tự soạn bài từ tài liệu PDF (bản -13)

Chức năng này dành cho **Admin**. Admin tải tệp PDF sách giáo viên lên, chọn bài và số trang. Ứng dụng nhờ **Gemini** (trí tuệ nhân tạo của Google) soạn bài theo đúng khuôn các bài đã có: mở đầu, khám phá, trò chơi, thực hành, vận dụng, về nhà, 8 câu tự kiểm tra và thông tin cho giáo viên.

Bài soạn xong **chỉ là bản nháp**. Học viên chưa thấy gì cho đến khi Admin đọc, sửa và bấm **Đăng bài**.

> AI có thể viết sai. Luôn đọc kỹ từng câu, đối chiếu với tài liệu trước khi đăng.

---

## Bước 1. Lấy khóa Gemini miễn phí (làm một lần)

1. Mở trang **aistudio.google.com/apikey** và đăng nhập bằng tài khoản Google (Gmail).
2. Bấm **Create API key** (Tạo khóa API), rồi bấm nút sao chép. Khóa là một dãy ký tự bắt đầu bằng `AIza`.
3. **Không bật thanh toán (Billing)** trên Google. Như vậy sẽ **không bao giờ mất tiền**, chỉ bị giới hạn số lượt mỗi ngày.
4. Không gửi khóa cho người khác. Ai có khóa thì dùng được lượt miễn phí của bạn.

## Bước 2. Nhập khóa vào ứng dụng

1. Đăng nhập bằng tài khoản Admin, mở mục **Tự soạn từ PDF**.
2. Ở ô **1. Khóa Gemini**, dán khóa vào rồi bấm **Lưu khóa**. Ứng dụng kiểm tra khóa và tự chọn mô hình phù hợp (loại Flash).
3. Khóa được lưu **trên máy chủ** (tệp `may-chu/du-lieu/khoa-gemini.txt`). Trang web chỉ hiện 4 ký tự cuối, không ai xem được khóa từ trình duyệt.

## Bước 3. Tải tài liệu PDF lên

1. Ở ô **2. Tài liệu PDF**, bấm **Tải tài liệu PDF lên** và chọn tệp sách giáo viên (tối đa 50 MB).
2. Mỗi tài liệu chỉ cần tải một lần, dùng để soạn nhiều bài. Mạng chập chờn thì ứng dụng tự tải tiếp phần còn lại.
3. Chỉ tải tài liệu dạy học. **Không** tải tệp có thông tin học viên.

## Bước 4. Soạn một bài

1. Ở ô **3. Soạn bài**, chọn tài liệu và chọn **mục bài** (gõ tên hoặc mã bài để tìm nhanh). Các bài đã có học liệu sẵn không có trong danh sách.
2. Ứng dụng tự điền **số trang** theo mục lục. Đây là **số trang in trên sách** (số ghi ở chân trang), không phải số trang của tệp PDF. Hãy mở sách kiểm tra lại cho đúng.
3. Muốn thêm yêu cầu riêng thì ghi vào ô **Yêu cầu thêm**, ví dụ: *Ví dụ gắn với nghề trồng hồi ở Tràng Định.*
4. Bấm **Soạn bài**. Thường mất 1 đến 3 phút. Trong lúc đó có thể làm việc khác, nhưng mỗi lần chỉ soạn được 1 bài.
5. Xong thì bấm **Mở bản nháp để xem và sửa**.

## Bước 5. Đọc, sửa rồi đăng

1. Bản nháp mở trong mục **Soạn và đăng bài**, có dòng cảnh báo màu vàng “AI soạn tự động”.
2. Mỗi bước có **Kiểu bước**:
   - **Đọc từng câu**: học viên bấm loa nghe đọc từng câu.
   - **Thảo luận, làm ở nhà**: câu gợi ý để nói, kể, không chấm điểm.
   - **Trò chơi**: câu hỏi chọn đáp án, học viên làm ngay trong bài.
3. Đọc kỹ từng bước, từng câu hỏi và **đáp án đúng** (ô tròn được chọn). Sửa chữ sai, câu khó hiểu.
4. Đọc phần **Thông tin cho giáo viên** ở cuối: AI ghi trang đã bám, điều tự thêm, chỗ cần kiểm tra.
5. Có thể thêm ảnh minh họa cho bước đọc.
6. Bấm **Xem trước**, rồi **Lưu và đăng bài** (hoặc **Lưu nháp** để sửa sau).

## Bước 6 (không bắt buộc). Thu âm lời đọc

- Ở danh sách bài soạn, bấm **Tải gói lời đọc**. Ứng dụng tải về tệp CSV giống các gói thu âm trước: mỗi dòng có số **Đ** (đánh tiếp sau các gói đã có), tên tệp, lời đọc.
- Thu âm xong, đặt các tệp MP3 vào thư mục `assets/audio/soan/` với **đúng tên tệp** trong gói. Ứng dụng tự dùng tệp ghi âm thay cho giọng máy.
- Nên tải gói **sau khi đã sửa xong bài**. Nếu sau đó thêm, xóa hoặc đổi thứ tự bước, tên tệp sẽ lệch: hãy tải lại gói.

---

## Khi gặp thông báo

| Thông báo | Nghĩa là | Làm gì |
|---|---|---|
| Đã hết lượt miễn phí hôm nay… làm mới lúc 15:00 | Dùng hết lượt của ngày | Đợi đến giờ ghi trong thông báo (khoảng 14 giờ đến 15 giờ chiều, giờ Việt Nam), rồi bấm Soạn bài lại. Hoặc chọn mô hình Flash khác ở ô Mô hình. |
| Hãy đợi khoảng N giây | Bấm quá nhiều lần trong 1 phút | Đợi rồi bấm lại. |
| Khóa API Gemini không đúng | Khóa sai hoặc đã bị xóa | Tạo khóa mới ở aistudio.google.com/apikey, bấm **Đổi khóa**. |
| Không tìm thấy bài này trong các trang đã chọn | Số trang sai | Mở sách, xem lại trang đầu và trang cuối của bài. |
| Máy chủ Gemini đang bận | Google quá tải tạm thời | Thử lại sau ít phút. |
| Máy chủ không kết nối được Gemini | Máy tính chạy app mất Internet | Kiểm tra mạng của máy chạy app. |

Khi hết lượt hoặc lỗi, **không mất gì**: chưa có bản nháp nào được tạo, chỉ cần bấm lại.

## Lưu ý

- Gói miễn phí của Google có giới hạn lượt mỗi phút và mỗi ngày. Số lượt cụ thể Google có thể thay đổi; xem ở trang AI Studio.
- Với gói miễn phí, Google có thể dùng nội dung gửi lên để cải thiện dịch vụ. Vì vậy chỉ gửi tài liệu dạy học, không gửi thông tin học viên. Ứng dụng không gửi tên, tài khoản hay kết quả của ai cho Gemini.
- Môn **Toán**: bài tự soạn dùng chữ và câu hỏi chọn đáp án, chưa có hình vẽ đồ vật như 10 bài Toán soạn tay.
- Môn **Tiếng Việt (Học vần)**: bài tự soạn chưa có bước tập viết, ghép tiếng; giáo viên dạy trực tiếp phần đó.
- Người quản lý máy chủ có thể đặt khóa bằng biến môi trường `GEMINI_API_KEY` thay vì nhập trên trang (khi đó không đổi khóa trên trang được).
- Tài liệu PDF lưu ở `may-chu/du-lieu/tai-lieu-pdf/`. Lệnh `npm run sao-luu` không chép thư mục này (tệp lớn, có thể tải lại); tệp khóa cũng không được sao lưu.
