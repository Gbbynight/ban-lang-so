/* Bản Làng Số V8 – trang giáo viên: xem, nghe, nhận xét, duyệt bài của học viên được phân công.
   Máy chủ chỉ trả bài của học viên được phân công; giáo viên gọi API quản trị sẽ bị từ chối (403). */
(function () {
  'use strict';
  const A = window.BLS_API, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], esc = A.esc;
  let loc = 'cho-duyet', soan = null, amGV = null;

  async function taiBai() {
    const ds = $('#dsBai'); ds.innerHTML = '<p class="tk-mut">Đang tải…</p>';
    try {
      const r = await A.goi('GET', 'api/gv/bai-nop' + (loc ? '?trang_thai=' + loc : ''));
      ds.innerHTML = r.bai_nop.length ? r.bai_nop.map(b => A.theBaiNop(b, true)).join('')
        : `<p class="tk-trong">${loc === 'cho-duyet' ? 'Không có bài nào đang chờ duyệt.' : 'Chưa có bài nào.'}</p>`;
      if (loc === 'cho-duyet') $('#demCho').textContent = r.bai_nop.length || '';
    } catch (e) { ds.innerHTML = `<p class="tk-loi">${esc(e.message)}</p>`; }
  }
  async function demCho() { try { const r = await A.goi('GET', 'api/gv/bai-nop?trang_thai=cho-duyet'); $('#demCho').textContent = r.bai_nop.length || ''; } catch (e) { /* bỏ qua */ } }

  async function taiHV() {
    const ds = $('#dsHV'); ds.innerHTML = '<p class="tk-mut">Đang tải…</p>';
    try {
      const r = await A.goi('GET', 'api/gv/hoc-vien');
      ds.innerHTML = r.hoc_vien.length ? r.hoc_vien.map(h => {
        const t = h.tien_do, kt = t.tu_kiem_tra[0];
        return `<article class="tk-bai"><header><div><b>${esc(h.ho_ten)}</b> <span class="tk-mut">(${esc(h.ten_dang_nhap)})</span></div>${h.bi_khoa ? '<span class="tk-tt redo">Đang bị khóa</span>' : ''}</header>
          <ul class="tk-so"><li><b>${t.da_hoc_xong.length}</b> bài đã học xong</li><li><b>${t.dang_hoc.length}</b> bài đang học</li><li><b>${t.tu_kiem_tra.length}</b> lần tự kiểm tra</li><li><b>${h.cho_duyet}</b>/${h.tong_bai_nop} bài nộp chờ duyệt</li></ul>
          ${t.phat_am ? `<p class="tk-mut">Luyện phát âm: ${t.phat_am.so_muc} mục, điểm cao nhất trung bình ${t.phat_am.diem_tb}/100, ${t.phat_am.dat_85} mục đạt từ 85 điểm</p>` : ''}
          ${kt ? `<p class="tk-mut">Tự kiểm tra gần nhất: ${esc(kt.ten_bai)} – đúng ${kt.dung}/${kt.tong}</p>` : ''}
          ${t.da_hoc_xong.length ? `<details><summary>Các bài đã học xong</summary><ul>${t.da_hoc_xong.map(x => `<li>${esc(x.ten_bai)} <span class="tk-mut">(${esc(x.ngay || '')})</span></li>`).join('')}</ul></details>` : ''}
          <p class="tk-mut">Đăng nhập gần nhất: ${h.dang_nhap_cuoi ? esc(A.ngay(h.dang_nhap_cuoi)) : 'chưa đăng nhập'}</p></article>`;
      }).join('') : '<p class="tk-trong">Bạn chưa được phân công học viên nào. Hãy liên hệ quản trị viên.</p>';
    } catch (e) { ds.innerHTML = `<p class="tk-loi">${esc(e.message)}</p>`; }
  }

  $$('[data-tab]').forEach(b => b.addEventListener('click', () => {
    $$('[data-tab]').forEach(x => x.classList.toggle('on', x === b));
    ['bai', 'hv', 'soan', 'am'].forEach(t => { $('#tab-' + t).hidden = b.dataset.tab !== t; });
    if (b.dataset.tab === 'hv') { taiHV(); window.BLS_BIEU_DO.ve($('#bieuDoGV'), 'api/gv/bieu-do'); } else if (b.dataset.tab === 'am') { if (!amGV) amGV = window.BLS_HOC_LIEU_QT.moAm($('#amGV'), 'api/gv/am-thanh'); else amGV.taiLai(); } else if (b.dataset.tab === 'soan') { if (!soan) soan = window.BLS_SOAN_BAI.mo($('#soanBai'), 'giaovien'); else soan.taiLai(); } else taiBai();
  }));
  $$('[data-loc]').forEach(b => b.addEventListener('click', () => { loc = b.dataset.loc; $$('[data-loc]').forEach(x => x.classList.toggle('on', x === b)); taiBai(); }));
  A.ganDuyet($('#dsBai'), id => `api/gv/bai-nop/${id}/duyet`, () => { taiBai(); demCho(); });
  $('#nutDX').addEventListener('click', () => A.dangXuat());

  A.goi('GET', 'api/toi').then(r => {
    $('#tenToi').textContent = `${r.nguoi_dung.ho_ten} · ${r.nguoi_dung.ten_vai_tro}`;
    $('#bannerMk').hidden = !r.nguoi_dung.phai_doi_mk;
  }).catch(() => {});
  taiBai();
})();
