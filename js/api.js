/* Bản Làng Số V8 – tiện ích dùng chung cho trang đăng nhập, trang quản trị, trang giáo viên và ứng dụng học.
   Mọi quyền hạn được máy chủ kiểm tra; tệp này chỉ gọi API và hiển thị. */
(function () {
  'use strict';
  const esc = t => String(t == null ? '' : t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  /* SQLite lưu giờ UTC dạng "2026-12-08 15:20:00" → hiển thị giờ Việt Nam trên máy người dùng */
  const ngay = (s, chiNgay) => {
    if (!s) return '';
    const d = new Date(String(s).replace(' ', 'T') + (/[zZ+]/.test(s) ? '' : 'Z'));
    if (isNaN(d)) return String(s);
    return chiNgay ? d.toLocaleDateString('vi-VN') : d.toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' });
  };

  async function goi(phuongThuc, url, du_lieu, tuyChon) {
    const o = Object.assign({ method: phuongThuc, credentials: 'same-origin', headers: { 'X-BLS': '1' } }, tuyChon || {});
    if (du_lieu !== undefined && !(du_lieu instanceof Blob)) { o.headers['Content-Type'] = 'application/json'; o.body = JSON.stringify(du_lieu); }
    else if (du_lieu instanceof Blob) { o.headers['Content-Type'] = du_lieu.type || 'application/octet-stream'; o.body = du_lieu; }
    let r;
    try { r = await fetch(url, o); } catch (e) { throw Object.assign(new Error('Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại.'), { mat_mang: true }); }
    let j = {}; try { j = await r.json(); } catch (e) { j = {}; }
    if (r.status === 401 && j.can_dang_nhap && !(tuyChon && tuyChon.khongChuyen)) { location.href = 'dang-nhap.html'; }
    if (r.status === 403 && j.phai_doi_mk) { location.href = 'dang-nhap.html?doi-mat-khau=1'; }
    if (!r.ok) throw Object.assign(new Error(j.loi || 'Có lỗi xảy ra. Hãy thử lại.'), { status: r.status, data: j });
    return j;
  }

  /* Gửi tệp có báo phần trăm (mạng chậm ở vùng cao vẫn thấy đang gửi) */
  function guiTep(url, blob, moiPhanTram) {
    return new Promise((ok, hong) => {
      const x = new XMLHttpRequest();
      x.open('POST', url); x.setRequestHeader('X-BLS', '1'); x.setRequestHeader('Content-Type', blob.type || 'application/octet-stream');
      x.upload.onprogress = e => { if (e.lengthComputable && moiPhanTram) moiPhanTram(Math.round(e.loaded / e.total * 100)); };
      x.onload = () => { let j = {}; try { j = JSON.parse(x.responseText); } catch (e) { /* bỏ qua */ }
        if (x.status >= 200 && x.status < 300) ok(j); else hong(Object.assign(new Error(j.loi || 'Gửi bài chưa được. Hãy thử lại.'), { status: x.status })); };
      x.onerror = () => hong(Object.assign(new Error('Mất kết nối khi gửi bài. Kiểm tra mạng rồi bấm Nộp bài lần nữa.'), { mat_mang: true }));
      x.send(blob);
    });
  }

  async function dangXuat() {
    try { if (window.BLS_TRUOC_DANG_XUAT) await window.BLS_TRUOC_DANG_XUAT(); } catch (e) { /* vẫn đăng xuất */ }
    try { await goi('POST', 'api/dang-xuat', {}, { khongChuyen: true }); } catch (e) { /* phiên đã hết */ }
    location.href = 'dang-nhap.html';
  }

  function thongBao(t, loai) {
    let el = document.getElementById('tkToast');
    if (!el) { el = document.createElement('div'); el.id = 'tkToast'; el.className = 'tk-toast'; el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite'); document.body.appendChild(el); }
    el.textContent = t; el.className = 'tk-toast show ' + (loai || ''); clearTimeout(thongBao.h); thongBao.h = setTimeout(() => { el.className = 'tk-toast'; }, 5000);
  }

  const TT = { 'cho-duyet': ['Chờ giáo viên duyệt', 'wait'], 'da-duyet': ['Đã duyệt', 'ok'], 'lam-lai': ['Cần làm lại', 'redo'] };
  const LOAI = { 'ghi-am': 'Bài đọc (ghi âm)', 'anh-viet': 'Bài viết (ảnh chụp)' };

  /* Thẻ bài nộp dùng chung cho trang Giáo viên và trang Quản trị */
  function theBaiNop(b, coNutDuyet) {
    const [ttTen, ttLop] = TT[b.trang_thai] || [b.trang_thai, ''];
    const tep = b.loai === 'ghi-am'
      ? `<audio controls preload="none" src="${esc(b.tep)}"></audio>`
      : `<a href="${esc(b.tep)}" target="_blank" rel="noopener" class="tk-anh"><img src="${esc(b.tep)}" alt="Ảnh bài viết của ${esc(b.hoc_vien)}" loading="lazy"></a>`;
    return `<article class="tk-bai" data-id="${b.id}">
      <header><div><b>${esc(b.hoc_vien)}</b> <span class="tk-mut">(${esc(b.hv_ten_dn)})</span><div class="tk-mut">${esc(b.ten_bai)} · ${esc(b.ma_bai)}</div></div><span class="tk-tt ${ttLop}">${ttTen}</span></header>
      <div class="tk-mut">${LOAI[b.loai] || b.loai} · nộp lúc ${esc(ngay(b.nop_luc))}</div>
      ${b.ghi_chu ? `<p class="tk-loinhan"><b>Lời nhắn của học viên:</b> ${esc(b.ghi_chu)}</p>` : ''}
      <div class="tk-tep">${tep}</div>
      ${b.nhan_xet || b.nguoi_duyet ? `<p class="tk-nx"><b>Nhận xét${b.nguoi_duyet ? ' của ' + esc(b.nguoi_duyet) : ''}:</b> ${esc(b.nhan_xet || '(không ghi)')} <span class="tk-mut">${esc(ngay(b.duyet_luc))}</span></p>` : ''}
      ${coNutDuyet ? `<label class="tk-lab" for="nx-${b.id}">Nhận xét cho học viên</label>
      <textarea id="nx-${b.id}" rows="2" maxlength="1000" placeholder="Ví dụ: Đọc rõ ràng. Chú ý đọc đúng dấu hỏi.">${esc(b.nhan_xet)}</textarea>
      <div class="tk-hang"><button class="tk-nut xanh" data-duyet="da-duyet" data-id="${b.id}">✓ Duyệt bài</button><button class="tk-nut cam" data-duyet="lam-lai" data-id="${b.id}">↻ Yêu cầu làm lại</button></div>` : ''}
    </article>`;
  }

  /* Gắn sự kiện cho nút Duyệt bài / Yêu cầu làm lại. urlDuyet(id) trả về đường dẫn API theo vai trò. */
  function ganDuyet(goc, urlDuyet, sauKhiDuyet) {
    goc.addEventListener('click', async e => {
      const b = e.target.closest('[data-duyet]'); if (!b) return;
      const id = b.dataset.id, nx = (goc.querySelector('#nx-' + id) || {}).value || '';
      b.disabled = true;
      try {
        await goi('POST', urlDuyet(id), { ket_luan: b.dataset.duyet, nhan_xet: nx });
        thongBao(b.dataset.duyet === 'da-duyet' ? 'Đã duyệt bài.' : 'Đã gửi yêu cầu làm lại cho học viên.', 'ok');
        if (sauKhiDuyet) sauKhiDuyet();
      } catch (er) { thongBao(er.message, 'loi'); b.disabled = false; }
    });
  }

  window.BLS_API = { goi, guiTep, dangXuat, esc, ngay, thongBao, theBaiNop, ganDuyet, TT, LOAI };
})();
