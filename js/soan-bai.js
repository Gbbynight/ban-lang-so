/* Bản Làng Số V8 – màn hình Soạn bài (dùng chung cho trang Giáo viên và trang Quản trị), 09/12/2026.
   Giáo viên: soạn nháp, gửi Admin duyệt, rút lại, sửa khi bị trả lại. Admin: sửa, đăng, trả lại, gỡ.
   Mọi quyền hạn do máy chủ kiểm tra (may-chu/soan-bai.js); tệp này chỉ hiển thị và gọi API. */
(function () {
  'use strict';
  const A = window.BLS_API, esc = A.esc;
  const TT = { nhap: ['Nháp', ''], 'cho-duyet': ['Chờ Admin duyệt', 'wait'], 'tra-lai': ['Bị trả lại', 'redo'], 'da-dang': ['Đã đăng', 'ok'], 'da-go': ['Đã gỡ', ''] };
  const MAU_BUOC = () => ({ kieu: 'doc', ten: '', hd: '', dong: [], anh: '' });
  const MAU_CAU = () => ({ cau: '', dap_an: ['', '', '', ''], dung: 0, giai: '' });
  /* bản -13: kiểu bước giống các bài soạn sẵn */
  const KIEU = { doc: 'Đọc từng câu', noi: 'Thảo luận, làm ở nhà (không chấm điểm)', tro: 'Trò chơi: câu hỏi chọn đáp án' };
  const du4 = q => { q.dap_an = [...(q.dap_an || []), '', '', '', ''].slice(0, 4); return q; };

  function mo(goc, vaiTro) {
    const AD = vaiTro === 'admin';
    let loc = AD ? 'cho-duyet' : '', ds = [], mucBai = null, sua = null;
    goc.innerHTML = `
      <div class="sb-ds">
        <p class="tk-mut">${AD ? 'Giáo viên soạn bài và gửi duyệt. Admin xem trước, rồi <b>Đăng bài</b> (học viên thấy ngay trong lộ trình) hoặc <b>Trả lại</b> kèm nhận xét. Admin cũng soạn được bài.'
        : 'Soạn bài cho một mục bài trong lộ trình chưa có học liệu. Soạn xong bấm <b>Gửi Admin duyệt</b>. Chỉ Admin đăng bài cho học viên; giáo viên không sửa được bài đã đăng.'}</p>
        <div class="tk-hang"><button class="tk-nut xanh" data-sb="moi">+ Soạn bài mới</button></div>
        <div class="tk-loc" role="group" aria-label="Lọc bài soạn">${[['cho-duyet', 'Chờ duyệt'], ['nhap', 'Nháp'], ['tra-lai', 'Bị trả lại'], ['da-dang', 'Đã đăng'], ['da-go', 'Đã gỡ'], ['', 'Tất cả']]
          .map(([k, t]) => `<button data-sbloc="${k}" class="${k === loc ? 'on' : ''}">${t}</button>`).join('')}</div>
        <div class="tk-ds" data-sb-ds></div>
      </div>
      <div class="sb-form" hidden></div>
      <div class="sb-xem" hidden></div>`;
    const $ = s => goc.querySelector(s), $$ = s => [...goc.querySelectorAll(s)];
    const hien = k => { $('.sb-ds').hidden = k !== 'ds'; $('.sb-form').hidden = k !== 'form'; $('.sb-xem').hidden = k !== 'xem'; window.scrollTo(0, goc.offsetTop - 20); };

    async function taiDS() {
      const el = $('[data-sb-ds]'); el.innerHTML = '<p class="tk-mut">Đang tải…</p>';
      try {
        ds = (await A.goi('GET', 'api/soan' + (loc ? '?trang_thai=' + loc : ''))).bai_soan;
        if (AD && document.getElementById('demSoan')) A.goi('GET', 'api/soan?trang_thai=cho-duyet').then(r => { document.getElementById('demSoan').textContent = r.bai_soan.length || ''; }).catch(() => {});
        el.innerHTML = ds.length ? ds.map(the).join('') : `<p class="tk-trong">${loc === 'cho-duyet' ? 'Không có bài nào đang chờ duyệt.' : 'Chưa có bài soạn nào.'}</p>`;
      } catch (e) { el.innerHTML = `<p class="tk-loi">${esc(e.message)}</p>`; }
    }
    function the(r) {
      const [tt, lop] = TT[r.trang_thai] || [r.trang_thai, ''], n = r.noi_dung || {}, cua = AD || r.trang_thai === 'nhap' || r.trang_thai === 'tra-lai';
      const nut = [];
      nut.push(`<button class="tk-nut nho" data-sb="xem" data-id="${r.id}">Xem trước</button>`);
      if (AD || ['nhap', 'tra-lai'].includes(r.trang_thai)) nut.push(`<button class="tk-nut nho" data-sb="sua" data-id="${r.id}">Sửa</button>`);
      if (!AD && ['nhap', 'tra-lai'].includes(r.trang_thai)) nut.push(`<button class="tk-nut xanh nho" data-sb="gui" data-id="${r.id}">Gửi Admin duyệt</button>`);
      if (!AD && r.trang_thai === 'cho-duyet') nut.push(`<button class="tk-nut nho" data-sb="rut" data-id="${r.id}">Rút lại để sửa</button>`);
      if (AD && r.trang_thai !== 'da-dang') nut.push(`<button class="tk-nut xanh nho" data-sb="dang" data-id="${r.id}" data-xn="Bấm lần nữa để đăng">✓ Đăng bài</button>`);
      if (AD && r.trang_thai === 'cho-duyet') nut.push(`<button class="tk-nut cam nho" data-sb="tra-lai" data-id="${r.id}">↻ Trả lại</button>`);
      if (AD && r.trang_thai === 'da-dang') nut.push(`<button class="tk-nut cam nho" data-sb="go" data-id="${r.id}" data-xn="Bấm lần nữa để gỡ">Gỡ bài</button>`);
      if (AD) nut.push(`<a class="tk-nut nho" href="api/qt/ai/loi-doc/${r.id}.csv" download title="Danh sách lời đọc đánh số Đ để thu âm">Tải gói lời đọc</a>`);
      if (cua && r.trang_thai !== 'da-dang' && (AD || r.trang_thai !== 'cho-duyet')) nut.push(`<button class="tk-nut do nho" data-sb="xoa" data-id="${r.id}" data-xn="Bấm lần nữa để xóa">Xóa</button>`);
      return `<article class="tk-bai${r.trang_thai === 'cho-duyet' ? ' wait' : ''}" data-sbid="${r.id}">
        <header><div><b>${esc(r.ten_bai)}</b><div class="tk-mut">${esc(r.ma_bai)} · ${esc(r.mon)}${r.ky ? ' · Kỳ ' + esc(r.ky) : ''} · bài soạn số ${r.id}</div></div><span class="tk-tt ${lop}">${tt}</span></header>
        ${n.nguon ? `<p class="tk-canh-bao sb-ai">Soạn tự động bằng AI từ “${esc(n.nguon.tai_lieu)}” tr.${esc(n.nguon.trang)}. Đọc kỹ, đối chiếu tài liệu, sửa chỗ chưa đúng trước khi đăng.</p>` : ''}
        <div class="tk-mut">${(n.buoc || []).length} bước · ${(n.cau_hoi || []).length} câu hỏi · khoảng ${n.phut || 15} phút · người soạn: ${esc(r.tac_gia || '–')} · sửa lúc ${esc(A.ngay(r.sua_luc))}${r.dang_luc ? ' · đăng lúc ' + esc(A.ngay(r.dang_luc)) : ''}</div>
        ${r.nhan_xet ? `<p class="tk-nx"><b>Nhận xét${r.nguoi_duyet ? ' của ' + esc(r.nguoi_duyet) : ''}:</b> ${esc(r.nhan_xet)}</p>` : ''}
        ${AD && r.trang_thai !== 'da-dang' ? `<label class="tk-lab" for="sbnx-${r.id}">Nhận xét cho người soạn${r.trang_thai === 'cho-duyet' ? ' (bắt buộc khi trả lại)' : ''}</label><textarea id="sbnx-${r.id}" rows="2" maxlength="1000" placeholder="Ví dụ: Bước 2 cần thêm ví dụ. Câu hỏi 3 có hai đáp án đúng."></textarea>` : ''}
        <div class="tk-hang">${nut.join('')}</div></article>`;
    }

    /* ---------- mục bài trong lộ trình ---------- */
    async function layMucBai() {
      if (!mucBai) mucBai = (await A.goi('GET', 'api/soan/muc-bai')).muc_bai;
      return mucBai;
    }
    function chonMucHtml(maDangChon, tim) {
      const t = String(tim || '').toLowerCase();
      const ds2 = mucBai.filter(x => x.ma_bai === maDangChon || !t || (x.ma_bai + ' ' + x.ten + ' ' + x.mon).toLowerCase().includes(t));
      const nhom = {}; ds2.forEach(x => { const k = `${x.mon} · Kỳ ${x.ky}`; (nhom[k] = nhom[k] || []).push(x); });
      return `<option value="">– Chọn mục bài –</option>` + Object.entries(nhom).map(([k, xs]) => `<optgroup label="${esc(k)}">${xs.map(x =>
        `<option value="${esc(x.ma_bai)}"${x.co_san ? ' disabled' : ''}${x.ma_bai === maDangChon ? ' selected' : ''}>Bài ${esc(x.so_bai)}. ${esc(x.ten)} (${esc(x.ma_bai)})${x.co_san ? ' – đã có học liệu sẵn' : x.dang ? ' – đang có bài đăng' : ''}</option>`).join('')}</optgroup>`).join('');
    }

    /* ---------- biểu mẫu soạn bài ---------- */
    function buocHtml(b, i) {
      const kieu = KIEU[b.kieu] ? b.kieu : 'doc', tro = kieu === 'tro';
      return `<fieldset class="sb-buoc tk-the" data-i="${i}" data-anh="${esc(b.anh || '')}"><legend>Bước ${i + 1}</legend>
        <div class="tk-luoi"><div><label class="tk-lab" for="sbk-${i}">Kiểu bước</label><select id="sbk-${i}" class="sb-kieu" data-i="${i}">${Object.entries(KIEU).map(([k, t]) => `<option value="${k}"${k === kieu ? ' selected' : ''}>${t}</option>`).join('')}</select></div>
          <div><label class="tk-lab" for="sbt-${i}">Tên bước</label><input id="sbt-${i}" class="sb-ten" maxlength="120" value="${esc(b.ten)}" placeholder="Ví dụ: Mở đầu: gia đình em"></div></div>
        <label class="tk-lab" for="sbh-${i}">Lời dẫn của cô giáo (không bắt buộc; đọc ở đầu bước)</label><input id="sbh-${i}" class="sb-hd" maxlength="300" value="${esc(b.hd || '')}" placeholder="Ví dụ: Nghe cô đọc, rồi chọn câu trả lời đúng.">
        ${tro ? `<div class="sb-cac-cau-tro">${(b.cau_hoi || []).map((q, j) => cauHtml(du4(q), j, 'b' + i)).join('')}</div>
          <div class="tk-hang"><button type="button" class="tk-nut nho" data-sbf="them-cau-tro" data-i="${i}">+ Thêm câu hỏi cho trò chơi</button></div>`
        : `<label class="tk-lab" for="sbd-${i}">Nội dung (mỗi dòng một câu; học viên bấm loa để nghe đọc từng câu)</label>
        <textarea id="sbd-${i}" class="sb-dong" rows="4" placeholder="Ví dụ:&#10;Một chục và một đơn vị là mười một.&#10;Mười một viết là 11.">${esc((b.dong || []).join('\n'))}</textarea>
        <div class="sb-anh">${b.anh ? `<img src="api/anh-soan/${esc(b.anh)}" alt="Ảnh minh họa bước ${i + 1}">` : '<span class="tk-mut">Chưa có ảnh minh họa (không bắt buộc).</span>'}</div>`}
        <div class="tk-hang">${tro ? '' : `<label class="tk-nut nho sb-file">${b.anh ? 'Đổi ảnh' : 'Thêm ảnh'}<input type="file" accept="image/jpeg,image/png,image/webp,image/*" data-sbanh="${i}" hidden></label>
          ${b.anh ? `<button type="button" class="tk-nut nho" data-sbf="bo-anh" data-i="${i}">Bỏ ảnh</button>` : ''}`}
          <button type="button" class="tk-nut nho" data-sbf="len" data-i="${i}" ${i ? '' : 'disabled'}>↑ Lên</button>
          <button type="button" class="tk-nut nho" data-sbf="xuong" data-i="${i}">↓ Xuống</button>
          <button type="button" class="tk-nut do nho" data-sbf="xoa-buoc" data-i="${i}">Xóa bước</button></div></fieldset>`;
    }
    /* pre: '' = câu hỏi tự kiểm tra cuối bài; 'b3' = câu hỏi trò chơi của bước 4 */
    function cauHtml(q, i, pre) {
      const da = [...(q.dap_an || []), '', '', '', ''].slice(0, 4), id = (pre || 'q') + '-' + i;
      return `<fieldset class="sb-cau tk-the" data-i="${i}" data-pre="${pre || ''}"><legend>${pre ? 'Câu ' + (i + 1) + ' của trò chơi' : 'Câu hỏi ' + (i + 1)}</legend>
        <label class="tk-lab" for="sbq-${id}">Câu hỏi</label><input id="sbq-${id}" class="sb-q" maxlength="200" value="${esc(q.cau)}" placeholder="Ví dụ: Số mười một viết thế nào?">
        <p class="tk-mut">Nhập 2 đến 4 phương án, chọn ô tròn ở phương án đúng.</p>
        ${da.map((d, j) => `<div class="sb-pa"><input type="radio" name="sbdung-${id}" value="${j}" id="sbr-${id}-${j}" ${(q.dung || 0) === j ? 'checked' : ''} aria-label="Phương án ${j + 1} là đáp án đúng">
          <input class="sb-da" maxlength="80" value="${esc(d)}" placeholder="Phương án ${j + 1}${j < 2 ? '' : ' (không bắt buộc)'}" aria-label="Phương án ${j + 1}"></div>`).join('')}
        <label class="tk-lab" for="sbg-${id}">Lời giải (không bắt buộc; đọc cho học viên nghe sau khi chọn đúng)</label><input id="sbg-${id}" class="sb-giai" maxlength="200" value="${esc(q.giai || '')}">
        <div class="tk-hang"><button type="button" class="tk-nut do nho" data-sbf="xoa-cau" data-i="${i}" data-pre="${pre || ''}">Xóa câu hỏi</button></div></fieldset>`;
    }
    const docCau = x => ({ cau: x.querySelector('.sb-q').value.trim(), dap_an: [...x.querySelectorAll('.sb-da')].map(i => i.value.trim()),
      dung: +((x.querySelector('input[type=radio]:checked') || {}).value || 0), giai: x.querySelector('.sb-giai').value.trim() });
    function docForm() {
      const f = $('.sb-form');
      return {
        ma_bai: f.querySelector('#sbMa').value,
        noi_dung: {
          phut: +f.querySelector('#sbPhut').value || 15,
          muc_tieu: f.querySelector('#sbMT').value.split('\n').map(s => s.trim()).filter(Boolean),
          buoc: [...f.querySelectorAll('.sb-buoc')].map(x => { const kieu = x.querySelector('.sb-kieu').value, d = x.querySelector('.sb-dong');
            return { kieu, ten: x.querySelector('.sb-ten').value.trim(), hd: x.querySelector('.sb-hd').value.trim(), dong: d ? d.value.split('\n').map(s => s.trim()).filter(Boolean) : [],
              anh: kieu === 'tro' ? '' : x.dataset.anh || '', cau_hoi: [...x.querySelectorAll('.sb-cau')].map(docCau) }; }),
          cau_hoi: [...f.querySelectorAll('.sb-cac-cau > .sb-cau')].map(docCau),
          ghi_chu: f.querySelector('#sbGC').value.trim(),
          ...(sua && sua.noi_dung && sua.noi_dung.nguon ? { nguon: sua.noi_dung.nguon } : {})
        }
      };
    }
    function veForm() {
      const n = sua.noi_dung, f = $('.sb-form'), daDang = sua.trang_thai === 'da-dang';
      f.innerHTML = `<h2>${sua.id ? 'Sửa bài soạn số ' + sua.id : 'Soạn bài mới'}</h2>
        ${daDang ? '<p class="tk-canh-bao">Bài này đang đăng: lưu xong, học viên thấy nội dung mới ngay.</p>' : ''}
        ${n.nguon ? `<p class="tk-canh-bao sb-ai">Bài này do AI soạn tự động từ “${esc(n.nguon.tai_lieu)}” tr.${esc(n.nguon.trang)}. Đọc kỹ từng bước, từng câu hỏi; sửa chỗ chưa đúng với tài liệu; xem “Thông tin cho giáo viên” ở cuối.</p>` : ''}
        ${sua.nhan_xet && sua.trang_thai === 'tra-lai' ? `<p class="tk-nx"><b>Admin nhận xét:</b> ${esc(sua.nhan_xet)}</p>` : ''}
        <div class="tk-the">
          <label class="tk-lab" for="sbTim">Tìm mục bài trong lộ trình</label><input id="sbTim" type="search" placeholder="Gõ tên hoặc mã bài, ví dụ: TNXH-K2 hoặc gia đình">
          <label class="tk-lab" for="sbMa">Mục bài</label><select id="sbMa">${chonMucHtml(sua.ma_bai, '')}</select>
          <p class="tk-mut">Các mục bài đã có học liệu sẵn (10 bài đầu Học vần, 10 bài đầu Toán, 10 bài đầu TN&amp;XH kỳ 2, 10 bài đầu TN&amp;XH kỳ 3) không chọn được để tránh soạn đè.</p>
          <div class="tk-luoi"><div><label class="tk-lab" for="sbPhut">Thời lượng trên máy (phút)</label><input id="sbPhut" type="number" min="5" max="60" value="${esc(n.phut || 15)}"></div></div>
          <label class="tk-lab" for="sbMT">Mục tiêu bài học (mỗi dòng một mục tiêu)</label><textarea id="sbMT" rows="3">${esc((n.muc_tieu || []).join('\n'))}</textarea>
        </div>
        <h3>Các bước học</h3><div class="sb-cac-buoc">${(n.buoc || []).map(buocHtml).join('')}</div>
        <div class="tk-hang"><button type="button" class="tk-nut nho" data-sbf="them-buoc">+ Thêm bước</button></div>
        <h3>Câu hỏi luyện tập và tự kiểm tra</h3><div class="sb-cac-cau">${(n.cau_hoi || []).map((q, i) => cauHtml(q, i, '')).join('')}</div>
        <div class="tk-hang"><button type="button" class="tk-nut nho" data-sbf="them-cau">+ Thêm câu hỏi</button></div>
        <label class="tk-lab" for="sbGC">Thông tin cho giáo viên (không bắt buộc; mỗi dòng một ý)</label><textarea id="sbGC" rows="4" maxlength="1500">${esc(n.ghi_chu || '')}</textarea>
        <p class="tk-loi" role="alert" id="sbLoi"></p>
        <div class="tk-hang sb-chan">
          <button type="button" class="tk-nut" data-sbf="huy">Hủy</button>
          <button type="button" class="tk-nut" data-sbf="xem">Xem trước</button>
          ${daDang ? '' : '<button type="button" class="tk-nut vang" data-sbf="luu">Lưu nháp</button>'}
          ${AD ? `<button type="button" class="tk-nut xanh" data-sbf="${daDang ? 'luu' : 'luu-dang'}">${daDang ? 'Lưu thay đổi' : 'Lưu và đăng bài'}</button>`
               : '<button type="button" class="tk-nut xanh" data-sbf="luu-gui">Lưu và gửi Admin duyệt</button>'}
        </div>`;
      f.querySelector('#sbTim').addEventListener('input', e => { const v = f.querySelector('#sbMa').value; f.querySelector('#sbMa').innerHTML = chonMucHtml(v, e.target.value); });
    }
    async function moForm(r) {
      try { await layMucBai(); } catch (e) { A.thongBao(e.message, 'loi'); return; }
      sua = r ? JSON.parse(JSON.stringify(r)) : { id: null, ma_bai: '', trang_thai: 'nhap', noi_dung: { phut: 15, muc_tieu: [], buoc: [MAU_BUOC()], cau_hoi: [MAU_CAU(), MAU_CAU()], ghi_chu: '' } };
      (sua.noi_dung.cau_hoi || []).forEach(du4);
      (sua.noi_dung.buoc || []).forEach(b => { if (!KIEU[b.kieu]) b.kieu = 'doc'; (b.cau_hoi || []).forEach(du4); });
      veForm(); hien('form');
    }
    const giuForm = fn => { const d = docForm(); sua.ma_bai = d.ma_bai; sua.noi_dung = d.noi_dung; fn(sua.noi_dung); veForm(); };

    /* thu nhỏ ảnh điện thoại trước khi gửi (mạng vùng cao chậm): cạnh dài tối đa 1600 điểm ảnh, JPG */
    async function thuNho(file) {
      if (file.size < 600 * 1024 && /jpeg|png|webp/.test(file.type)) return file;
      try {
        const bm = await createImageBitmap(file), k = Math.min(1, 1600 / Math.max(bm.width, bm.height));
        const c = document.createElement('canvas'); c.width = Math.round(bm.width * k); c.height = Math.round(bm.height * k);
        c.getContext('2d').drawImage(bm, 0, 0, c.width, c.height);
        return await new Promise(ok => c.toBlob(b => ok(b || file), 'image/jpeg', 0.85));
      } catch (e) { return file; }
    }

    const xemCau = q => `<li><b>${esc(q.cau)}</b><ul>${(q.dap_an || []).filter(Boolean).map((d, j) => `<li>${j === q.dung ? '<b>✓ ' + esc(d) + '</b> (đúng)' : esc(d)}</li>`).join('')}</ul>${q.giai ? `<p class="tk-mut">Lời giải: ${esc(q.giai)}</p>` : ''}</li>`;
    function xemTruoc(r) {
      const n = r.noi_dung || {};
      $('.sb-xem').innerHTML = `<div class="tk-hang"><button class="tk-nut" data-sbx="ve">← Quay lại</button></div>
        <article class="tk-the sb-xem-bai"><p class="tk-mut">Xem trước – học viên thấy bài này trong lộ trình, ở mục ${esc(r.ma_bai || '(chưa chọn)')}</p>
        <h2>${esc(r.ten_bai || r.ma_bai || 'Bài chưa chọn mục')}</h2>
        ${(n.muc_tieu || []).length ? `<p><b>Mục tiêu:</b> ${esc(n.muc_tieu.join(' '))}</p>` : ''}
        ${(n.buoc || []).map((b, i) => `<section class="sb-xem-buoc"><h3>Bước ${i + 1}. ${esc(b.ten)} <small class="tk-mut">(${esc(KIEU[b.kieu] || KIEU.doc)})</small></h3>
          ${b.hd ? `<p><i>Cô giáo: ${esc(b.hd)}</i></p>` : ''}${b.anh && b.kieu !== 'tro' ? `<img src="api/anh-soan/${esc(b.anh)}" alt="Ảnh minh họa bước ${i + 1}">` : ''}
          ${b.kieu === 'tro' ? `<ol>${(b.cau_hoi || []).map(xemCau).join('')}</ol>` : `<ul>${(b.dong || []).map(d => `<li>${esc(d)} <span aria-hidden="true">🔊</span></li>`).join('')}</ul>`}</section>`).join('')}
        <h3>Câu hỏi luyện tập và tự kiểm tra (${(n.cau_hoi || []).length})</h3><ol>${(n.cau_hoi || []).map(xemCau).join('')}</ol>
        ${n.ghi_chu ? `<h3>Thông tin cho giáo viên</h3><ul>${String(n.ghi_chu).split('\n').filter(Boolean).map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
        <p class="tk-mut">Lời đọc dùng giọng máy của điện thoại. Học viên học bài theo các bước, rồi luyện tập và tự kiểm tra.</p></article>`;
    }
    let veVe = 'ds';

    /* ---------- sự kiện ---------- */
    goc.addEventListener('click', async e => {
      const b = e.target.closest('[data-sb],[data-sbloc],[data-sbf],[data-sbx]'); if (!b) return;
      if (b.dataset.sbloc !== undefined) { loc = b.dataset.sbloc; $$('[data-sbloc]').forEach(x => x.classList.toggle('on', x === b)); return taiDS(); }
      if (b.dataset.sbx === 've') return hien(veVe);
      if (b.dataset.xn && !b.dataset.xnOk) { b.dataset.xnOk = '1'; b.dataset.goc = b.textContent; b.textContent = b.dataset.xn; setTimeout(() => { if (b.isConnected) { b.textContent = b.dataset.goc; delete b.dataset.xnOk; } }, 4000); return; }
      const id = +b.dataset.id, r = ds.find(x => x.id === id);
      const sb = b.dataset.sb, f = b.dataset.sbf;
      try {
        if (sb === 'moi') return moForm(null);
        if (sb === 'sua') return moForm(r);
        if (sb === 'xem') { veVe = 'ds'; xemTruoc(r); return hien('xem'); }
        if (sb) {
          b.disabled = true;
          const nx = (goc.querySelector('#sbnx-' + id) || {}).value || '';
          if (sb === 'gui') { await A.goi('POST', `api/soan/${id}/gui`, {}); A.thongBao('Đã gửi bài cho Admin duyệt.', 'ok'); }
          if (sb === 'rut') { await A.goi('POST', `api/soan/${id}/rut`, {}); A.thongBao('Đã rút bài về nháp. Bạn sửa được rồi.', 'ok'); }
          if (sb === 'xoa') { await A.goi('DELETE', `api/soan/${id}`); A.thongBao('Đã xóa bài soạn.', 'ok'); }
          if (sb === 'dang') { await A.goi('POST', `api/qt/soan/${id}/dang`, { nhan_xet: nx }); A.thongBao('Đã đăng bài. Học viên thấy bài trong lộ trình khi mở lại ứng dụng.', 'ok'); mucBai = null; }
          if (sb === 'tra-lai') { await A.goi('POST', `api/qt/soan/${id}/tra-lai`, { nhan_xet: nx }); A.thongBao('Đã trả lại bài cho người soạn.', 'ok'); }
          if (sb === 'go') { await A.goi('POST', `api/qt/soan/${id}/go`, { nhan_xet: nx }); A.thongBao('Đã gỡ bài. Học viên không còn thấy bài này.', 'ok'); mucBai = null; }
          return taiDS();
        }
        /* trong biểu mẫu */
        const i = +b.dataset.i;
        if (f === 'them-buoc') return giuForm(n => n.buoc.push(MAU_BUOC()));
        if (f === 'xoa-buoc') return giuForm(n => n.buoc.splice(i, 1));
        if (f === 'len') return giuForm(n => { if (i > 0) [n.buoc[i - 1], n.buoc[i]] = [n.buoc[i], n.buoc[i - 1]]; });
        if (f === 'xuong') return giuForm(n => { if (i < n.buoc.length - 1) [n.buoc[i + 1], n.buoc[i]] = [n.buoc[i], n.buoc[i + 1]]; });
        if (f === 'bo-anh') return giuForm(n => { n.buoc[i].anh = ''; });
        if (f === 'them-cau') return giuForm(n => n.cau_hoi.push(MAU_CAU()));
        if (f === 'them-cau-tro') return giuForm(n => { (n.buoc[i].cau_hoi = n.buoc[i].cau_hoi || []).push(MAU_CAU()); });
        if (f === 'xoa-cau') { const pre = b.dataset.pre; return giuForm(n => (pre ? n.buoc[+pre.slice(1)].cau_hoi : n.cau_hoi).splice(i, 1)); }
        if (f === 'huy') { sua = null; hien('ds'); return; }
        if (f === 'xem') { const d = docForm(); const x = mucBai.find(m => m.ma_bai === d.ma_bai);
          veVe = 'form'; xemTruoc({ ma_bai: d.ma_bai, ten_bai: x ? `Bài ${x.so_bai}. ${x.ten}` : '', noi_dung: d.noi_dung }); return hien('xem'); }
        if (['luu', 'luu-gui', 'luu-dang'].includes(f)) {
          const d = docForm(), loiEl = $('#sbLoi'); loiEl.textContent = '';
          if (!d.ma_bai) { loiEl.textContent = 'Hãy chọn mục bài trong lộ trình.'; return; }
          b.disabled = true;
          try {
            const kq = sua.id ? await A.goi('PUT', `api/soan/${sua.id}`, d) : await A.goi('POST', 'api/soan', d);
            sua = kq.bai;
            if (f === 'luu-gui') await A.goi('POST', `api/soan/${sua.id}/gui`, {});
            if (f === 'luu-dang') { await A.goi('POST', `api/qt/soan/${sua.id}/dang`, {}); mucBai = null; }
            A.thongBao(f === 'luu-gui' ? 'Đã lưu và gửi Admin duyệt.' : f === 'luu-dang' ? 'Đã lưu và đăng bài.' : 'Đã lưu.', 'ok');
            loc = f === 'luu-gui' ? 'cho-duyet' : f === 'luu-dang' ? 'da-dang' : (sua.trang_thai || 'nhap');
            $$('[data-sbloc]').forEach(x => x.classList.toggle('on', x.dataset.sbloc === loc));
            sua = null; hien('ds'); taiDS();
          } catch (er) {
            loiEl.textContent = er.message + (sua && sua.id && f !== 'luu' ? ' Bài đã được lưu nháp; sửa xong bấm lại.' : '');
            if (sua && sua.id && sua.noi_dung) { /* đã tạo bài: lần lưu sau dùng PUT */ }
            b.disabled = false;
          }
          return;
        }
      } catch (er) { A.thongBao(er.message, 'loi'); b.disabled = false; }
    });
    goc.addEventListener('change', async e => {
      const ki = e.target.closest('.sb-kieu');
      if (ki) return giuForm(n => { const b = n.buoc[+ki.dataset.i]; if (b.kieu === 'tro' && !(b.cau_hoi || []).length) b.cau_hoi = [MAU_CAU(), MAU_CAU()]; });
      const inp = e.target.closest('[data-sbanh]'); if (!inp || !inp.files[0]) return;
      const i = +inp.dataset.sbanh, box = goc.querySelectorAll('.sb-buoc')[i].querySelector('.sb-anh');
      box.innerHTML = '<span class="tk-mut">Đang gửi ảnh…</span>';
      try {
        const blob = await thuNho(inp.files[0]);
        const kq = await A.guiTep('api/soan/anh', blob, pt => { box.innerHTML = `<span class="tk-mut">Đang gửi ảnh… ${pt}%</span>`; });
        giuForm(n => { n.buoc[i].anh = kq.anh; });
      } catch (er) { box.innerHTML = `<span class="tk-loi">${esc(er.message)}</span>`; }
    });
    taiDS();
    /* mở thẳng một bài soạn để sửa (từ mục Tự soạn từ PDF) */
    async function moSua(id) {
      try { const r = (await A.goi('GET', 'api/soan/' + id)).bai; await moForm(r); } catch (e) { A.thongBao(e.message, 'loi'); }
    }
    return { taiLai: taiDS, moSua };
  }
  window.BLS_SOAN_BAI = { mo };
})();
