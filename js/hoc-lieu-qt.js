/* Bản 27 – trang Quản trị: "Ảnh học liệu" (kiểm tra ảnh thiếu, tạo bằng AI Gemini, xem trước, duyệt / từ chối)
   và "Âm thanh" (kiểm tra tệp, nghe thử, đánh dấu Đã nghe duyệt / Cần thu lại). Mọi quyền và giới hạn do máy chủ kiểm tra (may-chu/anh-ai.js).
   Ảnh AI chỉ là BẢN NHÁP cho tới khi Admin bấm Duyệt; khi Duyệt, trình duyệt thu nhỏ đúng kích thước và nén WebP rồi mới gửi. */
(function () {
  'use strict';
  const A = window.BLS_API, esc = A.esc;
  const TT = { 'co-tep': ['Đã có ảnh', 'ok'], 'ai-da-duyet': ['Ảnh AI đã duyệt', 'ok'], 'co-nhap': ['Có ảnh AI chờ duyệt', 'wait'], thieu: ['Còn thiếu', 'redo'], svg: ['Vẽ bằng SVG', 'ok'] };
  const usd = v => (Math.round(v * 1000) / 1000).toString().replace('.', ',') + ' USD';

  /* thu nhỏ (cắt giữa cho vừa khung) và nén WebP ≤ 120 KB */
  async function nenWebP(blob, r, c) {
    const bm = await createImageBitmap(blob);
    const cv = document.createElement('canvas'); cv.width = r; cv.height = c;
    const k = Math.max(r / bm.width, c / bm.height), w = bm.width * k, h = bm.height * k;
    const g = cv.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(bm, (r - w) / 2, (c - h) / 2, w, h);
    let q = 0.85, out = null;
    for (; q >= 0.45; q -= 0.1) { out = await new Promise(ok => cv.toBlob(ok, 'image/webp', q)); if (!out || out.type !== 'image/webp') throw new Error('Trình duyệt này không nén được ảnh WebP. Hãy duyệt ảnh bằng Chrome, Edge hoặc Cốc Cốc trên máy tính.'); if (out.size <= 120 * 1024) break; }
    return out;
  }

  function moAnh(goc) {
    let d = null, loc = 'thieu', locBai = '', hoi = null, xn = null;
    const $ = s => goc.querySelector(s);
    goc.addEventListener('click', bam);
    async function tai() {
      try { d = await A.goi('GET', 'api/qt/anh'); } catch (e) { goc.innerHTML = `<p class="tk-loi">${esc(e.message)}</p>`; return; }
      ve(); if (d.viec && !d.viec.xong) theoDoi();
    }
    function ve() {
      const t = d.tong, cdt = d.cai_dat;
      const bais = [...new Set(d.anh.flatMap(a => a.bai))].sort();
      const ds = d.anh.filter(a => (loc === 'tat-ca' || (loc === 'thieu' ? ['thieu', 'co-nhap'].includes(a.trang_thai) : loc === 'co-nhap' ? a.trang_thai === 'co-nhap' : ['co-tep', 'ai-da-duyet'].includes(a.trang_thai)))
        && (!locBai || a.bai.includes(locBai)));
      goc.innerHTML = `
        <p class="tk-mut">Danh mục lấy từ mã nguồn học liệu: <b>${t.tat_ca}</b> ảnh, đã có <b>${t.co_tep}</b>, ảnh AI đã duyệt <b>${t.ai_da_duyet}</b>, chờ duyệt <b>${t.co_nhap}</b>, còn thiếu <b>${t.thieu}</b>.
          Ảnh đã có tệp <b>không bao giờ bị ghi đè</b>. Ảnh AI chỉ hiện cho học viên sau khi Admin bấm <b>Duyệt</b>. Mẫu chữ, ô li, nét viết, hình học, phép tính không tạo bằng AI.</p>
        <div class="tk-the">
          <h2>Cài đặt tạo ảnh và giới hạn chi phí</h2>
          ${d.co_khoa ? '' : '<p class="tk-canh-bao">Chưa có khóa Gemini. Nhập khóa ở mục <b>Tự soạn từ PDF</b> (dùng chung một khóa). Vẫn tải được danh mục ảnh thiếu kèm lời nhắc để tạo bằng Google Flow hoặc ChatGPT.</p>'}
          <div class="tk-luoi">
            <div><label class="tk-lab" for="ahMH">Mô hình tạo ảnh</label><input id="ahMH" value="${esc(cdt.mo_hinh)}" placeholder="bấm Kiểm tra để tự chọn" maxlength="80"></div>
            <div><label class="tk-lab" for="ahGia">Giá ước tính mỗi ảnh (USD)</label><input id="ahGia" type="number" step="0.001" min="0" max="5" value="${cdt.gia_usd}"></div>
            <div><label class="tk-lab" for="ahGH">Tối đa số ảnh mỗi ngày</label><input id="ahGH" type="number" min="1" max="500" value="${cdt.gioi_han_ngay}"></div>
          </div>
          <p class="tk-mut tk-nho">Hôm nay đã tạo ${d.da_tao_hom_nay}/${cdt.gioi_han_ngay} ảnh. Giá do Google quy định và có thể thay đổi; hãy đối chiếu bảng giá Gemini API. Google thường chỉ cho tạo ảnh khi dự án đã bật thanh toán.</p>
          <div class="tk-hang"><button class="tk-nut nho" data-ah="kiem-tra"${d.co_khoa ? '' : ' disabled'}>Kiểm tra mô hình tạo ảnh</button><button class="tk-nut nho" data-ah="luu-cd">Lưu cài đặt</button>
            <a class="tk-nut nho" href="api/qt/anh/danh-muc.csv" download>⬇ Danh mục ảnh thiếu và lời nhắc (Excel)</a></div>
          <div data-ah="kq-kt"></div>
        </div>
        <div class="tk-the" data-ah="viec"></div>
        <div class="tk-the">
          <h2>Nhập ảnh tạo ở ChatGPT, Google Flow, Gemini</h2>
          <p class="tk-mut">Chọn nhiều ảnh cùng lúc. Ứng dụng tự nhận ảnh theo tên tệp (ví dụ <code>cay-co.png</code> → ảnh <i>cay-co</i>), bạn sửa được trước khi lưu.
            Ảnh được thu nhỏ đúng kích thước, nén WebP, lưu thành <b>bản nháp chờ duyệt</b>; ảnh đã có không bị ghi đè.</p>
          <div class="tk-hang"><label class="tk-nut nho">📂 Chọn ảnh<input type="file" accept="image/*" multiple data-ah="tep-ngoai" hidden></label>
            <select data-ah="nguon" aria-label="Công cụ đã tạo ảnh"><option>ChatGPT</option><option>Google Flow</option><option>Gemini</option><option>Khác</option></select></div>
          <div data-ah="ds-ngoai"></div>
        </div>
        <div class="tk-hang tk-loc">${[['thieu', 'Còn thiếu'], ['co-nhap', 'Chờ duyệt'], ['da-co', 'Đã có'], ['tat-ca', 'Tất cả']].map(([k, n]) => `<button data-loc-anh="${k}" class="${k === loc ? 'on' : ''}">${n}</button>`).join('')}
          <select data-ah="loc-bai" aria-label="Lọc theo bài"><option value="">Mọi bài</option>${bais.map(b => `<option value="${esc(b)}"${b === locBai ? ' selected' : ''}>${esc(b)}</option>`).join('')}</select></div>
        <div class="tk-the">
          <label class="tk-lab" for="ahThem">Yêu cầu thêm cho AI (không bắt buộc, áp dụng cho lần tạo này)</label><input id="ahThem" maxlength="400" placeholder="Ví dụ: người phụ nữ Nùng mặc áo chàm, nền nhà sàn">
          <div class="tk-hang"><button class="tk-nut nho" data-ah="chon-het">Chọn mọi ảnh thiếu đang hiện</button><button class="tk-nut xanh" data-ah="tao-chon"${d.co_khoa ? '' : ' disabled'}>Tạo ảnh đã chọn</button></div>
          <div data-ah="xac-nhan"></div>
        </div>
        <div class="tk-ds">${ds.map(theAnh).join('') || '<p class="tk-trong">Không có ảnh nào trong mục này.</p>'}</div>`;
      veViec();
    }
    function theAnh(a) {
      const [tn, tl] = TT[a.trang_thai] || [a.trang_thai, ''], canTao = ['thieu', 'co-nhap'].includes(a.trang_thai);
      return `<article class="tk-bai ah-the" data-khoa="${esc(a.khoa)}">
        <header><div>${canTao ? `<label><input type="checkbox" data-chon="${esc(a.khoa)}"> ` : ''}<b>${esc(a.mo_ta || a.khoa)}</b>${canTao ? '</label>' : ''}
          <div class="tk-mut tk-nho">${esc(a.duong)} · ${esc(a.yeu_cau)} · ${a.bai.map(esc).join(', ')}</div></div><span class="tk-tt ${tl}">${tn}</span></header>
        ${['co-tep', 'ai-da-duyet'].includes(a.trang_thai) ? `<img class="ah-anh" src="${esc(a.duong)}" alt="${esc(a.mo_ta)}" loading="lazy">` : ''}
        ${a.nhap.map(n => `<figure class="ah-nhap"><img class="ah-anh" src="api/qt/anh/nhap/${n.id}" alt="Ảnh AI nháp: ${esc(a.mo_ta)}" loading="lazy">
          <figcaption class="tk-mut tk-nho">Bản nháp #${n.id} · ${esc(n.mo_hinh || '')} · ${esc(A.ngay(n.tao_luc))}</figcaption>
          <div class="tk-hang"><button class="tk-nut xanh nho" data-duyet="${n.id}" data-r="${a.kt.r}" data-c="${a.kt.c}">✓ Duyệt, đưa vào bài</button>
          <button class="tk-nut do nho" data-tu-choi="${n.id}">Từ chối</button></div></figure>`).join('')}
        ${a.lan_cuoi && a.lan_cuoi.trang_thai === 'loi' ? `<p class="tk-loi tk-nho">Lần tạo gần nhất lỗi: ${esc(a.lan_cuoi.loi)}</p>` : ''}
        ${canTao ? `<details><summary>Lời nhắc tạo ảnh</summary><p class="tk-nho">${esc(a.prompt)}</p></details>
          <div class="tk-hang"><button class="tk-nut nho" data-tao="${esc(a.khoa)}"${d.co_khoa ? '' : ' disabled'}>${a.nhap.length ? '↻ Tạo lại' : '✨ Tạo ảnh này'}</button></div>` : ''}
      </article>`;
    }
    function veViec() {
      const el = $('[data-ah="viec"]'), v = d.viec; if (!el) return;
      if (!v) { el.hidden = true; return; }
      el.hidden = false;
      const xong = v.thanh_cong + v.that_bai + v.bo_qua, pt = v.tong ? Math.round(xong / v.tong * 100) : 0;
      el.innerHTML = `<h2>${v.xong ? 'Lô tạo ảnh gần nhất' : 'Đang tạo ảnh…'}</h2>
        <div class="ah-thanh" role="progressbar" aria-valuenow="${pt}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pt}%"></i></div>
        <p>${xong}/${v.tong} ảnh · <b>${v.thanh_cong}</b> thành công · <b>${v.that_bai}</b> lỗi · ${v.bo_qua} bỏ qua · chi phí ước tính ${usd(v.chi_phi_uoc_tinh)} (mô hình ${esc(v.mo_hinh)})</p>
        ${v.dang ? `<p class="tk-mut">Đang tạo: ${esc(v.dang)}</p>` : ''}${v.ly_do_dung ? `<p class="tk-canh-bao">Đã dừng: ${esc(v.ly_do_dung)}</p>` : ''}
        ${v.ket_qua.filter(x => !x.ok).length ? `<details><summary>Ảnh chưa tạo được</summary><ul>${v.ket_qua.filter(x => !x.ok).map(x => `<li>${esc(x.khoa)}: ${esc(x.loi)}</li>`).join('')}</ul></details>` : ''}
        ${v.xong ? '' : '<div class="tk-hang"><button class="tk-nut do nho" data-ah="dung">Dừng</button></div>'}`;
    }
    function theoDoi() {
      clearTimeout(hoi);
      hoi = setTimeout(async () => {
        try { const r = await A.goi('GET', 'api/qt/anh/viec'); d.viec = r.viec; veViec(); if (r.viec && !r.viec.xong) theoDoi(); else tai(); } catch (e) { theoDoi(); }
      }, 2000);
    }
    async function tao(ds, daXN) {
      const el = $('[data-ah="xac-nhan"]');
      try {
        const r = await A.goi('POST', 'api/qt/anh/tao', { khoa: ds, yeu_cau_them: $('#ahThem').value, xac_nhan_chi_phi: !!daXN });
        if (r.can_xac_nhan) {
          xn = ds;
          el.innerHTML = `<p class="tk-canh-bao">Sẽ tạo <b>${r.so_anh}</b> ảnh bằng ${esc(r.mo_hinh)}, chi phí ước tính <b>${usd(r.chi_phi_uoc_tinh)}</b> (hôm nay còn ${r.con_lai_hom_nay} lượt). Ảnh tạo ra là bản nháp, chưa hiện cho học viên.
            <span class="tk-hang"><button class="tk-nut xanh nho" data-ah="dong-y">Đồng ý tạo</button><button class="tk-nut nho" data-ah="huy">Hủy</button></span></p>`;
          el.scrollIntoView({ block: 'center' }); return;
        }
        el.innerHTML = ''; d.viec = r.viec; veViec(); theoDoi();
      } catch (e) { el.innerHTML = `<p class="tk-loi">${esc(e.message)}</p>`; el.scrollIntoView({ block: 'center' }); }
    }
    async function bam(e) {
      const b = e.target.closest('button,[data-loc-anh]'); if (!b) return;
      const ah = b.dataset.ah;
      try {
        if (b.dataset.locAnh) { loc = b.dataset.locAnh; ve(); return; }
        if (ah === 'kiem-tra') { b.disabled = true; const r = await A.goi('POST', 'api/qt/anh/kiem-tra', {});
          $('[data-ah="kq-kt"]').innerHTML = `<p class="${r.ok ? 'tk-mut' : 'tk-canh-bao'}">${esc(r.thong_bao)}${r.ok ? `<br>Mô hình dùng được: ${r.mo_hinh.map(esc).join(', ')}. Đã chọn: <b>${esc(r.chon)}</b>.` : ''}</p>`;
          if (r.ok) $('#ahMH').value = r.chon; b.disabled = false; return; }
        if (ah === 'luu-cd') { await A.goi('PUT', 'api/qt/anh/cai-dat', { mo_hinh: $('#ahMH').value.trim(), gia_usd: +$('#ahGia').value, gioi_han_ngay: +$('#ahGH').value }); A.thongBao('Đã lưu cài đặt tạo ảnh.', 'ok'); tai(); return; }
        if (ah === 'chon-het') { goc.querySelectorAll('[data-chon]').forEach(c => { c.checked = true; }); return; }
        if (ah === 'tao-chon') { const ds = [...goc.querySelectorAll('[data-chon]:checked')].map(c => c.dataset.chon); if (!ds.length) { A.thongBao('Hãy đánh dấu ảnh cần tạo.', 'loi'); return; } return tao(ds); }
        if (ah === 'dong-y') { b.disabled = true; return tao(xn, true); }
        if (ah === 'huy') { $('[data-ah="xac-nhan"]').innerHTML = ''; return; }
        if (ah === 'dung') { await A.goi('POST', 'api/qt/anh/viec/dung', {}); return; }
        if (ah === 'luu-ngoai') return luuNgoai(b);
        if (b.dataset.tao) return tao([b.dataset.tao]);
        if (b.dataset.tuChoi) { const ly = prompt('Lý do từ chối (không bắt buộc):', '') ; if (ly === null) return; await A.goi('POST', `api/qt/anh/nhap/${b.dataset.tuChoi}/tu-choi`, { ly_do: ly }); A.thongBao('Đã từ chối và xóa ảnh nháp.', 'ok'); tai(); return; }
        if (b.dataset.duyet) {
          b.disabled = true; b.textContent = 'Đang nén ảnh…';
          const goc1 = await fetch(`api/qt/anh/nhap/${b.dataset.duyet}`, { credentials: 'same-origin' });
          if (!goc1.ok) throw new Error('Không tải được ảnh nháp.');
          const webp = await nenWebP(await goc1.blob(), +b.dataset.r, +b.dataset.c);
          const r = await A.goi('POST', `api/qt/anh/nhap/${b.dataset.duyet}/duyet`, webp);
          A.thongBao(`Đã duyệt: ${r.duong} (${r.kb} KB). Bài học hiện ảnh mới ngay.`, 'ok'); tai(); return;
        }
      } catch (er) { A.thongBao(er.message, 'loi'); if (b.dataset.duyet) { b.disabled = false; b.textContent = '✓ Duyệt, đưa vào bài'; } if (ah === 'kiem-tra') b.disabled = false; }
    }
    goc.addEventListener('change', e => {
      if (e.target.matches('[data-ah="loc-bai"]')) { locBai = e.target.value; ve(); }
      if (e.target.matches('[data-ah="tep-ngoai"]')) veNgoai([...e.target.files]);
    });
    /* nhận ảnh theo tên tệp: bỏ dấu, đuôi, số thứ tự thêm vào (cay-co (1).png, cay-co-2.webp) */
    const chuanTen = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/\.[a-z0-9]+$/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    function doan(ten) {
      const t = chuanTen(ten), can = d.anh.filter(a => ['thieu', 'co-nhap'].includes(a.trang_thai));
      return (can.find(a => a.khoa === t) || can.find(a => a.khoa === t.replace(/-\d+$/, '')) || can.find(a => t.includes(a.khoa)) || {}).khoa || '';
    }
    let NGOAI = [];
    function veNgoai(tep) {
      NGOAI = tep.map((f, i) => ({ f, i, khoa: doan(f.name), url: URL.createObjectURL(f) }));
      const can = d.anh.filter(a => ['thieu', 'co-nhap'].includes(a.trang_thai));
      $('[data-ah="ds-ngoai"]').innerHTML = NGOAI.length ? `<table class="tk-bang"><tbody>${NGOAI.map(x => `<tr data-ngoai="${x.i}">
        <td data-l="Ảnh"><img src="${x.url}" alt="" style="width:120px;border-radius:8px"></td>
        <td data-l="Tệp">${esc(x.f.name)}</td>
        <td data-l="Dùng cho"><select data-ngoai-khoa aria-label="Ảnh học liệu dùng cho"><option value="">– Chọn ảnh học liệu –</option>${can.map(a => `<option value="${esc(a.khoa)}"${a.khoa === x.khoa ? ' selected' : ''}>${esc(a.khoa)} · ${esc(a.mo_ta.slice(0, 50))}</option>`).join('')}</select></td>
        <td data-l="Kết quả" data-ngoai-kq>${x.khoa ? '' : '<span class="tk-tt wait">Chưa nhận ra, hãy chọn</span>'}</td></tr>`).join('')}</tbody></table>
        <div class="tk-hang"><button class="tk-nut xanh nho" data-ah="luu-ngoai">Lưu ${NGOAI.length} ảnh thành bản nháp chờ duyệt</button></div>` : '';
    }
    async function luuNgoai(b) {
      b.disabled = true; let ok = 0, hong = 0;
      for (const x of NGOAI) {
        const tr = goc.querySelector(`[data-ngoai="${x.i}"]`), khoa = tr.querySelector('[data-ngoai-khoa]').value, kq = tr.querySelector('[data-ngoai-kq]');
        if (!khoa) { kq.innerHTML = '<span class="tk-tt wait">Bỏ qua (chưa chọn)</span>'; continue; }
        const a = d.anh.find(y => y.khoa === khoa);
        try { const w = await nenWebP(x.f, a.kt.r, a.kt.c);
          await A.goi('POST', `api/qt/anh/nhap-ngoai?khoa=${encodeURIComponent(khoa)}&nguon=${encodeURIComponent($('[data-ah="nguon"]').value)}`, w);
          kq.innerHTML = `<span class="tk-tt ok">Đã lưu nháp (${Math.round(w.size / 1024)} KB)</span>`; ok++; }
        catch (e) { kq.innerHTML = `<span class="tk-tt redo">${esc(e.message)}</span>`; hong++; }
      }
      A.thongBao(`Đã lưu ${ok} ảnh thành bản nháp${hong ? `, ${hong} ảnh lỗi` : ''}. Xem ở mục "Chờ duyệt".`, ok ? 'ok' : 'loi');
      b.disabled = false; if (ok) { const giu = $('[data-ah="ds-ngoai"]').innerHTML; await tai(); $('[data-ah="ds-ngoai"]').innerHTML = giu; }
    }
    tai();
    return { taiLai: tai };
  }

  function moAm(goc, base) {
    base = base || 'api/qt/am-thanh';
    let d = null, loc = 'thieu-b', locBai = '', tim = '';
    const $ = s => goc.querySelector(s);
    async function tai() { try { d = await A.goi('GET', base); if (d.vai_tro === 'giaovien' && loc === 'thieu-b') loc = 'chua-truc-tiep'; ve(); } catch (e) { goc.innerHTML = `<p class="tk-loi">${esc(e.message)}</p>`; } }
    function hop(a) {
      if (locBai && !a.bai.includes(locBai)) return false;
      if (tim && !(a.loi_doc + ' ' + a.id).toLowerCase().includes(tim)) return false;
      return loc === 'tat-ca' || (loc === 'thieu' && !a.co_tep) || (loc === 'thieu-b' && !a.co_tep && a.loai === 'B') || (loc === 'chua-nghe' && a.co_tep && !a.duyet) || (loc === 'chua-truc-tiep' && a.co_tep && !(a.duyet && a.duyet.nguon === 'truc-tiep'))
        || (loc === 'can-thu-lai' && a.duyet && a.duyet.trang_thai === 'can-thu-lai') || (loc === 'da-duyet' && a.duyet && a.duyet.trang_thai === 'da-duyet');
    }
    function ve() {
      const t = d.tong, bais = [...new Set(d.am.flatMap(a => a.bai))].sort(), ds = d.am.filter(hop);
      goc.innerHTML = `
        <p class="tk-mut">Danh mục lấy từ mã nguồn: <b>${t.tat_ca}</b> mục âm thanh, có tệp MP3 <b>${t.co_tep}</b>, thiếu <b>${t.thieu}</b>
          (trong đó <b>${t.thieu_b}</b> mục nhóm B – mẫu đọc tiếng Việt chỉ được phát bằng tệp ghi âm). Đã duyệt <b>${t.da_duyet}</b>, cần thu lại <b>${t.can_thu_lai}</b>.
          ${t.theo_nguon ? `<br>Nguồn duyệt (tách riêng, không đánh đồng): máy kiểm tra khớp lời <b>${t.theo_nguon.may}</b> · người phụ trách duyệt cả nhóm <b>${t.theo_nguon['nguoi-phu-trach']}</b> · Admin duyệt hàng loạt <b>${t.theo_nguon['hang-loat']}</b> · giáo viên/Admin nghe trực tiếp <b>${t.theo_nguon['truc-tiep']}</b>. Còn <b>${t.cho_nghe_truc_tiep}</b> tệp chưa được người nghe trực tiếp.` : ''}
          Mục nhóm A còn thiếu tệp thì ứng dụng đọc bằng giọng tiếng Việt có sẵn trên máy (không dùng giọng nước ngoài); máy không có giọng Việt thì hiện lời nhắc, bài học vẫn tiếp tục.</p>
        <div class="tk-hang tk-loc">${[['thieu-b', 'Thiếu nhóm B'], ['thieu', 'Mọi mục thiếu'], ['chua-nghe', 'Có tệp, chưa duyệt'], ['chua-truc-tiep', 'Chưa nghe trực tiếp'], ['can-thu-lai', 'Cần thu lại'], ['da-duyet', 'Đã nghe duyệt'], ['tat-ca', 'Tất cả']]
          .map(([k, n]) => `<button data-loc-am="${k}" class="${k === loc ? 'on' : ''}">${n}</button>`).join('')}</div>
        <div class="tk-hang"><select data-am="bai" aria-label="Lọc theo bài"><option value="">Mọi bài</option>${bais.map(b => `<option${b === locBai ? ' selected' : ''}>${esc(b)}</option>`).join('')}</select>
          <input data-am="tim" placeholder="Tìm lời đọc hoặc mã" value="${esc(tim)}" aria-label="Tìm">
          <a class="tk-nut nho" href="${base}/danh-sach.csv" download>⬇ Danh sách âm thanh (Excel)</a>
          ${d.vai_tro !== 'giaovien' && ds.some(a => a.co_tep && !a.duyet) ? `<button class="tk-nut xanh nho" data-duyet-het>✓ Duyệt tất cả ${ds.filter(a => a.co_tep && !a.duyet).length} mục có tệp đang hiện</button>` : ''}</div>
        <p class="tk-mut">${ds.length} mục${ds.length > 150 ? ', hiện 150 mục đầu (lọc theo bài để xem hết)' : ''}.</p>
        <table class="tk-bang"><thead><tr><th>Lời đọc</th><th>Tệp</th><th>Kiểm duyệt</th></tr></thead><tbody>${ds.slice(0, 150).map(a => `<tr data-am-id="${esc(a.id)}">
          <td data-l="Lời đọc"><b>${esc(a.loi_doc)}</b><div class="tk-mut tk-nho">${esc(a.dung_o)}${a.bai.length ? ' · ' + a.bai.map(esc).join(', ') : ''} · nhóm ${a.loai}</div></td>
          <td data-l="Tệp">${a.co_tep ? `<button class="tk-nut nho" data-nghe="${esc(a.duong)}">▶ Nghe</button>` : '<span class="tk-tt redo">Thiếu tệp</span>'}<div class="tk-mut tk-nho">${esc(a.duong)}</div></td>
          <td data-l="Kiểm duyệt">${a.duyet ? `<span class="tk-tt ${a.duyet.trang_thai === 'da-duyet' ? 'ok' : 'redo'}">${a.duyet.trang_thai === 'da-duyet' ? 'Đã duyệt' : 'Cần thu lại'}</span>${a.duyet.ten_nguon ? `<div class="tk-nho" data-nguon="${esc(a.duyet.nguon || '')}">${esc(a.duyet.ten_nguon)}</div>` : ''}${a.duyet.ghi_chu ? `<div class="tk-nho">${esc(a.duyet.ghi_chu)}</div>` : ''}` : ''}
            <div class="tk-hang">${a.co_tep ? '<button class="tk-nut xanh nho" data-dat="da-duyet">✓ Đạt</button>' : ''}<button class="tk-nut nho" data-dat="can-thu-lai">Cần thu lại</button>${a.duyet ? '<button class="tk-nut nho" data-dat="">Bỏ đánh dấu</button>' : ''}</div></td></tr>`).join('')}</tbody></table>`;
    }
    let dangPhat = null;
    goc.addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.locAm) { loc = b.dataset.locAm; ve(); return; }
      if (b.dataset.duyetHet !== undefined) {
        const ids = d.am.filter(hop).filter(a => a.co_tep && !a.duyet).map(a => a.id);
        if (b.dataset.xn !== '1') { b.dataset.xn = '1'; b.textContent = `Bấm lần nữa để duyệt ${ids.length} mục`; return; }
        b.disabled = true;
        try { const r = await A.goi('POST', base + '/duyet-hang-loat', { ids }); A.thongBao(`Đã duyệt ${r.so_tep} tệp âm thanh.`, 'ok'); tai(); } catch (er) { A.thongBao(er.message, 'loi'); b.disabled = false; }
        return;
      }
      if (b.dataset.nghe) { if (dangPhat) dangPhat.pause(); dangPhat = new Audio(b.dataset.nghe); dangPhat.play().catch(() => A.thongBao('Không phát được tệp này.', 'loi')); return; }
      if (b.dataset.dat !== undefined) {
        const id = b.closest('[data-am-id]').dataset.amId; let gc = '';
        if (b.dataset.dat === 'can-thu-lai') { gc = prompt('Lý do cần thu lại (ví dụ: đọc sai dấu, có tiếng ồn):', ''); if (!gc) return; }
        try { await A.goi('PUT', `${base}/${id}`, { trang_thai: b.dataset.dat, ghi_chu: gc }); tai(); } catch (er) { A.thongBao(er.message, 'loi'); }
      }
    });
    goc.addEventListener('change', e => { if (e.target.matches('[data-am="bai"]')) { locBai = e.target.value; ve(); } });
    goc.addEventListener('input', e => { if (e.target.matches('[data-am="tim"]')) { tim = e.target.value.trim().toLowerCase(); clearTimeout(moAm.h); moAm.h = setTimeout(() => { ve(); const i = $('[data-am="tim"]'); i.focus(); i.setSelectionRange(i.value.length, i.value.length); }, 400); } });
    tai();
    return { taiLai: tai };
  }
  window.BLS_HOC_LIEU_QT = { moAnh, moAm };
})();
