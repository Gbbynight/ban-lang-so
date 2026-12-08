/* Bản Làng Số V8 – trang đăng nhập chung và đổi mật khẩu */
(function () {
  'use strict';
  const A = window.BLS_API, $ = s => document.querySelector(s);
  const qs = new URLSearchParams(location.search);

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-hien]'); if (!b) return;
    const ip = document.getElementById(b.dataset.hien), hien = ip.type === 'password';
    ip.type = hien ? 'text' : 'password'; b.textContent = hien ? 'Ẩn' : 'Hiện'; b.setAttribute('aria-pressed', String(hien));
  });

  let veTrang = 'index.html';
  function moDoiMatKhau(nd, cheDo) {
    $('#khungDN').hidden = true; $('#khungDoi').hidden = false;
    veTrang = (nd.trang_chu || '/index.html').replace(/^\//, '');
    const ly = $('#lyDoDoi');
    if (nd.phai_doi_mk) {
      ly.hidden = false;
      ly.textContent = nd.la_tk_thu ? 'Bạn đang dùng mật khẩu thử nghiệm. Hãy đặt mật khẩu riêng trước khi dùng chính thức.' : 'Mật khẩu của bạn vừa được đặt lại. Hãy đặt mật khẩu riêng.';
    }
    $('#nutBoQua').hidden = cheDo === 'chinh-thuc' && nd.phai_doi_mk;
    $('#mkCu').focus();
  }

  $('#fDN').addEventListener('submit', async e => {
    e.preventDefault();
    const ten = $('#ten').value.trim(), mk = $('#mk').value, out = $('#loiDN');
    out.textContent = '';
    if (!ten || !mk) { out.textContent = 'Hãy nhập tên đăng nhập và mật khẩu.'; return; }
    const nut = $('#nutDN'); nut.disabled = true; nut.textContent = 'Đang đăng nhập…';
    try {
      const r = await A.goi('POST', 'api/dang-nhap', { ten_dang_nhap: ten, mat_khau: mk }, { khongChuyen: true });
      if (r.che_do === 'chinh-thuc' && r.nguoi_dung.phai_doi_mk) return moDoiMatKhau(r.nguoi_dung, r.che_do);
      location.href = r.chuyen_den.replace(/^\//, '');
    } catch (er) {
      out.textContent = er.message; $('#mk').select();
    } finally { nut.disabled = false; nut.textContent = 'ĐĂNG NHẬP'; }
  });

  $('#fDoi').addEventListener('submit', async e => {
    e.preventDefault();
    const out = $('#loiDoi'); out.textContent = '';
    const cu = $('#mkCu').value, moi = $('#mkMoi').value, moi2 = $('#mkMoi2').value;
    if (!cu || !moi) { out.textContent = 'Hãy nhập đủ mật khẩu hiện tại và mật khẩu mới.'; return; }
    if (moi !== moi2) { out.textContent = 'Hai lần nhập mật khẩu mới chưa giống nhau.'; return; }
    try {
      const r = await A.goi('POST', 'api/doi-mat-khau', { mat_khau_cu: cu, mat_khau_moi: moi });
      A.thongBao('Đã đổi mật khẩu.', 'ok');
      setTimeout(() => { location.href = (r.chuyen_den || '/' + veTrang).replace(/^\//, ''); }, 700);
    } catch (er) { out.textContent = er.message; }
  });
  $('#nutBoQua').addEventListener('click', () => { location.href = veTrang; });
  $('#nutDX2').addEventListener('click', () => A.dangXuat());

  /* Mở trang với ?doi-mat-khau=1 (từ nút "Đổi mật khẩu" trong các giao diện) */
  if (qs.has('doi-mat-khau')) {
    A.goi('GET', 'api/toi', undefined, { khongChuyen: true }).then(r => moDoiMatKhau(r.nguoi_dung, r.che_do)).catch(() => { $('#ten').focus(); });
  } else $('#ten').focus();
})();
