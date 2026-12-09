/* BẢN LÀNG SỐ V8 – BÀI HỌC ĐÃ ĐĂNG TRÊN ỨNG DỤNG (09/12/2026)
   api/bai-dang.js (máy chủ) gửi window.BLS_BAI_DANG: các bài giáo viên/Admin soạn trên ứng dụng và đã được Admin đăng.
   Tệp này đổi sang dạng bài của trình học V6 (js/bai-hoc-v6.js) và gắn vào đúng mục bài trong lộ trình.
   Không ghi đè bài có học liệu sẵn. Mất mạng: dùng bản đã nhận lần gần nhất (lưu trong máy).
   Nạp SAU js/hoc-lieu-*.js và api/bai-dang.js, TRƯỚC js/bai-hoc-v6.js và js/app.js. */
(function () {
  'use strict';
  const V6 = window.BLS_V6, LT = window.BLS_LO_TRINH;
  if (!V6 || !LT) return;
  const KHOA = 'banlangso-bai-dang';
  let ds = window.BLS_BAI_DANG;
  try {
    if (Array.isArray(ds)) localStorage.setItem(KHOA, JSON.stringify(ds));
    else ds = JSON.parse(localStorage.getItem(KHOA) || '[]');
  } catch (e) { ds = Array.isArray(ds) ? ds : []; }
  if (!Array.isArray(ds) || !ds.length) return;
  const BYMA = {}; (LT.lessons || []).forEach(x => { BYMA[x.ma_bai] = x; });
  const am = (id, loi, dung) => { if (!loi) return null; V6.AUDIO[id] = ['soan', loi, dung, 'A']; V6.LOAI[id] = 'A'; return id; };
  const ngay = s => { const d = new Date(String(s || '').replace(' ', 'T') + 'Z'); return isNaN(d) ? '' : d.toLocaleDateString('vi-VN'); };
  window.BLS_BAI_SOAN = {};
  ds.forEach(r => {
    const x = BYMA[r.ma_bai], n = r.noi_dung || {};
    if (!x || V6.BAI[r.ma_bai] || !Array.isArray(n.buoc) || !n.buoc.length) return;
    const p = 'sb-' + r.id + '-';
    const buoc = n.buoc.map((b, i) => ({ k: 'soan', ten: b.ten, anh: b.anh ? 'api/anh-soan/' + b.anh : '',
      hd: am(p + 'b' + (i + 1), [b.ten, ...(b.dong || [])].join('. '), 'Bài soạn – bước ' + (i + 1)),
      dong: (b.dong || []).map((t, j) => ({ t, a: am(p + 'b' + (i + 1) + '-' + (j + 1), t, 'Bài soạn – câu đọc') })) }));
    const cau_hoi = (n.cau_hoi || []).filter(q => q.cau && (q.dap_an || []).length >= 2).map((q, i) => ({
      kieu: 'chon', cau: q.cau, opts: q.dap_an.slice(), dap: q.dap_an[q.dung] || q.dap_an[0], a_dap: null,
      hd: am(p + 'q' + (i + 1), q.cau, 'Bài soạn – câu hỏi ' + (i + 1)) }));
    if (cau_hoi.length) buoc.push({ k: 'kiemtra', ten: 'Luyện tập và tự kiểm tra' });
    V6.BAI[r.ma_bai] = { ma: r.ma_bai, so: x.so_bai, ten: x.ten_hien_thi, mon: x.mon_id, loai: 'soan', soan: true,
      gv: x.trang_hd_gv ? 'tr.' + x.trang_hd_gv : '–', hv: x.trang_hoc_vien ? 'tr.' + x.trang_hoc_vien : '–', phut: n.phut || 15,
      muc_tieu: { chung: n.muc_tieu || [] }, buoc, cau_hoi,
      ghi_chu: [`Bài soạn trên ứng dụng: ${r.tac_gia || 'không rõ người soạn'} soạn; ${r.nguoi_duyet || 'Admin'} duyệt và đăng ngày ${ngay(r.dang_luc)}.`, ...(n.ghi_chu ? [n.ghi_chu] : [])] };
    window.BLS_BAI_SOAN[r.ma_bai] = r.id;
  });
})();
