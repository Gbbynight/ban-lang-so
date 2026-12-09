/* Bản Làng Số – bản -13: màn hình "Tự soạn từ PDF" trên trang Quản trị (chỉ Admin).
   Khóa Gemini nằm trên máy chủ; trang này chỉ thấy đuôi 4 ký tự. Bài AI soạn luôn là bản nháp, Admin duyệt rồi mới đăng.
   Mọi quyền hạn và giới hạn do máy chủ kiểm tra (may-chu/soan-ai.js). */
(function () {
  'use strict';
  const A = window.BLS_API, esc = A.esc;
  const LT = ((window.BLS_LO_TRINH || {}).lessons || []);

  function mo(goc, moBanNhap) {
    let tt = null, mucBai = null, hoi = null;
    const $ = s => goc.querySelector(s);
    goc.innerHTML = `
      <p class="tk-mut">Tải tài liệu PDF (sách giáo viên) lên, chọn bài và trang, ứng dụng nhờ Gemini soạn bài theo đúng khuôn các bài đã có
        (mở đầu, khám phá, trò chơi, thực hành, vận dụng, về nhà, 8 câu tự kiểm tra, thông tin cho GV). Bài soạn xong là <b>bản nháp</b>:
        Admin đọc, sửa ở mục “Soạn và đăng bài” rồi mới đăng. AI có thể sai: luôn đối chiếu với tài liệu.</p>
      <div class="tk-the ai-khung" data-ai="khoa"></div>
      <div class="tk-the ai-khung" data-ai="tai-lieu"></div>
      <div class="tk-the ai-khung" data-ai="soan"></div>
      <div class="ai-khung" data-ai="lich-su"></div>`;

    async function tai() {
      try { tt = await A.goi('GET', 'api/qt/ai/trang-thai'); } catch (e) { $('[data-ai="khoa"]').innerHTML = `<p class="tk-loi">${esc(e.message)}</p>`; return; }
      veKhoa(); veTaiLieu(); await veSoan(); veLichSu();
      if (tt.dang_chay && !hoi) theoDoi(tt.dang_chay.id);
    }

    /* ---------- 1. khóa ---------- */
    function veKhoa() {
      const el = $('[data-ai="khoa"]');
      el.innerHTML = `<h2>1. Khóa Gemini (miễn phí)</h2>` + (tt.co_khoa ? `
        <p>Đã có khóa (đuôi …${esc(tt.khoa_duoi)})${tt.khoa_tu_bien_moi_truong ? ', đặt bằng biến môi trường trên máy chủ' : ''}. Khóa chỉ lưu trên máy chủ, không hiện ra trình duyệt.</p>
        <div class="tk-luoi"><div><label class="tk-lab" for="aiMH">Mô hình</label><select id="aiMH">${(tt.mo_hinh_ds.length ? tt.mo_hinh_ds : [tt.mo_hinh]).filter(Boolean)
          .map(m => `<option${m === tt.mo_hinh ? ' selected' : ''}>${esc(m)}</option>`).join('') || '<option value="">(tự chọn khi soạn)</option>'}</select>
          <p class="tk-mut tk-nho">Ứng dụng tự chọn loại Flash mới nhất. Hết lượt miễn phí ở mô hình này thì có thể chọn mô hình Flash khác.</p></div></div>
        <div class="tk-hang"><button class="tk-nut nho" data-aik="kiem-tra">Kiểm tra lại khóa</button>
          ${tt.khoa_tu_bien_moi_truong ? '' : '<button class="tk-nut nho" data-aik="doi">Đổi khóa</button><button class="tk-nut do nho" data-aik="xoa" data-xn="Bấm lần nữa để xóa khóa">Xóa khóa</button>'}</div>
        <div data-ai="nhap-khoa" hidden></div>` : `<div data-ai="nhap-khoa"></div>`);
      veNhapKhoa(!tt.co_khoa);
    }
    function veNhapKhoa(hien) {
      const el = $('[data-ai="nhap-khoa"]'); if (!el) return; el.hidden = !hien;
      el.innerHTML = `<ol class="ai-hd">
          <li>Mở <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer">aistudio.google.com/apikey</a>, đăng nhập bằng tài khoản Google.</li>
          <li>Bấm <b>Create API key</b> (Tạo khóa API), rồi bấm sao chép khóa (khóa bắt đầu bằng <code>AIza</code>).</li>
          <li>Dán vào ô dưới, bấm <b>Lưu khóa</b>. <b>Không bật thanh toán (Billing)</b> trên Google: như vậy không bao giờ mất tiền, chỉ bị giới hạn lượt mỗi ngày.</li></ol>
        <label class="tk-lab" for="aiKhoa">Khóa API Gemini</label><input id="aiKhoa" type="password" autocomplete="off" spellcheck="false" maxlength="200" placeholder="AIza…">
        <p class="tk-loi" role="alert" id="aiKhoaLoi"></p>
        <div class="tk-hang"><button class="tk-nut xanh" data-aik="luu">Lưu khóa</button>${tt.co_khoa ? '<button class="tk-nut" data-aik="huy-doi">Hủy</button>' : ''}</div>`;
    }

    /* ---------- 2. tài liệu ---------- */
    function veTaiLieu() {
      const el = $('[data-ai="tai-lieu"]');
      el.innerHTML = `<h2>2. Tài liệu PDF</h2>
        <p class="tk-mut">Tệp PDF sách giáo viên, tối đa 50 MB. Tải một lần, dùng soạn nhiều bài. Chỉ dùng tài liệu dạy học, không đưa thông tin học viên vào.</p>
        <div class="tk-ds">${tt.tai_lieu.length ? tt.tai_lieu.map(t => `<div class="tk-hang ai-tl"><span>📄 <b>${esc(t.ten)}</b> <span class="tk-mut">· ${(t.kich_thuoc / 1048576).toFixed(1)} MB · ${esc(A.ngay(t.tai_luc))}</span></span>
          <button class="tk-nut do nho" data-aitl="xoa" data-id="${t.id}" data-xn="Bấm lần nữa để xóa">Xóa</button></div>`).join('') : '<p class="tk-trong">Chưa có tài liệu nào.</p>'}</div>
        <div class="tk-hang"><label class="tk-nut xanh">+ Tải tài liệu PDF lên<input type="file" accept="application/pdf,.pdf" id="aiTep" hidden></label></div>
        <p id="aiTai" class="tk-mut" role="status" aria-live="polite"></p>`;
    }
    async function taiLen(f) {
      const bao = $('#aiTai');
      if (!/\.pdf$/i.test(f.name) && f.type !== 'application/pdf') { bao.textContent = 'Hãy chọn tệp .pdf.'; return; }
      if (f.size > 50 * 1048576) { bao.textContent = 'Tệp quá lớn (tối đa 50 MB). Hãy tách tệp nhỏ hơn.'; return; }
      try {
        const bd = await A.goi('POST', 'api/qt/ai/tai-lieu', { ten: f.name, kich_thuoc: f.size });
        let tu = 0, thu = 0;
        while (tu < f.size) {
          bao.textContent = `Đang tải lên… ${Math.floor(tu / f.size * 100)}%`;
          try {
            const r = await A.goi('POST', `api/qt/ai/tai-lieu/${bd.id}/phan?tu=${tu}`, new Blob([f.slice(tu, tu + bd.phan)], { type: 'application/pdf' }));
            tu = r.da_nhan; thu = 0;
          } catch (e) {
            if (e.status === 409 && e.data && e.data.da_nhan >= 0) { tu = e.data.da_nhan; continue; }
            if (e.status && e.status !== 409 && e.status < 500) throw e;
            if (++thu > 5) throw new Error('Mạng chập chờn, tải chưa xong. Hãy thử lại.');
            bao.textContent = `Mạng chập chờn, đang thử lại (${thu}/5)…`; await new Promise(ok => setTimeout(ok, 3000 * thu));
          }
        }
        A.thongBao('Đã tải tài liệu lên.', 'ok'); await tai();
      } catch (e) { bao.textContent = e.message; bao.className = 'tk-loi'; }
    }

    /* ---------- 3. soạn ---------- */
    async function veSoan() {
      const el = $('[data-ai="soan"]');
      if (!mucBai) { try { mucBai = (await A.goi('GET', 'api/soan/muc-bai')).muc_bai; } catch (e) { el.innerHTML = `<p class="tk-loi">${esc(e.message)}</p>`; return; } }
      const cu = el.querySelector('#aiMa') ? { ma: el.querySelector('#aiMa').value, tl: el.querySelector('#aiTL').value } : {};
      el.innerHTML = `<h2>3. Soạn bài</h2>
        <div class="tk-luoi">
          <div class="tk-full"><label class="tk-lab" for="aiTL">Tài liệu</label><select id="aiTL"><option value="">– Chọn tài liệu –</option>${tt.tai_lieu.map(t => `<option value="${t.id}"${String(t.id) === cu.tl ? ' selected' : ''}>${esc(t.ten)}</option>`).join('')}</select></div>
          <div class="tk-full"><label class="tk-lab" for="aiTim">Tìm mục bài</label><input id="aiTim" type="search" placeholder="Gõ tên hoặc mã bài, ví dụ: TNXH-K3-B11 hoặc thực vật"></div>
          <div class="tk-full"><label class="tk-lab" for="aiMa">Mục bài cần soạn</label><select id="aiMa">${chonMuc(cu.ma, '')}</select></div>
          <div><label class="tk-lab" for="aiTu">Từ trang</label><input id="aiTu" type="number" min="1" max="2000" inputmode="numeric"></div>
          <div><label class="tk-lab" for="aiDen">Đến trang</label><input id="aiDen" type="number" min="1" max="2000" inputmode="numeric"></div>
          <p class="tk-mut tk-full">Số trang <b>in trên sách</b> (ghi ở chân trang), không phải số trang của tệp PDF. Ứng dụng điền sẵn theo mục lục; hãy kiểm tra lại.</p>
          <div class="tk-full"><label class="tk-lab" for="aiThem">Yêu cầu thêm (không bắt buộc)</label><textarea id="aiThem" rows="2" maxlength="500" placeholder="Ví dụ: Ví dụ gắn với nghề trồng hồi, trồng thạch đen ở Tràng Định."></textarea></div>
        </div>
        <p class="tk-loi" role="alert" id="aiLoi"></p>
        <div class="tk-hang"><button class="tk-nut xanh" data-ais="soan"${tt.co_khoa ? '' : ' disabled'}>Soạn bài</button></div>
        ${tt.co_khoa ? '' : '<p class="tk-mut">Cần nhập khóa Gemini ở mục 1 trước.</p>'}
        <div id="aiTD" class="ai-td" role="status" aria-live="polite" hidden></div>
        <p class="tk-mut tk-nho">24 giờ qua đã soạn ${tt.luot_24h} lượt. Gói miễn phí giới hạn lượt mỗi phút và mỗi ngày; lượt mỗi ngày được làm mới lúc ${esc(tt.gio_lam_moi)} (giờ Việt Nam). Mỗi lần soạn 1 bài.</p>`;
      el.querySelector('#aiTim').addEventListener('input', e => { const s = el.querySelector('#aiMa'), v = s.value; s.innerHTML = chonMuc(v, e.target.value); });
      el.querySelector('#aiMa').addEventListener('change', e => dienTrang(e.target.value));
      if (cu.ma) dienTrang(cu.ma);
    }
    function chonMuc(maChon, tim) {
      const t = String(tim || '').toLowerCase(), nhom = {};
      mucBai.filter(x => !x.co_san && (x.ma_bai === maChon || !t || (x.ma_bai + ' ' + x.ten + ' ' + x.mon).toLowerCase().includes(t)))
        .forEach(x => { const k = `${x.mon} · Kỳ ${x.ky}`; (nhom[k] = nhom[k] || []).push(x); });
      return '<option value="">– Chọn mục bài –</option>' + Object.entries(nhom).map(([k, xs]) => `<optgroup label="${esc(k)}">${xs.map(x =>
        `<option value="${esc(x.ma_bai)}"${x.ma_bai === maChon ? ' selected' : ''}>Bài ${esc(x.so_bai)}. ${esc(x.ten)} (${esc(x.ma_bai)})${x.dang ? ' – đang có bài đăng' : ''}</option>`).join('')}</optgroup>`).join('');
    }
    function dienTrang(ma) {
      const x = LT.find(l => l.ma_bai === ma); if (!x) return;
      if (x.trang_hd_gv) {
        const sau = LT.filter(l => l.mon_id === x.mon_id && l.ky === x.ky && +l.trang_hd_gv > +x.trang_hd_gv).map(l => +l.trang_hd_gv).sort((a, b) => a - b)[0];
        $('#aiTu').value = x.trang_hd_gv; $('#aiDen').value = sau ? Math.min(sau - 1, +x.trang_hd_gv + 30) : +x.trang_hd_gv + 5;
      }
      if (x.tep_nguon && !$('#aiTL').value) {
        const g = s => String(s).toLowerCase().replace(/\.pdf$/, '');
        const t = tt.tai_lieu.find(t => g(t.ten) === g(x.tep_nguon)); if (t) $('#aiTL').value = t.id;
      }
    }
    function theoDoi(vid) {
      const td = $('#aiTD'), nut = $('[data-ais="soan"]');
      if (nut) nut.disabled = true; td.hidden = false; td.className = 'ai-td'; td.innerHTML = '<span class="ai-quay" aria-hidden="true"></span> Đang soạn…';
      const bd = Date.now();
      const lap = async () => {
        let v; try { v = (await A.goi('GET', 'api/qt/ai/viec/' + vid)).viec; } catch (e) { hoi = setTimeout(lap, 5000); return; }
        if (v.trang_thai === 'dang-chay') {
          td.innerHTML = `<span class="ai-quay" aria-hidden="true"></span> ${esc(v.buoc || 'Đang soạn…')} <span class="tk-mut">(${Math.round((Date.now() - bd) / 1000)} giây)</span>`;
          hoi = setTimeout(lap, 3000); return;
        }
        hoi = null; if (nut) nut.disabled = !tt.co_khoa;
        if (v.trang_thai === 'xong') {
          td.className = 'ai-td ok';
          td.innerHTML = `<b>Đã soạn xong: bản nháp số ${v.bai_soan_id}.</b> ${esc(v.buoc || '')}<div class="tk-hang"><button class="tk-nut xanh" data-ais="mo" data-id="${v.bai_soan_id}">Mở bản nháp để xem và sửa</button></div>`;
          A.thongBao('AI đã soạn xong bản nháp. Hãy đọc kỹ trước khi đăng.', 'ok');
        } else {
          td.className = 'ai-td loi'; td.innerHTML = `<b>${v.het_luot ? 'Hết lượt miễn phí' : 'Chưa soạn được'}:</b> ${esc(v.loi || '')}`;
        }
        try { tt = await A.goi('GET', 'api/qt/ai/trang-thai'); veLichSu(); } catch (e) { /* bỏ qua */ }
      };
      lap();
    }

    /* ---------- 4. lịch sử ---------- */
    function veLichSu() {
      const el = $('[data-ai="lich-su"]');
      el.innerHTML = tt.viec.length ? `<h2>Các lần soạn gần đây</h2><div class="tk-ds">${tt.viec.map(v => `<article class="tk-bai${v.trang_thai === 'loi' ? '' : ''}">
        <header><div><b>${esc(v.ten_bai)}</b><div class="tk-mut">${esc(v.ma_bai)} · ${esc(v.tai_lieu || 'tài liệu đã xóa')} tr.${esc(v.trang)} · ${esc(A.ngay(v.tao_luc))}${v.mo_hinh ? ' · ' + esc(v.mo_hinh) : ''}</div></div>
        <span class="tk-tt ${v.trang_thai === 'xong' ? 'ok' : v.trang_thai === 'loi' ? 'redo' : 'wait'}">${v.trang_thai === 'xong' ? 'Đã soạn' : v.trang_thai === 'loi' ? (v.het_luot ? 'Hết lượt' : 'Lỗi') : 'Đang soạn'}</span></header>
        ${v.trang_thai === 'loi' ? `<p class="tk-mut">${esc(v.loi)}</p>` : ''}${v.bai_soan_id ? `<div class="tk-hang"><button class="tk-nut nho" data-ais="mo" data-id="${v.bai_soan_id}">Mở bản nháp số ${v.bai_soan_id}</button></div>` : ''}</article>`).join('')}</div>` : '';
    }

    /* ---------- sự kiện ---------- */
    goc.addEventListener('click', async e => {
      const b = e.target.closest('[data-aik],[data-aitl],[data-ais]'); if (!b) return;
      if (b.dataset.xn && !b.dataset.xnOk) { b.dataset.xnOk = '1'; b.dataset.goc = b.textContent; b.textContent = b.dataset.xn; setTimeout(() => { if (b.isConnected) { b.textContent = b.dataset.goc; delete b.dataset.xnOk; } }, 4000); return; }
      const k = b.dataset.aik, t = b.dataset.aitl, s = b.dataset.ais;
      try {
        if (k === 'doi') return veNhapKhoa(true);
        if (k === 'huy-doi') return veNhapKhoa(false);
        if (k === 'luu') {
          const v = $('#aiKhoa').value.trim(), l = $('#aiKhoaLoi'); l.textContent = '';
          if (!v) { l.textContent = 'Hãy dán khóa vào ô.'; return; }
          b.disabled = true; b.textContent = 'Đang kiểm tra khóa…';
          try { const r = await A.goi('PUT', 'api/qt/ai/khoa', { khoa: v }); A.thongBao(`Khóa dùng được. Mô hình: ${r.mo_hinh}.`, 'ok'); await tai(); }
          catch (er) { l.textContent = er.message; b.disabled = false; b.textContent = 'Lưu khóa'; }
          return;
        }
        if (k === 'kiem-tra') { b.disabled = true; const r = await A.goi('POST', 'api/qt/ai/kiem-tra-khoa', {}); A.thongBao(`Khóa dùng được. Mô hình: ${r.mo_hinh}.`, 'ok'); return tai(); }
        if (k === 'xoa') { await A.goi('DELETE', 'api/qt/ai/khoa'); A.thongBao('Đã xóa khóa.', 'ok'); return tai(); }
        if (t === 'xoa') { await A.goi('DELETE', 'api/qt/ai/tai-lieu/' + b.dataset.id); A.thongBao('Đã xóa tài liệu.', 'ok'); return tai(); }
        if (s === 'mo') return moBanNhap(+b.dataset.id);
        if (s === 'soan') {
          const l = $('#aiLoi'); l.textContent = '';
          const d = { tai_lieu_id: +$('#aiTL').value, ma_bai: $('#aiMa').value, trang_tu: +$('#aiTu').value, trang_den: +$('#aiDen').value, yeu_cau_them: $('#aiThem').value.trim() };
          if (!d.tai_lieu_id) { l.textContent = 'Hãy chọn tài liệu.'; return; }
          if (!d.ma_bai) { l.textContent = 'Hãy chọn mục bài.'; return; }
          if (!d.trang_tu) { l.textContent = 'Hãy nhập số trang.'; return; }
          b.disabled = true;
          try { const r = await A.goi('POST', 'api/qt/ai/soan', d); theoDoi(r.viec_id); }
          catch (er) { l.textContent = er.message; b.disabled = false; }
        }
      } catch (er) { A.thongBao(er.message, 'loi'); b.disabled = false; }
    });
    goc.addEventListener('change', async e => {
      if (e.target.id === 'aiTep' && e.target.files[0]) return taiLen(e.target.files[0]);
      if (e.target.id === 'aiMH' && e.target.value) {
        try { await A.goi('PUT', 'api/qt/ai/mo-hinh', { mo_hinh: e.target.value }); A.thongBao('Đã đổi mô hình: ' + e.target.value, 'ok'); } catch (er) { A.thongBao(er.message, 'loi'); }
      }
    });
    tai();
    return { taiLai: () => { if (!hoi) tai(); } };
  }
  window.BLS_SOAN_AI = { mo };
})();
