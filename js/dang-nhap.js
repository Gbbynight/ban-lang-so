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
    hienKhung('#khungDoi');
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
  /* --- Học viên tự đăng ký --- */
  const KHUNG = ['#khungDN', '#khungDK', '#khungDKXong', '#khungDoi'];
  function hienKhung(id) { KHUNG.forEach(k => { $(k).hidden = k !== id; }); }
  function moDangKy() { hienKhung('#khungDK'); $('#loiDK').textContent = ''; $('#dkHo').focus(); }
  function veDangNhap(ten) {
    hienKhung('#khungDN');
    if (ten) { $('#ten').value = ten; $('#mk').value = ''; $('#mk').focus(); } else $('#ten').focus();
    if (qs.has('dang-ky')) history.replaceState(null, '', 'dang-nhap.html');
  }
  $('#nutMoDK').addEventListener('click', moDangKy);
  $('#nutVeDN').addEventListener('click', () => veDangNhap());
  $('#nutXongDN').addEventListener('click', () => veDangNhap($('#dkTenXong').textContent));
  /* Gõ tên đăng nhập: tự đổi về chữ thường, bỏ dấu cách */
  $('#dkTen').addEventListener('input', e => { const v = e.target.value.toLowerCase().replace(/\s+/g, ''); if (v !== e.target.value) e.target.value = v; });

  $('#fDK').addEventListener('submit', async e => {
    e.preventDefault();
    const out = $('#loiDK'); out.textContent = '';
    const d = { ho_ten: $('#dkHo').value.trim(), ten_dang_nhap: $('#dkTen').value.trim().toLowerCase(), mat_khau: $('#dkMk').value,
      mat_khau_2: $('#dkMk2').value, ghi_chu: $('#dkGhiChu').value.trim(), trang_web: $('#dkWeb').value };
    if (!d.ho_ten) { out.textContent = 'Hãy nhập họ và tên.'; $('#dkHo').focus(); return; }
    if (!/^[a-z0-9._-]{3,40}$/.test(d.ten_dang_nhap)) { out.textContent = 'Tên đăng nhập 3–40 ký tự, chỉ gồm chữ không dấu, số, dấu chấm, gạch ngang. Ví dụ: nguyenvana'; $('#dkTen').focus(); return; }
    if (!d.mat_khau) { out.textContent = 'Hãy đặt mật khẩu.'; $('#dkMk').focus(); return; }
    if (d.mat_khau !== d.mat_khau_2) { out.textContent = 'Hai lần nhập mật khẩu chưa giống nhau.'; $('#dkMk2').focus(); return; }
    const nut = $('#nutDK'); nut.disabled = true; nut.textContent = 'Đang gửi…';
    try {
      await A.goi('POST', 'api/dang-ky', d, { khongChuyen: true });
      $('#dkTenXong').textContent = d.ten_dang_nhap;
      $('#fDK').reset();
      hienKhung('#khungDKXong');
    } catch (er) {
      out.textContent = er.message;
      if (er.status === 403) $('#moDK').hidden = true;
    } finally { nut.disabled = false; nut.textContent = 'GỬI ĐĂNG KÝ'; }
  });

  /* Chỉ hiện nút Đăng ký khi quản trị viên đang cho phép */
  const coDangKy = A.goi('GET', 'api/dang-ky', undefined, { khongChuyen: true }).then(r => !!r.mo).catch(() => false);
  coDangKy.then(mo => { $('#moDK').hidden = !mo; });

  $('#nutBoQua').addEventListener('click', () => { location.href = veTrang; });
  $('#nutDX2').addEventListener('click', () => A.dangXuat());

  /* Mở trang với ?doi-mat-khau=1 (từ nút "Đổi mật khẩu" trong các giao diện) */
  if (qs.has('doi-mat-khau')) {
    A.goi('GET', 'api/toi', undefined, { khongChuyen: true }).then(r => moDoiMatKhau(r.nguoi_dung, r.che_do)).catch(() => { $('#ten').focus(); });
  } else if (qs.has('dang-ky')) {
    coDangKy.then(mo => { if (mo) moDangKy(); else { $('#loiDN').textContent = 'Hiện chưa nhận đăng ký mới. Hãy nhờ giáo viên hoặc quản trị viên tạo tài khoản.'; $('#ten').focus(); } });
  } else $('#ten').focus();
})();
