/* Bản Làng Số – bản -13: TỰ SOẠN BÀI TỪ TÀI LIỆU PDF BẰNG GEMINI (khóa API miễn phí), 10/12/2026.
   Chỉ Admin dùng được (mọi đường /api/qt/* đã kiểm tra vai trò ở server.js).
   Luồng: Admin tải PDF tài liệu (sách giáo viên) lên máy chủ → chọn mục bài và trang → máy chủ gửi PDF và yêu cầu soạn
   cho Gemini → kết quả lưu thành BẢN NHÁP trong "Soạn và đăng bài" → Admin đọc, sửa rồi mới đăng.
   An toàn:
   - Khóa API chỉ nằm trên máy chủ (biến môi trường GEMINI_API_KEY hoặc tệp du-lieu/khoa-gemini.txt, quyền 600),
     không bao giờ gửi về trình duyệt (chỉ báo "đã có khóa, đuôi …abcd"). Gọi Gemini bằng tiêu đề x-goog-api-key, không để khóa trên đường link.
   - Không bật thanh toán: gói miễn phí giới hạn lượt mỗi phút, mỗi ngày. Hết lượt thì báo rõ bằng tiếng Việt và giờ được làm mới.
   - Mỗi lúc chỉ soạn 1 bài (đỡ tốn lượt). Bài AI soạn KHÔNG tự đăng: luôn là bản nháp.
   - Gói miễn phí của Google có thể dùng nội dung gửi lên để cải thiện dịch vụ: chỉ gửi tài liệu dạy học công khai,
     KHÔNG gửi thông tin học viên (yêu cầu soạn bài không chứa tên, tài khoản, kết quả của ai). */
'use strict';
const fs = require('node:fs');
const path = require('node:path');

