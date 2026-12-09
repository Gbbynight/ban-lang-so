/* BẢN LÀNG SỐ V8 – LUYỆN PHÁT ÂM CÓ CHẤM ĐIỂM
   - Người học bấm micro, đọc tiếng/từ/câu; trình duyệt chuyển giọng nói thành chữ (Web Speech API, vi-VN);
     ứng dụng so khớp từng tiếng với chữ mẫu theo 3 phần: âm đầu, vần, thanh điệu, rồi chấm điểm 0–100
     và chỉ ra phần đọc chưa đúng.
   - Điểm chỉ để tham khảo: máy có thể nghe nhầm khi ồn hoặc khi giọng địa phương. Giáo viên vẫn là người nghe, sửa chính.
   - Ứng dụng KHÔNG lưu, KHÔNG gửi giọng nói. Riêng bước nhận dạng do trình duyệt làm: Chrome/Edge gửi âm thanh
     tới máy chủ nhận dạng của Google/Microsoft, Safari dùng dịch vụ của Apple. Lần đầu dùng phải bấm đồng ý.
   - Máy/trình duyệt không hỗ trợ (Firefox, mở bằng file://, mất mạng…): chuyển sang "Ghi âm, nghe lại, tự so sánh",
     bản ghi chỉ nằm trong bộ nhớ trang, đóng trang là mất.
   - Chỉ lấy tiếng, từ, câu của 10 bài đầu (js/hoc-lieu-v6.js). Không chấm âm/chữ cái đứng riêng ("bờ", "cờ")
     vì máy nhận dạng không nhận ra đúng các âm này. */
