/* Bản Làng Số V8 – phần tài khoản trong ứng dụng học (index.html).
   Nạp SAU api/khoi-dong.js và js/lo-trinh.js, TRƯỚC js/app.js.
   1. Đồng bộ tiến độ: tiến độ vẫn lưu trên máy (khóa cũ banlangso-v3) như V7.1, và được gửi lên máy chủ theo tài khoản.
      Lần đầu đăng nhập trên máy đã có tiến độ cũ (chưa đăng nhập) thì tiến độ đó được giữ và gửi lên tài khoản học viên.
   2. Thanh tài khoản trên đầu trang: tên, vai trò, Đổi mật khẩu, Đăng xuất.
   3. Mục "Nộp bài" (#bai-nop) cho học viên: ghi âm bài đọc, chụp ảnh bài viết, xem nhận xét và trạng thái duyệt.
   Mất mạng: ứng dụng vẫn học được như V7.1; tiến độ được gửi lên khi có mạng trở lại. */
(function () {
  'use strict';
  const P = window.BLS_PHIEN || null;
  const A = window.BLS_API;
  const KEY = 'banlangso-v3', OWN = 'banlangso-chu-so-huu', DIRTY = 'banlangso-chua-dong-bo', ROLE = 'banlangso-vai-tro';
  /* Bản 26: mở app lúc mất mạng (không có phiên) vẫn biết máy này của học viên nào để cho nộp bài vào hàng chờ */
  const UID = P ? String(P.nguoi_dung.id) : null;
  const ls = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* bộ nhớ đầy */ } },
    del: k => { try { localStorage.removeItem(k); } catch (e) { /* bỏ qua */ } } };
  const LT = (window.BLS_LO_TRINH || { lessons: [] }).lessons;
  /* Bản 28: mục "Dành cho GV" chỉ dành cho giáo viên và Admin; học viên không thấy (kể cả lúc mất mạng, theo vai trò đã lưu trên máy) */
  window.BLS_LA_HOC_VIEN = P ? P.nguoi_dung.vai_tro === 'hocvien' : ls.get(ROLE) === 'hocvien';
  if (window.BLS_LA_HOC_VIEN) document.documentElement.classList.add('la-hoc-vien');

  /* ---------- 0. Nội dung bài do Admin chỉnh: đổi tên hiển thị, tạm ẩn ---------- */
  window.BLS_AN = {};
  if (P && P.noi_dung) LT.forEach(x => { const o = P.noi_dung[x.ma_bai]; if (!o) return;
    if (o.ten_hien_thi) x.ten_hien_thi = o.ten_hien_thi;
    if (o.trang_thai === 'an' && P.nguoi_dung.vai_tro === 'hocvien') window.BLS_AN[x.ma_bai] = 1; });
  /* Bản 30: 10 bài TN&XH kỳ 3 (B01–B10) đang xây dựng (chưa có tệp ghi âm) – chưa mở cho học viên (bài kỳ 3 Admin soạn và đăng sau này hiện bình thường), trừ khi Admin chọn "Mở cho học viên".
     Giáo viên, Admin vẫn xem được để tiếp tục xây dựng. Học viên bấm vào thấy "Bài đang được chuẩn bị", không gặp màn hình trống. */
  if (window.BLS_LA_HOC_VIEN) LT.forEach(x => { if (/^TNXH-K3-B(0[1-9]|10)$/.test(x.ma_bai) && !(P && P.noi_dung && P.noi_dung[x.ma_bai] && P.noi_dung[x.ma_bai].trang_thai === 'duyet')) window.BLS_AN[x.ma_bai] = 1; });

  /* ---------- 1. tiến độ: chọn nguồn đúng trước khi app.js đọc localStorage ---------- */
  /* Bản 25: gộp tiến độ trên máy (học lúc mất mạng) với bản trên máy chủ (học trên máy khác), không bỏ bài nào đã học xong */
  function gopTienDo(may, chu) {
    if (!chu || typeof chu !== 'object') return may;
    const o = Object.assign({}, chu, may);
    ['done', 'started', 'v6kq'].forEach(k => { if (chu[k] || may[k]) o[k] = Object.assign({}, chu[k] || {}, may[k] || {}); });
    o.practice = Math.max(+may.practice || 0, +chu.practice || 0);
    if (Array.isArray(chu.tests) || Array.isArray(may.tests)) {
      const thay = new Set(), ds = [];
      [].concat(may.tests || [], chu.tests || []).forEach(t => { const k = JSON.stringify(t); if (!thay.has(k)) { thay.add(k); ds.push(t); } });
      o.tests = ds.slice(0, 20);
    }
    return o;
  }
  let canGuiNgay = false;
  if (P) {
    const toi = String(P.nguoi_dung.id), chu = ls.get(OWN), local = ls.get(KEY);
    if (chu === toi && ls.get(DIRTY) === '1' && local) {                                   /* có thay đổi lúc mất mạng: gộp với bản máy chủ rồi gửi lên */
      canGuiNgay = true;
      try { if (P.tien_do) ls.set(KEY, JSON.stringify(gopTienDo(JSON.parse(local), P.tien_do))); } catch (e) { /* giữ nguyên bản trên máy */ }
    }
    else if (P.tien_do) ls.set(KEY, JSON.stringify(P.tien_do));                         /* máy chủ là bản chính */
    else if (local && chu === toi) canGuiNgay = true;
    else if (local && chu == null && P.nguoi_dung.vai_tro === 'hocvien') canGuiNgay = true; /* tiến độ V7.1 trên máy: giữ lại cho học viên */
    else ls.del(KEY);                                                                    /* tiến độ của người khác trên máy dùng chung */
    ls.set(OWN, toi); ls.del(DIRTY); ls.set(ROLE, P.nguoi_dung.vai_tro);
  }
  let hen = null, banMoi = null;
  async function guiLen(s, giuKetNoi) {
    if (!P) return;
    try {
      await fetch('api/toi/tien-do', { method: 'PUT', credentials: 'same-origin', keepalive: !!giuKetNoi,
        headers: { 'Content-Type': 'application/json', 'X-BLS': '1' }, body: JSON.stringify({ tien_do: s }) })
        .then(r => { if (!r.ok) throw new Error(r.status); });
      ls.del(DIRTY);
    } catch (e) { ls.set(DIRTY, '1'); }
  }
  /* app.js gọi hàm này mỗi lần lưu tiến độ */
  /* Mất mạng khi mở app (không có phiên): vẫn đánh dấu "chưa đồng bộ" nếu máy này thuộc một tài khoản, để lần sau có mạng thì gửi lên */
  window.BLS_DONG_BO = s => { if (!P) { if (ls.get(OWN)) ls.set(DIRTY, '1'); return; } ls.set(DIRTY, '1'); banMoi = s; clearTimeout(hen); hen = setTimeout(() => guiLen(banMoi), 1500); };
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && banMoi && ls.get(DIRTY) === '1') { clearTimeout(hen); guiLen(banMoi, true); } });
  window.addEventListener('online', () => { if (ls.get(DIRTY) === '1') { try { guiLen(JSON.parse(ls.get(KEY) || '{}')); } catch (e) { /* bỏ qua */ } } });
  if (canGuiNgay) setTimeout(() => { try { guiLen(JSON.parse(ls.get(KEY) || '{}')); } catch (e) { /* bỏ qua */ } }, 300);
  window.BLS_TRUOC_DANG_XUAT = async () => {
    clearTimeout(hen);
    if (ls.get(DIRTY) === '1') { try { await guiLen(JSON.parse(ls.get(KEY) || '{}')); } catch (e) { /* bỏ qua */ } }
    try { await guiHangCho(); } catch (e) { /* bỏ qua */ }
    if (ls.get(DIRTY) !== '1') { ls.del(KEY); ls.del(OWN); ls.del(ROLE); }   /* máy dùng chung: không để lại tiến độ cho người sau */
  };

  /* ---------- 1b. Bản 26: hàng chờ nộp bài khi mất mạng ----------
     Bài ghi âm, ảnh bài viết nộp lúc mất mạng được lưu trong bộ nhớ của trình duyệt (IndexedDB) trên chính máy này,
     kèm mã tài khoản. Khi có mạng và đúng tài khoản đó đang đăng nhập, ứng dụng tự gửi lên giáo viên. Tối đa 20 bài chờ. */
  const HC = (function () {
    const TEN = 'banlangso-cho-nop', KHO = 'bai';
    const mo = () => new Promise((ok, hong) => { let r; try { r = indexedDB.open(TEN, 1); } catch (e) { return hong(e); }
      r.onupgradeneeded = () => r.result.createObjectStore(KHO, { keyPath: 'id', autoIncrement: true });
      r.onsuccess = () => ok(r.result); r.onerror = () => hong(r.error); });
    const lam = async (che, f) => { const d = await mo(); return new Promise((ok, hong) => { const t = d.transaction(KHO, che), q = f(t.objectStore(KHO));
      t.oncomplete = () => { d.close(); ok(q && q.result); }; t.onerror = t.onabort = () => { d.close(); hong(t.error); }; }); };
    return { co: () => { try { return !!window.indexedDB; } catch (e) { return false; } },
      tat: async uid => ((await lam('readonly', k => k.getAll())) || []).filter(x => x.uid === uid),
      them: x => lam('readwrite', k => k.add(x)), sua: x => lam('readwrite', k => k.put(x)), xoa: id => lam('readwrite', k => k.delete(id)) };
  })();
  let dangGuiHC = false, sauHangCho = null;
  /* bản 27: mỗi bài nộp có mã gửi riêng (ma_gui). Gửi lại cùng một bài (mất mạng lúc máy chủ đã nhận) thì máy chủ trả bài cũ, không tạo bài trùng. */
  const maGui = () => { try { return [...crypto.getRandomValues(new Uint8Array(12))].map(b => b.toString(16).padStart(2, '0')).join(''); } catch (e) { return Date.now().toString(16) + Math.random().toString(16).slice(2, 12); } };
  const urlNop = x => `api/toi/bai-nop?ma_bai=${encodeURIComponent(x.ma_bai)}&loai=${x.loai}&ghi_chu=${encodeURIComponent(x.ghi_chu || '')}${x.ma_gui ? '&ma_gui=' + x.ma_gui : ''}`;
  /* Gửi các bài đang chờ của tài khoản đang đăng nhập. Mất mạng giữa chừng thì dừng, lần sau gửi tiếp.
     Máy chủ từ chối (tệp quá lớn, tạm dừng nhận bài…) thì ghi lý do vào bài chờ, không tự gửi lại bài đó. */
  async function guiHangCho(caLoi) {
    if (!P || !UID || dangGuiHC || !HC.co() || navigator.onLine === false) return 0;
    dangGuiHC = true; let n = 0;
    try {
      for (const x of await HC.tat(UID)) {
        if (x.loi && !caLoi) continue;
        try { await A.guiTep(urlNop(x), x.tep); await HC.xoa(x.id); n++; }
        catch (e) { if (e.mat_mang || e.status === 401) break; x.loi = e.message; await HC.sua(x); }
      }
    } catch (e) { /* bộ nhớ máy không đọc được: bỏ qua */ }
    dangGuiHC = false;
    if (n) { A.thongBao(`Đã có mạng: gửi ${n} bài chờ cho giáo viên.`, 'ok'); }
    if (sauHangCho) sauHangCho();
    return n;
  }
  window.addEventListener('online', () => setTimeout(guiHangCho, 800));
  if (P) setTimeout(guiHangCho, 1500);

  /* ---------- 2. giao diện tài khoản (sau khi trang dựng xong) ---------- */
  const esc = t => String(t == null ? '' : t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  function dungGiaoDien() {
    const $ = s => document.querySelector(s);
    /* có phiên: theo vai trò thật; mất mạng: theo vai trò đã nhớ trên máy (chỉ để hiện mục Nộp bài vào hàng chờ) */
    const laHV = P ? P.nguoi_dung.vai_tro === 'hocvien' : (ls.get(ROLE) === 'hocvien' && !!ls.get(OWN) && HC.co());
    if (!laHV) document.querySelectorAll('[data-r="bai-nop"]').forEach(a => a.remove());
    else document.querySelector('nav.tabs').classList.add('co-nop');
    const vung = document.createElement('div'); vung.className = 'tk-chip';
    if (!P) {
      kiemTraKetNoi(vung);
      window.addEventListener('online', () => kiemTraKetNoi(vung));
      window.addEventListener('offline', () => kiemTraKetNoi(vung));
    } else {
      const nd = P.nguoi_dung;
      vung.innerHTML = `<button class="tk-chip-nut" aria-expanded="false" aria-controls="tkMenu"><span class="tk-av" aria-hidden="true">${esc((nd.ho_ten || '?').trim().split(/\s+/).pop().charAt(0).toUpperCase())}</span><span class="tk-chip-ten"><b>${esc(nd.ho_ten)}</b><small>${esc(nd.ten_vai_tro)}</small></span></button>
        <div class="tk-menu" id="tkMenu" hidden>
          ${nd.vai_tro === 'admin' ? '<a href="quan-tri.html">Trang quản trị</a>' : ''}${nd.vai_tro === 'giaovien' ? '<a href="giao-vien.html">Trang giáo viên</a>' : ''}
          ${laHV ? '<a href="#bai-nop">Bài nộp của tôi</a>' : ''}
          <a href="dang-nhap.html?doi-mat-khau=1">Đổi mật khẩu</a><button type="button" data-dang-xuat>Đăng xuất</button></div>`;
      const nut = vung.querySelector('.tk-chip-nut'), menu = vung.querySelector('.tk-menu');
      nut.addEventListener('click', () => { menu.hidden = !menu.hidden; nut.setAttribute('aria-expanded', String(!menu.hidden)); });
      document.addEventListener('click', e => { if (!vung.contains(e.target)) { menu.hidden = true; nut.setAttribute('aria-expanded', 'false'); } });
      menu.addEventListener('click', e => { if (e.target.closest('[data-dang-xuat]')) A.dangXuat(); else menu.hidden = true; });
      if (nd.phai_doi_mk) {
        const bn = document.createElement('div'); bn.className = 'tk-banner';
        bn.innerHTML = 'Bạn đang dùng mật khẩu thử nghiệm. <a href="dang-nhap.html?doi-mat-khau=1">Đổi mật khẩu</a>';
        document.querySelector('header.top').before(bn);
      }
    }
    document.querySelector('header.top .wrap').appendChild(vung);
    if (laHV) ganNopBai();
  }

  /* Không có phiên đăng nhập (api/khoi-dong.js không nạp được): tìm đúng lý do, không mặc định là "mất mạng".
     - Máy báo mất mạng, hoặc gọi máy chủ bị lỗi kết nối      -> "Đang học khi mất mạng"
     - Máy chủ trả 401 (hết phiên) / 403 (phải đổi mật khẩu)  -> chuyển sang trang đăng nhập
     - Máy chủ trả 200 (trang cũ lấy từ bộ nhớ đệm lúc mất mạng) -> tải lại trang một lần
     - Không có máy chủ tài khoản (mở tệp trực tiếp, máy chủ tĩnh) -> báo rõ "chưa chạy máy chủ" */
  async function kiemTraKetNoi(vung) {
    const hien = (chu, giaiThich) => { vung.innerHTML = '<span class="tk-ngoai"' + (giaiThich ? ' title="' + esc(giaiThich) + '"' : '') + '>' + esc(chu) + '</span>'; };
    if (location.protocol === 'file:') return hien('Chưa chạy máy chủ: chưa đăng nhập', 'Bạn đang mở tệp index.html trực tiếp. Hãy chạy máy chủ (npm start) rồi mở http://localhost:8080 để đăng nhập.');
    if (navigator.onLine === false) return hien('Đang học khi mất mạng');
    let r;
    try { r = await fetch('api/toi', { credentials: 'same-origin', cache: 'no-store' }); }
    catch (e) { return hien('Đang học khi mất mạng', 'Không kết nối được máy chủ. Có mạng trở lại, hãy tải lại trang.'); }
    let d = null; try { d = await r.json(); } catch (e) { /* không phải máy chủ Bản Làng Số */ }
    if (r.status === 401 && d) { location.replace('dang-nhap.html'); return; }
    if (r.status === 403 && d && d.phai_doi_mk) { location.replace('dang-nhap.html?doi-mat-khau=1'); return; }
    if (r.ok && d && d.nguoi_dung) {
      let daTai = null; try { daTai = sessionStorage.getItem('bls-tai-lai'); } catch (e) { /* bỏ qua */ }
      if (!daTai) { try { sessionStorage.setItem('bls-tai-lai', '1'); } catch (e) { /* bỏ qua */ } location.reload(); return; }
    }
    hien('Chưa chạy máy chủ: chưa đăng nhập', 'Trang đang được mở bằng máy chủ tĩnh, không có phần đăng nhập và lưu tiến độ. Hãy chạy máy chủ của ứng dụng (npm start), xem HUONG-DAN-TRIEN-KHAI.md.');
  }
  if (P) { try { sessionStorage.removeItem('bls-tai-lai'); } catch (e) { /* bỏ qua */ } }

  /* ---------- 3. Nộp bài cho giáo viên ---------- */
  function ganNopBai() {
    const $ = s => document.querySelector(s), goc = $('#nopBai');
    if (!goc) return;
    const S = () => { try { return JSON.parse(ls.get(KEY) || '{}'); } catch (e) { return {}; } };
    const V6 = window.BLS_V6 || { BAI: {} };
    const coHL = x => !!V6.BAI[x.ma_bai] && !window.BLS_AN[x.ma_bai];
    const gan = LT.filter(coHL), khac = LT.filter(x => !coHL(x) && !window.BLS_AN[x.ma_bai]);
    const opt = x => `<option value="${esc(x.ma_bai)}">Bài ${x.so_bai}. ${esc(x.ten_hien_thi)}</option>`;
    const nhom = {}; khac.forEach(x => { const k = `${x.mon} · Kỳ ${x.ky}`; (nhom[k] = nhom[k] || []).push(x); });
    $('#nbBai').innerHTML = `<optgroup label="Bài đang có học liệu">${gan.map(opt).join('')}</optgroup>` +
      Object.entries(nhom).map(([k, ds]) => `<optgroup label="${esc(k)}">${ds.map(opt).join('')}</optgroup>`).join('');
    const chonMacDinh = () => { const s = S(), m = (s.v5 && s.v5.last) || (gan[0] && gan[0].ma_bai); if (m && [...$('#nbBai').options].some(o => o.value === m)) $('#nbBai').value = m; };
    if (P && P.cai_dat && !P.cai_dat.cho_phep_nop_bai) $('#nbTamDung').hidden = false;
    const uid = UID || ls.get(OWN);

    /* --- ghi âm --- */
    let rec = null, khuc = [], blobAm = null, dem = null, luong = null;
    const coGhiAm = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
    if (!coGhiAm) { $('#amGhi').hidden = true; $('#amDuPhong').hidden = false; }
    const kieuAm = () => ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus'].find(t => { try { return MediaRecorder.isTypeSupported(t); } catch (e) { return false; } }) || '';
    function datAm(b) { blobAm = b; const u = URL.createObjectURL(b); $('#amNghe').src = u; $('#amKQ').hidden = false; $('#amNop').disabled = false; }
    $('#amGhi').addEventListener('click', async () => {
      if (rec && rec.state === 'recording') { rec.stop(); return; }
      try { luong = await navigator.mediaDevices.getUserMedia({ audio: true }); }
      catch (e) { A.thongBao('Máy chưa cho dùng micrô. Hãy bấm "Cho phép" khi máy hỏi, hoặc chọn tệp ghi âm có sẵn.', 'loi'); $('#amDuPhong').hidden = false; return; }
      const t = kieuAm(); khuc = []; rec = new MediaRecorder(luong, t ? { mimeType: t } : undefined);
      rec.ondataavailable = e => { if (e.data && e.data.size) khuc.push(e.data); };
      rec.onstop = () => { clearInterval(dem); luong.getTracks().forEach(x => x.stop()); $('#amGhi').classList.remove('dang-ghi'); $('#amGhiChu').textContent = 'Ghi âm lại';
        datAm(new Blob(khuc, { type: (rec.mimeType || t || 'audio/webm').split(';')[0] })); };
      rec.start(); const bd = Date.now(); $('#amGhi').classList.add('dang-ghi'); $('#amGhiChu').textContent = 'Dừng ghi (0 giây)';
      dem = setInterval(() => { const g = Math.round((Date.now() - bd) / 1000); $('#amGhiChu').textContent = `Dừng ghi (${g} giây)`; if (g >= 300) rec.stop(); }, 500);
    });
    $('#amTep').addEventListener('change', e => { const f = e.target.files[0]; if (f) datAm(f); });

    /* --- ảnh bài viết: thu nhỏ còn tối đa 1600 điểm ảnh để gửi nhanh qua mạng yếu --- */
    let blobAnh = null;
    async function thuNho(f) {
      try {
        const bmp = await createImageBitmap(f, { imageOrientation: 'from-image' });
        const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height)), c = document.createElement('canvas');
        c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k); c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
        const b = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.85));
        return b && b.size < f.size ? b : f;
      } catch (e) { return f; }
    }
    async function datAnh(f) { if (!f) return; blobAnh = await thuNho(f); $('#anhXem').src = URL.createObjectURL(blobAnh); $('#anhKQ').hidden = false; $('#anhNop').disabled = false; }
    $('#anhChup').addEventListener('change', e => datAnh(e.target.files[0]));
    $('#anhChon').addEventListener('change', e => datAnh(e.target.files[0]));

    async function nop(loai, blob, nut, tienDo) {
      if (!blob) return;
      const maBai = $('#nbBai').value; if (!maBai) { A.thongBao('Hãy chọn bài học trước.', 'loi'); return; }
      nut.disabled = true; const cu = nut.textContent;
      const bai = { uid, ma_bai: maBai, loai, ghi_chu: $('#nbLoiNhan').value.slice(0, 300), tep: blob, luc: Date.now(), ma_gui: maGui() };
      const xongForm = () => { if (loai === 'ghi-am') { blobAm = null; $('#amKQ').hidden = true; } else { blobAnh = null; $('#anhKQ').hidden = true; $('#anhChup').value = ''; $('#anhChon').value = ''; }
        $('#nbLoiNhan').value = ''; taiDanhSach(); };
      /* mất mạng: cất bài vào hàng chờ trên máy, có mạng sẽ tự gửi */
      const xepCho = async () => {
        if (!HC.co() || !uid) return false;
        try { if ((await HC.tat(uid)).length >= 20) { A.thongBao('Đang có 20 bài chờ gửi. Hãy đợi có mạng để gửi bớt rồi nộp tiếp.', 'loi'); return true; }
          await HC.them(bai); A.thongBao('Đang mất mạng. Bài đã được lưu trên máy, có mạng sẽ tự gửi cho giáo viên.', 'ok'); xongForm(); return true;
        } catch (e) { return false; }
      };
      try {
        if (!P || navigator.onLine === false) { if (await xepCho()) return; }
        await A.guiTep(urlNop(bai), blob, p => { nut.textContent = `Đang gửi… ${p}%`; });
        A.thongBao('Đã nộp bài cho giáo viên. Giỏi lắm!', 'ok'); try { window.BLS_play && window.BLS_play('dung-roi'); } catch (e) { /* bỏ qua */ }
        xongForm();
      } catch (e) { if (!(e.mat_mang && await xepCho())) { A.thongBao(e.message, 'loi'); nut.disabled = false; } }
      finally { nut.textContent = cu; }
    }
    $('#amNop').addEventListener('click', e => nop('ghi-am', blobAm, e.currentTarget));
    $('#anhNop').addEventListener('click', e => nop('anh-viet', blobAnh, e.currentTarget));

    const tenBaiCho = ma => { const x = LT.find(b => b.ma_bai === ma); return x ? `Bài ${x.so_bai}. ${x.ten_hien_thi}` : ma; };
    async function veHangCho() {
      let ds = []; try { if (HC.co() && uid) ds = await HC.tat(uid); } catch (e) { ds = []; }
      let el = $('#nbCho'); if (!el) { el = document.createElement('div'); el.id = 'nbCho'; el.className = 'tk-ds'; $('#nbDS').before(el); }
      el.innerHTML = ds.map(x => `<article class="tk-bai wait"><header><div><b>${esc(tenBaiCho(x.ma_bai))}</b><div class="tk-mut">${A.LOAI[x.loai]} · lưu trên máy lúc ${esc(new Date(x.luc).toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' }))}</div></div><span class="tk-tt wait">${x.loi ? 'Chưa gửi được' : 'Chờ có mạng để gửi'}</span></header>
        ${x.loi ? `<p class="tk-loi">${esc(x.loi)}</p>` : '<p class="tk-mut">Bài đang nằm trên máy này. Khi có mạng, ứng dụng tự gửi cho giáo viên. Đừng xóa dữ liệu trình duyệt trước khi bài được gửi.</p>'}
        <div class="tk-hang">${x.loi ? `<button class="tk-nut nho" data-gui-lai="${x.id}">Gửi lại</button>` : ''}<button class="tk-nut nho" data-bo-cho="${x.id}">Bỏ bài này</button></div></article>`).join('');
    }
    sauHangCho = () => { veHangCho(); if (P && navigator.onLine !== false) taiDaNop(); };
    goc.addEventListener('click', async e => {
      const bo = e.target.closest('[data-bo-cho]'), gl = e.target.closest('[data-gui-lai]');
      if (bo) { if (bo.dataset.xacNhan !== '1') { bo.dataset.xacNhan = '1'; bo.textContent = 'Bấm lần nữa để bỏ'; return; }
        try { await HC.xoa(+bo.dataset.boCho); } catch (er) { /* bỏ qua */ } veHangCho(); }
      if (gl) { gl.disabled = true; await guiHangCho(true); }
    });
    async function taiDanhSach() { await veHangCho(); return taiDaNop(); }
    async function taiDaNop() {
      const el = $('#nbDS');
      if (!P || !navigator.onLine) { el.innerHTML = '<p class="tk-trong">Đang mất mạng. Có mạng trở lại thì mở lại mục này để xem nhận xét của giáo viên.</p>'; return; }
      try {
        const r = await A.goi('GET', 'api/toi/bai-nop');
        el.innerHTML = r.bai_nop.length ? r.bai_nop.map(b => { const [tt, lop] = A.TT[b.trang_thai];
          return `<article class="tk-bai ${lop}"><header><div><b>${esc(b.ten_bai)}</b><div class="tk-mut">${A.LOAI[b.loai]} · ${esc(A.ngay(b.nop_luc))}</div></div><span class="tk-tt ${lop}">${tt}</span></header>
            ${b.loai === 'ghi-am' ? `<audio controls preload="none" src="${esc(b.tep)}"></audio>` : `<img class="tk-anh-nho" src="${esc(b.tep)}" alt="Ảnh bài viết đã nộp" loading="lazy">`}
            ${b.nhan_xet ? `<p class="tk-nx"><b>Cô/thầy ${esc(b.nguoi_duyet || '')} nhận xét:</b> ${esc(b.nhan_xet)}</p>` : b.trang_thai === 'da-duyet' ? `<p class="tk-nx"><b>${esc(b.nguoi_duyet || 'Giáo viên')}</b> đã duyệt bài.</p>` : ''}
            ${b.trang_thai === 'lam-lai' ? '<p class="tk-mut">Hãy làm lại rồi nộp bài mới ở trên.</p>' : ''}
            ${b.trang_thai === 'cho-duyet' ? `<button class="tk-nut nho" data-rut="${b.id}">Rút bài này</button>` : ''}</article>`; }).join('')
          : '<p class="tk-trong">Bạn chưa nộp bài nào. Hãy ghi âm bài đọc hoặc chụp ảnh bài viết ở trên.</p>';
        const cho = r.bai_nop.filter(b => b.trang_thai === 'lam-lai').length;
        document.querySelectorAll('.tk-dem-nop').forEach(s => { s.textContent = cho || ''; });
      } catch (e) { el.innerHTML = `<p class="tk-loi">${esc(e.message)}</p>`; }
    }
    $('#nbDS').addEventListener('click', async e => {
      const b = e.target.closest('[data-rut]'); if (!b) return;
      if (b.dataset.xacNhan !== '1') { b.dataset.xacNhan = '1'; b.textContent = 'Bấm lần nữa để rút bài'; return; }
      try { await A.goi('DELETE', `api/toi/bai-nop/${b.dataset.rut}`); A.thongBao('Đã rút bài.', 'ok'); taiDanhSach(); } catch (er) { A.thongBao(er.message, 'loi'); }
    });
    const khiVao = () => { if (location.hash === '#bai-nop') { chonMacDinh(); taiDanhSach(); } };
    window.addEventListener('hashchange', khiVao); khiVao();
    taiDanhSach();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', dungGiaoDien); else dungGiaoDien();
})();
