/* Bản Làng Số V8 – trang quản trị (chỉ Admin). Máy chủ từ chối mọi API /api/qt/ nếu không phải Admin. */
(function () {
  'use strict';
  const A = window.BLS_API, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], esc = A.esc;
  const VT = { admin: 'Quản trị viên', giaovien: 'Giáo viên', hocvien: 'Học viên' };
  const LT = ((window.BLS_LO_TRINH || {}).lessons) || [];
  let toi = null, dsTK = [], locVT = '', locBai = 'cho-duyet';
  const loiHop = (el, e) => { el.innerHTML = `<p class="tk-loi">${esc(e.message)}</p>`; };

  /* ---------- Tổng quan ---------- */
  async function tongQuan() {
    const el = $('#tongQuan');
    try {
      const t = await A.goi('GET', 'api/qt/thong-ke');
      $('#demCho').textContent = t.bai_nop['cho-duyet'] || '';
      $('#demSoan').textContent = t.bai_soan_cho_duyet || '';
      $('#demDK').textContent = t.cho_duyet_dang_ky || '';
      el.innerHTML = `${t.tai_khoan_mo_phong ? `<p class="tk-canh-bao">Hệ thống đang có <b>${t.tai_khoan_mo_phong}</b> tài khoản <b>DỮ LIỆU MÔ PHỎNG</b> (tên đăng nhập bắt đầu bằng "mophong-") để trình diễn. Các số liệu dưới đây có tính cả dữ liệu mô phỏng, không phải kết quả học viên thật. Xóa bằng lệnh: npm run mo-phong -- --xoa</p>` : ''}${t.cho_duyet_dang_ky ? `<p class="tk-canh-bao">Có <b>${t.cho_duyet_dang_ky}</b> học viên tự đăng ký đang chờ duyệt. <button class="tk-nut nho" id="nutXemDK" type="button">Xem và duyệt</button></p>` : ''}${t.tk_chua_doi_mk.length ? `<p class="tk-canh-bao">Tài khoản chưa đổi mật khẩu thử nghiệm/mật khẩu tạm: <b>${t.tk_chua_doi_mk.map(esc).join(', ')}</b>. Phải đổi trước khi dùng chính thức.</p>` : ''}
      <div class="tk-o">
        <div><b>${t.tai_khoan.hocvien}</b><span>học viên</span></div><div><b>${t.tai_khoan.giaovien}</b><span>giáo viên</span></div>
        <div><b>${t.tai_khoan.admin}</b><span>quản trị viên</span></div><div><b>${t.bi_khoa}</b><span>tài khoản bị khóa</span></div>
        <div><b>${t.bai_nop['cho-duyet']}</b><span>bài chờ duyệt</span></div><div><b>${t.bai_nop['da-duyet']}</b><span>bài đã duyệt</span></div>
        <div><b>${t.bai_nop['lam-lai']}</b><span>bài yêu cầu làm lại</span></div><div><b>${t.bai_nop_7_ngay}</b><span>bài nộp trong 7 ngày</span></div>
        <div><b>${t.bai_soan_cho_duyet}</b><span>bài soạn chờ Admin duyệt</span></div>
        <div${t.cho_duyet_dang_ky ? ' class="can-xem"' : ''}><b>${t.cho_duyet_dang_ky || 0}</b><span>đăng ký học viên chờ duyệt</span></div>
        <div><b>${t.luot_hoan_thanh}</b><span>lượt học xong bài</span></div><div><b>${t.luot_tu_kiem_tra}</b><span>lượt tự kiểm tra</span></div>
        <div><b>${t.ti_le_dung == null ? '–' : String(t.ti_le_dung).replace('.', ',') + '%'}</b><span>tỉ lệ câu đúng khi tự kiểm tra</span></div><div><b>${t.hoc_vien_hoat_dong_7_ngay}</b><span>học viên đăng nhập trong 7 ngày</span></div>
      </div>
      <h2>Bài được học xong nhiều nhất</h2>
      ${t.bai_nhieu_nguoi_hoc.length ? `<table class="tk-bang"><thead><tr><th>Bài</th><th>Số học viên học xong</th></tr></thead><tbody>${t.bai_nhieu_nguoi_hoc.map(r => `<tr><td>${esc(r.ten_bai)} <span class="tk-mut">${esc(r.ma_bai)}</span></td><td>${r.so_nguoi}</td></tr>`).join('')}</tbody></table>` : '<p class="tk-trong">Chưa có học viên nào học xong bài.</p>'}
      <p class="tk-mut">Sao lưu dữ liệu: ${t.sao_luu && t.sao_luu.gan_nhat ? `lần gần nhất lúc <b>${esc(A.ngay(t.sao_luu.gan_nhat))}</b> (${t.sao_luu.la_tu_dong ? 'tự động' : 'bấm tay'})` : '<b>chưa có bản sao lưu nào</b>'}. ${t.sao_luu && t.sao_luu.tu_dong ? 'Máy chủ tự sao lưu mỗi ngày, giữ 7 bản; vẫn nên chép thư mục sao lưu ra USB mỗi tuần.' : 'Sao lưu tự động đang tắt.'}</p>
      <p class="tk-mut">Chế độ máy chủ: <b>${t.che_do === 'chinh-thuc' ? 'Chính thức (bắt buộc đổi mật khẩu tạm)' : 'Thử nghiệm'}</b>.</p>`;
    } catch (e) { loiHop(el, e); }
    window.BLS_BIEU_DO.ve($('#bieuDoQT'), 'api/qt/bieu-do');
  }
  $('#tongQuan').addEventListener('click', e => { if (e.target.closest('#nutXemDK')) datLoc('cho-duyet', true); });

  /* ---------- Tài khoản ---------- */
  const giaoVienOpts = (chon) => '<option value="">(chưa phân công)</option>' + dsTK.filter(u => u.vai_tro === 'giaovien').map(g => `<option value="${g.id}"${g.id === chon ? ' selected' : ''}>${esc(g.ho_ten)} (${esc(g.ten_dang_nhap)})</option>`).join('');
  async function taiKhoan() {
    const el = $('#dsTK');
    try {
      dsTK = (await A.goi('GET', 'api/qt/tai-khoan')).tai_khoan;
      $('#tGV').innerHTML = giaoVienOpts();
      const soCho = dsTK.filter(u => u.cho_duyet).length;
      $('#demDK').textContent = soCho || '';
      const ds = dsTK.filter(u => !locVT || (locVT === 'cho-duyet' ? u.cho_duyet : u.vai_tro === locVT))
        .sort((a, b) => (b.cho_duyet || 0) - (a.cho_duyet || 0));
      el.innerHTML = ds.map(u => u.cho_duyet ? theChoDuyet(u) : `<article class="tk-bai" data-u="${u.id}">
        <header><div><b>${esc(u.ho_ten)}</b> <span class="tk-mut">(${esc(u.ten_dang_nhap)})</span><div class="tk-mut">${VT[u.vai_tro]}${u.vai_tro === 'hocvien' ? ' · GV: ' + esc(u.giao_vien || 'chưa phân công') : ''}${u.vai_tro === 'giaovien' ? ' · ' + u.so_hoc_vien + ' học viên' : ''}${u.tu_dang_ky ? ' · tự đăng ký' : ''}</div></div>
          <span>${u.bi_khoa ? '<span class="tk-tt redo">Đang khóa</span>' : '<span class="tk-tt ok">Hoạt động</span>'} ${u.phai_doi_mk ? '<span class="tk-tt wait">Chưa đổi MK</span>' : ''}</span></header>
        <div class="tk-mut">${u.ghi_chu ? esc(u.ghi_chu) + ' · ' : ''}Đăng nhập gần nhất: ${u.dang_nhap_cuoi ? esc(A.ngay(u.dang_nhap_cuoi)) : 'chưa'}</div>
        <div class="tk-hang">
          <button class="tk-nut nho" data-act="sua">Sửa, phân quyền</button>
          <button class="tk-nut nho" data-act="mk">Đặt lại mật khẩu</button>
          ${u.id === toi.id ? '' : `<button class="tk-nut nho" data-act="khoa">${u.bi_khoa ? 'Mở khóa' : 'Khóa'}</button><button class="tk-nut nho do" data-act="xoa">Xóa</button>`}
        </div><div class="tk-mo"></div></article>`).join('') || `<p class="tk-trong">${locVT === 'cho-duyet' ? 'Không có đăng ký nào đang chờ duyệt.' : 'Không có tài khoản.'}</p>`;
    } catch (e) { loiHop(el, e); }
  }
  /* Thẻ đăng ký chờ duyệt: chọn giáo viên phụ trách rồi Duyệt, hoặc Từ chối (xóa đăng ký) */
  function theChoDuyet(u) {
    return `<article class="tk-bai tk-cho-dk" data-u="${u.id}">
      <header><div><b>${esc(u.ho_ten)}</b> <span class="tk-mut">(${esc(u.ten_dang_nhap)})</span><div class="tk-mut">${VT[u.vai_tro]} · đăng ký lúc ${esc(A.ngay(u.tao_luc))}</div></div>
        <span class="tk-tt dk">Chờ duyệt (tự đăng ký)</span></header>
      ${u.ghi_chu ? `<div class="tk-mut">Ghi chú: ${esc(u.ghi_chu)}</div>` : ''}
      <div class="tk-luoi">${u.vai_tro === 'hocvien' ? `<div><label class="tk-lab" for="dGV${u.id}">Giáo viên phụ trách</label><select id="dGV${u.id}">${giaoVienOpts()}</select></div>` : ''}
        <div class="tk-full tk-hang"><button class="tk-nut xanh" data-act="duyet">Duyệt</button><button class="tk-nut nho" data-act="sua">Sửa thông tin</button><button class="tk-nut nho do" data-act="tuchoi">Từ chối</button></div></div>
      <div class="tk-mo"></div></article>`;
  }
  function datLoc(vt, moTabTK) {
    locVT = vt; $$('[data-vt]').forEach(x => x.classList.toggle('on', x.dataset.vt === vt));
    if (moTabTK) { history.replaceState(null, '', '#tai-khoan'); moTab('tai-khoan'); } else taiKhoan();
  }
  $('#tVT').addEventListener('change', () => { $('#oGV').hidden = $('#tVT').value !== 'hocvien'; });
  $('#fThem').addEventListener('submit', async e => {
    e.preventDefault(); const out = $('#loiThem'); out.textContent = '';
    try {
      await A.goi('POST', 'api/qt/tai-khoan', { ho_ten: $('#tHo').value, ten_dang_nhap: $('#tTen').value, vai_tro: $('#tVT').value,
        mat_khau: $('#tMK').value, ghi_chu: $('#tGC').value, giao_vien_id: $('#tVT').value === 'hocvien' ? +$('#tGV').value || null : null });
      A.thongBao('Đã thêm tài khoản.', 'ok'); $('#fThem').reset(); $('#oGV').hidden = false; taiKhoan();
    } catch (er) { out.textContent = er.message; }
  });
  $$('[data-vt]').forEach(b => b.addEventListener('click', () => datLoc(b.dataset.vt)));
  $('#dsTK').addEventListener('click', async e => {
    const b = e.target.closest('[data-act],[data-luu]'); if (!b) return;
    const the = b.closest('[data-u]'), id = +the.dataset.u, u = dsTK.find(x => x.id === id), mo = the.querySelector('.tk-mo');
    const act = b.dataset.act;
    try {
      if (act === 'sua') {
        mo.innerHTML = `<div class="tk-luoi"><div><label class="tk-lab" for="sHo${id}">Họ và tên</label><input id="sHo${id}" value="${esc(u.ho_ten)}" maxlength="80"></div>
          <div><label class="tk-lab" for="sVT${id}">Vai trò (phân quyền)</label><select id="sVT${id}" ${u.id === toi.id ? 'disabled' : ''}>${Object.entries(VT).map(([k, v]) => `<option value="${k}"${k === u.vai_tro ? ' selected' : ''}>${v}</option>`).join('')}</select></div>
          <div class="tk-full"><label class="tk-lab" for="sGC${id}">Ghi chú</label><input id="sGC${id}" value="${esc(u.ghi_chu)}" maxlength="200"></div>
          <div class="tk-full"><button class="tk-nut xanh" data-luu="sua">Lưu</button></div></div>`;
        return;
      }
      if (b.dataset.luu === 'sua') {
        await A.goi('PUT', `api/qt/tai-khoan/${id}`, { ho_ten: $(`#sHo${id}`).value, vai_tro: $(`#sVT${id}`).value, ghi_chu: $(`#sGC${id}`).value });
        A.thongBao('Đã lưu.', 'ok'); return taiKhoan();
      }
      if (act === 'mk') {
        mo.innerHTML = `<div class="tk-luoi"><div><label class="tk-lab" for="mk${id}">Mật khẩu tạm mới</label><input id="mk${id}" type="text" autocomplete="off" placeholder="ít nhất 8 ký tự, có chữ và số"></div>
          <div><button class="tk-nut xanh" data-luu="mk">Đặt lại</button></div><p class="tk-mut tk-full">Báo mật khẩu tạm cho người dùng; họ sẽ phải đổi khi đăng nhập.</p></div>`;
        return;
      }
      if (b.dataset.luu === 'mk') {
        await A.goi('POST', `api/qt/tai-khoan/${id}/dat-lai-mat-khau`, { mat_khau_moi: $(`#mk${id}`).value });
        A.thongBao(`Đã đặt lại mật khẩu cho ${u.ten_dang_nhap}.`, 'ok'); return taiKhoan();
      }
      if (act === 'khoa') { await A.goi('POST', `api/qt/tai-khoan/${id}/khoa`, { khoa: !u.bi_khoa }); A.thongBao(u.bi_khoa ? 'Đã mở khóa.' : 'Đã khóa tài khoản.', 'ok'); return taiKhoan(); }
      if (act === 'duyet') {
        const sel = $(`#dGV${id}`), gv = sel ? +sel.value || null : null;
        await A.goi('POST', `api/qt/tai-khoan/${id}/duyet`, { giao_vien_id: gv });
        A.thongBao(`Đã duyệt ${u.ten_dang_nhap}${gv ? ', đã giao giáo viên phụ trách' : ''}. Học viên đăng nhập được ngay.`, 'ok'); return taiKhoan();
      }
      if (act === 'tuchoi') {
        if (b.dataset.xacNhan !== '1') { b.dataset.xacNhan = '1'; b.textContent = 'Bấm lần nữa để từ chối'; setTimeout(() => { b.dataset.xacNhan = ''; b.textContent = 'Từ chối'; }, 5000); return; }
        await A.goi('DELETE', `api/qt/tai-khoan/${id}`); A.thongBao(`Đã từ chối đăng ký ${u.ten_dang_nhap}.`, 'ok'); return taiKhoan();
      }
      if (act === 'xoa') {
        if (b.dataset.xacNhan !== '1') { b.dataset.xacNhan = '1'; b.textContent = 'Bấm lần nữa để xóa hẳn'; setTimeout(() => { b.dataset.xacNhan = ''; b.textContent = 'Xóa'; }, 5000); return; }
        await A.goi('DELETE', `api/qt/tai-khoan/${id}`); A.thongBao(`Đã xóa ${u.ten_dang_nhap}.`, 'ok'); return taiKhoan();
      }
    } catch (er) { A.thongBao(er.message, 'loi'); }
  });

  /* ---------- Phân công ---------- */
  let pc = [];
  async function phanCong() {
    try {
      dsTK = (await A.goi('GET', 'api/qt/tai-khoan')).tai_khoan; pc = (await A.goi('GET', 'api/qt/phan-cong')).phan_cong;
      const gv = dsTK.filter(u => u.vai_tro === 'giaovien'), cu = +$('#pcGV').value;
      $('#pcGV').innerHTML = gv.map(g => `<option value="${g.id}"${g.id === cu ? ' selected' : ''}>${esc(g.ho_ten)} (${esc(g.ten_dang_nhap)})</option>`).join('') || '<option value="">Chưa có giáo viên</option>';
      veChon();
    } catch (e) { loiHop($('#pcDS'), e); }
  }
  function veChon() {
    const g = +$('#pcGV').value, hv = dsTK.filter(u => u.vai_tro === 'hocvien');
    $('#pcDS').innerHTML = hv.map(h => `<label><input type="checkbox" value="${h.id}"${pc.some(x => x.giao_vien_id === g && x.hoc_vien_id === h.id) ? ' checked' : ''}> ${esc(h.ho_ten)} <span class="tk-mut">(${esc(h.ten_dang_nhap)})</span></label>`).join('') || '<p class="tk-trong">Chưa có học viên.</p>';
  }
  $('#pcGV').addEventListener('change', veChon);
  $('#pcLuu').addEventListener('click', async () => {
    try { await A.goi('PUT', 'api/qt/phan-cong', { giao_vien_id: +$('#pcGV').value, hoc_vien_ids: $$('#pcDS input:checked').map(i => +i.value) });
      A.thongBao('Đã lưu phân công.', 'ok'); phanCong(); } catch (e) { A.thongBao(e.message, 'loi'); }
  });

  /* ---------- Bài nộp ---------- */
  async function baiNop() {
    const el = $('#dsBai'); el.innerHTML = '<p class="tk-mut">Đang tải…</p>';
    try {
      const r = await A.goi('GET', 'api/qt/bai-nop' + (locBai ? '?trang_thai=' + locBai : ''));
      el.innerHTML = r.bai_nop.length ? r.bai_nop.map(b => A.theBaiNop(b, true).replace('</article>', `<div class="tk-hang"><button class="tk-nut nho do" data-xoa-bai="${b.id}">Xóa bài nộp</button></div></article>`)).join('') : '<p class="tk-trong">Không có bài nộp.</p>';
      if (locBai === 'cho-duyet') $('#demCho').textContent = r.bai_nop.length || '';
    } catch (e) { loiHop(el, e); }
  }
  $$('[data-loc]').forEach(b => b.addEventListener('click', () => { locBai = b.dataset.loc; $$('[data-loc]').forEach(x => x.classList.toggle('on', x === b)); baiNop(); }));
  A.ganDuyet($('#dsBai'), id => `api/qt/bai-nop/${id}/duyet`, baiNop);
  $('#dsBai').addEventListener('click', async e => {
    const b = e.target.closest('[data-xoa-bai]'); if (!b) return;
    if (b.dataset.xacNhan !== '1') { b.dataset.xacNhan = '1'; b.textContent = 'Bấm lần nữa để xóa'; return; }
    try { await A.goi('DELETE', `api/qt/bai-nop/${b.dataset.xoaBai}`); A.thongBao('Đã xóa bài nộp.', 'ok'); baiNop(); } catch (er) { A.thongBao(er.message, 'loi'); }
  });

  /* ---------- Kết quả học tập ---------- */
  async function ketQua() {
    const el = $('#ketQua');
    try {
      const r = await A.goi('GET', 'api/qt/ket-qua');
      const tt = (ds, k) => (ds.find(x => x.trang_thai === k) || {}).n || 0;
      el.innerHTML = r.hoc_vien.length ? `<table class="tk-bang"><thead><tr><th>Học viên</th><th>Học xong</th><th>Đang học</th><th>Tự kiểm tra</th><th>Gần nhất</th><th>Phát âm</th><th>Bài nộp (chờ/duyệt/làm lại)</th></tr></thead><tbody>${r.hoc_vien.map(h => {
        const t = h.tien_do, k = t.tu_kiem_tra[0];
        return `<tr><td data-l="Học viên"><b>${esc(h.ho_ten)}</b><br><span class="tk-mut">${esc(h.ten_dang_nhap)}</span></td><td data-l="Học xong">${t.da_hoc_xong.length}</td><td data-l="Đang học">${t.dang_hoc.length}</td><td data-l="Tự kiểm tra">${t.tu_kiem_tra.length}</td><td data-l="Gần nhất">${k ? esc(k.ten_bai) + ': ' + k.dung + '/' + k.tong : '–'}</td><td data-l="Phát âm">${t.phat_am ? t.phat_am.so_muc + ' mục, TB ' + t.phat_am.diem_tb + '/100' : '–'}</td><td data-l="Bài nộp">${tt(h.bai_nop, 'cho-duyet')} / ${tt(h.bai_nop, 'da-duyet')} / ${tt(h.bai_nop, 'lam-lai')}</td></tr>`;
      }).join('')}</tbody></table>` : '<p class="tk-trong">Chưa có học viên.</p>';
    } catch (e) { loiHop(el, e); }
  }

  /* ---------- Nội dung bài học ---------- */
  let ND = {};
  async function noiDung() {
    try { ND = {}; (await A.goi('GET', 'api/qt/noi-dung')).noi_dung.forEach(r => { ND[r.ma_bai] = r; }); veND(); } catch (e) { loiHop($('#dsND'), e); }
  }
  const khongDau = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
  function veND() {
    const q = khongDau($('#ndTim').value.trim()), chi = $('#ndChiSua').checked;
    const ds = LT.filter(x => (!chi || ND[x.ma_bai]) && (!q || khongDau(x.ma_bai + ' ' + x.ten_hien_thi).includes(q))).slice(0, 40);
    $('#dsND').innerHTML = ds.map(x => { const o = ND[x.ma_bai] || {};
      return `<article class="tk-bai" data-ma="${esc(x.ma_bai)}"><header><div><b>Bài ${x.so_bai}. ${esc(x.ten_hien_thi)}</b><div class="tk-mut">${esc(x.ma_bai)} · ${esc(x.mon)} · Kỳ ${x.ky}</div></div>${o.trang_thai === 'an' ? '<span class="tk-tt redo">Đang ẩn</span>' : /^TNXH-K3-/.test(x.ma_bai) && o.trang_thai !== 'duyet' ? '<span class="tk-tt wait">Chưa mở cho học viên</span>' : o.ten_hien_thi ? '<span class="tk-tt wait">Đã đổi tên</span>' : ''}</header>
        <div class="tk-luoi"><div><label class="tk-lab" for="nt-${esc(x.ma_bai)}">Tên hiển thị mới (để trống = giữ tên gốc)</label><input id="nt-${esc(x.ma_bai)}" maxlength="120" value="${esc(o.ten_hien_thi || '')}"></div>
        <div><label class="tk-lab" for="ns-${esc(x.ma_bai)}">Trạng thái</label><select id="ns-${esc(x.ma_bai)}"><option value="">Mặc định${/^TNXH-K3-/.test(x.ma_bai) ? ' (chưa mở cho học viên)' : ''}</option><option value="an"${o.trang_thai === 'an' ? ' selected' : ''}>Tạm ẩn với học viên</option>${/^TNXH-K3-/.test(x.ma_bai) ? `<option value="duyet"${o.trang_thai === 'duyet' ? ' selected' : ''}>Mở cho học viên</option>` : ''}</select></div>
        <div class="tk-full"><label class="tk-lab" for="ng-${esc(x.ma_bai)}">Ghi chú nội bộ</label><input id="ng-${esc(x.ma_bai)}" maxlength="300" value="${esc(o.ghi_chu || '')}"></div>
        <div class="tk-full"><button class="tk-nut xanh nho" data-luu-nd>Lưu</button></div></div></article>`; }).join('') || '<p class="tk-trong">Không tìm thấy bài.</p>';
  }
  $('#ndTim').addEventListener('input', veND); $('#ndChiSua').addEventListener('change', veND);
  $('#dsND').addEventListener('click', async e => {
    const b = e.target.closest('[data-luu-nd]'); if (!b) return; const ma = b.closest('[data-ma]').dataset.ma;
    try { await A.goi('PUT', `api/qt/noi-dung/${encodeURIComponent(ma)}`, { ten_hien_thi: document.getElementById('nt-' + ma).value, trang_thai: document.getElementById('ns-' + ma).value, ghi_chu: document.getElementById('ng-' + ma).value });
      A.thongBao('Đã lưu nội dung bài ' + ma + '.', 'ok'); noiDung(); } catch (er) { A.thongBao(er.message, 'loi'); }
  });

  /* ---------- Nhật ký ---------- */
  const HD = { 'nhap-anh-ngoai': 'Nhập ảnh từ công cụ ngoài (bản nháp)', 'ai-tao-anh': 'AI tạo ảnh học liệu (kết quả lô)', 'ai-tao-anh-bat-dau': 'Bắt đầu tạo ảnh bằng AI', 'ai-anh-cai-dat': 'Sửa cài đặt tạo ảnh', 'ai-duyet-anh': 'Duyệt ảnh AI vào học liệu', 'ai-tu-choi-anh': 'Từ chối ảnh AI', 'duyet-am-thanh': 'Kiểm duyệt âm thanh', 'xuat-bao-cao': 'Xuất báo cáo kết quả', 'sao-luu-tu-dong': 'Sao lưu tự động', 'sao-luu-tu-dong-loi': 'Sao lưu tự động bị lỗi', 'tao-du-lieu-mo-phong': 'Tạo dữ liệu mô phỏng', 'xoa-du-lieu-mo-phong': 'Xóa dữ liệu mô phỏng', 'dang-nhap': 'Đăng nhập', 'dang-nhap-sai': 'Đăng nhập sai', 'dang-nhap-bi-khoa': 'Tài khoản khóa thử đăng nhập', 'dang-xuat': 'Đăng xuất', 'doi-mat-khau': 'Đổi mật khẩu',
    'nop-bai': 'Nộp bài', 'rut-bai': 'Rút bài', 'duyet-bai': 'Duyệt bài', 'yeu-cau-lam-lai': 'Yêu cầu làm lại', 'tu-choi-truy-cap': 'Bị từ chối truy cập', 'tu-choi-xem-tep': 'Bị từ chối xem tệp',
    'them-tai-khoan': 'Thêm tài khoản', 'sua-tai-khoan': 'Sửa tài khoản', 'xoa-tai-khoan': 'Xóa tài khoản', 'khoa-tai-khoan': 'Khóa tài khoản', 'mo-khoa-tai-khoan': 'Mở khóa tài khoản',
    'dat-lai-mat-khau': 'Đặt lại mật khẩu', 'phan-quyen': 'Phân quyền', 'phan-cong': 'Phân công', 'xoa-bai-nop': 'Xóa bài nộp', 'sua-noi-dung': 'Sửa nội dung bài', 'sua-cai-dat': 'Sửa cài đặt', 'khoi-tao': 'Khởi tạo hệ thống',
    'dang-ky': 'Học viên tự đăng ký', 'dang-nhap-cho-duyet': 'Đăng nhập khi chưa được duyệt', 'duyet-dang-ky': 'Duyệt đăng ký', 'tu-choi-dang-ky': 'Từ chối đăng ký' };
  async function nhatKy() {
    const el = $('#nhatKy');
    try { const r = await A.goi('GET', 'api/qt/nhat-ky');
      el.innerHTML = `<table class="tk-bang"><thead><tr><th>Lúc</th><th>Người</th><th>Thao tác</th><th>Chi tiết</th></tr></thead><tbody>${r.nhat_ky.map(n => `<tr class="${/tu-choi|sai|bi-khoa/.test(n.hanh_dong) ? 'tk-dong-canh' : ''}"><td data-l="Lúc">${esc(A.ngay(n.luc))}</td><td data-l="Người">${esc(n.ten_dang_nhap || '–')}</td><td data-l="Thao tác">${esc(HD[n.hanh_dong] || n.hanh_dong)}</td><td data-l="Chi tiết">${esc(n.chi_tiet)}</td></tr>`).join('')}</tbody></table>`;
    } catch (e) { loiHop(el, e); }
  }

  /* ---------- Cài đặt ---------- */
  async function caiDat() {
    try { const c = (await A.goi('GET', 'api/qt/cai-dat')).cai_dat;
      $('#cdTen').value = c.ten_don_vi; $('#cdNop').checked = c.cho_phep_nop_bai === '1'; $('#cdDK').checked = c.cho_phep_dang_ky === '1'; $('#cdHV').value = c.gio_phien_hoc_vien;
      $('#cdCB').value = c.gio_phien_can_bo; $('#cdAm').value = c.dung_luong_ghi_am_mb; $('#cdAnh').value = c.dung_luong_anh_mb;
    } catch (e) { A.thongBao(e.message, 'loi'); }
  }
  $('#fCD').addEventListener('submit', async e => {
    e.preventDefault();
    try { await A.goi('PUT', 'api/qt/cai-dat', { ten_don_vi: $('#cdTen').value, cho_phep_nop_bai: $('#cdNop').checked, cho_phep_dang_ky: $('#cdDK').checked, gio_phien_hoc_vien: $('#cdHV').value,
      gio_phien_can_bo: $('#cdCB').value, dung_luong_ghi_am_mb: $('#cdAm').value, dung_luong_anh_mb: $('#cdAnh').value });
      A.thongBao('Đã lưu cài đặt.', 'ok'); caiDat(); } catch (er) { A.thongBao(er.message, 'loi'); }
  });

  /* ---------- điều hướng ---------- */
  let soan = null;
  const soanBai = () => { if (!soan) soan = window.BLS_SOAN_BAI.mo($('#soanBai'), 'admin'); else soan.taiLai(); };
  /* bản -13: tự soạn từ PDF; bấm "Mở bản nháp" thì chuyển sang mục Soạn và đăng bài, mở thẳng biểu mẫu sửa */
  let soanAI = null;
  const tuSoan = () => { if (!soanAI) soanAI = window.BLS_SOAN_AI.mo($('#soanAI'), id => { history.replaceState(null, '', '#soan-bai'); moTab('soan-bai'); soan.moSua(id); }); else soanAI.taiLai(); };
  let hlAnh = null, hlAm = null;
  const anhHL = () => { if (!hlAnh) hlAnh = window.BLS_HOC_LIEU_QT.moAnh($('#anhHL')); else hlAnh.taiLai(); };
  const amThanh = () => { if (!hlAm) hlAm = window.BLS_HOC_LIEU_QT.moAm($('#amThanh')); else hlAm.taiLai(); };
  const TAI = { 'anh-hl': anhHL, 'am-thanh': amThanh, 'soan-ai': tuSoan, 'soan-bai': soanBai, 'tong-quan': tongQuan, 'tai-khoan': taiKhoan, 'phan-cong': phanCong, 'bai-nop': baiNop, 'ket-qua': ketQua, 'noi-dung': noiDung, 'nhat-ky': nhatKy, 'cai-dat': caiDat };
  function moTab(t) {
    if (!TAI[t]) t = 'tong-quan';
    $$('[data-tab]').forEach(x => x.classList.toggle('on', x.dataset.tab === t));
    $$('[data-khung]').forEach(s => { s.hidden = s.dataset.khung !== t; });
    TAI[t]();
  }
  $$('[data-tab]').forEach(b => b.addEventListener('click', () => { history.replaceState(null, '', '#' + b.dataset.tab); moTab(b.dataset.tab); }));
  $('#nutDX').addEventListener('click', () => A.dangXuat());

  A.goi('GET', 'api/toi').then(r => {
    toi = r.nguoi_dung; $('#tenToi').textContent = `${toi.ho_ten} · ${toi.ten_vai_tro}`;
    if (toi.phai_doi_mk) { $('#bannerMk').hidden = false; $('#bannerMk').innerHTML = 'Bạn đang dùng mật khẩu thử nghiệm. <a href="dang-nhap.html?doi-mat-khau=1">Đổi mật khẩu ngay</a>'; }
    moTab(location.hash.slice(1));
  }).catch(e => A.thongBao(e.message, 'loi'));
})();
