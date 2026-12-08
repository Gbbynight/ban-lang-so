/* BẢN LÀNG SỐ V5 – DANH MỤC ÂM THANH VÀ HÌNH ẢNH (giao diện)
   Âm thanh đọc tên 341 bài nằm ở js/lo-trinh.js (trường audio_ten_bai, thư mục assets/audio/bai/).
   Mỗi mục âm thanh: id → [nhóm, văn bản cần thu, màn hình dùng].
   Tệp tương ứng: assets/audio/<nhóm>/<id>.mp3 (tên không dấu, không khoảng trắng).
   Trạng thái mặc định: CHƯA CÓ. Khi GV thu và duyệt, đổi trạng thái trong DUYET.
   Lưu ý: tên chữ, âm, cách đánh vần cần GV kiểm chứng trước khi thu. */
window.BLS_MEDIA = {
  AUDIO: {
    'chao-mung':      ['chung', 'Chào bạn. Cô là Cô giáo Bản Làng. Cùng nhau học chữ mỗi ngày nhé.', 'Trang chủ – bóng thoại Cô giáo'],
    'huong-dan':      ['chung', 'Chào mừng bạn đến với Bản Làng Số. Bấm nút màu xanh để bắt đầu học. Mỗi bài có Cô giáo Bản Làng đọc mẫu. Bấm nút loa màu vàng để nghe lại. Bấm Bước trước nếu muốn làm lại bước trước.', 'Trang chủ – nút Nghe hướng dẫn'],
    'dung-roi':       ['chung', 'Đúng rồi! Giỏi lắm.', 'Phản hồi đúng (học bài, luyện tập)'],
    'chua-dung':      ['chung', 'Chưa đúng. Nghe lại và chọn lần nữa nhé.', 'Phản hồi chưa đúng (học bài, luyện tập)'],
    'chua-dung-ghep': ['chung', 'Chưa đúng. Bấm Xếp lại để thử lần nữa nhé.', 'Ghép tiếng – chưa đúng'],
    'gioi-lam':       ['chung', 'Giỏi lắm! Bạn đã đọc được rồi.', 'Bước Đọc – Tôi đã đọc được'],
    'nghe-lai-nhe':   ['chung', 'Không sao, hãy nghe lại và đọc thêm một lần nhé.', 'Bước Đọc – Tôi cần nghe lại'],
    'xong-bai':       ['chung', 'Chúc mừng! Bạn đã học xong bài. Hãy luyện tập thêm để nhớ lâu nhé.', 'Kết quả bài học'],
    'xong-luyen-tap': ['chung', 'Bạn đã làm xong phần luyện tập. Chưa đúng thì thử lại là được.', 'Kết quả luyện tập'],
    'da-nop-bai':     ['chung', 'Bạn đã nộp bài. Hãy xem kết quả trên màn hình, rồi ôn lại các câu chưa đúng nhé.', 'Kết quả tự kiểm tra'],
    'bai-dang-phat-trien': ['chung', 'Bài này đang được chuẩn bị học liệu. Giáo viên sẽ bổ sung sau. Bạn có thể nghe tên bài, hoặc chọn bài khác.', 'Lộ trình – hộp thông tin bài Đang phát triển (V5)'],
    'thu-am-thanh':   ['chung', 'Xin chào. Đây là âm thanh thử của Bản Làng Số. Nếu bạn nghe rõ, loa đã hoạt động tốt.', 'Trợ giúp – nút Thử âm thanh'],

    'hd-lo-trinh':    ['huong-dan', 'Đây là lộ trình học. Chọn môn học, rồi chọn kỳ học. Mỗi vòng tròn là một bài. Bài ghi Đang phát triển là bài chưa có học liệu, giáo viên sẽ bổ sung sau. Bấm Học tiếp để quay lại bài đang xem.', 'Lộ trình – nút Nghe hướng dẫn (V5)'],
    'hd-lam-quen':    ['huong-dan', 'Nhìn chữ và nghe cô đọc nhé.', 'Bài học – bước Làm quen chữ'],
    'hd-nghe-chon':   ['huong-dan', 'Nghe rồi chọn chữ có âm cô vừa đọc.', 'Bài học – bước Nghe và chọn'],
    'hd-ghep-na':     ['huong-dan', 'Bấm lần lượt các chữ để ghép thành tiếng na.', 'MẪU-A – bước Ghép tiếng'],
    'hd-ghep-co':     ['huong-dan', 'Bấm lần lượt các chữ để ghép thành tiếng cô.', 'MẪU-B – bước Ghép tiếng'],
    'hd-ghep-ca':     ['huong-dan', 'Bấm lần lượt các chữ để ghép thành tiếng ca.', 'MẪU-B – bước Ghép tiếng'],
    'hd-viet-a':      ['huong-dan', 'Tập viết chữ a. Dùng ngón tay tô theo chữ mờ.', 'MẪU-A – bước Tập viết; Trang chủ – ô Tập viết'],
    'hd-viet-o':      ['huong-dan', 'Tập viết chữ ô. Dùng ngón tay tô theo chữ mờ.', 'MẪU-B – bước Tập viết'],
    'hd-doc':         ['huong-dan', 'Bấm từng tiếng để nghe, rồi đọc to theo cô.', 'Bài học – bước Đọc'],
    'hd-luyen-tap':   ['huong-dan', 'Chọn đáp án. Cô sẽ báo đúng hay chưa đúng ngay.', 'Luyện tập – mọi câu'],
    'hd-kiem-tra':    ['huong-dan', 'Chọn đáp án rồi bấm Câu tiếp. Nộp bài xong mới xem kết quả.', 'Tự kiểm tra – mọi câu'],
    'hd-cau-nghe':    ['huong-dan', 'Bấm nút loa để nghe, rồi chọn chữ hoặc tiếng vừa nghe.', 'Câu hỏi dạng Nghe'],
    'hd-cau-hinh':    ['huong-dan', 'Nhìn hình. Hình này là gì? Chọn tiếng đúng.', 'Câu hỏi dạng Nhìn hình'],
    'hd-cau-thieu':   ['huong-dan', 'Nhìn hình. Chữ nào còn thiếu?', 'Câu hỏi dạng Chữ còn thiếu'],
    'hd-cau-mau':     ['huong-dan', 'Chọn chữ giống với chữ mẫu.', 'Câu hỏi dạng Chữ giống mẫu; Trang chủ – Luyện nhanh'],

    'gt-chu-a':       ['chu', 'Đây là chữ a. Đọc là: a.', 'MẪU-A – Làm quen chữ a'],
    'gt-chu-n':       ['chu', 'Đây là chữ n. Đọc là: nờ.', 'MẪU-A – Làm quen chữ n'],
    'gt-chu-c':       ['chu', 'Đây là chữ c. Đọc là: cờ.', 'MẪU-B – Làm quen chữ c'],
    'gt-chu-o':       ['chu', 'Đây là chữ ô. Đọc là: ô.', 'MẪU-B – Làm quen chữ ô'],

    'am-a':           ['am', 'a', 'Nghe âm a; câu hỏi nghe; ghép tiếng'],
    'am-n':           ['am', 'nờ', 'Nghe âm n; câu hỏi nghe; ghép tiếng'],
    'am-c':           ['am', 'cờ', 'Nghe âm c; ghép tiếng'],
    'am-o':           ['am', 'ô', 'Nghe âm ô; câu hỏi nghe; ghép tiếng'],
    'am-o-tron':      ['am', 'o', 'Ghép tiếng (khi bấm nhầm chữ o)'],

    'tieng-na':       ['tieng', 'na', 'Bước Đọc; câu hỏi nghe'],
    'tieng-ca':       ['tieng', 'ca', 'Bước Đọc; câu hỏi nghe'],
    'tieng-co':       ['tieng', 'cô', 'Bước Đọc; câu hỏi nghe'],
    'tu-qua-na':      ['tieng', 'quả na', 'Trang chủ – Đọc theo; câu hỏi nhìn hình (luyện tập)'],
    'tu-cai-ca':      ['tieng', 'cái ca', 'Câu hỏi nhìn hình (luyện tập)'],

    'ghep-na':        ['ghep', 'nờ – a – na. Quả na.', 'MẪU-A – Ghép tiếng, nghe mẫu'],
    'ghep-co':        ['ghep', 'cờ – ô – cô. Cô giáo.', 'MẪU-B – Ghép tiếng, nghe mẫu'],
    'ghep-ca':        ['ghep', 'cờ – a – ca. Cái ca.', 'MẪU-B – Ghép tiếng, nghe mẫu']
  },
  /* Ghi id đã được GV nghe duyệt, ví dụ: DUYET: ['chao-mung','huong-dan'] */
  DUYET: [],

  IMAGES: {
    'banner-lang-son': ['assets/images/banner-lang-son.webp', '2400×1000 (tối thiểu 1600×667), ≤ 350 KB', 'Banner trang chủ'],
    'co-giao-ban-lang': ['assets/images/co-giao-ban-lang.webp', '900×1200, nền trong suốt (WebP hoặc PNG), ≤ 250 KB', 'Banner, bài học, kết quả'],
    'chang-01': ['assets/images/chang-01.webp', '800×600, ≤ 120 KB', 'Thẻ chặng 1'],
    'chang-02': ['assets/images/chang-02.webp', '800×600, ≤ 120 KB', 'Thẻ chặng 2'],
    'chang-03': ['assets/images/chang-03.webp', '800×600, ≤ 120 KB', 'Thẻ chặng 3'],
    'chang-04': ['assets/images/chang-04.webp', '800×600, ≤ 120 KB', 'Thẻ chặng 4'],
    'chang-05': ['assets/images/chang-05.webp', '800×600, ≤ 120 KB', 'Thẻ chặng 5'],
    'chang-06': ['assets/images/chang-06.webp', '800×600, ≤ 120 KB', 'Thẻ chặng 6'],
    'mon-tnxh': ['assets/images/mon-tnxh.webp', '800×600, ≤ 150 KB', 'Trang chủ – thẻ môn Tự nhiên và Xã hội (V5)'],
    'qua-na': ['assets/images/qua-na.webp', '600×600, ≤ 80 KB', 'MẪU-A, câu hỏi, trang chủ'],
    'cai-ca': ['assets/images/cai-ca.webp', '600×600, ≤ 80 KB', 'MẪU-B, câu hỏi']
  }
};
