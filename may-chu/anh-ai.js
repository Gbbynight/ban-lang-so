/* Bản 27 – AI TẠO ẢNH HỌC LIỆU (chỉ Admin) và QUẢN LÝ, KIỂM DUYỆT ÂM THANH.
   Ảnh:
   - Danh mục ảnh đọc từ mã nguồn (may-chu/hoc-lieu.js). Ảnh đã có tệp KHÔNG BAO GIỜ bị ghi đè, không được tạo lại.
   - Dùng chung khóa Gemini với "Tự soạn từ PDF". Khóa chỉ nằm trên máy chủ, gọi bằng tiêu đề x-goog-api-key.
   - Mô hình tạo ảnh: tìm trong danh sách mô hình khóa được dùng (tên có "image", hỗ trợ generateContent). Không có thì báo rõ.
   - Mỗi ảnh tạo ra là BẢN NHÁP (PNG/JPEG gốc), lưu ở du-lieu/anh-ai-nhap/, chỉ Admin xem được. Học viên không thấy.
   - Admin xem trước → Tạo lại / Từ chối / Duyệt. Khi Duyệt, trình duyệt của Admin thu nhỏ đúng kích thước và đổi sang WebP,
     máy chủ kiểm tra đúng tệp WebP rồi lưu vào du-lieu/anh-duyet/<đường dẫn ảnh>. Máy chủ phục vụ ảnh đã duyệt ở đúng đường dẫn
     assets/images/… (chỉ khi thư mục mã nguồn chưa có ảnh đó), nên bài học tự hiện ảnh mới, không phải sửa mã.
   - Giới hạn chi phí: số ảnh tối đa mỗi ngày (mặc định 20), giá ước tính mỗi ảnh do Admin nhập (mặc định 0,04 USD), hiện chi phí dự kiến
     trước khi tạo. Hết lượt / chưa bật thanh toán: dừng cả lô, báo rõ, không thử lại liên tục.
   Âm thanh: danh sách toàn bộ mục âm thanh, có tệp hay chưa, nghe thử, Admin đánh dấu "Đã nghe duyệt" / "Cần thu lại" kèm ghi chú. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const HL = require('./hoc-lieu');

module.exports = function taoAnhAI(o) {
  const { db, THU_MUC, GOC, AI, json, loi, docJSON, docThan, chuoi, ghiNhatKy, guiTep, maNgauNhien } = o;
  const NHAP = path.join(THU_MUC, 'anh-ai-nhap'), DUYET = path.join(THU_MUC, 'anh-duyet');
  fs.mkdirSync(NHAP, { recursive: true }); fs.mkdirSync(DUYET, { recursive: true });
  db.exec(`
CREATE TABLE IF NOT EXISTS anh_ai (
  id INTEGER PRIMARY KEY, khoa TEXT NOT NULL, tep TEXT, kieu TEXT, prompt TEXT NOT NULL, mo_hinh TEXT,
  trang_thai TEXT NOT NULL CHECK (trang_thai IN ('nhap','tu-choi','da-duyet','loi')), loi TEXT, ghi_chu TEXT NOT NULL DEFAULT '',
  nguoi_id INTEGER, tao_luc TEXT NOT NULL DEFAULT (datetime('now')), duyet_luc TEXT, nguoi_duyet_id INTEGER);
CREATE INDEX IF NOT EXISTS ix_anh_ai_khoa ON anh_ai(khoa);
CREATE TABLE IF NOT EXISTS duyet_am_thanh (
  id TEXT PRIMARY KEY, trang_thai TEXT NOT NULL CHECK (trang_thai IN ('da-duyet','can-thu-lai')), ghi_chu TEXT NOT NULL DEFAULT '',
  nguoi_id INTEGER, sua_luc TEXT NOT NULL DEFAULT (datetime('now')));`);
  /* bản 30: nguồn duyệt âm thanh ('truc-tiep' | 'hang-loat'); bản cũ chưa có cột thì coi là nghe trực tiếp */
  if (!db.prepare('PRAGMA table_info(duyet_am_thanh)').all().some(c => c.name === 'nguon')) db.exec("ALTER TABLE duyet_am_thanh ADD COLUMN nguon TEXT NOT NULL DEFAULT 'truc-tiep'");

  /* bản 28: tệp âm thanh đã duyệt theo kết quả máy nghe kiểm tra (js/am-thanh-da-duyet.js). Admin vẫn đổi được thành "Cần thu lại". */
  let MAY = new Set(), MAY_NGAY = '', ND = new Set(), ND_NGAY = '';
  try { const t = fs.readFileSync(path.join(GOC, 'js', 'am-thanh-da-duyet.js'), 'utf8');
    const m = /ngay: '([^']*)', ids: (\[[^\]]*\])/.exec(t); if (m) { MAY = new Set(JSON.parse(m[2])); MAY_NGAY = m[1]; }
    const n = /ngay_nguoi_dung: '([^']*)', ids_nguoi_dung: (\[[^\]]*\])/.exec(t); if (n) { ND = new Set(JSON.parse(n[2])); ND_NGAY = n[1]; } } catch (e) { /* không có tệp: bỏ qua */ }
  const duyetMay = a => !a.co_tep ? null : MAY.has(a.id) ? { trang_thai: 'da-duyet', ghi_chu: `Máy nghe kiểm tra khớp lời đọc (${MAY_NGAY})`, may: true }
    : ND.has(a.id) ? { trang_thai: 'da-duyet', ghi_chu: `Người phụ trách dự án duyệt cả nhóm (${ND_NGAY})`, may: true } : null;
  let DM = null, dmLuc = 0;
  const dm = () => { if (!DM || Date.now() - dmLuc > 60000) { DM = HL.danhMuc(DUYET); dmLuc = Date.now(); } return DM; };
  const lamMoiDM = () => { DM = null; };
  const timAnh = k => dm().anh.find(a => a.khoa === k);
  const cd = (k, md) => AI.cd(k) || md;
  const gioiHanNgay = () => Math.min(500, Math.max(1, +cd('anh_gioi_han_ngay', '20') || 20));
  const giaMoiAnh = () => Math.max(0, +cd('anh_gia_usd', '0.04') || 0);
  /* đếm ảnh đã gọi tạo trong ngày (giờ Việt Nam), kể cả ảnh lỗi do Gemini đã nhận yêu cầu */
  const daTaoHomNay = () => db.prepare("SELECT COUNT(*) AS n FROM anh_ai WHERE date(tao_luc, '+7 hours') = date('now', '+7 hours') AND (tep IS NOT NULL OR loi LIKE 'Gemini không trả ảnh%') AND COALESCE(mo_hinh, '') NOT LIKE 'nhập từ%'").get().n;

  /* ---------- mô hình tạo ảnh ---------- */
  async function dsMoHinhAnh() {
    const { j } = await AI.goi('GET', '/v1beta/models?pageSize=1000', undefined, { cho: 30000 });
    return ((j && j.models) || []).filter(m => (m.supportedGenerationMethods || []).includes('generateContent'))
      .map(m => String(m.name || '').replace(/^models\//, '')).filter(n => /^gemini-.*image/i.test(n) && !/tts|audio|live|embed/i.test(n));
  }
  const chonMoHinhAnh = ds => {
    const diem = n => (/lite/.test(n) ? 3 : /flash/.test(n) ? 2 : /pro/.test(n) ? 0 : 1) * 100 + (/preview|exp/.test(n) ? 0 : 50) + ((/(\d+(?:\.\d+)?)/.exec(n) || [0, 0])[1] * 1);
    return ds.slice().sort((a, b) => diem(b) - diem(a))[0] || '';
  };

  /* ---------- gọi Gemini tạo 1 ảnh ---------- */
  async function goiTaoAnh(a, mo_hinh, them) {
    const prompt = a.prompt + (them ? ' Yêu cầu thêm của quản trị viên: ' + them : '');
    const { j } = await AI.goi('POST', `/v1beta/models/${encodeURIComponent(mo_hinh)}:generateContent`, {
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: { responseModalities: ['IMAGE'], imageConfig: { aspectRatio: a.ti_le } }
    }, { mo_hinh, cho: 180000 });
    const parts = (((j && j.candidates) || [])[0] || {}).content ? j.candidates[0].content.parts || [] : [];
    const p = parts.find(x => x.inlineData && /^image\//.test(x.inlineData.mimeType || ''));
    if (!p) {
      const ly = (j && j.promptFeedback && j.promptFeedback.blockReason) || (((j && j.candidates) || [])[0] || {}).finishReason || 'không rõ';
      throw Object.assign(new Error(`Gemini không trả ảnh (lý do: ${ly}). Có thể nội dung bị bộ lọc an toàn chặn; hãy sửa yêu cầu thêm rồi tạo lại.`), { ai: true, khong_anh: 1 });
    }
    const buf = Buffer.from(p.inlineData.data, 'base64');
    const kieu = buf[0] === 0x89 && buf[1] === 0x50 ? 'image/png' : buf[0] === 0xFF && buf[1] === 0xD8 ? 'image/jpeg' : buf.subarray(8, 12).toString('latin1') === 'WEBP' ? 'image/webp' : '';
    if (!kieu) throw Object.assign(new Error('Gemini trả về tệp không phải ảnh.'), { ai: true });
    return { buf, kieu, prompt };
  }

  /* ---------- lô tạo ảnh: chạy lần lượt, có tiến độ, dừng được ---------- */
  let VIEC = null;
  async function chayViec(v, nd) {
    for (const k of v.ds) {
      if (v.dung) { v.ket_qua.push({ khoa: k, ok: false, loi: 'Đã dừng theo yêu cầu.' }); continue; }
      v.dang = k;
      const a = timAnh(k);
      if (!a || a.co_tep) { v.bo_qua++; v.ket_qua.push({ khoa: k, ok: false, loi: 'Ảnh đã có tệp: không tạo, không ghi đè.' }); continue; }
      if (daTaoHomNay() >= gioiHanNgay()) { v.dung = true; v.ly_do_dung = `Đã đạt giới hạn ${gioiHanNgay()} ảnh mỗi ngày (đặt ở Cài đặt tạo ảnh).`; v.ket_qua.push({ khoa: k, ok: false, loi: v.ly_do_dung }); continue; }
      try {
        const r = await goiTaoAnh(a, v.mo_hinh, v.them);
        const tep = `${k}-${maNgauNhien(6)}${r.kieu === 'image/png' ? '.png' : r.kieu === 'image/jpeg' ? '.jpg' : '.webp'}`;
        fs.writeFileSync(path.join(NHAP, tep), r.buf, { mode: 0o600 });
        db.prepare("INSERT INTO anh_ai(khoa, tep, kieu, prompt, mo_hinh, trang_thai, nguoi_id) VALUES (?, ?, ?, ?, ?, 'nhap', ?)").run(k, tep, r.kieu, r.prompt, v.mo_hinh, nd.id);
        v.thanh_cong++; v.ket_qua.push({ khoa: k, ok: true });
      } catch (e) {
        v.that_bai++;
        db.prepare("INSERT INTO anh_ai(khoa, prompt, mo_hinh, trang_thai, loi, nguoi_id) VALUES (?, ?, ?, 'loi', ?, ?)").run(k, a.prompt, v.mo_hinh, String(e.message).slice(0, 400), nd.id);
        v.ket_qua.push({ khoa: k, ok: false, loi: e.message });
        if (e.het_luot || e.sai_khoa || e.mat_mo_hinh) { v.dung = true; v.ly_do_dung = e.message; }
      }
    }
    v.dang = ''; v.xong = true; v.xong_luc = Date.now();
    ghiNhatKy(nd, 'ai-tao-anh', `${v.thanh_cong} ảnh nháp, ${v.that_bai} lỗi, ${v.bo_qua} bỏ qua${v.ly_do_dung ? ' – dừng: ' + v.ly_do_dung.slice(0, 120) : ''}`);
  }
  const ttViec = v => v && { tong: v.ds.length, thanh_cong: v.thanh_cong, that_bai: v.that_bai, bo_qua: v.bo_qua, dang: v.dang, xong: !!v.xong,
    dung: !!v.dung, ly_do_dung: v.ly_do_dung || '', ket_qua: v.ket_qua, mo_hinh: v.mo_hinh, chi_phi_uoc_tinh: Math.round(v.thanh_cong * giaMoiAnh() * 1000) / 1000 };

  function trangThaiAnh() {
    const nhap = {}; db.prepare('SELECT id, khoa, trang_thai, loi, ghi_chu, tao_luc, mo_hinh FROM anh_ai ORDER BY id DESC').all().forEach(r => { (nhap[r.khoa] = nhap[r.khoa] || []).push(r); });
    return dm().anh.map(a => {
      const ds = nhap[a.khoa] || [], cho = ds.filter(r => r.trang_thai === 'nhap');
      const tt = a.nguon === 'goc' ? 'co-tep' : a.nguon === 'duyet' ? 'ai-da-duyet' : a.svg ? 'svg' : cho.length ? 'co-nhap' : 'thieu';
      return { khoa: a.khoa, duong: a.duong, mo_ta: a.mo_ta, yeu_cau: a.yeu_cau, bai: a.bai, ti_le: a.ti_le, kt: a.kt, cho_xac_nhan: a.cho_xac_nhan,
        trang_thai: tt, prompt: a.prompt, nhap: cho.map(r => ({ id: r.id, tao_luc: r.tao_luc, mo_hinh: r.mo_hinh })),
        lan_cuoi: ds[0] ? { trang_thai: ds[0].trang_thai, loi: ds[0].loi, ghi_chu: ds[0].ghi_chu, luc: ds[0].tao_luc } : null };
    });
  }

  /* ---------- phục vụ ảnh đã duyệt ở đúng đường dẫn assets/images/… (server.js gọi khi mã nguồn không có tệp) ---------- */
  function tepDaDuyet(rel) {
    if (!/^assets\/images\/[a-z0-9/_-]+\.webp$/.test(rel)) return null;
    const f = path.join(DUYET, rel);
    return f.startsWith(DUYET + path.sep) && fs.existsSync(f) ? f : null;
  }

  async function xuLy(req, res, url, nd) {
    let p = url.pathname; const m = req.method;
    if (!p.startsWith('/api/qt/anh') && !p.startsWith('/api/qt/am-thanh') && !p.startsWith('/api/gv/am-thanh')) return false;
    let k;
    /* ===== ẢNH ===== */
    if (p === '/api/qt/anh' && m === 'GET') {
      const ds = trangThaiAnh(), dem = t => ds.filter(a => a.trang_thai === t).length;
      json(res, 200, { anh: ds, tong: { tat_ca: ds.length, co_tep: dem('co-tep'), ai_da_duyet: dem('ai-da-duyet'), co_nhap: dem('co-nhap'), thieu: dem('thieu'), svg: dem('svg') },
        cai_dat: { mo_hinh: cd('anh_mo_hinh', ''), gia_usd: giaMoiAnh(), gioi_han_ngay: gioiHanNgay() }, da_tao_hom_nay: daTaoHomNay(),
        co_khoa: !!AI.khoa(), viec: ttViec(VIEC), phong_cach: HL.PHONG_CACH });
      return true;
    }
    if (p === '/api/qt/anh/kiem-tra' && m === 'POST') {
      try {
        const ds = await dsMoHinhAnh();
        if (!ds.length) { json(res, 200, { ok: false, mo_hinh: [], thong_bao: 'Khóa Gemini này không có mô hình tạo ảnh nào. Ảnh thiếu vẫn làm được bằng cách tạo ở Google Flow/ChatGPT theo danh mục và chép vào thư mục.' }); return true; }
        const cu = cd('anh_mo_hinh', ''), chon = ds.includes(cu) ? cu : chonMoHinhAnh(ds);
        AI.datCD('anh_mo_hinh', chon);
        json(res, 200, { ok: true, mo_hinh: ds, chon, thong_bao: 'Khóa dùng được các mô hình tạo ảnh. Lưu ý: Google thường chỉ cho tạo ảnh khi dự án đã bật thanh toán; nếu chưa bật, lần tạo đầu sẽ báo hết lượt.' });
      } catch (e) { if (e.ai) loi(res, 400, e.message); else throw e; }
      return true;
    }
    if (p === '/api/qt/anh/cai-dat' && m === 'PUT') {
      const b = await docJSON(req);
      if (b.mo_hinh !== undefined) { const mh = chuoi(b.mo_hinh, 80); if (mh && !/^gemini-[a-z0-9.-]*image[a-z0-9.-]*$/i.test(mh)) { loi(res, 400, 'Tên mô hình tạo ảnh không hợp lệ.'); return true; } AI.datCD('anh_mo_hinh', mh); }
      if (b.gia_usd !== undefined) AI.datCD('anh_gia_usd', String(Math.min(5, Math.max(0, +b.gia_usd || 0))));
      if (b.gioi_han_ngay !== undefined) AI.datCD('anh_gioi_han_ngay', String(Math.min(500, Math.max(1, Math.round(+b.gioi_han_ngay) || 20))));
      ghiNhatKy(nd, 'ai-anh-cai-dat', `mô hình ${cd('anh_mo_hinh', '–')}, ${gioiHanNgay()} ảnh/ngày, ${giaMoiAnh()} USD/ảnh`, req);
      json(res, 200, { ok: true, cai_dat: { mo_hinh: cd('anh_mo_hinh', ''), gia_usd: giaMoiAnh(), gioi_han_ngay: gioiHanNgay() } });
      return true;
    }
    if (p === '/api/qt/anh/tao' && m === 'POST') {
      const b = await docJSON(req);
      if (VIEC && !VIEC.xong) { loi(res, 409, 'Đang tạo một lô ảnh. Đợi xong hoặc bấm Dừng rồi tạo lô khác.'); return true; }
      if (!AI.khoa()) { loi(res, 400, 'Chưa nhập khóa API Gemini (nhập ở mục "Tự soạn từ PDF").'); return true; }
      const mh = cd('anh_mo_hinh', '');
      if (!mh) { loi(res, 400, 'Chưa chọn mô hình tạo ảnh. Bấm "Kiểm tra mô hình tạo ảnh" trước.'); return true; }
      const muon = [...new Set((Array.isArray(b.khoa) ? b.khoa : []).map(x => chuoi(x, 60)))].slice(0, 100);
      const ds = muon.filter(x => { const a = timAnh(x); return a && !a.co_tep && !a.svg; });
      if (!ds.length) { loi(res, 400, 'Không có ảnh nào cần tạo trong lựa chọn (ảnh đã có tệp thì không tạo lại, không ghi đè).'); return true; }
      const con = gioiHanNgay() - daTaoHomNay();
      if (con <= 0) { loi(res, 429, `Hôm nay đã tạo đủ ${gioiHanNgay()} ảnh (giới hạn chi phí). Mai tạo tiếp, hoặc tăng giới hạn ở Cài đặt tạo ảnh.`); return true; }
      if (b.xac_nhan_chi_phi !== true) { json(res, 200, { can_xac_nhan: true, so_anh: Math.min(ds.length, con), chi_phi_uoc_tinh: Math.round(Math.min(ds.length, con) * giaMoiAnh() * 1000) / 1000, con_lai_hom_nay: con, mo_hinh: mh }); return true; }
      VIEC = { ds: ds.slice(0, con), mo_hinh: mh, them: chuoi(b.yeu_cau_them, 400), thanh_cong: 0, that_bai: 0, bo_qua: 0, ket_qua: [], dang: '', bat_dau: Date.now() };
      ghiNhatKy(nd, 'ai-tao-anh-bat-dau', `${VIEC.ds.length} ảnh, mô hình ${mh}`, req);
      chayViec(VIEC, nd).catch(e => { VIEC.xong = true; VIEC.ly_do_dung = 'Lỗi: ' + e.message; });
      json(res, 202, { ok: true, viec: ttViec(VIEC) });
      return true;
    }
    if (p === '/api/qt/anh/viec' && m === 'GET') { json(res, 200, { viec: ttViec(VIEC) }); return true; }
    if (p === '/api/qt/anh/viec/dung' && m === 'POST') { if (VIEC && !VIEC.xong) { VIEC.dung = true; VIEC.ly_do_dung = 'Quản trị viên bấm Dừng.'; } json(res, 200, { ok: true, viec: ttViec(VIEC) }); return true; }
    /* bản 30: nhập ảnh tạo ở ChatGPT / Google Flow / Gemini (trình duyệt Admin đã thu nhỏ, nén WebP). Ảnh nhập vào là BẢN NHÁP chờ duyệt, không ghi đè ảnh đã có. */
    if (p === '/api/qt/anh/nhap-ngoai' && m === 'POST') {
      const a = timAnh(chuoi(url.searchParams.get('khoa'), 60)), nguon = chuoi(url.searchParams.get('nguon'), 40).replace(/[^\p{L}\p{N} ._-]/gu, '') || 'công cụ ngoài';
      if (!a) { loi(res, 404, 'Mã ảnh không có trong danh mục học liệu.'); return true; }
      if (a.co_tep) { loi(res, 409, 'Ảnh này đã có tệp (đã làm hoặc đã duyệt). Không ghi đè.'); return true; }
      if (a.svg) { loi(res, 400, 'Mục này vẽ bằng SVG, không dùng ảnh.'); return true; }
      if (!/^image\/webp/i.test(req.headers['content-type'] || '')) { loi(res, 415, 'Cần gửi ảnh WebP.'); return true; }
      let buf; try { buf = await docThan(req, 600 * 1024); } catch (e) { loi(res, 413, 'Ảnh sau khi nén vẫn quá 600 KB.'); return true; }
      if (buf.length < 100 || buf.subarray(0, 4).toString('latin1') !== 'RIFF' || buf.subarray(8, 12).toString('latin1') !== 'WEBP') { loi(res, 415, 'Tệp gửi lên không phải ảnh WebP.'); return true; }
      const tep = `${a.khoa}-${maNgauNhien(6)}.webp`;
      fs.writeFileSync(path.join(NHAP, tep), buf, { mode: 0o600 });
      const id = Number(db.prepare("INSERT INTO anh_ai(khoa, tep, kieu, prompt, mo_hinh, trang_thai, nguoi_id, ghi_chu) VALUES (?, ?, 'image/webp', ?, ?, 'nhap', ?, ?)")
        .run(a.khoa, tep, a.prompt, 'nhập từ ' + nguon, nd.id, 'Nhập từ ' + nguon).lastInsertRowid);
      ghiNhatKy(nd, 'nhap-anh-ngoai', `${a.khoa} ← ${nguon} (#${id}, ${Math.round(buf.length / 1024)} KB)`, req);
      json(res, 201, { ok: true, id, khoa: a.khoa }); return true;
    }
    k = /^\/api\/qt\/anh\/nhap\/(\d+)$/.exec(p);
    if (k && (m === 'GET' || m === 'HEAD')) {
      const r = db.prepare("SELECT * FROM anh_ai WHERE id = ? AND tep IS NOT NULL").get(+k[1]);
      if (!r) { loi(res, 404, 'Không tìm thấy ảnh nháp.'); return true; }
      guiTep(req, res, path.join(NHAP, path.basename(r.tep)), r.kieu, 'private, no-store'); return true;
    }
    k = /^\/api\/qt\/anh\/nhap\/(\d+)\/(duyet|tu-choi)$/.exec(p);
    if (k && m === 'POST') {
      const r = db.prepare("SELECT * FROM anh_ai WHERE id = ?").get(+k[1]);
      if (!r || r.trang_thai !== 'nhap') { loi(res, 404, 'Không tìm thấy ảnh nháp đang chờ duyệt.'); return true; }
      const a = timAnh(r.khoa);
      if (k[2] === 'tu-choi') {
        const b = await docJSON(req);
        db.prepare("UPDATE anh_ai SET trang_thai = 'tu-choi', ghi_chu = ?, duyet_luc = datetime('now'), nguoi_duyet_id = ? WHERE id = ?").run(chuoi(b.ly_do, 300), nd.id, r.id);
        try { fs.unlinkSync(path.join(NHAP, path.basename(r.tep))); } catch (e) { /* đã mất */ }
        ghiNhatKy(nd, 'ai-tu-choi-anh', `${r.khoa} (#${r.id})`, req); json(res, 200, { ok: true }); return true;
      }
      /* Duyệt: nhận tệp WebP do trình duyệt Admin đã thu nhỏ; không ghi đè ảnh đã có */
      if (!a) { loi(res, 404, 'Mã ảnh không còn trong danh mục học liệu.'); return true; }
      if (a.co_tep) { loi(res, 409, 'Ảnh này đã có tệp (do người làm hoặc đã duyệt trước đó). Không ghi đè.'); return true; }
      if (!/^image\/webp/i.test(req.headers['content-type'] || '')) { loi(res, 415, 'Cần gửi ảnh WebP.'); return true; }
      let buf; try { buf = await docThan(req, 600 * 1024); } catch (e) { loi(res, 413, 'Ảnh sau khi nén vẫn quá 600 KB.'); return true; }
      if (buf.length < 100 || buf.subarray(0, 4).toString('latin1') !== 'RIFF' || buf.subarray(8, 12).toString('latin1') !== 'WEBP') { loi(res, 415, 'Tệp gửi lên không phải ảnh WebP.'); return true; }
      const dich = path.join(DUYET, a.duong);
      if (!dich.startsWith(DUYET + path.sep) || !/\.webp$/.test(a.duong)) { loi(res, 400, 'Đường dẫn ảnh không hợp lệ.'); return true; }
      fs.mkdirSync(path.dirname(dich), { recursive: true });
      try { fs.writeFileSync(dich, buf, { flag: 'wx', mode: 0o644 }); } catch (e) { loi(res, 409, 'Ảnh này vừa được duyệt. Không ghi đè.'); return true; }
      db.prepare("UPDATE anh_ai SET trang_thai = 'da-duyet', duyet_luc = datetime('now'), nguoi_duyet_id = ? WHERE id = ?").run(nd.id, r.id);
      try { fs.unlinkSync(path.join(NHAP, path.basename(r.tep))); } catch (e) { /* đã mất */ }   /* ảnh gốc của Gemini không cần giữ: bản WebP đã duyệt là bản dùng */
      /* các bản nháp khác của cùng ảnh: bỏ */
      for (const x of db.prepare("SELECT * FROM anh_ai WHERE khoa = ? AND trang_thai = 'nhap'").all(r.khoa)) {
        try { fs.unlinkSync(path.join(NHAP, path.basename(x.tep))); } catch (e) { /* đã mất */ }
        db.prepare("UPDATE anh_ai SET trang_thai = 'tu-choi', ghi_chu = 'Tự bỏ vì đã duyệt bản khác' WHERE id = ?").run(x.id);
      }
      lamMoiDM();
      ghiNhatKy(nd, 'ai-duyet-anh', `${r.khoa} → ${a.duong} (${Math.round(buf.length / 1024)} KB)`, req);
      json(res, 200, { ok: true, duong: a.duong, kb: Math.round(buf.length / 1024) }); return true;
    }
    /* Danh mục ảnh còn thiếu + lời nhắc tạo ảnh (CSV mở bằng Excel) để làm bằng Google Flow / ChatGPT */
    if (p === '/api/qt/anh/danh-muc.csv' && m === 'GET') {
      const o1 = v => { let t = String(v == null ? '' : v); if (/^[=+\-@]/.test(t)) t = "'" + t; return /[";\n,]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t; };
      const dong = [['Mã ảnh', 'Tên tệp', 'Đường dẫn', 'Kích thước', 'Bài dùng', 'Mô tả nội dung', 'Lời nhắc tạo ảnh (dán vào Google Flow / ChatGPT)', 'Ghi chú'],
        ...trangThaiAnh().filter(a => a.trang_thai === 'thieu' || a.trang_thai === 'co-nhap').map(a => [a.khoa, path.basename(a.duong), a.duong, a.yeu_cau, a.bai.join(' '), a.mo_ta, a.prompt,
          a.trang_thai === 'co-nhap' ? 'Đã có ảnh AI nháp chờ duyệt' : ''])];
      res.writeHead(200, { 'Content-Type': 'text/csv; charset=utf-8', 'Cache-Control': 'no-store', 'Content-Disposition': 'attachment; filename="DANH-MUC-ANH-CON-THIEU.csv"' });
      res.end('﻿' + dong.map(d => d.map(o1).join(',')).join('\r\n'));
      return true;
    }

    /* ===== ÂM THANH =====
       Bản 30: tách rõ NGUỒN DUYỆT, không đánh đồng: 'may' (máy nghe kiểm tra khớp lời), 'nguoi-phu-trach' (người phụ trách duyệt cả nhóm, 11/12/2026),
       'hang-loat' (Admin bấm Duyệt tất cả), 'truc-tiep' (giáo viên hoặc Admin nghe từng tệp). Giáo viên được nghe và duyệt trực tiếp (/api/gv/am-thanh…), không duyệt hàng loạt. */
    const laGV = p.startsWith('/api/gv/');
    if (laGV) p = p.replace('/api/gv/', '/api/qt/');
    const NGUON = { may: 'Máy nghe kiểm tra', 'nguoi-phu-trach': 'Người phụ trách duyệt cả nhóm', 'hang-loat': 'Admin duyệt hàng loạt', 'truc-tiep': 'Nghe duyệt trực tiếp' };
    const docDuyet = () => { const r = {}; db.prepare(`SELECT d.*, u.ho_ten, u.vai_tro FROM duyet_am_thanh d LEFT JOIN nguoi_dung u ON u.id = d.nguoi_id`).all().forEach(x => { r[x.id] = x; }); return r; };
    const tt1 = (a, duyet) => { const x = duyet[a.id];
      if (x) { const ng = x.nguon || 'truc-tiep'; return { trang_thai: x.trang_thai, ghi_chu: x.ghi_chu, luc: x.sua_luc, nguon: ng, ten_nguon: NGUON[ng] + (ng === 'truc-tiep' && x.ho_ten ? ` – ${x.vai_tro === 'giaovien' ? 'Giáo viên' : 'Admin'} ${x.ho_ten}` : ''), vai_tro: x.vai_tro || '' }; }
      const mm = duyetMay(a); return mm ? Object.assign(mm, { nguon: MAY.has(a.id) ? 'may' : 'nguoi-phu-trach', ten_nguon: MAY.has(a.id) ? NGUON.may : NGUON['nguoi-phu-trach'] }) : null; };
    if (p === '/api/qt/am-thanh' && m === 'GET') {
      const duyet = docDuyet();
      const ds = dm().am.map(a => Object.assign({}, a, { duyet: tt1(a, duyet) }));
      const dem = f => ds.filter(f).length, dd = a => a.duyet && a.duyet.trang_thai === 'da-duyet';
      json(res, 200, { am: ds, vai_tro: nd.vai_tro, tong: { tat_ca: ds.length, co_tep: dem(a => a.co_tep), thieu: dem(a => !a.co_tep), thieu_b: dem(a => !a.co_tep && a.loai === 'B'),
        da_duyet: dem(dd), can_thu_lai: dem(a => a.duyet && a.duyet.trang_thai === 'can-thu-lai'),
        theo_nguon: Object.fromEntries(Object.keys(NGUON).map(k => [k, dem(a => dd(a) && a.duyet.nguon === k)])),
        cho_nghe_truc_tiep: dem(a => a.co_tep && !(a.duyet && a.duyet.nguon === 'truc-tiep')) } });
      return true;
    }
    k = /^\/api\/qt\/am-thanh\/([a-z0-9-]{1,80})$/.exec(p);
    if (k && m === 'PUT' && k[1] !== 'duyet-hang-loat') {
      const a = dm().am.find(x => x.id === k[1]);
      if (!a) { loi(res, 404, 'Không có mục âm thanh này.'); return true; }
      const b = await docJSON(req), tt = b.trang_thai;
      if (tt === '' || tt == null) db.prepare('DELETE FROM duyet_am_thanh WHERE id = ?').run(a.id);
      else if (['da-duyet', 'can-thu-lai'].includes(tt)) {
        if (tt === 'da-duyet' && !a.co_tep) { loi(res, 400, 'Chưa có tệp ghi âm thì không duyệt được.'); return true; }
        const gc = chuoi(b.ghi_chu, 300);
        if (tt === 'can-thu-lai' && !gc) { loi(res, 400, 'Hãy ghi lý do cần thu lại (ví dụ: đọc sai dấu, có tiếng ồn).'); return true; }
        db.prepare(`INSERT INTO duyet_am_thanh(id, trang_thai, ghi_chu, nguoi_id, sua_luc, nguon) VALUES (?, ?, ?, ?, datetime('now'), 'truc-tiep')
          ON CONFLICT(id) DO UPDATE SET trang_thai = excluded.trang_thai, ghi_chu = excluded.ghi_chu, nguoi_id = excluded.nguoi_id, sua_luc = excluded.sua_luc, nguon = 'truc-tiep'`).run(a.id, tt, gc, nd.id);
      } else { loi(res, 400, 'Trạng thái không hợp lệ.'); return true; }
      ghiNhatKy(nd, 'duyet-am-thanh', `${a.id}: ${tt || 'bỏ đánh dấu'} (nghe trực tiếp)`, req);
      json(res, 200, { ok: true }); return true;
    }
    /* bản 29: duyệt hàng loạt – chỉ Admin, chỉ mục có tệp; mục "Cần thu lại" chỉ đổi khi Admin chọn rõ */
    if (p === '/api/qt/am-thanh/duyet-hang-loat' && m === 'POST') {
      if (laGV) { loi(res, 403, 'Giáo viên nghe và duyệt từng tệp; duyệt hàng loạt chỉ Admin.'); return true; }
      const b = await docJSON(req), ids = new Set((Array.isArray(b.ids) ? b.ids : []).slice(0, 5000).map(x => String(x)));
      const cu = {}; db.prepare('SELECT id, trang_thai FROM duyet_am_thanh').all().forEach(r => { cu[r.id] = r.trang_thai; });
      const ds = dm().am.filter(a => ids.has(a.id) && a.co_tep && (b.ca_can_thu_lai === true || cu[a.id] !== 'can-thu-lai'));
      const gc = chuoi(b.ghi_chu, 300) || 'Duyệt hàng loạt';
      const st = db.prepare(`INSERT INTO duyet_am_thanh(id, trang_thai, ghi_chu, nguoi_id, sua_luc, nguon) VALUES (?, 'da-duyet', ?, ?, datetime('now'), 'hang-loat')
          ON CONFLICT(id) DO UPDATE SET trang_thai = 'da-duyet', ghi_chu = excluded.ghi_chu, nguoi_id = excluded.nguoi_id, sua_luc = excluded.sua_luc, nguon = 'hang-loat'`);
      db.exec('BEGIN'); try { ds.forEach(a => st.run(a.id, gc, nd.id)); db.exec('COMMIT'); } catch (e) { db.exec('ROLLBACK'); throw e; }
      ghiNhatKy(nd, 'duyet-am-thanh', `Duyệt hàng loạt ${ds.length} tệp`, req);
      json(res, 200, { ok: true, so_tep: ds.length, bo_qua: ids.size - ds.length }); return true;
    }
    if (p === '/api/qt/am-thanh/danh-sach.csv' && m === 'GET') {
      const duyet = docDuyet();
      const o1 = v => { let t = String(v == null ? '' : v); if (/^[=+\-@]/.test(t)) t = "'" + t; return /[";\n,]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t; };
      const dong = [['Mã', 'Tệp', 'Có tệp', 'Nhóm', 'Lời đọc', 'Dùng ở', 'Bài', 'Kiểm duyệt', 'Nguồn duyệt', 'Ghi chú'],
        ...dm().am.map(a => { const t = tt1(a, duyet); return [a.id, a.duong, a.co_tep ? 'có' : 'THIẾU', a.loai === 'B' ? 'B (chỉ tệp ghi âm)' : 'A (lời dẫn)', a.loi_doc, a.dung_o, a.bai.join(' '),
          t ? (t.trang_thai === 'da-duyet' ? 'Đã duyệt' : 'Cần thu lại') : 'Chưa duyệt', t ? t.ten_nguon : '', t ? t.ghi_chu : '']; })];
      res.writeHead(200, { 'Content-Type': 'text/csv; charset=utf-8', 'Cache-Control': 'no-store', 'Content-Disposition': 'attachment; filename="DANH-SACH-AM-THANH.csv"' });
      res.end('﻿' + dong.map(d => d.map(o1).join(',')).join('\r\n'));
      return true;
    }
    return false;
  }
  return { xuLy, tepDaDuyet, THU_MUC_DUYET: DUYET };
};
