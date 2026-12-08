/* BẢN LÀNG SỐ – DỮ LIỆU HỌC LIỆU (V5)
   Danh mục 341 mục bài (mã, tên, thứ tự, chủ điểm) nằm riêng ở js/lo-trinh.js
   (sinh từ du-lieu/lo-trinh-v5.json). Tệp NÀY chỉ chứa NỘI DUNG bài đã biên soạn.
   ---------------------------------------------------------------
   Tệp này tách riêng nội dung khỏi giao diện để giáo viên/người lập trình
   thay bài minh họa bằng bài chính thức sau khi ma trận học liệu được duyệt.

   QUY ƯỚC
   - loai: "minh-hoa" (chỉ để kiểm tra luồng) | "chinh-thuc" (đã có GV duyệt)
   - trangThai: "cho-gv-duyet" | "da-duyet"
   - audio / hd / reveal: MÃ âm thanh trong js/media.js (không phải đường dẫn).
     Tệp thật nằm ở assets/audio/<nhóm>/<mã>.mp3. Thiếu tệp: dùng giọng tiếng Việt
     của thiết bị nếu có; không có thì báo bằng tiếng Việt. Không dùng giọng tiếng Anh.
   - reveal: âm thanh đọc đáp án, CHỈ phát ở Luyện tập sau khi trả lời, không phát
     trong Tự kiểm tra (tránh lộ đáp án).
   - Tên chữ, âm, tiếng ghi trong LETTERS là bản đề xuất, CHỜ GV KIỂM CHỨNG.
   - Hai bài dưới đây KHÔNG phải bài 1, bài 2 của giáo trình; chỉ ở Khu thử nghiệm.
   - THÊM BÀI CHÍNH THỨC: thêm một mục vào LESSONS với id ĐÚNG mã bài trong lộ trình
     (ví dụ 'TV-K1-HV-B02'), loai: 'chinh-thuc', trangThai: 'cho-gv-duyet'.
     Bài chỉ mở được cho học viên khi trangThai: 'da-duyet'. Không cần sửa js/app.js.
*/
window.BLS = {
  version: '5.0',

  /* Tên chữ, âm và mã tệp âm thanh của âm. Chờ GV kiểm chứng. */
  LETTERS: {
    'a': { ten: 'a', am: 'a', audio: 'am-a', gt: 'gt-chu-a' },
    'n': { ten: 'en-nờ', am: 'nờ', audio: 'am-n', gt: 'gt-chu-n' },
    'c': { ten: 'xê', am: 'cờ', audio: 'am-c', gt: 'gt-chu-c' },
    'ô': { ten: 'ô', am: 'ô', audio: 'am-o', gt: 'gt-chu-o' },
    'o': { ten: 'o', am: 'o', audio: 'am-o-tron' },
    'ă': { ten: 'á', am: 'á' },
    'â': { ten: 'ớ', am: 'ớ' }
  },
  /* Tiếng/từ → mã tệp âm thanh */
  WORDS: { 'na': 'tieng-na', 'ca': 'tieng-ca', 'cô': 'tieng-co', 'quả na': 'tu-qua-na', 'cái ca': 'tu-cai-ca' },

  /* Sáu chặng: LỐI TẮT theo kỹ năng, KHÔNG thay thế môn/kỳ chính thức.
     link: 'môn|kỳ|phần' dẫn tới đúng chỗ trong lộ trình; 'botro' = khu bổ trợ. */
  STAGES: [
    { n: 'Làm quen mặt chữ', d: 'Nhìn, nghe, nhận ra chữ cái.', link: 'tv|1|HV', tag: 'Tiếng Việt · Kỳ 1' },
    { n: 'Ghép vần – Tập viết', d: 'Ghép âm thành tiếng, tập viết.', link: 'tv|1|HV', tag: 'Tiếng Việt · Kỳ 1' },
    { n: 'Đọc hiểu mỗi ngày', d: 'Đọc câu ngắn về chợ, ruộng, gia đình.', link: 'tv|1|LTTH', tag: 'Tiếng Việt · Kỳ 1' },
    { n: 'Toán học đời sống', d: 'Đếm, đọc số, tính tiền khi đi chợ.', link: 'toan|1|', tag: 'Toán · Kỳ 1' },
    { n: 'Công dân số', d: 'Đọc tin nhắn, dùng điện thoại an toàn.', link: 'botro', sup: 1 },
    { n: 'Học tập suốt đời', d: 'Sức khỏe, nghề nông, kỹ năng sống.', link: 'botro', sup: 1 }
  ],
  /* Khu bổ trợ: không thuộc 341 mục bài của chương trình. */
  BOTRO: ['Luyện đọc – viết', 'Công dân số', 'Học tập suốt đời'],

  /* Môn và kỳ theo chương trình XMC giai đoạn 1 (Tiếng Việt, Toán: kỳ 1–3; TN&XH: kỳ 2–3). */
  SUBJECTS: [
    { id: 'tv', n: 'Tiếng Việt', ky: [1, 2, 3] },
    { id: 'toan', n: 'Toán', ky: [1, 2, 3] },
    { id: 'tnxh', n: 'Tự nhiên và Xã hội', ky: [2, 3] },
    { id: 'botro', n: 'Bổ trợ', ky: [] },
    { id: 'thu', n: 'Khu thử nghiệm', ky: [] }
  ],

  LESSONS: [
    {
      id: 'MẪU-A', loai: 'minh-hoa', trangThai: 'cho-gv-duyet', mon: 'tv', ky: 1, chang: 0,
      title: 'Bài minh họa A: chữ a, chữ n',
      mucTieu: 'Kiểm tra luồng: nhận diện chữ a, n; ghép âm thành tiếng "na".',
      steps: [
        { t: 'intro', ch: 'a', pic: 'na', cap: 'Chữ <b>a</b> có trong tiếng <b>na</b> (quả na)' },
        { t: 'intro', ch: 'n', pic: 'na', cap: 'Chữ <b>n</b> có trong tiếng <b>na</b>' },
        { t: 'listen', ans: 'a', opts: ['n', 'a', 'o'] },
        { t: 'build', word: ['n', 'a'], tieng: 'na', pic: 'na', tiles: ['a', 'o', 'n', 'c'], audio: 'ghep-na', hd: 'hd-ghep-na' },
        { t: 'write', ch: 'a', hd: 'hd-viet-a' },
        { t: 'read', words: ['na', 'a'], pic: 'na' }
      ]
    },
    {
      id: 'MẪU-B', loai: 'minh-hoa', trangThai: 'cho-gv-duyet', mon: 'tv', ky: 1, chang: 1,
      title: 'Bài minh họa B: chữ c, chữ ô, tiếng cô',
      mucTieu: 'Kiểm tra luồng: âm c + âm ô tạo tiếng "cô"; âm c + âm a tạo tiếng "ca".',
      steps: [
        { t: 'intro', ch: 'c', pic: 'ca', cap: 'Chữ <b>c</b> có trong tiếng <b>ca</b> (cái ca)' },
        { t: 'intro', ch: 'ô', pic: 'co', cap: 'Chữ <b>ô</b> có trong tiếng <b>cô</b> (cô giáo)' },
        { t: 'listen', ans: 'ô', opts: ['o', 'ô', 'a'] },
        { t: 'build', word: ['c', 'ô'], tieng: 'cô', pic: 'co', tiles: ['ô', 'n', 'c', 'a'], audio: 'ghep-co', hd: 'hd-ghep-co' },
        { t: 'build', word: ['c', 'a'], tieng: 'ca', pic: 'ca', tiles: ['c', 'ô', 'a', 'n'], audio: 'ghep-ca', hd: 'hd-ghep-ca' },
        { t: 'write', ch: 'ô', hd: 'hd-viet-o' },
        { t: 'read', words: ['cô', 'ca', 'na'], pic: 'co' }
      ]
    }
  ],

  /* Câu hỏi minh họa cho Luyện tập / Tự kiểm tra. Chờ GV duyệt. */
  POOL: [
    { k: 'listen', audio: 'am-a', ans: 'a', opts: ['a', 'n', 'ô'] },
    { k: 'listen', audio: 'am-n', ans: 'n', opts: ['c', 'n', 'a'] },
    { k: 'pic', pic: 'na', reveal: 'tu-qua-na', ans: 'na', opts: ['ca', 'na', 'cô'] },
    { k: 'pic', pic: 'ca', reveal: 'tu-cai-ca', ans: 'ca', opts: ['ca', 'cô', 'na'] },
    { k: 'miss', pic: 'co', word: ['_', 'ô'], reveal: 'tieng-co', ans: 'c', opts: ['n', 'c', 'a'] },
    { k: 'listen', audio: 'tieng-co', ans: 'cô', opts: ['co', 'cô', 'ca'] },
    { k: 'miss', pic: 'na', word: ['n', '_'], reveal: 'tieng-na', ans: 'a', opts: ['ô', 'a', 'o'] },
    { k: 'listen', audio: 'tieng-ca', ans: 'ca', opts: ['na', 'ca', 'cô'] },
    { k: 'match', show: 'a', ans: 'a', opts: ['a', 'ă', 'â', 'n'] }
  ]
};
