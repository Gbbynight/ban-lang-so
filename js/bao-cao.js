/* Bản Làng Số, bản 26 – trang báo cáo kết quả học tập in được (bao-cao.html).
   Admin: toàn bộ học viên (api/qt/…). Giáo viên: chỉ học viên được phân công (api/gv/hoc-vien). Máy chủ kiểm tra quyền.
   Số liệu lấy thẳng từ CSDL đang chạy. Tài khoản "mophong-…" được ghi rõ MÔ PHỎNG và tách khỏi dòng tổng số học viên thật. */
(function () {
  'use strict';
  const A = window.BLS_API, esc = A.esc, $ = s => document.querySelector(s);
  const laMP = h => /^mophong-/.test(h.ten_dang_nhap || '');
  const dem = (ds, tt) => { const x = (ds || []).find(r => r.trang_thai === tt); return x ? x.n : 0; };

  async function taiDuLieu(toi) {
    if (toi.vai_tro === 'admin') {
      const [kq, tk] = await Promise.all([A.goi('GET', 'api/qt/ket-qua'), A.goi('GET', 'api/qt/tai-khoan')]);
      const map = {}; tk.tai_khoan.forEach(u => { map[u.id] = u; });
      return kq.hoc_vien.filter(h => !(map[h.id] || {}).cho_duyet).map(h => ({ ho_ten: h.ho_ten, ten_dang_nhap: h.ten_dang_nhap, gv: (map[h.id] || {}).giao_vien || '', t: h.tien_do,
        cho: dem(h.bai_nop, 'cho-duyet'), duyet: dem(h.bai_nop, 'da-duyet'), lai: dem(h.bai_nop, 'lam-lai'), dn: h.dang_nhap_cuoi }));
    }
    const r = await A.goi('GET', 'api/gv/hoc-vien');
    return r.hoc_vien.map(h => ({ ho_ten: h.ho_ten, ten_dang_nhap: h.ten_dang_nhap, gv: toi.ho_ten, t: h.tien_do, cho: h.cho_duyet, tong_nop: h.tong_bai_nop, dn: h.dang_nhap_cuoi }));
  }

  async function ve() {
    const el = $('#bcGiay');
    try {
      const me = await A.goi('GET', 'api/toi'), toi = me.nguoi_dung;
      $('#bcVe').href = toi.trang_chu.replace(/^\//, '');
      const ds = await taiDuLieu(toi), laAdmin = toi.vai_tro === 'admin';
      const mp = ds.filter(laMP).length, that = ds.length - mp, nay = new Date();
      const tong = ds.reduce((a, h) => a + h.t.da_hoc_xong.length, 0);
      const dong = ds.map((h, i) => {
        const t = h.t, dung = t.tu_kiem_tra.reduce((a, k) => a + (+k.dung || 0), 0), n = t.tu_kiem_tra.reduce((a, k) => a + (+k.tong || 0), 0);
        return `<tr${laMP(h) ? ' class="mp"' : ''}><td>${i + 1}</td><td class="trai">${esc(h.ho_ten)}${laMP(h) ? ' <b>[MÔ PHỎNG]</b>' : ''}</td><td class="trai">${esc(h.ten_dang_nhap)}</td>
          ${laAdmin ? `<td class="trai">${esc(h.gv || 'chưa phân công')}</td>` : ''}
          <td>${t.da_hoc_xong.length}</td><td>${t.dang_hoc.length}</td><td>${t.tu_kiem_tra.length}</td><td>${n ? String(Math.round(1000 * dung / n) / 10).replace('.', ',') + '%' : '–'}</td>
          <td>${t.phat_am ? t.phat_am.diem_tb + '/100 (' + t.phat_am.so_muc + ' mục)' : '–'}</td>
          ${laAdmin ? `<td>${h.cho}</td><td>${h.duyet}</td><td>${h.lai}</td>` : `<td>${h.cho}</td><td>${h.tong_nop}</td>`}
          <td>${h.dn ? esc(A.ngay(h.dn, true)) : 'chưa'}</td></tr>`;
      }).join('');
      el.innerHTML = `
        <div class="bc-dau"><div><b>${esc(me.ten_don_vi || 'Bản Làng Số')}</b>Ứng dụng Bản Làng Số – Học chữ mỗi ngày</div>
          <div>Ngày lập: ${esc(nay.toLocaleDateString('vi-VN'))}, ${esc(nay.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }))}</div></div>
        <h1>Báo cáo kết quả học tập</h1>
        <p class="bc-phu">${laAdmin ? 'Phạm vi: toàn bộ học viên trong hệ thống' : 'Phạm vi: học viên được phân công cho giáo viên ' + esc(toi.ho_ten)}</p>
        ${mp ? `<p class="bc-mp">LƯU Ý: báo cáo này có ${mp} học viên là DỮ LIỆU MÔ PHỎNG (dùng để trình diễn, không phải người thật). Các dòng mô phỏng được tô nền vàng và ghi [MÔ PHỎNG].</p>` : ''}
        <div class="bc-tom"><span>Số học viên thật: <b>${that}</b></span>${mp ? `<span>Số học viên mô phỏng: <b>${mp}</b></span>` : ''}<span>Tổng lượt học xong bài${mp ? ' (gồm cả mô phỏng)' : ''}: <b>${tong}</b></span></div>
        ${ds.length ? `<div class="bc-cuon"><table class="bc-bang"><thead><tr><th>TT</th><th>Họ và tên</th><th>Tên đăng nhập</th>${laAdmin ? '<th>Giáo viên phụ trách</th>' : ''}
          <th>Bài đã học xong</th><th>Bài đang học</th><th>Lần tự kiểm tra</th><th>Tỉ lệ câu đúng</th><th>Luyện phát âm (điểm TB)</th>
          ${laAdmin ? '<th>Bài nộp chờ duyệt</th><th>Bài nộp đã duyệt</th><th>Bài nộp phải làm lại</th>' : '<th>Bài nộp chờ duyệt</th><th>Tổng bài đã nộp</th>'}
          <th>Đăng nhập gần nhất</th></tr></thead><tbody>${dong}</tbody></table></div>` : '<p class="tk-trong">Chưa có học viên nào trong phạm vi báo cáo.</p>'}
        <p class="bc-ghi">Ghi chú: số liệu lấy trực tiếp từ hệ thống tại thời điểm lập báo cáo. "Lần tự kiểm tra" tính tối đa 30 lần gần nhất của mỗi học viên. Điểm luyện phát âm do máy chấm, chỉ để tham khảo. Học liệu đang ở mức dùng thử, chờ giáo viên duyệt.</p>
        <div class="bc-ky"><div><b>Người lập báo cáo</b><i></i>${esc(toi.ho_ten)}</div><div><b>Xác nhận của đơn vị</b><i></i>&nbsp;</div></div>`;
    } catch (e) { el.innerHTML = `<p class="tk-loi">${esc(e.message)}</p>`; }
  }
  $('#bcIn').addEventListener('click', () => window.print());
  ve();
})();