module.exports = function taoSoanAI(o) {
  const { db, THU_MUC, GOC, LT, SB, json, loi, docJSON, docThan, chuoi, ghiNhatKy, maNgauNhien } = o;
  const THU_MUC_PDF = path.join(THU_MUC, 'tai-lieu-pdf');
  fs.mkdirSync(THU_MUC_PDF, { recursive: true });
  const TEP_KHOA = path.join(THU_MUC, 'khoa-gemini.txt');
  /* GEMINI_URL chỉ dùng cho kiểm thử tự động (máy chủ Gemini giả); bình thường để trống */
  const API = (process.env.GEMINI_URL || 'https://generativelanguage.googleapis.com').replace(/\/+$/, '');
  const PDF_TOI_DA = 50 * 1024 * 1024;     /* giới hạn của Gemini cho một tệp PDF */
  const PHAN = 4 * 1024 * 1024;            /* tải lên từng phần 4 MB: mạng vùng cao chập chờn vẫn tải tiếp được */

  db.exec(`
CREATE TABLE IF NOT EXISTS tai_lieu_pdf (
  id INTEGER PRIMARY KEY, ten TEXT NOT NULL, tep TEXT NOT NULL, kich_thuoc INTEGER NOT NULL, da_nhan INTEGER NOT NULL DEFAULT 0,
  xong INTEGER NOT NULL DEFAULT 0, nguoi_id INTEGER, tai_luc TEXT NOT NULL DEFAULT (datetime('now')),
  g_ten TEXT, g_uri TEXT, g_het TEXT);
CREATE TABLE IF NOT EXISTS viec_ai (
  id INTEGER PRIMARY KEY, ma_bai TEXT NOT NULL, tai_lieu_id INTEGER, trang TEXT, mo_hinh TEXT, trang_thai TEXT NOT NULL,
  buoc TEXT, loi TEXT, het_luot INTEGER NOT NULL DEFAULT 0, bai_soan_id INTEGER, nguoi_id INTEGER,
  tao_luc TEXT NOT NULL DEFAULT (datetime('now')), xong_luc TEXT);
CREATE TABLE IF NOT EXISTS ai_cai_dat (khoa TEXT PRIMARY KEY, gia_tri TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS loi_doc_bai (bai_soan_id INTEGER PRIMARY KEY, doan_tu INTEGER NOT NULL, so_doan INTEGER NOT NULL);`);
  /* máy chủ vừa khởi động lại: việc đang dở coi như hỏng */
  db.prepare("UPDATE viec_ai SET trang_thai = 'loi', loi = 'Máy chủ khởi động lại khi đang soạn. Hãy bấm Soạn lại.', xong_luc = datetime('now') WHERE trang_thai = 'dang-chay'").run();
  /* tệp tải dở quá 1 ngày thì xóa */
  for (const r of db.prepare("SELECT * FROM tai_lieu_pdf WHERE xong = 0 AND tai_luc < datetime('now','-1 day')").all()) xoaTL(r);

  const cd = k => (db.prepare('SELECT gia_tri FROM ai_cai_dat WHERE khoa = ?').get(k) || {}).gia_tri || '';
  const datCD = (k, v) => db.prepare('INSERT INTO ai_cai_dat(khoa, gia_tri) VALUES (?, ?) ON CONFLICT(khoa) DO UPDATE SET gia_tri = excluded.gia_tri').run(k, String(v));
  const KHOA_HOP_LE = /^[A-Za-z0-9_-]{20,200}$/;
  function khoa() {
    const e = String(process.env.GEMINI_API_KEY || '').trim(); if (e) return e;
    try { return fs.readFileSync(TEP_KHOA, 'utf8').trim(); } catch (er) { return ''; }
  }
  function xoaTL(r) {
    try { fs.unlinkSync(path.join(THU_MUC_PDF, path.basename(r.tep))); } catch (e) { /* đã mất thì thôi */ }
    db.prepare('DELETE FROM tai_lieu_pdf WHERE id = ?').run(r.id);
  }

  /* ---------- giờ làm mới lượt miễn phí: nửa đêm giờ Thái Bình Dương (Mỹ), đổi ra giờ Việt Nam ---------- */
  function gioLamMoi() {
    const now = Date.now();
    const ph = (t, tz) => Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })
      .formatToParts(new Date(t)).filter(x => x.type !== 'literal').map(x => [x.type, +x.value]));
    const la = ph(now, 'America/Los_Angeles');
    let t = Date.UTC(la.year, la.month - 1, la.day + 1, 8);          /* nửa đêm giờ PST = 08:00 UTC */
    if (ph(t, 'America/Los_Angeles').hour === 1) t -= 3600e3;        /* đang giờ mùa hè (PDT) */
    const vn = ph(t, 'Asia/Ho_Chi_Minh'), so = n => String(n).padStart(2, '0');
    return `${so(vn.hour)}:${so(vn.minute)} ngày ${so(vn.day)}/${so(vn.month)}`;
  }

  /* ---------- gọi Gemini ---------- */
  const loiAI = (thongBao, them) => Object.assign(new Error(thongBao), { ai: true }, them || {});
  function dichLoi(st, j, mo_hinh) {
    const e = (j && j.error) || {}, tb = String(e.message || ''), ct = JSON.stringify(e.details || []);
    if (st === 429 || e.status === 'RESOURCE_EXHAUSTED') {
      if (/limit:\s*0\b|billing|free_tier.*limit.*\b0\b/i.test(tb + ct))
        return loiAI(`Mô hình ${mo_hinh || ''} không có lượt miễn phí cho khóa này. Hãy chọn mô hình khác ở ô "Mô hình" (nên chọn loại Flash).`, { het_luot: 1 });
      if (/PerDay|per_day|per day|RequestsPerDay/i.test(tb + ct))
        return loiAI(`Đã hết lượt miễn phí hôm nay của Gemini. Lượt được làm mới lúc ${gioLamMoi()} (giờ Việt Nam). Bài chưa soạn, không mất gì; khi đó bấm Soạn lại.`, { het_luot: 1 });
      const m = /"retryDelay":"(\d+)/.exec(ct), giay = m ? Math.min(600, +m[1] + 1) : 60;
      return loiAI(`Gemini đang giới hạn số lượt mỗi phút. Hãy đợi khoảng ${giay} giây rồi bấm Soạn lại.`, { het_luot: 1, doi: giay });
    }
    if (/API_KEY_INVALID|API key not valid|API_KEY_/i.test(tb + ct) || st === 401) return loiAI('Khóa API Gemini không đúng hoặc đã bị xóa. Hãy tạo khóa mới ở Google AI Studio rồi nhập lại.', { sai_khoa: 1 });
    if (/location is not supported|not available in your country/i.test(tb)) return loiAI('Gemini chưa hỗ trợ khu vực của máy chủ này.');
    if (st === 403) return loiAI('Khóa API không có quyền dùng Gemini (dự án trên Google bị chặn hoặc chưa bật Gemini API). Hãy tạo khóa mới ở Google AI Studio.', { sai_khoa: 1 });
    if (st === 404) return loiAI(`Không tìm thấy mô hình ${mo_hinh || ''}. Bấm "Kiểm tra lại khóa" để ứng dụng chọn lại mô hình.`, { mat_mo_hinh: 1 });
    if (st === 413 || /too large|exceeds/i.test(tb)) return loiAI('Tài liệu quá lớn đối với Gemini. Hãy tách tệp PDF nhỏ hơn (dưới 50 MB, dưới 1.000 trang) rồi tải lại.');
    if (st >= 500) return loiAI('Máy chủ Gemini đang bận hoặc lỗi tạm thời. Hãy thử lại sau ít phút.');
    return loiAI('Gemini báo lỗi: ' + (tb.slice(0, 300) || 'mã ' + st));
  }
  async function goi(phuong, duong, than, them) {
    const k = them && them.khoa || khoa();
    if (!k) throw loiAI('Chưa nhập khóa API Gemini. Hãy nhập khóa ở mục "1. Khóa Gemini".');
    const tieuDe = Object.assign({ 'x-goog-api-key': k }, (them && them.tieuDe) || {});
    let body = than;
    if (than && !(than instanceof Buffer) && typeof than !== 'string') { tieuDe['Content-Type'] = 'application/json'; body = JSON.stringify(than); }
    let r;
    try { r = await fetch(duong.startsWith('http') ? duong : API + duong, { method: phuong, headers: tieuDe, body, signal: AbortSignal.timeout((them && them.cho) || 300000) }); }
    catch (e) { throw loiAI(e && e.name === 'TimeoutError' ? 'Gemini trả lời quá lâu. Hãy thử lại, hoặc chọn ít trang hơn.' : 'Máy chủ không kết nối được Gemini. Kiểm tra mạng Internet của máy chủ rồi thử lại.'); }
    const t = await r.text(); let j = null; try { j = JSON.parse(t); } catch (e) { j = null; }
    if (!r.ok) throw dichLoi(r.status, j, them && them.mo_hinh);
    return { j, h: r.headers };
  }

  /* chọn mô hình: loại Flash mới nhất, bản chính thức trước bản thử */
  const BO = /(image|tts|audio|live|embed|vision|thinking|exp\b|-exp|native|computer|robotics|veo|imagen|gemma|aqa|learnlm|nano|banana)/i;
  const soPB = n => (/gemini-(\d+(?:\.\d+)?)/.exec(n) || [0, '0'])[1] * 1;
  async function dsMoHinh(k) {
    const { j } = await goi('GET', '/v1beta/models?pageSize=1000', undefined, { khoa: k, cho: 30000 });
    return ((j && j.models) || []).filter(m => (m.supportedGenerationMethods || []).includes('generateContent'))
      .map(m => String(m.name || '').replace(/^models\//, '')).filter(n => /^gemini-/.test(n) && !BO.test(n));
  }
  function chonMoHinh(ds) {
    const diem = n => (/pro/.test(n) ? 0 : /lite/.test(n) ? 1 : /flash/.test(n) ? 3 : 0) * 1000 + (/preview/.test(n) ? 0 : 500) + soPB(n) * 10 + (/latest/.test(n) ? -1 : 0);
    return ds.filter(n => /flash/.test(n)).sort((a, b) => diem(b) - diem(a))[0] || ds[0] || '';
  }

  /* ---------- tải PDF lên Gemini (File API, giữ 48 giờ) ---------- */
  async function tepGemini(tl, capNhat) {
    if (tl.g_ten && tl.g_het && Date.parse(tl.g_het) - Date.now() > 3 * 3600e3) {
      try { const { j } = await goi('GET', '/v1beta/' + tl.g_ten, undefined, { cho: 30000 }); if (j && j.state === 'ACTIVE') return j.uri; } catch (e) { if (!e.sai_khoa && !/Không tìm thấy|lỗi: /.test(e.message)) throw e; }
    }
    capNhat('Đang gửi tài liệu cho Gemini…');
    const buf = fs.readFileSync(path.join(THU_MUC_PDF, path.basename(tl.tep)));
    const { h } = await goi('POST', '/upload/v1beta/files', { file: { display_name: tl.ten.slice(0, 100) } }, { tieuDe: {
      'X-Goog-Upload-Protocol': 'resumable', 'X-Goog-Upload-Command': 'start',
      'X-Goog-Upload-Header-Content-Length': String(buf.length), 'X-Goog-Upload-Header-Content-Type': 'application/pdf' }, cho: 60000 });
    const url = h.get('x-goog-upload-url');
    if (!url || !/^https?:\/\//.test(url)) throw loiAI('Gemini không nhận tệp tải lên. Hãy thử lại sau.');
    const { j } = await goi('POST', url, buf, { tieuDe: { 'X-Goog-Upload-Command': 'upload, finalize', 'X-Goog-Upload-Offset': '0', 'Content-Type': 'application/pdf' }, cho: 600000 });
    let f = j && j.file;
    if (!f || !f.name) throw loiAI('Gemini không nhận tệp tải lên. Hãy thử lại sau.');
    for (let i = 0; f.state === 'PROCESSING' && i < 60; i++) {
      capNhat('Gemini đang đọc tài liệu…');
      await new Promise(ok => setTimeout(ok, 3000));
      f = (await goi('GET', '/v1beta/' + f.name, undefined, { cho: 30000 })).j || f;
    }
    if (f.state !== 'ACTIVE') throw loiAI('Gemini không đọc được tệp PDF này (tệp hỏng hoặc có mật khẩu).');
    db.prepare('UPDATE tai_lieu_pdf SET g_ten = ?, g_uri = ?, g_het = ? WHERE id = ?').run(f.name, f.uri, f.expirationTime || new Date(Date.now() + 46 * 3600e3).toISOString(), tl.id);
    return f.uri;
  }

  /* ---------- khuôn bài: lấy bài TN&XH kỳ 3 bài 3 đã soạn tay làm mẫu ---------- */
  function baiMau() {
    const V = SB.V6_GOC || {}, b = (V.BAI || {})['TNXH-K3-B03']; if (!b) return null;
    const L = id => (id && V.AUDIO && V.AUDIO[id] ? V.AUDIO[id][1] : '');
    const q = x => ({ cau: x.cau, dap_an: x.opts, dung: x.opts.indexOf(x.dap), giai: L(x.a_dap) });
    return {
      phut: b.phut, muc_tieu: Object.values(b.muc_tieu || {}).flat(),
      buoc: b.buoc.filter(s => s.k !== 'kiemtra').map(s =>
        s.k === 'vdtoan' ? { kieu: 'noi', ten: s.ten, hd: L(s.hd), dong: s.y.map(x => x.t) }
          : s.k === 'tro' ? { kieu: 'tro', ten: s.ten, hd: L(s.hd), dong: [], cau_hoi: s.vong.map(q) }
            : s.k === 'sodo' ? { kieu: 'doc', ten: s.ten, hd: L(s.hd), dong: s.nhom.map(g => g.ten + ': ' + g.hang.map(([n, x]) => n + ': ' + x.join(', ')).join('; ')) }
              : { kieu: 'doc', ten: s.ten, hd: L(s.hd), dong: (s.dong || []).map(x => x.t) }),
      cau_hoi: b.cau_hoi.map(q), ghi_chu: b.ghi_chu
    };
  }
  const MAU = baiMau();

  const S = t => ({ type: 'STRING', description: t });
  const CAU = { type: 'OBJECT', properties: { cau: S('câu hỏi ngắn'), dap_an: { type: 'ARRAY', items: { type: 'STRING' } }, dung: { type: 'INTEGER', description: 'vị trí đáp án đúng trong dap_an, tính từ 0' }, giai: S('lời giải ngắn, đọc cho học viên nghe sau khi chọn đúng') }, required: ['cau', 'dap_an', 'dung', 'giai'], propertyOrdering: ['cau', 'dap_an', 'dung', 'giai'] };
  const KHUON = { type: 'OBJECT', properties: {
    tim_thay_bai: { type: 'BOOLEAN', description: 'true nếu các trang đã chọn có đúng bài cần soạn' },
    canh_bao: S('nếu không tìm thấy bài hoặc tài liệu khó đọc: nói ngắn gọn vì sao; nếu ổn để trống'),
    phut: { type: 'INTEGER' }, muc_tieu: { type: 'ARRAY', items: { type: 'STRING' } },
    buoc: { type: 'ARRAY', items: { type: 'OBJECT', properties: { kieu: { type: 'STRING', enum: ['doc', 'noi', 'tro'] }, ten: S('tên bước'), hd: S('lời dẫn cô giáo đọc ở đầu bước'),
      dong: { type: 'ARRAY', items: { type: 'STRING' } }, cau_hoi: { type: 'ARRAY', items: CAU } }, required: ['kieu', 'ten', 'hd', 'dong'], propertyOrdering: ['kieu', 'ten', 'hd', 'dong', 'cau_hoi'] } },
    cau_hoi: { type: 'ARRAY', items: CAU }, ghi_chu: { type: 'ARRAY', items: { type: 'STRING' } } },
    required: ['tim_thay_bai', 'canh_bao', 'phut', 'muc_tieu', 'buoc', 'cau_hoi', 'ghi_chu'],
    propertyOrdering: ['tim_thay_bai', 'canh_bao', 'phut', 'muc_tieu', 'buoc', 'cau_hoi', 'ghi_chu'] };

  function loiNhac(x, tl, trang, them) {
    const mon = x.mon_id;
    return [
      'Bạn là giáo viên giỏi, soạn bài cho ứng dụng "Bản Làng Số" – lớp xóa mù chữ cho NGƯỜI LỚN dân tộc thiểu số vùng cao (Tràng Định, Lạng Sơn).',
      'Học viên mới biết đọc: câu phải NGẮN (thường dưới 20 chữ), từ ngữ quen thuộc, đời sống bản làng. Ứng dụng đọc to từng câu cho học viên nghe.',
      '',
      `CẦN SOẠN: ${x.mon}, kỳ ${x.ky}, Bài ${x.so_bai}. ${x.ten_hien_thi} (mã ${x.ma_bai}).`,
      `TÀI LIỆU: tệp PDF đính kèm "${tl.ten}". Chỉ dùng nội dung ở trang ${trang} – đây là SỐ TRANG IN TRÊN SÁCH (số ghi ở đầu hoặc chân trang), không phải thứ tự trang của tệp PDF.`,
      'Nếu các trang đó không có bài này, đặt tim_thay_bai = false, ghi lý do vào canh_bao và để các phần khác trống.',
      '',
      'KHUÔN BÀI (giống các bài đã soạn trong ứng dụng):',
      '- phut: thời lượng học trên máy, thường 15–20.',
      '- muc_tieu: 2–5 mục tiêu (yêu cầu cần đạt) lấy từ tài liệu, cuối mỗi mục ghi nguồn dạng "(GV tr.N)".',
      '- buoc: 7–12 bước, theo đúng trình tự tài liệu:',
      '  1) "Mở đầu: …" (kieu "noi"): câu hỏi gợi chuyện, liên hệ bản thân.',
      '  2) Các bước "Khám phá": bước đọc (kieu "doc", mỗi dòng trong dong là một câu ngắn kể lại nội dung/hình mà tài liệu tả) xen với bước trò chơi (kieu "tro", 3–4 câu hỏi chọn đáp án để kiểm tra ngay điều vừa học, dong để trống).',
      '  3) "Thực hành: …" (kieu "noi"): việc học viên làm, nói, kể với bạn. Có thể thêm 1 dòng "Ghi nhớ: …" tóm tắt kiến thức.',
      '  4) "Vận dụng: …" (kieu "noi"): áp dụng vào gia đình, bản làng; dòng cuối là "Về nhà: …" theo hướng dẫn về nhà của tài liệu.',
      '  Mỗi bước có hd: lời dẫn 1–2 câu cô giáo đọc, nói rõ học viên cần làm gì.',
      '- cau_hoi: ĐÚNG 8 câu tự kiểm tra cuối bài, bao quát cả bài. Mỗi câu 2–3 phương án (tối đa 4), phương án ngắn, chỉ MỘT phương án đúng, các phương án khác nhau rõ ràng; dung là vị trí đáp án đúng (từ 0), đặt đáp án đúng ở vị trí khác nhau giữa các câu; giai là một câu giải thích ngắn.',
      '- Có thể dùng dạng câu "Việc này nên làm hay không nên làm: “…”" với 2 phương án "Nên làm" / "Không nên làm".',
      '- ghi_chu: thông tin cho giáo viên, mỗi ý một chuỗi: trang tài liệu đã bám, số tiết; điều gì tự đặt thêm (tình huống, ví dụ) không có trong tài liệu; chỗ cần GV kiểm tra (số liệu, tên riêng, cách gọi địa phương); tranh, hình trong sách chưa đưa vào ứng dụng.',
      '',
      'QUY TẮC:',
      '- Bám sát tài liệu. KHÔNG bịa số liệu, số điện thoại, tên người, sự kiện. Điều gì tự thêm phải ghi vào ghi_chu.',
      '- Ứng dụng chưa có tranh của sách: không viết "nhìn tranh, quan sát hình"; thay bằng câu kể lại điều tài liệu tả về tranh.',
      '- Không dùng ký hiệu đặc biệt, không dùng markdown. Viết tiếng Việt chuẩn, có dấu.',
      mon === 'toan' ? '- Môn Toán: viết số và phép tính bằng chữ số (ví dụ 7 + 2 = 9), mỗi câu hỏi có đáp án là số hoặc phép tính ngắn; bài toán có lời văn dùng đồ vật quen thuộc ở bản (gà, ngô, quả cam).' : '',
      mon === 'tv' ? '- Môn Tiếng Việt: ứng dụng chưa có bước tập viết, ghép tiếng cho bài soạn tự động; chỉ soạn phần đọc hiểu, nghe – nói, câu hỏi chọn đáp án; ghi vào ghi_chu phần tập viết, đánh vần GV dạy trực tiếp.' : '',
      them ? '\nYÊU CẦU THÊM CỦA ADMIN: ' + them : '',
      '',
      MAU ? 'BÀI MẪU (TN&XH kỳ 3, Bài 3 – đã được duyệt; học theo cách viết, độ dài câu, cách chia bước; KHÔNG chép nội dung):\n' + JSON.stringify(MAU) : ''
    ].filter(x => x !== '').join('\n');
  }

  function docKetQua(j) {
    const pf = j && j.promptFeedback;
    if (pf && pf.blockReason) throw loiAI('Gemini từ chối soạn với tài liệu này (lý do: ' + pf.blockReason + ').');
    const c = j && j.candidates && j.candidates[0];
    if (!c) throw loiAI('Gemini không trả lời. Hãy thử lại.');
    const t = ((c.content && c.content.parts) || []).filter(p => !p.thought && typeof p.text === 'string').map(p => p.text).join('');
    if (!t) throw loiAI(c.finishReason === 'SAFETY' ? 'Gemini chặn câu trả lời (bộ lọc an toàn). Hãy thử chọn ít trang hơn.' : 'Gemini trả lời rỗng (lý do: ' + (c.finishReason || 'không rõ') + '). Hãy thử lại.');
    try { return JSON.parse(t); } catch (e) {
      const a = t.indexOf('{'), b = t.lastIndexOf('}');
      try { return JSON.parse(t.slice(a, b + 1)); } catch (e2) {
        throw loiAI(c.finishReason === 'MAX_TOKENS' ? 'Bài soạn quá dài nên bị cắt giữa chừng. Hãy chọn ít trang hơn rồi thử lại.' : 'Gemini trả về dữ liệu không đọc được. Hãy thử lại.');
      }
    }
  }

  /* ---------- chạy một việc soạn bài (chạy nền; trình duyệt hỏi tiến độ) ---------- */
  let dangChay = null;
  async function chay(vid, nd, x, tl, trang, them) {
    const capNhat = b => db.prepare('UPDATE viec_ai SET buoc = ? WHERE id = ?').run(b, vid);
    let mo_hinh = cd('mo_hinh');
    try {
      if (!mo_hinh) { mo_hinh = chonMoHinh(await dsMoHinh()); if (!mo_hinh) throw loiAI('Khóa này không dùng được mô hình Gemini nào.'); datCD('mo_hinh', mo_hinh); }
      db.prepare('UPDATE viec_ai SET mo_hinh = ? WHERE id = ?').run(mo_hinh, vid);
      const uri = await tepGemini(tl, capNhat);
      capNhat('Gemini đang soạn bài (thường mất 1–3 phút)…');
      const yc = { contents: [{ role: 'user', parts: [{ file_data: { mime_type: 'application/pdf', file_uri: uri } }, { text: loiNhac(x, tl, trang, them) }] }],
        generationConfig: { temperature: 0.4, responseMimeType: 'application/json', responseSchema: KHUON } };
      const { j } = await goi('POST', `/v1beta/models/${encodeURIComponent(mo_hinh)}:generateContent`, yc, { mo_hinh });
      const kq = docKetQua(j);
      if (kq.tim_thay_bai === false) throw loiAI('Gemini không tìm thấy bài này trong các trang đã chọn' + (kq.canh_bao ? ': ' + chuoi(kq.canh_bao, 300) : '.') + ' Hãy kiểm tra lại số trang.');
      capNhat('Đang lưu bản nháp…');
      const ngay = new Date().toLocaleDateString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' });
      const gc = [`SOẠN TỰ ĐỘNG bằng AI (Gemini, ${mo_hinh}) từ "${tl.ten}" tr.${trang}, ngày ${ngay}. Admin/GV đọc kỹ, đối chiếu tài liệu trước khi đăng.`,
        ...(kq.canh_bao ? ['Lưu ý của AI: ' + kq.canh_bao] : []), ...(Array.isArray(kq.ghi_chu) ? kq.ghi_chu : [String(kq.ghi_chu || '')])].map(s => chuoi(s, 400)).filter(Boolean);
      const noi = SB.chuanHoa({ phut: kq.phut, muc_tieu: kq.muc_tieu, buoc: (kq.buoc || []).map(b => Object.assign({}, b, { anh: '' })), cau_hoi: kq.cau_hoi,
        ghi_chu: gc.join('\n'), nguon: { tai_lieu: tl.ten, trang, mo_hinh, luc: new Date().toISOString() } }, false);
      if (!noi.buoc.length) throw loiAI('Gemini không soạn được bước học nào. Hãy thử lại hoặc chọn trang khác.');
      let thieu = ''; try { SB.chuanHoa(noi, true); } catch (e) { thieu = e.message; }
      const id = Number(db.prepare('INSERT INTO bai_soan(ma_bai, noi_dung, tac_gia_id) VALUES (?, ?, ?)').run(x.ma_bai, JSON.stringify(noi), nd.id).lastInsertRowid);
      db.prepare("UPDATE viec_ai SET trang_thai = 'xong', bai_soan_id = ?, buoc = ?, xong_luc = datetime('now') WHERE id = ?")
        .run(id, thieu ? 'Đã lưu bản nháp, còn thiếu: ' + thieu : 'Đã lưu bản nháp.', vid);
      ghiNhatKy(nd, 'ai-soan-bai', `Bài soạn #${id} (${x.ma_bai}) từ tài liệu #${tl.id} tr.${trang}, ${mo_hinh}`, null);
    } catch (e) {
      if (e && e.mat_mo_hinh) datCD('mo_hinh', '');
      if (e && e.sai_khoa) db.prepare('UPDATE tai_lieu_pdf SET g_ten = NULL, g_uri = NULL, g_het = NULL').run();
      const tb = e && e.ai ? e.message : 'Có lỗi khi soạn bài: ' + String(e && e.message || e).slice(0, 200);
      if (!(e && e.ai)) console.error(e);
      db.prepare("UPDATE viec_ai SET trang_thai = 'loi', loi = ?, het_luot = ?, xong_luc = datetime('now') WHERE id = ?").run(tb, e && e.het_luot ? 1 : 0, vid);
      ghiNhatKy(nd, 'ai-soan-loi', `${x.ma_bai}: ${tb}`, null);
    } finally { dangChay = null; }
  }

  /* ---------- gói lời đọc (Đ…) cho bài soạn: trùng mã tệp với js/bai-dang.js ---------- */
  function dongLoiDoc(r) {
    const n = r.noi_dung || {}, p = 'sb-' + r.id + '-', ds = [];
    const them = (id, loi, nhom) => { if (loi) ds.push([id + '.mp3', loi, nhom]); };
    (n.buoc || []).forEach((b, i) => {
      const k = p + 'b' + (i + 1);
      them(k, b.hd || [b.ten, ...(b.dong || [])].join('. '), 'Bài soạn – lời dẫn bước');
      if (b.kieu === 'tro') (b.cau_hoi || []).forEach((q, j) => { them(`${k}-q${j + 1}`, q.cau, 'Bài soạn – câu hỏi trò chơi'); them(`${k}-q${j + 1}-g`, q.giai, 'Bài soạn – lời giải'); });
      else (b.dong || []).forEach((t, j) => them(`${k}-${j + 1}`, t, b.kieu === 'noi' ? 'Bài soạn – câu gợi ý' : 'Bài soạn – câu đọc'));
    });
    (n.cau_hoi || []).forEach((q, i) => { them(`${p}q${i + 1}`, q.cau, 'Bài soạn – câu hỏi tự kiểm tra'); them(`${p}q${i + 1}-g`, q.giai, 'Bài soạn – lời giải'); });
    return ds;
  }
  /* số Đ tiếp theo: lớn hơn mọi số đã có trong các gói thu âm (tai-lieu/*.csv) và mọi gói đã cấp */
  function doanCuoiCoSan() {
    let max = 0;
    for (const d of ['tai-lieu', 'tai-lieu/v7']) {
      let ds = []; try { ds = fs.readdirSync(path.join(GOC, d)).filter(f => f.endsWith('.csv')); } catch (e) { /* không có thì thôi */ }
      for (const f of ds) { const t = fs.readFileSync(path.join(GOC, d, f), 'utf8'); for (const m of t.matchAll(/^﻿?Đ(\d+);/gm)) max = Math.max(max, +m[1]); }
    }
    return max;
  }
  const DOAN_CO_SAN = doanCuoiCoSan();
  function capDoan(id, n) {
    const r = db.prepare('SELECT * FROM loi_doc_bai WHERE bai_soan_id = ?').get(id);
    if (r && r.so_doan >= n) return r.doan_tu;
    const cuoi = Math.max(DOAN_CO_SAN, +cd('doan_cuoi') || 0), tu = cuoi + 1;
    datCD('doan_cuoi', cuoi + n);
    db.prepare('INSERT INTO loi_doc_bai(bai_soan_id, doan_tu, so_doan) VALUES (?, ?, ?) ON CONFLICT(bai_soan_id) DO UPDATE SET doan_tu = excluded.doan_tu, so_doan = excluded.so_doan').run(id, tu, n);
    return tu;
  }
  const o1 = v => /[;"\n]/.test(v) ? '"' + String(v).replace(/"/g, '""') + '"' : String(v);

  /* ---------- API (chỉ Admin) ---------- */
  async function xuLy(req, res, url, nd) {
    const p = url.pathname, m = req.method;
    if (!p.startsWith('/api/qt/ai/')) return false;
    let k;

    if (p === '/api/qt/ai/trang-thai' && m === 'GET') {
      const kh = khoa(), viec = db.prepare('SELECT v.*, t.ten AS tai_lieu FROM viec_ai v LEFT JOIN tai_lieu_pdf t ON t.id = v.tai_lieu_id ORDER BY v.id DESC LIMIT 15').all();
      json(res, 200, {
        co_khoa: !!kh, khoa_duoi: kh ? kh.slice(-4) : '', khoa_tu_bien_moi_truong: !!String(process.env.GEMINI_API_KEY || '').trim(),
        mo_hinh: cd('mo_hinh'), mo_hinh_ds: (cd('mo_hinh_ds') || '').split(',').filter(Boolean),
        luot_24h: db.prepare("SELECT COUNT(*) AS n FROM viec_ai WHERE tao_luc >= datetime('now','-1 day')").get().n,
        gio_lam_moi: gioLamMoi(), dang_chay: dangChay,
        tai_lieu: db.prepare('SELECT id, ten, kich_thuoc, tai_luc FROM tai_lieu_pdf WHERE xong = 1 ORDER BY id DESC').all(),
        viec: viec.map(v => Object.assign(v, { ten_bai: (LT.get(v.ma_bai) || {}).ten_hien_thi || v.ma_bai })), phan: PHAN
      });
      return true;
    }
    if (p === '/api/qt/ai/khoa' && m === 'PUT') {
      const b = await docJSON(req), kh = String(b.khoa || '').trim();
      if (process.env.GEMINI_API_KEY) { loi(res, 400, 'Khóa đang đặt bằng biến môi trường GEMINI_API_KEY trên máy chủ, không đổi ở đây được.'); return true; }
      if (!KHOA_HOP_LE.test(kh)) { loi(res, 400, 'Khóa không đúng dạng. Khóa Gemini thường bắt đầu bằng "AIza", dài khoảng 39 ký tự, không có dấu cách.'); return true; }
      let ds;
      try { ds = await dsMoHinh(kh); } catch (e) { loi(res, 400, e.ai ? e.message : 'Không kiểm tra được khóa.'); return true; }
      if (!ds.length) { loi(res, 400, 'Khóa đúng nhưng không dùng được mô hình Gemini nào.'); return true; }
      fs.writeFileSync(TEP_KHOA, kh, { mode: 0o600 }); try { fs.chmodSync(TEP_KHOA, 0o600); } catch (e) { /* Windows */ }
      datCD('mo_hinh_ds', ds.join(',')); datCD('mo_hinh', chonMoHinh(ds));
      db.prepare('UPDATE tai_lieu_pdf SET g_ten = NULL, g_uri = NULL, g_het = NULL').run();   /* tệp đã gửi thuộc khóa cũ */
      ghiNhatKy(nd, 'ai-dat-khoa', 'Đặt khóa Gemini (đuôi …' + kh.slice(-4) + ')', req);
      json(res, 200, { ok: true, mo_hinh: cd('mo_hinh'), mo_hinh_ds: ds }); return true;
    }
    if (p === '/api/qt/ai/khoa' && m === 'DELETE') {
      try { fs.unlinkSync(TEP_KHOA); } catch (e) { /* chưa có */ }
      datCD('mo_hinh', ''); db.prepare('UPDATE tai_lieu_pdf SET g_ten = NULL, g_uri = NULL, g_het = NULL').run();
      ghiNhatKy(nd, 'ai-xoa-khoa', 'Xóa khóa Gemini', req);
      json(res, 200, { ok: true }); return true;
    }
    if (p === '/api/qt/ai/kiem-tra-khoa' && m === 'POST') {
      try { const ds = await dsMoHinh(); datCD('mo_hinh_ds', ds.join(',')); if (!ds.includes(cd('mo_hinh'))) datCD('mo_hinh', chonMoHinh(ds));
        json(res, 200, { ok: true, mo_hinh: cd('mo_hinh'), mo_hinh_ds: ds }); }
      catch (e) { loi(res, 400, e.ai ? e.message : 'Không kiểm tra được khóa.'); }
      return true;
    }
    if (p === '/api/qt/ai/mo-hinh' && m === 'PUT') {
      const b = await docJSON(req), mh = chuoi(b.mo_hinh, 80), ds = (cd('mo_hinh_ds') || '').split(',');
      if (!ds.includes(mh)) { loi(res, 400, 'Hãy chọn mô hình trong danh sách.'); return true; }
      datCD('mo_hinh', mh); json(res, 200, { ok: true, mo_hinh: mh }); return true;
    }

    /* tải PDF lên máy chủ: bắt đầu → gửi từng phần 4 MB → xong */
    if (p === '/api/qt/ai/tai-lieu' && m === 'POST') {
      const b = await docJSON(req), ten = chuoi(b.ten, 160).replace(/[\u0000-\u001f<>]/g, ''), kt = Math.round(+b.kich_thuoc);
      if (!ten) { loi(res, 400, 'Thiếu tên tài liệu.'); return true; }
      if (!(kt > 100)) { loi(res, 400, 'Tệp rỗng.'); return true; }
      if (kt > PDF_TOI_DA) { loi(res, 413, 'Tệp PDF quá lớn (tối đa 50 MB). Hãy tách tệp thành các phần nhỏ hơn.'); return true; }
      if (db.prepare('SELECT COUNT(*) AS n FROM tai_lieu_pdf').get().n >= 40) { loi(res, 400, 'Đã có 40 tài liệu. Hãy xóa bớt tài liệu cũ.'); return true; }
      const tep = maNgauNhien(16).replace(/[^A-Za-z0-9_-]/g, 'x').slice(0, 16).padEnd(16, 'x') + '.pdf';
      fs.writeFileSync(path.join(THU_MUC_PDF, tep), Buffer.alloc(0), { mode: 0o600 });
      const id = Number(db.prepare('INSERT INTO tai_lieu_pdf(ten, tep, kich_thuoc, nguoi_id) VALUES (?, ?, ?, ?)').run(ten, tep, kt, nd.id).lastInsertRowid);
      json(res, 201, { ok: true, id, phan: PHAN }); return true;
    }
    k = /^\/api\/qt\/ai\/tai-lieu\/(\d+)\/phan$/.exec(p);
    if (k && m === 'POST') {
      const r = db.prepare('SELECT * FROM tai_lieu_pdf WHERE id = ?').get(+k[1]);
      if (!r || r.xong) { loi(res, 404, 'Không tìm thấy tệp đang tải.'); return true; }
      const tu = Math.round(+url.searchParams.get('tu'));
      if (tu !== r.da_nhan) { json(res, 409, { loi: 'Lệch vị trí, tải tiếp từ phần đã nhận.', da_nhan: r.da_nhan }); return true; }
      let buf; try { buf = await docThan(req, PHAN); } catch (e) { loi(res, 413, 'Phần tải lên quá lớn.'); return true; }
      if (!buf.length || r.da_nhan + buf.length > r.kich_thuoc) { loi(res, 400, 'Phần tải lên không khớp kích thước tệp.'); return true; }
      if (tu === 0 && buf.subarray(0, 5).toString('latin1') !== '%PDF-') { xoaTL(r); loi(res, 415, 'Tệp này không phải PDF. Hãy chọn tệp .pdf.'); return true; }
      fs.appendFileSync(path.join(THU_MUC_PDF, path.basename(r.tep)), buf);
      const da = r.da_nhan + buf.length, xong = da === r.kich_thuoc ? 1 : 0;
      db.prepare('UPDATE tai_lieu_pdf SET da_nhan = ?, xong = ? WHERE id = ?').run(da, xong, r.id);
      if (xong) ghiNhatKy(nd, 'ai-tai-tai-lieu', `#${r.id} ${r.ten} (${Math.round(r.kich_thuoc / 1048576 * 10) / 10} MB)`, req);
      json(res, 200, { ok: true, da_nhan: da, xong: !!xong }); return true;
    }
    k = /^\/api\/qt\/ai\/tai-lieu\/(\d+)$/.exec(p);
    if (k && m === 'DELETE') {
      const r = db.prepare('SELECT * FROM tai_lieu_pdf WHERE id = ?').get(+k[1]);
      if (!r) { loi(res, 404, 'Không tìm thấy tài liệu.'); return true; }
      if (dangChay && dangChay.tai_lieu_id === r.id) { loi(res, 409, 'Tài liệu đang được dùng để soạn bài. Đợi xong rồi xóa.'); return true; }
      if (r.g_ten && khoa()) goi('DELETE', '/v1beta/' + r.g_ten, undefined, { cho: 20000 }).catch(() => {});
      xoaTL(r); ghiNhatKy(nd, 'ai-xoa-tai-lieu', `#${r.id} ${r.ten}`, req);
      json(res, 200, { ok: true }); return true;
    }

    if (p === '/api/qt/ai/soan' && m === 'POST') {
      const b = await docJSON(req);
      if (!khoa()) { loi(res, 400, 'Chưa nhập khóa API Gemini. Hãy nhập khóa ở mục "1. Khóa Gemini".'); return true; }
      if (dangChay) { loi(res, 409, 'Đang soạn một bài khác. Đợi bài đó xong rồi bấm lại (mỗi lần soạn 1 bài để đỡ tốn lượt miễn phí).'); return true; }
      const tl = db.prepare('SELECT * FROM tai_lieu_pdf WHERE id = ? AND xong = 1').get(+b.tai_lieu_id);
      if (!tl) { loi(res, 400, 'Hãy chọn tài liệu PDF.'); return true; }
      const ma = chuoi(b.ma_bai, 40); SB.kiemMaBai(ma);
      const tu = Math.round(+b.trang_tu), den = Math.round(+b.trang_den || +b.trang_tu);
      if (!(tu >= 1 && den >= tu && den <= 2000)) { loi(res, 400, 'Hãy nhập số trang đúng (trang đầu ≤ trang cuối).'); return true; }
      if (den - tu > 30) { loi(res, 400, 'Mỗi lần soạn 1 bài, tối đa 31 trang. Hãy chọn ít trang hơn.'); return true; }
      const trang = tu === den ? String(tu) : `${tu}–${den}`, them = chuoi(b.yeu_cau_them, 500);
      const vid = Number(db.prepare("INSERT INTO viec_ai(ma_bai, tai_lieu_id, trang, trang_thai, buoc, nguoi_id) VALUES (?, ?, ?, 'dang-chay', 'Bắt đầu…', ?)").run(ma, tl.id, trang, nd.id).lastInsertRowid);
      dangChay = { id: vid, tai_lieu_id: tl.id, ma_bai: ma };
      ghiNhatKy(nd, 'ai-bat-dau-soan', `${ma} từ tài liệu #${tl.id} tr.${trang}`, req);
      chay(vid, nd, LT.get(ma), tl, trang, them);
      json(res, 202, { ok: true, viec_id: vid }); return true;
    }
    k = /^\/api\/qt\/ai\/viec\/(\d+)$/.exec(p);
    if (k && m === 'GET') {
      const v = db.prepare('SELECT * FROM viec_ai WHERE id = ?').get(+k[1]);
      if (!v) { loi(res, 404, 'Không tìm thấy.'); return true; }
      json(res, 200, { viec: v }); return true;
    }
    k = /^\/api\/qt\/ai\/loi-doc\/(\d+)\.csv$/.exec(p);
    if (k && m === 'GET') {
      const r = SB.lay(+k[1]);
      if (!r) { loi(res, 404, 'Không tìm thấy bài soạn.'); return true; }
      const ds = dongLoiDoc(r);
      if (!ds.length) { loi(res, 400, 'Bài chưa có lời đọc nào.'); return true; }
      const tu = capDoan(r.id, ds.length), lo = `Lô S${r.id} (Đ${tu}–Đ${tu + ds.length - 1})`;
      const dong = [['Đoạn', 'Tên tệp', 'Thư mục', 'Lời đọc gốc', 'Văn bản dán AI', 'Nhóm', 'Lô', 'Mã bài dùng'],
        ...ds.map(([tep, l, nhom], i) => ['Đ' + (tu + i), tep, 'assets/audio/soan/', l, l, nhom, lo, r.ma_bai])];
      res.writeHead(200, { 'Content-Type': 'text/csv; charset=utf-8', 'Cache-Control': 'no-store',
        'Content-Disposition': `attachment; filename="GOI-THU-AM-BAI-SOAN-${r.id}.csv"` });
      res.end('﻿' + dong.map(d => d.map(o1).join(';')).join('\r\n') + '\r\n');
      ghiNhatKy(nd, 'ai-tai-goi-loi-doc', `Bài soạn #${r.id}: Đ${tu}–Đ${tu + ds.length - 1}`, req);
      return true;
    }
    loi(res, 404, 'Không có chức năng này.'); return true;
  }

  /* bản 27: dùng chung cách gọi Gemini, khóa, cài đặt và cách báo lỗi hết lượt cho chức năng tạo ảnh (may-chu/anh-ai.js) */
  return { xuLy, goi, khoa, dichLoi, cd, datCD, gioLamMoi };
};
