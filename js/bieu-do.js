/* Bản 27 – biểu đồ tiến độ (SVG thuần, không thư viện, nhẹ cho máy yếu). Số liệu lấy thẳng từ máy chủ:
   Admin: api/qt/bieu-do (toàn hệ thống); Giáo viên: api/gv/bieu-do (chỉ học viên được phân công). Không có số liệu giả. */
(function () {
  'use strict';
  const A = window.BLS_API, esc = A.esc;
  const ngayVN = d => d.slice(8, 10) + '/' + d.slice(5, 7);
  /* biểu đồ cột: mỗi cột có số ghi ngay trên đầu (không phải đoán theo trục), có bảng số liệu ẩn cho trình đọc màn hình */
  function cot(ds, nhan, gt, mau, tieuDe) {
    const max = Math.max(1, ...ds.map(gt)), W = 640, H = 200, L = 8, B = 34, T = 22, w = (W - L * 2) / ds.length;
    const bars = ds.map((x, i) => {
      const v = gt(x), h = Math.round((H - B - T) * v / max), X = L + i * w, Y = H - B - h;
      return `<g><rect x="${X + w * 0.15}" y="${Y}" width="${w * 0.7}" height="${Math.max(h, v ? 2 : 0)}" rx="3" fill="${mau}"><title>${esc(nhan(x))}: ${v}</title></rect>
        <text x="${X + w / 2}" y="${Y - 5}" text-anchor="middle" font-size="13" font-weight="700" fill="#1f2a22">${v || ''}</text>
        <text x="${X + w / 2}" y="${H - B + 16}" text-anchor="middle" font-size="11" fill="#5b665e">${esc(nhan(x))}</text></g>`;
    }).join('');
    return `<figure class="bd-hinh"><figcaption>${esc(tieuDe)}</figcaption>
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(tieuDe)}" preserveAspectRatio="xMidYMid meet"><line x1="${L}" x2="${W - L}" y1="${H - B}" y2="${H - B}" stroke="#c9d2cb"/>${bars}</svg>
      <table class="bd-an"><caption>${esc(tieuDe)}</caption><tbody>${ds.map(x => `<tr><th>${esc(nhan(x))}</th><td>${gt(x)}</td></tr>`).join('')}</tbody></table></figure>`;
  }
  async function ve(el, url) {
    el.innerHTML = '<p class="tk-mut">Đang tải biểu đồ…</p>';
    try {
      const d = await A.goi('GET', url);
      const tongHoc = d.ngay.reduce((s, x) => s + x.hoc_xong, 0), tongNop = d.ngay.reduce((s, x) => s + x.bai_nop, 0);
      el.innerHTML = `<h2>Biểu đồ tiến độ (14 ngày gần nhất)</h2>
        ${d.co_mo_phong ? `<p class="tk-canh-bao">Số liệu có tính <b>${d.co_mo_phong}</b> tài khoản DỮ LIỆU MÔ PHỎNG (tên bắt đầu bằng "mophong-"), không phải kết quả học viên thật.</p>` : ''}
        <p class="tk-mut">Số liệu thật trên máy chủ. Ngày là ngày máy chủ <b>nhận được</b> kết quả (học ngoại tuyến thì tính vào ngày máy có mạng gửi lên). Tổng ${d.tong_hoc_vien} học viên.</p>
        ${tongHoc || tongNop ? cot(d.ngay, x => ngayVN(x.ngay), x => x.hoc_xong, '#2f7d4f', `Lượt học xong bài mỗi ngày (tổng ${tongHoc})`) +
          cot(d.ngay, x => ngayVN(x.ngay), x => x.bai_nop, '#c26b1a', `Bài nộp mỗi ngày (tổng ${tongNop})`) : '<p class="tk-trong">14 ngày qua chưa có lượt học xong bài hay bài nộp nào.</p>'}
        ${cot(d.hoc_van_10, x => 'B' + x.ma_bai.slice(-2), x => x.so_hoc_vien, '#2a6f97', `Số học viên đã học xong từng bài Học vần (B01–B10), trên ${d.tong_hoc_vien} học viên`)}`;
    } catch (e) { el.innerHTML = `<p class="tk-loi">${esc(e.message)}</p>`; }
  }
  window.BLS_BIEU_DO = { ve };
})();