(function () {
  'use strict';

  /* =================== PHẦN CHẤM ĐIỂM (không phụ thuộc giao diện) =================== */
  const DAU = { '̀': 'huyền', '́': 'sắc', '̉': 'hỏi', '̃': 'ngã', '̣': 'nặng' };
  const SO = { 0: 'không', 1: 'một', 2: 'hai', 3: 'ba', 4: 'bốn', 5: 'năm', 6: 'sáu', 7: 'bảy', 8: 'tám', 9: 'chín', 10: 'mười' };
  const AM_DAU = ['ngh', 'ng', 'nh', 'ch', 'gh', 'gi', 'kh', 'ph', 'th', 'tr', 'qu', 'b', 'c', 'd', 'đ', 'g', 'h', 'k', 'l', 'm', 'n', 'p', 'r', 's', 't', 'v', 'x'];
  /* cùng cách đọc, khác cách viết */
  const CUNG_AM = { c: 'k', k: 'k', gh: 'g', g: 'g', ngh: 'ng', ng: 'ng' };
  /* giọng miền Bắc đọc giống nhau: máy có thể viết theo cách nào cũng được, không tính lỗi người đọc */
  const DONG_AM_BAC = { d: 'z', gi: 'z', r: 'z', ch: 'ch', tr: 'ch', s: 's', x: 's' };

  function tachThanh(s) {
    let th = 'ngang', goc = '';
    for (const ch of s.normalize('NFD')) { if (DAU[ch]) th = DAU[ch]; else goc += ch }
    return { goc: goc.normalize('NFC'), thanh: th };
  }
  function phanTich(tieng) {
    const { goc, thanh } = tachThanh(tieng.toLowerCase());
    let dau = '';
    for (const o of AM_DAU) if (goc.startsWith(o)) { dau = o; break }
    let van = goc.slice(dau.length);
    if (dau === 'gi' && !van) van = 'i';                     /* gì, gỉ */
    if (van === 'y') van = 'i';                               /* ly / li, kỷ / kỉ */
    return { tieng: tieng, goc, dau, van, thanh };
  }
  function chuanHoa(text) {
    return String(text || '').normalize('NFC').toLowerCase()
      .replace(/\d+/g, m => SO[+m] !== undefined ? ' ' + SO[+m] + ' ' : ' ' + m + ' ')
      .replace(/[^\p{L}\p{M}\s]/gu, ' ')
      .split(/\s+/).filter(Boolean);
  }
  function giongChu(a, b) {   /* 0..1 theo khoảng cách sửa chữ */
    if (a === b) return 1;
    const m = a.length, n = b.length; if (!m || !n) return 0;
    const d = Array.from({ length: m + 1 }, (_, i) => [i]); for (let j = 1; j <= n; j++) d[0][j] = j;
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return 1 - d[m][n] / Math.max(m, n);
  }
  /* so một tiếng mẫu với một tiếng máy nghe được */
  function soTieng(mau, nghe) {
    const a = phanTich(mau), b = phanTich(nghe), loi = [];
    let dongAm = false, sDau, sVan, sThanh;
    const ka = CUNG_AM[a.dau] || a.dau, kb = CUNG_AM[b.dau] || b.dau;
    if (ka === kb) sDau = 1;
    else if (DONG_AM_BAC[a.dau] && DONG_AM_BAC[a.dau] === DONG_AM_BAC[b.dau]) { sDau = 1; dongAm = true }
    else { sDau = 0; loi.push({ loai: 'dau', can: a.dau, nghe: b.dau }) }
    if (a.van === b.van) sVan = 1; else { sVan = .5 * giongChu(a.van, b.van); loi.push({ loai: 'van', can: a.van, nghe: b.van }) }
    if (a.thanh === b.thanh) sThanh = 1; else { sThanh = 0; loi.push({ loai: 'thanh', can: a.thanh, nghe: b.thanh }) }
    return { diem: Math.round(100 * (.3 * sDau + .45 * sVan + .25 * sThanh)), loi, dongAm };
  }
  /* gióng hàng các tiếng (quy hoạch động), cho tổng điểm lớn nhất */
  function soCau(mauText, ngheText) {
    const T = chuanHoa(mauText), H = chuanHoa(ngheText), n = T.length, m = H.length;
    const sim = T.map(t => H.map(h => soTieng(t, h)));
    const dp = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));
    for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++)
      dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1] + (sim[i - 1][j - 1].diem >= 25 ? sim[i - 1][j - 1].diem : -1));
    const kq = Array(n).fill(null); let i = n, j = m, thua = 0;
    while (i > 0 && j > 0) {
      const s = sim[i - 1][j - 1];
      if (s.diem >= 25 && dp[i][j] === dp[i - 1][j - 1] + s.diem) { kq[i - 1] = { mau: T[i - 1], nghe: H[j - 1], ...s }; i--; j-- }
      else if (dp[i][j] === dp[i - 1][j]) i--;
      else { j--; thua++ }
    }
    thua += j;
    const tung = T.map((t, k) => kq[k] || { mau: t, nghe: null, diem: 0, loi: [{ loai: 'thieu' }], dongAm: false });
    const tb = n ? tung.reduce((s, x) => s + x.diem, 0) / n : 0;
    const diem = Math.max(0, Math.round(tb - Math.min(15, thua * 4)));   /* đọc thừa nhiều tiếng: trừ nhẹ */
    return { diem, tung, thua, nghe: ngheText };
  }
  /* chọn cách nghe (trong các phương án máy đưa ra) khớp nhất */
  function chamDiem(mauText, cacPhuongAn) {
    let tot = null;
    (cacPhuongAn || []).forEach(p => { const r = soCau(mauText, p); if (!tot || r.diem > tot.diem) tot = r });
    return tot || soCau(mauText, '');
  }
  window.BLS_V8_CHAM = { phanTich, chuanHoa, soTieng, soCau, chamDiem };

  /* =================== PHẦN GIAO DIỆN =================== */
  window.BLS_V8_PHATAM = function (A) {
    const V6 = window.BLS_V6; if (!V6) return null;
    const { play, probe, AST, toast, openSheet, save, ic, SPK, esc, stopSay } = A;
    const S = () => { const s = A.getS(); s.v8 = s.v8 || {}; s.v8.diem = s.v8.diem || {}; return s };
    const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const MIC = ic('i-mic');
    let tatCham = '';   /* lý do tắt chấm điểm trong phiên này (lỗi mạng, dịch vụ bị tắt…) */

    /* ---------- danh sách mục luyện đọc từ 10 bài ---------- */
    const BAI = [];
    Object.keys(V6.BAI).forEach(ma => {
      const b = V6.BAI[ma], seen = new Set(), items = [];
      const add = (t, a) => { t = String(t || '').trim(); if (!t || seen.has(t) || !chuanHoa(t).length) return; seen.add(t); items.push({ t, a, loai: /[.!?]$/.test(t) || chuanHoa(t).length > 3 ? 'Câu' : chuanHoa(t).length > 1 ? 'Từ' : 'Tiếng' }) };
      b.buoc.forEach(s => {
        if (s.k === 'danhvan') s.items.forEach(x => add(x.t, x.a));
        if (s.k === 'tu') s.items.forEach(x => add(x.t, x.a));
        if (s.k === 'cau') s.items.forEach(x => add(x.t, x.a));
      });
      const thu = { Tiếng: 0, Từ: 1, Câu: 2 }; items.sort((x, y) => thu[x.loai] - thu[y.loai]);
      if (items.length) BAI.push({ ma, so: b.so, ten: b.ten, items });
    });
    const TIM = {}; BAI.forEach(b => b.items.forEach(x => { if (!TIM[x.t]) TIM[x.t] = x }));

    /* ---------- máy này dùng được cách nào ---------- */
    function cheDo() {
      if (SR && window.isSecureContext && !tatCham) return 'cham';
      if (window.isSecureContext && navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder) return 'ghi';
      return 'tu';
    }
    function lyDo() {
      if (tatCham) return tatCham;
      if (!window.isSecureContext) return 'Trang đang mở bằng tệp trên máy hoặc đường link không có HTTPS, nên trình duyệt không cho dùng micro. Hãy mở bằng đường link HTTPS (GitHub Pages).';
      if (!SR) return 'Trình duyệt này chưa có chức năng nhận dạng giọng nói (thường gặp ở Firefox). Hãy dùng Chrome trên Android/máy tính, hoặc Safari trên iPhone để được chấm điểm.';
      return '';
    }

    /* ---------- lời nhận xét ---------- */
    const GOI_Y_THANH = { ngang: 'giọng đều, không lên không xuống', huyền: 'giọng đi xuống nhẹ', sắc: 'giọng đi lên cao', hỏi: 'giọng xuống rồi vòng lên', ngã: 'giọng đi lên, hơi ngắt ở giữa', nặng: 'giọng xuống thấp, ngắn và dứt khoát' };
    const TEN_THANH = t => t === 'ngang' ? 'thanh ngang (không dấu)' : 'dấu ' + t;
    const xep = d => d >= 85 ? 'tot' : d >= 60 ? 'kha' : 'yeu';
    const LOI_CHUNG = { tot: 'Rất tốt! Bạn đọc rõ ràng.', kha: 'Gần đúng rồi! Sửa thêm chỗ màu vàng nhé.', yeu: 'Cần luyện thêm. Nghe cô đọc mẫu rồi đọc lại nhé.' };
    function nhanXet(x) {
      if (x.loi[0] && x.loi[0].loai === 'thieu') return `Máy chưa nghe thấy tiếng <b>«${esc(x.mau)}»</b>. Hãy đọc to, rõ tiếng này.`;
      const out = [];
      x.loi.forEach(l => {
        if (l.loai === 'dau') out.push(`Âm đầu: cần đọc <b>${esc(l.can || '(không có)')}</b>, máy nghe giống <b>${esc(l.nghe || '(không có)')}</b>.`);
        if (l.loai === 'van') out.push(`Vần: cần đọc <b>${esc(l.can)}</b>, máy nghe giống <b>${esc(l.nghe || '(không có)')}</b>.`);
        if (l.loai === 'thanh') out.push(`Thanh: cần <b>${TEN_THANH(l.can)}</b> (${GOI_Y_THANH[l.can]}), máy nghe ra ${TEN_THANH(l.nghe)}.`);
      });
      if (!out.length && x.dongAm) return `Tiếng <b>«${esc(x.mau)}»</b>: máy viết là «${esc(x.nghe)}», hai tiếng này đọc giống nhau ở giọng miền Bắc nên vẫn tính đúng.`;
      if (!out.length) return '';
      return `Tiếng <b>«${esc(x.mau)}»</b> (máy nghe ra «${esc(x.nghe)}»): ` + out.join(' ');
    }
    const sao = d => { const n = d >= 85 ? 3 : d >= 60 ? 2 : d >= 30 ? 1 : 0; return `<span class="pa-sao" aria-label="${n} trên 3 sao">${[0, 1, 2].map(k => `<svg viewBox="0 0 24 24" class="${k < n ? 'on' : ''}" aria-hidden="true"><use href="#i-star"/></svg>`).join('')}</span>` };

    /* ---------- khung luyện một mục ---------- */
    const DONG_Y = `<div class="pa-dongy" data-pa-dongy><p><b>Trước khi dùng micro, xin đọc:</b></p><ul>
      <li>Ứng dụng <b>không lưu, không ghi lại</b> giọng của bạn.</li>
      <li>Để chuyển giọng nói thành chữ, trình duyệt sẽ gửi âm thanh lúc bạn đọc tới dịch vụ nhận dạng giọng nói của hãng làm trình duyệt (Google với Chrome, Microsoft với Edge, Apple với Safari). Cần có mạng Internet.</li>
      <li>Chỉ đọc chữ trên màn hình. Không nói tên, số điện thoại, địa chỉ khi đang bấm micro.</li>
      <li>Điểm do máy tính chỉ để tham khảo; máy có thể nghe nhầm khi ồn. Giáo viên vẫn là người nghe, sửa chính.</li></ul>
      <div class="row" style="justify-content:flex-start"><button class="btn pri sm" data-pa-ok>Tôi đồng ý, dùng micro</button><button class="btn ghost sm" data-pa-khong>Không dùng micro</button></div></div>`;
    function khung(x, box) {
      const tg = chuanHoa(x.t), daCo = S().v8.diem[x.t];
      box.innerHTML = `<div class="pa" data-pa>
        <p class="pa-loai">${x.loai}${daCo ? ` · Điểm cao nhất: <b>${daCo.b}</b>` : ''}</p>
        <p class="pa-t ${x.loai === 'Câu' ? 'cau' : ''}" aria-label="${esc(x.t)}">${x.t.split(/\s+/).map(w => `<span>${esc(w)}</span>`).join(' ')}</p>
        <div class="row pa-nut"><button class="btn gold" data-audio="${x.a}" aria-label="Nghe cô đọc mẫu ${esc(x.t)}">${SPK}Nghe mẫu</button><span data-pa-chinh></span></div>
        <p class="pa-live" role="status" aria-live="polite"></p>
        <div class="pa-kq" aria-live="polite"></div>
        <p class="pa-ghi">${x.loai === 'Câu' ? 'Đọc liền cả câu, rõ từng tiếng. ' : ''}Điểm do máy nhận dạng giọng nói tính, chỉ để tham khảo.</p></div>`;
      if (AST[x.a] !== 'co') probe(x.a).then(v => { if (v === 'thieu') { const b = box.querySelector(`[data-audio]`); if (b) { b.classList.add('noaud'); b.insertAdjacentHTML('beforeend', '<span class="na">chưa có âm thanh</span>') } } });
      veNutChinh(x, box);
      return tg;
    }
    function veNutChinh(x, box) {
      const chinh = box.querySelector('[data-pa-chinh]'), kq = box.querySelector('.pa-kq'), md = cheDo();
      if (md === 'cham' && !S().v8.dongY) {
        chinh.innerHTML = `<button class="btn pri pa-mic" data-pa-xin>${MIC}Đọc và chấm điểm</button>`;
        chinh.querySelector('[data-pa-xin]').onclick = () => {
          kq.innerHTML = DONG_Y;
          kq.querySelector('[data-pa-ok]').onclick = () => { S().v8.dongY = new Date().toLocaleDateString('vi-VN'); save(); kq.innerHTML = ''; veNutChinh(x, box); nghe(x, box) };
          kq.querySelector('[data-pa-khong]').onclick = () => { kq.innerHTML = '<p class="note">Không sao. Bạn vẫn nghe mẫu và đọc theo được; nhờ người hỗ trợ nghe giúp.</p>' };
        };
        return;
      }
      if (md === 'cham') { chinh.innerHTML = `<button class="btn pri pa-mic" data-pa-mic>${MIC}<span>Bấm rồi đọc</span></button>`; chinh.querySelector('[data-pa-mic]').onclick = () => nghe(x, box); return }
      const ly = lyDo();
      if (md === 'ghi') {
        chinh.innerHTML = `<button class="btn pri pa-mic" data-pa-ghi>${MIC}<span>Ghi âm giọng tôi</span></button>`;
        kq.innerHTML = `<p class="note pa-du">${esc(ly)} <b>Cách dự phòng:</b> ghi âm giọng bạn, nghe lại và so với giọng cô. Bản ghi chỉ nằm trên trang này, không lưu, không gửi đi.</p>`;
        chinh.querySelector('[data-pa-ghi]').onclick = () => ghiAm(x, box);
        return;
      }
      chinh.innerHTML = '';
      kq.innerHTML = `<p class="note pa-du">${esc(ly)} Bạn vẫn nghe mẫu và đọc to theo cô; nhờ người hỗ trợ nghe giúp.</p>${tuDanhGia()}`;
    }
    const tuDanhGia = () => `<p class="cap" style="font-size:18px">Bạn tự đánh giá:</p><div class="row"><button class="btn ghost sm" data-audio="nghe-lai-nhe">Tôi cần đọc lại</button><button class="btn ghost sm" data-audio="gioi-lam">Tôi đọc giống cô</button></div>`;

    /* ---------- nhận dạng giọng nói, chấm điểm ---------- */
    let dangNghe = null;
    function dungNghe() { if (dangNghe) { try { dangNghe.huy = true; dangNghe.r.abort() } catch (e) { } dangNghe = null } }
    function nghe(x, box) {
      if (dangNghe) { const d = dangNghe; d.nguoiDung = true; try { d.r.stop() } catch (e) { } return }
      stopSay();
      if (!navigator.onLine) { toast('Máy đang mất mạng. Chấm điểm cần có mạng Internet.') }
      const nut = box.querySelector('[data-pa-mic]'), live = box.querySelector('.pa-live'), kq = box.querySelector('.pa-kq');
      const can = chuanHoa(x.t).length, bd = Date.now(), doan = [];
      const st = { r: null, nguoiDung: false, huy: false, loi: '' };
      dangNghe = st;
      const batDau = () => {
        const r = new SR(); st.r = r;
        r.lang = 'vi-VN'; r.interimResults = true; r.maxAlternatives = 5; r.continuous = false;
        let cuoi = null;
        r.onresult = e => {
          let tam = '';
          for (let i = e.resultIndex; i < e.results.length; i++) {
            const res = e.results[i];
            if (res.isFinal) { cuoi = []; for (let k = 0; k < res.length; k++) cuoi.push(res[k].transcript) } else tam += res[0].transcript;
          }
          const da = doan.map(d => d[0]).join(' ');
          live.textContent = 'Máy đang nghe: ' + (da + ' ' + (cuoi ? cuoi[0] : tam)).trim();
        };
        r.onerror = e => { st.loi = e.error };
        r.onend = () => {
          if (st.huy) return;
          if (cuoi) doan.push(cuoi);
          const nghe = doan.map(d => d[0]).join(' ');
          /* đọc câu dài, ngắt hơi: nghe tiếp nếu chưa đủ tiếng */
          if (!st.nguoiDung && !st.loi && cuoi && can > 1 && chuanHoa(nghe).length < can && Date.now() - bd < 15000) { try { return batDau() } catch (e) { } }
          dangNghe = null; doiNut(false);
          ketThuc(x, box, doan, st.loi);
        };
        r.start();
      };
      try { batDau() } catch (e) { dangNghe = null; tatCham = 'Trình duyệt không bật được nhận dạng giọng nói.'; veNutChinh(x, box); return }
      doiNut(true); kq.innerHTML = ''; live.textContent = 'Mời bạn đọc…';
      box.querySelectorAll('.pa-t span').forEach(s => s.className = '');
      setTimeout(() => { if (dangNghe === st) { st.nguoiDung = true; try { st.r.stop() } catch (e) { } } }, 20000);
      function doiNut(on) {
        if (!nut) return; nut.classList.toggle('on', on);
        nut.querySelector('span').textContent = on ? 'Đang nghe… bấm để dừng' : 'Bấm rồi đọc lại';
        nut.setAttribute('aria-pressed', on ? 'true' : 'false');
      }
    }
    const LOI_SR = {
      'no-speech': 'Máy chưa nghe thấy tiếng. Hãy đọc to, rõ và để điện thoại gần miệng hơn.',
      'audio-capture': 'Không tìm thấy micro. Hãy kiểm tra micro của máy.',
      'not-allowed': 'Trình duyệt chưa cho dùng micro. Bấm biểu tượng ổ khóa cạnh địa chỉ trang, chọn Cho phép micro, rồi thử lại.',
      'network': 'Chấm điểm cần có mạng Internet. Hãy kiểm tra mạng rồi thử lại.'
    };
    function ketThuc(x, box, doan, loi) {
      const live = box.querySelector('.pa-live'), kq = box.querySelector('.pa-kq');
      if (!doan.length) {
        live.textContent = '';
        if (loi === 'service-not-allowed' || loi === 'language-not-supported' || (loi === 'network' && !navigator.onLine)) {
          tatCham = loi === 'network' ? 'Máy đang mất mạng nên chưa chấm điểm được.' : loi === 'language-not-supported' ? 'Trình duyệt này chưa nhận dạng được tiếng Việt.' : 'Dịch vụ nhận dạng giọng nói trên máy đang tắt (trên iPhone: bật Siri và Đọc chính tả trong Cài đặt).';
          veNutChinh(x, box); return;
        }
        if (loi === 'aborted') return;
        kq.innerHTML = `<p class="fb no">${esc(LOI_SR[loi] || 'Máy chưa nghe rõ. Hãy bấm micro và đọc lại nhé.')}</p>`;
        return;
      }
      const truoc = doan.slice(0, -1).map(d => d[0]).join(' '), cuoi = doan[doan.length - 1];
      const r = chamDiem(x.t, cuoi.map(p => (truoc + ' ' + p).trim()));
      live.textContent = '';
      const spans = box.querySelectorAll('.pa-t span');
      /* tô màu từng tiếng (chữ mẫu có thể dính dấu câu, nên gióng theo thứ tự tiếng) */
      let k = 0; spans.forEach(s => { if (!chuanHoa(s.textContent).length) return; const t = r.tung[k++]; if (t) s.className = 'm-' + xep(t.diem) });
      const loiTxt = r.tung.map(nhanXet).filter(Boolean);
      const lv = xep(r.diem);
      kq.innerHTML = `<div class="pa-ketqua ${lv}"><div class="pa-diem" aria-label="Điểm ${r.diem} trên 100"><b>${r.diem}</b><small>/100</small></div>
        <div><p class="pa-chung">${LOI_CHUNG[lv]} ${sao(r.diem)}</p><p class="pa-nghe">Máy nghe được: «${esc(r.nghe || '…')}»</p></div></div>
        ${loiTxt.length ? `<ul class="pa-loi">${loiTxt.map(t => `<li>${t}</li>`).join('')}</ul>` : ''}
        ${lv !== 'tot' ? `<div class="row" style="justify-content:flex-start"><button class="btn ghost sm" data-audio="${x.a}">${SPK}Nghe lại mẫu</button></div>` : ''}`;
      const d = S().v8.diem[x.t] || { b: 0, n: 0 };
      d.b = Math.max(d.b, r.diem); d.l = r.diem; d.n++; d.d = new Date().toLocaleDateString('vi-VN'); S().v8.diem[x.t] = d; save();
      const loaiTxt = box.querySelector('.pa-loai'); if (loaiTxt) loaiTxt.innerHTML = `${x.loai} · Điểm cao nhất: <b>${d.b}</b>`;
      if (A.onScore) A.onScore();
      const am = lv === 'tot' ? 'gioi-lam' : 'nghe-lai-nhe';   /* chỉ phát lời khen khi có tệp MP3, tránh hộp báo che kết quả */
      if (AST[am] === 'co') play(am); else if (!AST[am]) probe(am).then(v => { if (v === 'co' && document.body.contains(kq)) play(am) });
    }

    /* ---------- dự phòng: ghi âm, nghe lại, tự so sánh ---------- */
    let ghi = null;
    function ghiAm(x, box) {
      const nut = box.querySelector('[data-pa-ghi]'), kq = box.querySelector('.pa-kq');
      if (ghi) { try { ghi.rec.stop() } catch (e) { } return }
      stopSay();
      navigator.mediaDevices.getUserMedia({ audio: true }).then(stream => {
        const rec = new MediaRecorder(stream), parts = [];
        ghi = { rec, stream };
        rec.ondataavailable = e => { if (e.data && e.data.size) parts.push(e.data) };
        rec.onstop = () => {
          stream.getTracks().forEach(t => t.stop()); ghi = null;
          nut.classList.remove('on'); nut.querySelector('span').textContent = 'Ghi âm lại';
          const url = URL.createObjectURL(new Blob(parts, { type: rec.mimeType || 'audio/webm' }));
          const cu = box.querySelector('.pa-ban-ghi'); if (cu) { URL.revokeObjectURL(cu.dataset.url); cu.remove() }
          kq.insertAdjacentHTML('beforeend', `<div class="pa-ban-ghi" data-url="${url}"><div class="row" style="justify-content:flex-start"><button class="btn gold sm" data-pa-nghe-toi>${SPK}Nghe giọng tôi</button><button class="btn ghost sm" data-audio="${x.a}">${SPK}Nghe giọng cô</button></div>${tuDanhGia()}</div>`);
          box.querySelector('[data-pa-nghe-toi]').onclick = () => { stopSay(); new Audio(url).play().catch(() => { }) };
        };
        rec.start(); nut.classList.add('on'); nut.querySelector('span').textContent = 'Đang ghi… bấm để dừng';
        setTimeout(() => { if (ghi && ghi.rec === rec) rec.stop() }, x.loai === 'Câu' ? 15000 : 6000);
      }).catch(() => { toast('Trình duyệt chưa cho dùng micro. Bấm biểu tượng ổ khóa cạnh địa chỉ trang, chọn Cho phép micro.') });
    }
    function dungGhi() { if (ghi) { try { ghi.rec.stop() } catch (e) { } } }

    /* ---------- màn hình Luyện phát âm ---------- */
    let baiChon = null, mucChon = null;
    function renderView() {
      const v = $('#paView'); if (!v) return;
      const s = S(); if (!baiChon) baiChon = (s.v5 && s.v5.last && BAI.find(b => b.ma === s.v5.last)) ? s.v5.last : BAI[0].ma;
      const b = BAI.find(z => z.ma === baiChon) || BAI[0];
      const md = cheDo(), ly = lyDo();
      v.innerHTML = `<div class="pa-tt ${md}">${md === 'cham' ? `${MIC}<span><b>Máy này chấm điểm được.</b> Bấm micro, đọc to chữ trên màn hình. Máy nghe rồi chấm từng tiếng: âm đầu, vần, dấu thanh.</span>` : `<span><b>Máy này chưa chấm điểm được.</b> ${esc(ly)} ${md === 'ghi' ? 'Vẫn có thể ghi âm, nghe lại giọng mình để so với giọng cô.' : ''}</span>`}</div>
        <div class="chips pa-bai" role="group" aria-label="Chọn bài">${BAI.map(z => `<button class="chip ${z.ma === b.ma ? 'on' : ''}" data-pa-bai="${z.ma}" aria-pressed="${z.ma === b.ma}">Bài ${z.so}</button>`).join('')}</div>
        <h3 class="pa-h">Bài ${b.so}. ${esc(b.ten)}</h3>
        <div class="pa-ds" role="list">${b.items.map((x, k) => { const d = s.v8.diem[x.t]; return `<button role="listitem" class="pa-muc ${mucChon === x.t ? 'on' : ''}" data-pa-muc="${k}"><span class="l">${x.loai}</span><b>${esc(x.t)}</b>${d ? `<span class="d ${xep(d.b)}">${d.b}</span>` : '<span class="d">–</span>'}</button>` }).join('')}</div>
        <div id="paBox"></div>`;
      $$('[data-pa-bai]').forEach(z => z.onclick = () => { dungNghe(); dungGhi(); baiChon = z.dataset.paBai; mucChon = null; renderView() });
      $$('[data-pa-muc]').forEach(z => z.onclick = () => { dungNghe(); dungGhi(); const x = b.items[+z.dataset.paMuc]; mucChon = x.t; $$('[data-pa-muc]').forEach(q => q.classList.toggle('on', q === z)); khung(x, $('#paBox')); $('#paBox').scrollIntoView({ behavior: 'smooth', block: 'nearest' }) });
      const x0 = b.items.find(x => x.t === mucChon) || b.items[0]; mucChon = x0.t;
      $$('[data-pa-muc]').forEach((q, k) => q.classList.toggle('on', b.items[k] === x0));
      khung(x0, $('#paBox'));
    }
    A.onScore = () => {   /* cập nhật điểm trên danh sách mà không vẽ lại khung đang luyện */
      const b = BAI.find(z => z.ma === baiChon); if (!b) return;
      $$('[data-pa-muc]').forEach((q, k) => { const d = S().v8.diem[b.items[k].t]; if (d) { const e = q.querySelector('.d'); e.className = 'd ' + xep(d.b); e.textContent = d.b } });
    };

    /* ---------- mở từ trong bài học (nút "Đọc, chấm điểm") ---------- */
    function moMuc(t, a) {
      const x = TIM[t] || { t, a, loai: chuanHoa(t).length > 3 ? 'Câu' : chuanHoa(t).length > 1 ? 'Từ' : 'Tiếng' };
      openSheet(`<div class="kick">LUYỆN PHÁT ÂM</div><h2>Đọc và chấm điểm</h2><div id="paSheet"></div>`, 'Luyện phát âm');
      khung(x, $('#paSheet'));
    }
    document.addEventListener('click', e => { const b = e.target.closest('[data-v8]'); if (b) { e.preventDefault(); moMuc(b.dataset.v8, b.dataset.v8a) } });
    /* đóng hộp thoại / đổi trang: dừng micro */
    document.getElementById('dim').addEventListener('click', e => { if (e.target.id === 'dim' || e.target.closest('[data-close]')) { dungNghe(); dungGhi() } });

    const nut = (t, a) => `<button class="btn ghost sm pa-nho" data-v8="${esc(t)}" data-v8a="${esc(a || '')}" aria-label="Đọc ${esc(t)} và chấm điểm">${MIC}Đọc, chấm điểm</button>`;
    function tongKet() {
      const d = S().v8.diem, ks = Object.keys(d); if (!ks.length) return null;
      return { so: ks.length, tot: ks.filter(k => d[k].b >= 85).length, tb: Math.round(ks.reduce((s, k) => s + d[k].b, 0) / ks.length), tong: Object.keys(TIM).length };
    }
    return { renderView, stop: () => { dungNghe(); dungGhi() }, nut, has: t => !!TIM[t], tongKet, cheDo, BAI };
  };
})();
