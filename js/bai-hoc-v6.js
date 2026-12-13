/* BẢN LÀNG SỐ V6 – TRÌNH HỌC 10 BÀI ĐẦU HỌC VẦN (TIẾNG VIỆT KỲ 1)
   Nội dung lấy từ js/hoc-lieu-v6.js (sinh tự động, bám tài liệu Bộ GDĐT). Tệp này chỉ là phần hiển thị.
   - Không chấm tự động chữ viết tay. V8: nút "Đọc, chấm điểm" (js/phat-am-v8.js) ở bước Đánh vần, Đọc từ, Đọc câu.
   - Không khóa bài, không tính giờ.
   - Âm, tiếng, từ, câu, đánh vần: chỉ phát tệp MP3 (GV ghi âm/duyệt). Thiếu tệp thì báo rõ, không đọc bằng giọng máy.
   - Tiến độ lưu theo mã bài cũ (S.done, S.started) trên máy, không gửi đi đâu. */
window.BLS_V6_PLAYER = function (A) {
  'use strict';
  const V6 = window.BLS_V6;
  if (!V6) return null;
  const { play, probe, AST, toast, openSheet, closeSheet, save, imgOr, ic, SPK, ARROW, esc, coach, coachRow, BYMA, stopSay } = A;
  const S = () => A.getS();
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const NHAN = V6.nhan_trang_thai;
  const ORDER = Object.keys(V6.BAI);
  let st = null;          // trạng thái đang học: {ma, i} | {ma, quiz:{...}}

  /* ---------- tiện ích hiển thị ---------- */
  const tenBai = ma => BYMA[ma] ? BYMA[ma].ten_hien_thi : V6.BAI[ma].ten;
  const PH = '<span class="v6ph" aria-hidden="true"><svg viewBox="0 0 48 48"><rect x="5" y="9" width="38" height="30" rx="5" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="17" cy="20" r="4" fill="currentColor"/><path d="M8 36l11-11 8 8 6-6 9 9" fill="none" stroke="currentColor" stroke-width="3"/></svg><small>Chưa có ảnh</small></span>';
  const CHO = (window.BLS_V7 || {}).ANH_CHO_XAC_NHAN || {};
  const pic = (id, alt, cls) => id ? imgOr(id, alt || '', PH + (CHO[id] ? `<span class="v6cho">${CHO[id]}</span>` : ''), 'v6img ' + (cls || '')) : '';
  const spk = (a, label, cls) => a ? `<button class="say ${cls || ''}" data-audio="${a}" aria-label="${esc(label || 'Nghe')}">${SPK}</button>` : '';
  const wbtn = (t, a) => `<button class="wbtn v6w" data-audio="${a}" aria-label="Nghe ${esc(t)}">${esc(t)}${SPK}</button>`;
  const h2 = t => `<h2 class="v6h" tabindex="-1">${esc(t)}</h2>`;
  /* V8: nút micro luyện phát âm (chỉ hiện khi có module phat-am-v8.js) */
  const mic = (t, a) => window.BLS_V8P ? window.BLS_V8P.nut(t, a) : '';
  const micRow = items => window.BLS_V8P && items.length ? `<p class="cap" style="margin-bottom:6px">Luyện phát âm: bấm micro, đọc to, máy chấm điểm.</p><div class="words">${items.map(x => mic(x.t, x.a).replace('Đọc, chấm điểm', esc(x.t))).join('')}</div>` : '';
  const DAUKY = t => t.replace(/dấu (huyền|sắc|hỏi|ngã|nặng)/g, (m, d) => `<span class="v6dau" aria-label="${m}">${{ huyền: '◌̀', sắc: '◌́', hỏi: '◌̉', ngã: '◌̃', nặng: '◌̣' }[d]}</span>`);
  const NET = {   /* hình nét vẽ tạm (khung 60×100) – chờ GV duyệt */
    'net-ngang': 'M8 50H52', 'net-so': 'M30 18V82', 'net-xien-phai': 'M14 80L46 20', 'net-xien-trai': 'M14 20L46 80',
    'net-moc-xuoi': 'M14 44C16 30 24 26 30 26S42 32 42 44V80', 'net-moc-nguoc': 'M20 20V66C20 80 28 84 34 84S46 78 47 70',
    'net-moc-hai-dau': 'M10 46C12 34 20 30 25 36C27 40 27 44 27 50V66C27 80 34 84 40 82S50 74 51 66',
    'net-cong-ho-phai': 'M46 34C38 24 22 24 16 40C10 56 18 76 32 80C40 82 45 78 47 74',
    'net-cong-ho-trai': 'M14 34C22 24 38 24 44 40C50 56 42 76 28 80C20 82 15 78 13 74',
    'net-cong-kin': 'M30 26C14 26 12 50 14 60C16 74 24 82 32 82C44 82 48 66 47 54C46 38 40 26 30 26Z',
    'net-khuyet-tren': 'M24 86V36C24 12 46 8 44 26C42 38 32 46 24 54',
    'net-khuyet-duoi': 'M34 14V64C34 92 10 94 14 76C16 66 26 60 34 56',
    'net-that-tren': 'M14 66C22 58 30 44 30 32C30 22 20 26 26 36C30 44 40 46 46 60',
    'net-that-giua': 'M8 62C16 50 28 48 32 56C36 64 26 68 26 60C26 52 38 46 50 58'
  };
  const netSvg = id => `<svg class="v6net" viewBox="0 0 60 100" aria-hidden="true"><path d="${NET[id] || ''}" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  /* ---------- âm thanh, hình ảnh còn thiếu: báo rõ ---------- */
  function markAudio(root) {
    $$('#lesson [data-audio]').forEach(b => {
      const id = b.dataset.audio;
      if (/^sb-/.test(id)) { AST[id] = 'thieu'; return; }   /* bài soạn trên ứng dụng: chủ ý đọc bằng giọng máy, không có tệp ghi âm */
      const set = () => {
        if (AST[id] === 'thieu' && !b.classList.contains('noaud')) {
          b.classList.add('noaud');
          b.setAttribute('aria-label', (b.getAttribute('aria-label') || 'Nghe') + ' (chưa có tệp âm thanh)');
          if (!b.querySelector('.na')) b.insertAdjacentHTML('beforeend', '<span class="na">chưa có âm thanh</span>');
        }
      };
      if (AST[id]) set(); else probe(id).then(set);
    });
  }
  const audioOK = id => !id ? Promise.resolve(false) : (AST[id] ? Promise.resolve(AST[id] === 'co') : probe(id).then(v => v === 'co'));
  const imgOK = id => new Promise(res => { if (!id) return res(false); const im = new Image(); let d = false; const f = v => { if (!d) { d = true; res(v) } }; im.onload = () => f(true); im.onerror = () => f(false); setTimeout(() => f(false), 6000); im.src = (window.BLS_MEDIA.IMAGES[id] || [])[0] || '' });

  /* ---------- bảng tập viết ô li ---------- */
  function slate(cv, guide) {
    const ctx = cv.getContext('2d'); let strokes = [], drawing = null, show = true, g = guide, anim = null;
    const paint = () => {
      const r = cv.getBoundingClientRect(); if (!r.width) return;
      const d = window.devicePixelRatio || 1; cv.width = r.width * d; cv.height = r.height * d; ctx.setTransform(d, 0, 0, d, 0, 0);
      const W = r.width, H = r.height, u = H / 9;
      ctx.clearRect(0, 0, W, H);
      if (window.BLS_MAU_CHU && window.BLS_MAU_CHU.luoi) window.BLS_MAU_CHU.luoi(ctx, W, H, u, 6 * u);   /* nền ô li vuông như vở tập viết */
      else {
      for (let y = 1; y < 9; y++) { ctx.beginPath(); ctx.moveTo(0, y * u); ctx.lineTo(W, y * u); ctx.strokeStyle = y === 6 ? '#B98A2A' : '#E8D9AE'; ctx.lineWidth = y === 6 ? 2 : 1; ctx.stroke() }
      for (let x = u * 2; x < W; x += u * 2) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.strokeStyle = '#EFE3C1'; ctx.lineWidth = 1; ctx.stroke() }
      }
      if (show && g) {
        ctx.save(); ctx.setLineDash([7, 7]); ctx.strokeStyle = 'rgba(22,92,67,.55)'; ctx.fillStyle = 'rgba(22,92,67,.10)';
        if (g.chu) {
          /* bản 30: mẫu chữ viết thường theo nét (js/mau-chu.js): 1 đơn vị = 1 ô li, chân chữ ở đường kẻ đậm */
          const k = Math.min(u, (W - u) / Math.max(g.chu.w, 1)), x0 = (W - g.chu.w * k) / 2, y0 = 6 * u, P = q => [x0 + q[0] * k, y0 + q[1] * k];
          ctx.lineWidth = Math.max(3, k * 0.22); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(22,92,67,.38)';
          g.chu.net.forEach(n => { ctx.beginPath(); n.forEach((q, i) => { const [a, b] = P(q); i ? ctx.lineTo(a, b) : ctx.moveTo(a, b); }); ctx.stroke(); });
          ctx.setLineDash([]);
          if (anim) {   /* mô phỏng viết: tô dần từng nét theo thứ tự */
            const tong = g.chu.net.reduce((s, n) => s + n.length, 0), den = Math.min(tong, Math.floor((performance.now() - anim) / 5)); let con = den, but = null;
            ctx.strokeStyle = '#C2410C'; ctx.lineWidth = Math.max(4, k * 0.26);
            for (const n of g.chu.net) { if (con <= 0) break; const m = Math.min(n.length, con); ctx.beginPath(); for (let i = 0; i < m; i++) { const [a, b] = P(n[i]); i ? ctx.lineTo(a, b) : ctx.moveTo(a, b); } if (m === 1) ctx.lineTo(P(n[0])[0] + .1, P(n[0])[1]); ctx.stroke(); but = P(n[m - 1]); con -= n.length; }
            if (but) { ctx.fillStyle = '#C2410C'; ctx.beginPath(); ctx.arc(but[0], but[1], Math.max(6, k * 0.28), 0, 7); ctx.fill(); }
            if (den < tong) requestAnimationFrame(paint); else anim = null;
          }
          /* điểm đặt bút (xanh, có số thứ tự nét), mũi tên hướng viết, điểm dừng bút (đỏ) */
          const r = Math.max(7, k * 0.3);
          g.chu.net.forEach((n, i) => {
            const a = P(n[0]), b = P(n[Math.min(n.length - 1, 5)]), e = P(n[n.length - 1]);
            if (n.length > 3) { const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), ax = a[0] + Math.cos(ang) * r * 2.4, ay = a[1] + Math.sin(ang) * r * 2.4;
              ctx.strokeStyle = '#2a6f97'; ctx.fillStyle = '#2a6f97'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(a[0] + Math.cos(ang) * r, a[1] + Math.sin(ang) * r); ctx.lineTo(ax, ay); ctx.stroke();
              ctx.beginPath(); ctx.moveTo(ax + Math.cos(ang) * 7, ay + Math.sin(ang) * 7); ctx.lineTo(ax + Math.cos(ang + 2.5) * 7, ay + Math.sin(ang + 2.5) * 7); ctx.lineTo(ax + Math.cos(ang - 2.5) * 7, ay + Math.sin(ang - 2.5) * 7); ctx.fill();
              ctx.fillStyle = '#B42318'; ctx.beginPath(); ctx.arc(e[0], e[1], r * 0.55, 0, 7); ctx.fill(); }
            ctx.fillStyle = '#1D7A4E'; ctx.beginPath(); ctx.arc(a[0], a[1], r, 0, 7); ctx.fill();
            ctx.fillStyle = '#fff'; ctx.font = `700 ${Math.round(r * 1.3)}px "Be Vietnam Pro",sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(i + 1), a[0], a[1] + 1);
          });
        } else if (g.path) {
          const s = (6.5 * u) / 100; ctx.translate(W / 2 - 30 * s, 0.5 * u); ctx.scale(s, s); ctx.lineWidth = 9 / s; ctx.lineCap = 'round';
          ctx.stroke(new Path2D(g.path));
        } else {
          let fs = 5.4 * u; ctx.font = `600 ${fs}px "Be Vietnam Pro",sans-serif`;
          const w = ctx.measureText(g.text).width; if (w > W - 2 * u) { fs = fs * (W - 2 * u) / w; ctx.font = `600 ${fs}px "Be Vietnam Pro",sans-serif` }
          ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineWidth = 2; ctx.fillText(g.text, W / 2, 6 * u); ctx.strokeText(g.text, W / 2, 6 * u);
        }
        ctx.restore();
      }
      ctx.setLineDash([]); ctx.strokeStyle = '#165C43'; ctx.lineWidth = Math.max(5, H / 34); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      strokes.forEach(s => { ctx.beginPath(); s.forEach((p, k) => k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); if (s.length === 1) ctx.lineTo(s[0][0] + .1, s[0][1]); ctx.stroke() });
    };
    const pt = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] };
    cv.onpointerdown = e => { e.preventDefault(); try { cv.setPointerCapture(e.pointerId) } catch (x) { } drawing = [pt(e)]; strokes.push(drawing); paint() };
    cv.onpointermove = e => { if (!drawing) return; drawing.push(pt(e)); paint() };
    cv.onpointerup = cv.onpointercancel = () => { drawing = null };
    const ro = new ResizeObserver(paint); ro.observe(cv); A.ROS.push(ro);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(paint);
    return { clear() { strokes = []; paint() }, toggle() { show = !show; paint() }, set(ng) { g = ng; strokes = []; anim = null; paint() }, n: () => strokes.length,
      play() { if (!g || !g.chu) return; show = true; strokes = []; anim = performance.now(); paint() } };
  }
  const MAU_TAM = '<p class="v6tam" role="note"><b>Mẫu tạm – Chờ giáo viên duyệt.</b> Chữ mờ là chữ in tạm thời, chưa phải mẫu chữ viết chuẩn (ô li, điểm đặt bút, hướng nét, điểm dừng bút). Ứng dụng không chấm chữ viết; người học tự so với mẫu.</p>';
  const MAU_TK = '<p class="v6tam" role="note"><b>Mẫu tham khảo – Chờ giáo viên kiểm duyệt.</b> Nét chữ vẽ theo kiểu chữ viết thường trên ô li: <b style="color:#1D7A4E">●</b> số là chỗ đặt bút và thứ tự nét, mũi tên là hướng viết, <b style="color:#B42318">●</b> là chỗ dừng bút. Chưa phải mẫu chữ chuẩn đã được xác nhận chuyên môn. Ứng dụng không chấm chữ viết; người học tự so với mẫu.</p>';
  const coMau = (items, kind) => kind !== 'net' && window.BLS_MAU_CHU && items.every(x => window.BLS_MAU_CHU.co(x));
  function vietHtml(items, kind) {
    return `<div class="chips" role="group" aria-label="Chọn mẫu để tô">${items.map((x, k) => `<button class="chip ${k ? '' : 'on'}" data-vi="${k}" aria-pressed="${!k}">${kind === 'net' ? netSvg(x) : esc(x)}</button>`).join('')}</div>
      <div class="slate v6slate"><canvas id="cv6" tabindex="0" aria-label="Bảng tập viết ô li. Dùng ngón tay hoặc chuột để tô theo mẫu mờ."></canvas></div>
      <div class="row">${coMau(items, kind) ? '<button class="btn gold sm" id="cvP">▶ Xem cách viết</button>' : ''}<button class="btn ghost sm" id="cvC">Xóa, viết lại</button><button class="btn ghost sm" id="cvG">${ic('i-eye')}${coMau(items, kind) ? 'Tô theo mẫu / Viết tự do' : 'Ẩn/hiện mẫu'}</button></div>${coMau(items, kind) ? MAU_TK : MAU_TAM}
      <p class="cap" style="font-size:19px">Viết xong, bạn tự đánh giá:</p><div class="row"><button class="btn ghost" data-tdg="lai">Tôi cần viết lại</button><button class="btn ghost" data-tdg="duoc">Tôi đã viết được</button></div><p class="cap" id="tdgKq" role="status"></p>`;
  }
  function bindViet(items, kind) {
    const mau = coMau(items, kind);
    const mk = x => kind === 'net' ? { path: NET[x] } : mau ? { chu: window.BLS_MAU_CHU.dung(x) } : { text: x };
    const sl = slate($('#cv6'), mk(items[0]));
    $('#cvC').onclick = () => sl.clear(); $('#cvG').onclick = () => sl.toggle(); if ($('#cvP')) $('#cvP').onclick = () => sl.play();
    $$('[data-tdg]').forEach(b => b.onclick = () => { if (b.dataset.tdg === 'lai') { sl.clear(); $('#tdgKq').textContent = 'Không sao, hãy viết lại một lần nữa nhé.' } else $('#tdgKq').textContent = 'Giỏi lắm! Bạn đã viết được. Bấm Tiếp tục để học bước sau.' });
    $$('[data-vi]').forEach(b => b.onclick = () => { $$('[data-vi]').forEach(x => { x.classList.remove('on'); x.setAttribute('aria-pressed', 'false') }); b.classList.add('on'); b.setAttribute('aria-pressed', 'true'); sl.set(mk(items[+b.dataset.vi])) });
  }

  /* ---------- bộ chọn một đáp án ---------- */
  function choice(box, ans, onPick, test) {
    box.querySelectorAll('[data-o]').forEach(b => b.onclick = () => {
      if (test) { box.querySelectorAll('[data-o]').forEach(x => { x.classList.remove('pick'); x.setAttribute('aria-pressed', 'false') }); b.classList.add('pick'); b.setAttribute('aria-pressed', 'true'); return onPick(b.dataset.o) }
      const ok = b.dataset.o === ans; box.querySelectorAll('[data-o]').forEach(x => x.classList.remove('wrong'));
      b.classList.add(ok ? 'right' : 'wrong'); const fb = box.querySelector('.fb') || (box.closest('.stage') || box).querySelector('.fb');
      if (fb) { fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.textContent = ok ? 'Đúng rồi! Giỏi lắm.' : 'Chưa đúng. Nghe lại và chọn lần nữa nhé.' }
      play(ok ? 'dung-roi' : 'chua-dung'); if (onPick) onPick(b.dataset.o, ok);
    });
  }

  /* ---------- các bước học ---------- */
  const R = {};   // kiểu bước → {html(b), bind(b)}
  R.tranh = { html: b => h2(b.ten) + coachRow('Nhìn tranh, nghe câu hỏi, rồi nói to câu trả lời. Bước này không chấm giọng nói.', b.hd) +
    `<div class="stage"><div class="v6one">${pic(b.hinh, 'Tranh của bài')}</div><div class="row"><button class="btn gold" data-audio="${b.hoi}">${SPK}Nghe câu hỏi</button></div>
     <p class="cap">Nghe các tiếng mới của bài:</p><div class="words">${b.goi_y.map(([t, a]) => wbtn(t, a)).join('')}</div>
     <details class="gvnote"><summary>Gợi ý cho người hỗ trợ</summary><p>${esc(b.gv)}</p></details></div>` };
  R.chu = { html: b => h2(b.ten) + coachRow('Nhìn chữ và nghe cô đọc nhé.', b.hd) +
    `<div class="stage"><div class="v6cards">${b.chu.map(([c, H, a, d]) => `<button class="v6card" data-audio="${a}" aria-label="Chữ ${c}. Bấm để nghe âm"><span class="g">${esc(c)}</span><span class="h">${esc(H)}</span><span class="s">${SPK}</span></button>`).join('')}
     ${b.dau.map(([k, t, a]) => `<button class="v6card dau" data-audio="${a}" aria-label="${t}. Bấm để nghe"><span class="g">${k}</span><span class="n">${t}</span><span class="s">${SPK}</span></button>`).join('')}</div>
     <p class="cap">Chữ in hoa và in thường: <b class="v6in">${esc(b.inhoa)}</b></p>
     ${b.chu.some(x => x[0] === 'gh' || x[0] === 'ngh') ? '<p class="note">Chữ g và gh đọc giống nhau, viết khác nhau; chữ ng và ngh cũng vậy.</p>' : ''}</div>` };
  R.danhvan = { html: b => h2(b.ten) + coachRow('Nghe cô đánh vần, rồi đánh vần và đọc trơn theo cô.', b.hd) +
    `<div class="stage v6dv">${b.items.map((x, k) => `<div class="dvrow"><div class="dvbox" aria-label="Âm đầu ${esc(x.d)}, vần ${esc(x.v)}, ${esc(x.th)}"><span>${esc(x.d)}</span><span>${esc(x.v)}</span><span class="t">${x.ky || '&nbsp;'}</span></div><span class="eq">→</span><button class="dvt" data-dv="${k}" aria-label="Ghép thành tiếng">?</button>
      <div class="row"><button class="btn ghost sm" data-audio="${x.dv}">${SPK}Đánh vần</button><button class="btn ghost sm" data-audio="${x.a}">${SPK}Đọc trơn</button>${mic(x.t, x.a)}</div></div>`).join('')}</div>`,
    bind: b => $$('[data-dv]').forEach(btn => btn.onclick = () => { const x = b.items[+btn.dataset.dv]; btn.textContent = x.t; btn.classList.add('f'); btn.setAttribute('aria-label', 'Tiếng ' + x.t); play(x.dv) }) };
  R.taotieng = { html: b => h2(b.ten) + coachRow('Ghép âm đầu, vần và thanh để tạo tiếng. Chọn tiếng đúng.', b.hd) +
    `<div class="stage">${b.rows.map((r, k) => `<div class="ttrow" data-row="${k}"><div class="dvbox sm" aria-label="Âm đầu ${esc(r.d)}, vần ${esc(r.v)}, ${esc(r.th)}"><span>${esc(r.d)}</span><span>${esc(r.v)}</span><span class="t">${r.ky || '&nbsp;'}</span></div><span class="eq">→</span>
      <div class="ttopts">${shuf(r.opts, k).map(o => `<button class="opt w sm" data-o="${esc(o)}" aria-label="${esc(o)}">${esc(o)}</button>`).join('')}</div></div>`).join('')}
      <p class="cap">Chữ in hoa và in thường: <b class="v6in">${esc(b.inhoa)}</b></p><div class="fb" role="status"></div></div>`,
    bind: b => $$('.ttrow').forEach(row => { const r = b.rows[+row.dataset.row]; choice(row, r.t, (o, ok) => { if (ok) setTimeout(() => play(r.a), 700) }) }) };
  R.tu = { html: b => h2(b.ten) + coachRow('Bấm vào từng hình để nghe, rồi đọc to theo cô.', b.hd) +
    `<div class="stage"><div class="v6grid">${b.items.map(x => `<button class="v6tile" data-audio="${x.a}" aria-label="${esc(x.t)}. Bấm để nghe">${pic(x.h, '')}<b>${esc(x.t)}</b>${SPK}</button>`).join('')}</div>${b.ghi ? `<p class="note">${esc(b.ghi)}</p>` : ''}${micRow(b.items)}${gameHtml(b.items)}</div>`, bind: b => bindGame(b.items) };
  /* V7.1: đọc thẻ, chọn tranh đúng (chỉ hiện khi đủ ảnh; không cần âm thanh) */
  function gameHtml(items, cau) {
    if (items.filter(x => x.h).length < 2) return '';
    return `<div class="v6game ${cau ? 'cau' : ''}" data-game hidden><h3 style="font-size:21px;margin:0 0 4px">${cau ? 'Đọc câu, chọn tranh đúng' : 'Đọc từ, chọn tranh đúng'}</h3><div data-gbox></div></div>`;
  }
  async function bindGame(items, cau) {
    const box = $('#lesson [data-game]'); if (!box) return;
    const its = items.filter(x => x.h), ok = await Promise.all(its.map(x => imgOK(x.h)));
    if (!ok.every(Boolean) || !document.body.contains(box)) return;   /* thiếu ảnh: không chơi, tránh câu sai */
    box.hidden = false; let order = shuf(its.map((x, k) => k), its.length + 3), vong = 0, dung = 0;
    const draw = () => {
      const gb = box.querySelector('[data-gbox]');
      if (vong >= order.length) {
        gb.innerHTML = `<p class="gstar" role="status">Giỏi lắm! Bạn đã chọn đúng ngay lần đầu ${dung}/${order.length} ${cau ? 'câu' : 'từ'}.</p><div class="row"><button class="btn ghost sm" data-again>Chơi lại</button></div>`;
        gb.querySelector('[data-again]').onclick = () => { order = shuf(order, order.length + dung + 9); vong = 0; dung = 0; draw() }; return;
      }
      const x = its[order[vong]]; let first = true;
      gb.innerHTML = `<p class="meta" style="text-align:center;margin:0">${cau ? 'Câu' : 'Từ'} ${vong + 1}/${order.length}</p><p class="gword" aria-live="polite">${esc(x.t)}</p>
        <div class="gopts ${its.length === 2 || its.length === 4 ? 'c2' : ''}">${shuf(its.map((y, k) => k), vong + 5).map(k => `<button class="gopt" data-g="${k}" aria-label="Tranh ${k + 1}">${pic(its[k].h, 'Tranh ' + (k + 1))}</button>`).join('')}</div><div class="fb" role="status"></div>`;
      A.scanImgs();
      gb.querySelectorAll('[data-g]').forEach(b => b.onclick = () => {
        const fb = gb.querySelector('.fb'), right = +b.dataset.g === order[vong];
        gb.querySelectorAll('[data-g]').forEach(z => z.classList.remove('wrong')); b.classList.add(right ? 'right' : 'wrong');
        fb.className = 'fb ' + (right ? 'ok' : 'no'); fb.textContent = right ? 'Đúng rồi! Giỏi lắm.' : 'Chưa đúng. Nghe lại và chọn lần nữa nhé.';
        play(right ? 'dung-roi' : 'chua-dung');
        if (right) { gb.querySelectorAll('[data-g]').forEach(z => z.disabled = true); if (first) dung++; vong++; setTimeout(draw, 1100) } else first = false;
      });
    };
    draw();
  }
  R.viet = { html: b => h2(b.ten) + coachRow('Tập viết theo mẫu. Dùng ngón tay tô theo chữ mờ.', b.hd) + `<div class="stage">${vietHtml(b.items)}</div>`, bind: b => bindViet(b.items) };
  R.cau = { html: b => h2(b.ten) + coachRow('Nghe cô đọc câu. Chữ nào chưa đọc được thì đánh vần, rồi đọc trơn cả câu.', b.hd) +
    `<div class="stage">${b.items.map(x => `<div class="v6cau">${pic(x.h, 'Tranh minh họa câu')}<div><p class="ct">${esc(x.t)}</p><div class="row" style="justify-content:flex-start"><button class="btn gold sm" data-audio="${x.a}">${SPK}Nghe đọc câu</button>${mic(x.t, x.a)}</div></div></div>`).join('')}
     ${b.them ? `<p class="note">Trong câu, tên người được viết hoa. ${spk(b.them, 'Nghe lời giải thích')}</p>` : ''}
     <p class="cap" style="font-size:19px">Đọc xong, bạn tự đánh giá:</p><div class="row"><button class="btn ghost" data-audio="nghe-lai-nhe">Tôi cần nghe lại</button><button class="btn ghost" data-audio="gioi-lam">Tôi đã đọc được</button></div>${b.items.length > 1 ? gameHtml(b.items, true) : ''}</div>`, bind: b => { if (b.items.length > 1) bindGame(b.items, true) } };
  R.nghetranh = { html: b => h2(b.ten) + coachRow('Bấm vào từng tranh để nghe tên. Tiếng nào có âm a? Tiếng nào có âm b?', b.hd) +
    `<div class="stage"><div class="v6grid">${b.items.map((x, k) => `<button class="v6tile" data-audio="${x.a}" aria-label="Tranh ${k + 1}. Bấm để nghe tên">${pic(x.h, '')}<b>Tranh ${k + 1}</b>${SPK}</button>`).join('')}</div>
     <p class="note">Nói to: tiếng đó có âm a hay âm b? ${esc(b.ghi)}</p><details class="gvnote"><summary>Tên các tranh (cho người hỗ trợ)</summary><p>${b.items.map((x, k) => `Tranh ${k + 1}: ${esc(x.gv)}`).join(' · ')}</p></details></div>` };
  R.vandung = { html: b => h2(b.ten) + coachRow('Hãy nói tên đồ vật, con vật quanh nhà bạn có tiếng chứa âm vừa học.', b.hd) +
    `<div class="stage">${b.words.length ? `<p class="cap">Gợi ý trong sách (bấm để nghe):</p><div class="words">${b.words.map(([t, a]) => wbtn(t, a)).join('')}</div>` : ''}
     <p class="cap" style="font-size:19px">Hãy nói thêm tên những thứ khác quanh nhà. Bước này không ghi âm, không chấm giọng nói.</p></div>` };
  R.kiemtra = { html: b => { const k = (S().v6kq || {})[st.ma]; return h2(b.ten) + coachRow('Làm luyện tập để biết đúng sai ngay, hoặc tự kiểm tra rồi mới xem kết quả.', 'hd-kiem-tra') +
    `<div class="stage"><div class="modes"><button class="mode a" data-v6q="luyen"><b>Luyện tập</b><span>Biết đúng, chưa đúng ngay sau mỗi câu.</span></button><button class="mode c" data-v6q="kiem"><b>Tự kiểm tra</b><span>Nộp bài rồi mới xem kết quả. Không tính giờ.</span></button></div>
     <p class="note" style="margin-top:14px">${k ? `Lần tự kiểm tra gần nhất: <b>${k.r}/${k.n}</b> (${k.d}).` : 'Bạn chưa tự kiểm tra bài này.'} Câu hỏi đang chờ giáo viên duyệt. Bấm "Hoàn thành" bên dưới để ghi nhận đã học xong bài.</p></div>` },
    bind: () => $$('[data-v6q]').forEach(b => b.onclick = () => startQuiz(st.ma, b.dataset.v6q, st.i)) };
  /* Bài 1 */
  R.bangchu = { html: b => h2(b.ten) + coachRow('Đây là bảng chữ cái tiếng Việt. Bạn hãy đếm xem có bao nhiêu chữ cái.', b.hd) +
    `<div class="stage"><p class="cap" style="font-size:19px;margin-top:0">Bấm vào từng chữ để đếm.</p><div class="v6abc">${b.chu.map(c => `<button class="abc" aria-pressed="false" aria-label="Chữ thứ ${b.chu.indexOf(c) + 1}">${c}</button>`).join('')}</div>
     <p class="cap">Đã đếm: <b id="dem" aria-live="polite">0</b></p><div class="row"><button class="btn ghost sm" id="demLai">Đếm lại</button><button class="btn gold sm" id="demXem" data-audio="${b.dem}">${SPK}Xem đáp án</button></div><p class="cap" id="demKq" hidden><b>Bảng chữ cái tiếng Việt có 29 chữ cái.</b></p></div>`,
    bind: () => { const upd = () => $('#dem').textContent = $$('.abc[aria-pressed=true]').length;
      $$('.abc').forEach(x => x.onclick = () => { x.setAttribute('aria-pressed', x.getAttribute('aria-pressed') === 'true' ? 'false' : 'true'); upd() });
      $('#demLai').onclick = () => { $$('.abc').forEach(x => x.setAttribute('aria-pressed', 'false')); upd() }; $('#demXem').addEventListener('click', () => $('#demKq').hidden = false) } };
  R.net = { html: b => h2(b.ten) + coachRow('Đây là các nét chữ. Bấm vào từng nét để nghe tên nét.', b.hd) +
    `<div class="stage"><div class="v6grid nets">${b.items.map(([id, t]) => `<button class="v6tile" data-audio="${id}" aria-label="${esc(t)}">${netSvg(id)}<small>${esc(t)}</small></button>`).join('')}</div><p class="note">Hình nét vẽ tạm theo tài liệu học viên tr.7 – chờ giáo viên duyệt.</p></div>` };
  R.dau = { html: b => h2(b.ten) + coachRow('Nhìn tranh, nghe tên đồ vật, con vật. Rồi chọn dấu thanh đúng.', b.hd) +
    `<div class="stage"><div id="dauBox"></div></div>`,
    bind: b => { let k = 0; const draw = () => { const x = b.items[k];
      $('#dauBox').innerHTML = `<p class="meta" style="text-align:center">Tranh ${k + 1}/${b.items.length}</p><div class="big">${pic(x.h, 'Tranh ' + (k + 1))}<div class="row" style="flex-direction:column">${spk(x.a, 'Nghe tên tranh', 'lg')}</div></div>
        <div class="opts c3 dauopts">${b.dau.map(([ky, t, a]) => `<button class="opt w" data-o="${t}" aria-label="${t}"><span class="g">${ky || '–'}</span><small>${t}</small></button>`).join('')}</div><div class="fb" role="status"></div>
        <div class="row"><button class="btn ghost sm" id="dauTruoc" ${k ? '' : 'disabled'}>← Tranh trước</button><button class="btn ghost sm" id="dauTiep" ${k < b.items.length - 1 ? '' : 'disabled'}>Tranh tiếp →</button></div>`;
      choice($('#dauBox'), x.dap); $('#dauTruoc').onclick = () => { k--; draw() }; $('#dauTiep').onclick = () => { k++; draw() }; markAudio(); A.scanImgs() }; draw() } };
  R.bangdau = { html: b => h2(b.ten) + coachRow('Nghe đọc từng dòng. Tên của bạn có dấu gì? Hãy bấm vào cột đúng. Ứng dụng không lưu tên của bạn.', b.hd) +
    `<div class="stage"><div class="scroll"><table class="v6bd"><thead><tr><th></th>${b.cot.map(c => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${b.dong.map(([a, xs]) => `<tr><th scope="row">${spk(a, 'Nghe dòng ' + xs[0])}</th>${xs.map(x => `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
     <p class="cap">Tên của bạn có dấu gì?</p><div class="opts c3" id="tenDau">${b.cot.map(c => `<button class="opt w sm" data-t="${esc(c)}">${esc(c)}</button>`).join('')}</div><p class="cap" id="tenKq" role="status"></p></div>`,
    bind: () => $$('#tenDau [data-t]').forEach(x => x.onclick = () => { $$('#tenDau [data-t]').forEach(y => y.classList.remove('pick')); x.classList.add('pick'); $('#tenKq').textContent = 'Bạn chọn: ' + x.dataset.t + '. Hãy nói tên của bạn cho người hỗ trợ nghe.' }) };
  R.tonet = { html: b => h2(b.ten) + coachRow('Dùng ngón tay tô theo nét mờ. Tô xong, bấm Tiếp tục.', b.hd) + `<div class="stage">${vietHtml(b.items, 'net')}</div>`, bind: b => bindViet(b.items, 'net') };
  R.so = { html: b => h2(b.ten) + coachRow('Bấm vào từng chữ số để nghe tên số, rồi nói theo.', b.hd) +
    `<div class="stage"><div class="v6abc so">${b.items.map(([d, a]) => `<button class="abc" data-audio="${a}" aria-label="Chữ số ${d}">${d}</button>`).join('')}</div>
     <h3 style="font-size:22px;margin:20px 0 6px">Tô chữ số ${spk(b.hd2, 'Nghe hướng dẫn tô chữ số')}</h3>${vietHtml(b.items.map(x => x[0]))}</div>`, bind: b => bindViet(b.items.map(x => x[0])) };
  /* Bài 7 */
  R.onam = { html: b => h2(b.ten) + coachRow('Hôm nay chúng ta ôn tập các âm đã học. Bấm vào từng chữ để nghe lại.', b.hd) +
    `<div class="stage"><div class="v6on">${b.nhom.map(g => `<div class="grp6">${g.map(([c, a]) => `<button class="abc" data-audio="${a}" aria-label="Chữ ${c}. Bấm để nghe âm">${c}</button>`).join('')}</div>`).join('')}</div><p class="note">Chữ g và gh đọc giống nhau, viết khác nhau.</p></div>` };
  R.ghep = { html: b => h2(b.ten) + coachRow(b.k === 'ghep' && b.items[0].t.includes('.') ? 'Đọc câu, rồi chọn tranh đúng với câu.' : 'Bấm vào tranh để nghe, rồi chọn thẻ đặt dưới tranh cho đúng.', b.hd) +
    `<div class="stage"><p class="cap" style="margin-top:0;font-size:19px">Bấm một thẻ, rồi bấm vào tranh phù hợp.</p><div class="bank" role="group" aria-label="Các thẻ">${shuf(b.items.map((x, k) => k), 7).map(k => `<button class="card6" data-c="${k}">${esc(b.items[k].t)}</button>`).join('')}</div>
     <div class="v6grid">${b.items.map((x, k) => `<div class="drop"><button class="v6tile" data-p="${k}" aria-label="Tranh ${k + 1}. Đặt thẻ đã chọn vào đây">${pic(x.h, '')}<b>Tranh ${k + 1}</b></button><span class="slot6" id="s6-${k}" aria-live="polite"></span></div>`).join('')}</div>
     <div class="fb" role="status"></div><div class="row"><button class="btn ghost sm" id="ghepLai">Làm lại</button></div></div>`,
    bind: b => { let sel = null; const fb = $('.stage .fb');
      $$('[data-c]').forEach(c => c.onclick = () => { if (c.disabled) return; $$('[data-c]').forEach(x => x.classList.remove('pick')); c.classList.add('pick'); sel = +c.dataset.c; if (b.items[sel].a) play(b.items[sel].a) });
      $$('[data-p]').forEach(p => p.onclick = () => { const k = +p.dataset.p; if (sel == null) { if (b.items[k].a && !b.items[0].t.includes('.')) play(b.items[k].a); toast('Hãy bấm chọn một thẻ trước, rồi bấm vào tranh.'); return }
        if (sel === k) { $('#s6-' + k).textContent = b.items[k].t; $('#s6-' + k).classList.add('f'); const c = $(`[data-c="${k}"]`); c.disabled = true; c.classList.remove('pick'); sel = null; fb.className = 'fb ok'; fb.textContent = 'Đúng rồi!'; play('dung-roi');
          if ($$('[data-c]').every(x => x.disabled)) { fb.textContent = 'Giỏi lắm! Bạn đã ghép đúng tất cả.'; play('gioi-lam') } }
        else { fb.className = 'fb no'; fb.textContent = 'Chưa đúng. Thử tranh khác nhé.'; play('chua-dung') } });
      $('#ghepLai').onclick = () => render(false) } };

  /* ---------- TOÁN 10 bài đầu (V8, 09/12/2026): hình vẽ bằng máy, không cần ảnh chụp ---------- */
  const TQ = window.BLS_TOAN || { VAT: {}, HINH: {} };
  const ICON = {
    cam: '<circle cx="24" cy="27" r="16" fill="#F29C1F"/><path d="M24 11c2-5 8-6 11-4-3 4-7 5-11 4z" fill="#3E8E41"/><circle cx="18" cy="21" r="3" fill="#fff" opacity=".45"/>',
    hoa: '<g fill="#E26A9B"><circle cx="24" cy="13" r="8"/><circle cx="34.5" cy="20.5" r="8"/><circle cx="30.5" cy="33" r="8"/><circle cx="17.5" cy="33" r="8"/><circle cx="13.5" cy="20.5" r="8"/></g><circle cx="24" cy="24" r="6" fill="#F6C23E"/>',
    ca: '<path d="M6 24c7-11 23-11 29 0-6 11-22 11-29 0z" fill="#3B82C4"/><path d="M33 24l11-9v18z" fill="#3B82C4"/><circle cx="14" cy="22" r="2.6" fill="#fff"/>',
    que: '<rect x="21" y="3" width="6" height="42" rx="3" fill="#C8873A"/>',
    bi: '<circle cx="24" cy="24" r="15" fill="#2F6FD6"/><circle cx="19" cy="19" r="4" fill="#fff" opacity=".6"/>',
    la: '<path d="M8 40C8 19 23 8 41 8c0 18-11 32-33 32z" fill="#3E8E41"/><path d="M11 37L37 11" stroke="#1F5E25" stroke-width="2"/>',
    ga: '<ellipse cx="21" cy="28" rx="14" ry="11" fill="#F3C75A"/><circle cx="33" cy="16" r="7" fill="#F3C75A"/><path d="M39 15l7 2-7 3z" fill="#E07B24"/><path d="M29 10c1-4 4-4 5-1 1-3 5-3 5 1z" fill="#D6372B"/><circle cx="34" cy="15" r="1.5" fill="#333"/><path d="M17 38v7M25 38v7" stroke="#E07B24" stroke-width="2.6"/>',
    cham: '<circle cx="24" cy="24" r="15" fill="#2F6FD6"/>',
    tao: '<path d="M24 15c-9-5-19 2-17 13 2 10 9 17 17 13 8 4 15-3 17-13 2-11-8-18-17-13z" fill="#D6372B"/><path d="M24 15c0-5 2-8 5-10" stroke="#6B4423" stroke-width="2.5" fill="none"/><path d="M26 11c4-5 10-4 12-2-4 4-8 4-12 2z" fill="#3E8E41"/><circle cx="16" cy="23" r="3" fill="#fff" opacity=".4"/>',
    ngo: '<path d="M24 6c9 0 14 9 13 19-1 11-7 17-13 17s-12-6-13-17C10 15 15 6 24 6z" fill="#F6C23E" stroke="#C99712" stroke-width="2"/><path d="M19 14c2-2 5-3 8-2" stroke="#fff" stroke-width="2.4" fill="none" opacity=".7"/>',
    coc: '<path d="M10 12h24l-3 30H13z" fill="#4A9FD8"/><path d="M33 18c8 0 8 14 0 14" stroke="#4A9FD8" stroke-width="4" fill="none"/><rect x="9" y="9" width="26" height="5" rx="2" fill="#2E78B0"/>',
    thia: '<ellipse cx="24" cy="13" rx="8" ry="10" fill="#A8B4BF"/><rect x="21.5" y="20" width="5" height="25" rx="2.5" fill="#A8B4BF"/><ellipse cx="22" cy="10" rx="3" ry="4" fill="#fff" opacity=".6"/>',
    bat: '<path d="M4 20h40c0 13-9 20-20 20S4 33 4 20z" fill="#3B82C4"/><rect x="3" y="17" width="42" height="5" rx="2.5" fill="#2A649C"/><path d="M8 26h32" stroke="#fff" stroke-width="2" opacity=".6"/><rect x="16" y="39" width="16" height="4" rx="2" fill="#2A649C"/>',
    dia: '<ellipse cx="24" cy="28" rx="21" ry="11" fill="#fff" stroke="#7C8C99" stroke-width="2.5"/><ellipse cx="24" cy="27" rx="12" ry="5.5" fill="none" stroke="#B9C4CC" stroke-width="2"/>',
    nguoi: '<circle cx="24" cy="11" r="7.5" fill="#E8B48A"/><path d="M17 8c1-6 13-6 14 0-4-2-10-2-14 0z" fill="#3A2A1E"/><path d="M12 44c0-14 5-23 12-23s12 9 12 23z" fill="#7C5CC4"/>',
    vit: '<ellipse cx="22" cy="30" rx="16" ry="10" fill="#fff" stroke="#9AA" stroke-width="1.5"/><circle cx="33" cy="16" r="7.5" fill="#fff" stroke="#9AA" stroke-width="1.5"/><path d="M39 16h8c-1 3-4 4-8 3z" fill="#F29C1F"/><circle cx="35" cy="14" r="1.5" fill="#333"/><path d="M8 26l-5-4 7 1z" fill="#fff" stroke="#9AA"/>',
    de: '<ellipse cx="22" cy="27" rx="14" ry="9" fill="#EDE6DA" stroke="#9C8F7E" stroke-width="1.5"/><ellipse cx="37" cy="17" rx="6" ry="7" fill="#EDE6DA" stroke="#9C8F7E" stroke-width="1.5"/><path d="M34 10l-3-7M39 10l2-7" stroke="#6B5B47" stroke-width="2.4"/><path d="M38 24l1 6" stroke="#9C8F7E" stroke-width="2.5"/><path d="M13 34v10M19 35v9M27 35v9M32 34v10" stroke="#6B5B47" stroke-width="2.6"/><circle cx="38" cy="16" r="1.4" fill="#333"/>',
    tho: '<ellipse cx="22" cy="32" rx="14" ry="10" fill="#E6E0EC" stroke="#988AA8" stroke-width="1.5"/><circle cx="33" cy="22" r="7.5" fill="#E6E0EC" stroke="#988AA8" stroke-width="1.5"/><ellipse cx="30" cy="9" rx="3" ry="9" fill="#E6E0EC" stroke="#988AA8" stroke-width="1.5"/><ellipse cx="37" cy="9" rx="3" ry="9" fill="#E6E0EC" stroke="#988AA8" stroke-width="1.5"/><circle cx="35" cy="21" r="1.5" fill="#333"/><circle cx="8" cy="30" r="3.5" fill="#fff" stroke="#988AA8"/>',
    nhim: '<path d="M6 34C6 18 17 10 28 12l-2-6 5 6 2-7 2 8 4-5-1 8 5-2-3 7c3 4 4 8 4 13z" fill="#6B4E31"/><path d="M28 34c4-6 10-6 14 0z" fill="#D9B48A"/><circle cx="38" cy="31" r="1.4" fill="#222"/><circle cx="43" cy="33" r="1.6" fill="#222"/><path d="M6 34h38" stroke="#4A3522" stroke-width="2"/>',
    bo: '<ellipse cx="22" cy="25" rx="16" ry="10" fill="#8B5A2B"/><path d="M35 15h10v14H35z" fill="#8B5A2B" rx="3"/><path d="M35 15l-4-6M45 15l4-6" stroke="#E8DCC4" stroke-width="2.6"/><circle cx="38" cy="20" r="1.5" fill="#fff"/><rect x="36" y="24" width="9" height="6" rx="3" fill="#D9A07A"/><path d="M11 33v12M17 34v11M27 34v11M33 33v12" stroke="#5E3B1B" stroke-width="3"/>',
    meo: '<ellipse cx="20" cy="33" rx="13" ry="9" fill="#F29C1F"/><circle cx="32" cy="20" r="9" fill="#F29C1F"/><path d="M25 14l1-9 6 6zM39 14l-1-9-6 6z" fill="#F29C1F"/><circle cx="29" cy="19" r="1.5" fill="#222"/><circle cx="35" cy="19" r="1.5" fill="#222"/><path d="M8 33c-6-2-6-10-2-12" stroke="#F29C1F" stroke-width="3.5" fill="none"/><path d="M32 23v2" stroke="#222" stroke-width="1.4"/>',
    buom: '<path d="M24 24C14 6 2 10 5 20c2 6 10 6 19 4zM24 24c10-18 22-14 19-4-2 6-10 6-19 4z" fill="#E26A9B"/><path d="M24 25c-9 2-15 10-11 15 4 3 9-4 11-14zM24 25c9 2 15 10 11 15-4 3-9-4-11-14z" fill="#7C5CC4"/><rect x="22.5" y="14" width="3" height="24" rx="1.5" fill="#333"/><path d="M23 14l-4-6M25 14l4-6" stroke="#333" stroke-width="1.5"/>',
    ong: '<ellipse cx="24" cy="28" rx="13" ry="10" fill="#F6C23E"/><path d="M19 19v18M26 18v20" stroke="#333" stroke-width="3.5"/><ellipse cx="18" cy="15" rx="7" ry="5" fill="#CFE8FA" opacity=".9"/><ellipse cx="29" cy="14" rx="7" ry="5" fill="#CFE8FA" opacity=".9"/><circle cx="35" cy="27" r="1.6" fill="#222"/><path d="M11 28l-5 1" stroke="#333" stroke-width="2"/>',
    buoi: '<circle cx="24" cy="27" r="17" fill="#9BC53D"/><path d="M24 10c1-4 4-6 8-5-1 4-4 5-8 5z" fill="#3E8E41"/><circle cx="17" cy="21" r="3.5" fill="#fff" opacity=".35"/>',
    cay: '<rect x="21" y="28" width="6" height="17" rx="2" fill="#8B5A2B"/><circle cx="24" cy="18" r="13" fill="#3E8E41"/><circle cx="15" cy="25" r="8" fill="#4FA34F"/><circle cx="33" cy="25" r="8" fill="#4FA34F"/>',
    bap: '<circle cx="24" cy="26" r="17" fill="#8CC66A"/><path d="M24 9c-8 6-8 28 0 34M24 9c8 6 8 28 0 34M8 24c9 4 23 4 32 0" stroke="#5E9C3F" stroke-width="2" fill="none"/><circle cx="24" cy="26" r="7" fill="#C7E6A8"/>',
    suhao: '<circle cx="24" cy="32" r="12" fill="#B9D98A"/><path d="M20 21c-4-8-10-12-14-10M24 20V5M28 21c4-8 10-12 14-10" stroke="#3E8E41" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M18 32h12" stroke="#8FB560" stroke-width="2"/>',
    dua: '<path d="M4 16h40c0 14-9 24-20 24S4 30 4 16z" fill="#3E8E41"/><path d="M8 16h32c0 11-7 19-16 19S8 27 8 16z" fill="#E8484B"/><g fill="#222"><ellipse cx="17" cy="22" rx="1.4" ry="2"/><ellipse cx="24" cy="26" rx="1.4" ry="2"/><ellipse cx="31" cy="22" rx="1.4" ry="2"/></g>'
  };
  const icon = v => `<svg class="tvat" viewBox="0 0 48 48" aria-hidden="true">${ICON[v] || ICON.cam}</svg>`;
  const BO = `<svg class="tbo" viewBox="0 0 76 48" aria-hidden="true">${Array.from({ length: 10 }, (_, i) => `<rect x="${3 + i * 7}" y="3" width="5" height="42" rx="2.5" fill="#C8873A"/>`).join('')}<rect x="1" y="20" width="74" height="7" rx="3" fill="#D6372B"/></svg>`;
  const tenVat = v => TQ.VAT[v] || '';
  /* nhóm đồ vật: hàng 5 cho dễ đếm; que tính từ 10 trở lên vẽ bó 1 chục; o.dem: bấm để đếm; o.gach: gạch k hình cuối (bớt đi) */
  /* chục: que tính từ 10 trở lên vẽ bó; đồ vật khác vẽ túi (cột chấm tròn) 1 chục khi lớn hơn 10, hoặc khi o.chuc */
  const gocChuc = (n, v, o) => (v === 'que' ? n >= 10 : n > 10 || (o && o.chuc && n >= 10)) ? Math.floor(n / 10) * 10 : 0;
  function nhom(n, v, o) {
    o = o || {};
    if (!n) return `<div class="tnhom rong"><svg class="tdia" viewBox="0 0 120 40" aria-hidden="true"><ellipse cx="60" cy="22" rx="56" ry="15" fill="#fff" stroke="#9BB5A8" stroke-width="3"/></svg><small>Không có ${esc(tenVat(v))} nào</small></div>`;
    const bo = gocChuc(n, v, o) / 10, le = n - bo * 10; let h = '', cur = '';
    for (let i = 0; i < bo; i++) h += v === 'que' ? `<span class="t5 bo" aria-hidden="true">${BO}</span>`
      : `<span class="t5 bo"><span class="tchuc${v === 'cham' ? ' cot' : ''}" aria-hidden="true">${Array.from({ length: 10 }, () => icon(v)).join('')}</span><small class="tchucten">1 chục</small></span>`;
    for (let i = 0; i < le; i++) {
      const g = o.gach && i >= le - o.gach;
      cur += o.dem ? `<button type="button" class="tv" data-dem aria-pressed="false" aria-label="${esc(tenVat(v))} thứ ${bo * 10 + i + 1}">${icon(v)}</button>` : `<span class="tv${g ? ' gach' : ''}">${icon(v)}</span>`;
      if ((i + 1) % 5 === 0 || i === le - 1) { h += `<span class="t5">${cur}</span>`; cur = '' }
    }
    return `<div class="tnhom" ${o.dem ? 'role="group"' : 'role="img"'} aria-label="${n} ${esc(tenVat(v))}${o.gach ? ', gạch bớt ' + o.gach : ''}" data-goc="${bo * 10}">${h}</div>`;
  }
  const MAU = ['#2F6FD6', '#E26A9B', '#3E8E41', '#F29C1F', '#7C5CC4', '#D6372B', '#0E9AA7', '#B7791F'];
  const HINHSVG = { tron: c => `<circle cx="30" cy="30" r="25" fill="${c}"/>`, vuong: c => `<rect x="7" y="7" width="46" height="46" fill="${c}"/>`, 'tam-giac': c => `<path d="M30 5L56 53H4z" fill="${c}"/>`, 'chu-nhat': c => `<rect x="2" y="15" width="56" height="30" fill="${c}"/>` };
  Object.assign(HINHSVG, {
    'bien-cam': () => '<circle cx="30" cy="30" r="26" fill="#D6372B"/><circle cx="30" cy="30" r="19" fill="#fff"/><rect x="14" y="26" width="32" height="8" fill="#D6372B"/>',
    'bien-nguy': () => '<path d="M30 4L57 54H3z" fill="#D6372B"/><path d="M30 15L48 48H12z" fill="#F6C23E"/><rect x="28" y="24" width="4" height="13" rx="2" fill="#222"/><circle cx="30" cy="42" r="2.4" fill="#222"/>',
    'bien-chi': () => '<rect x="4" y="12" width="52" height="36" rx="3" fill="#2F6FD6"/><rect x="7" y="15" width="46" height="30" rx="2" fill="none" stroke="#fff" stroke-width="2"/><path d="M15 30h22M31 22l9 8-9 8" stroke="#fff" stroke-width="4" fill="none"/>',
    'ghep-vuong': () => '<path d="M7 7h46L7 53z" fill="#2F6FD6"/><path d="M53 7v46H7z" fill="#F29C1F"/><path d="M53 7L7 53" stroke="#fff" stroke-width="2" stroke-dasharray="4 3"/>',
    'ghep-cn': () => '<rect x="2" y="16" width="28" height="28" fill="#3E8E41"/><rect x="30" y="16" width="28" height="28" fill="#E26A9B"/><path d="M30 16v28" stroke="#fff" stroke-width="2" stroke-dasharray="4 3"/>'
  });
  const hinhSvg = (h, k) => `<svg class="thinh" viewBox="0 0 60 60" aria-hidden="true">${(HINHSVG[h] || HINHSVG.tron)(MAU[(k || 0) % MAU.length])}</svg>`;
  const dauTr = op => op === '-' ? '−' : '+';
  const hienPt = t => esc(String(t).replace(/ - /g, ' − '));
  const TOANK = new Set(['dem', 'so-thieu', 'so-sanh', 'tinh', 'tranh-phep', 'lon-nhat', 'hinh-ten', 'chon-hinh', 'dem-hinh', 'chuc', 'chon-nhom', 'tinh2', 'so-o', 'chon-phep', 'chon']);
  const GIU = new Set(['chon-nhom', 'so-sanh', 'lon-nhat']);   /* giữ thứ tự phương án: bên trái/phải, chậu 1-2-3, dấu > < =, số như trong đề */
  function hinhPhep(q) { return q.op === '-' ? `<div class="tphep">${nhom(q.a, q.vat, { gach: q.b })}</div>` : `<div class="tphep">${nhom(q.a, q.vat)}<span class="top" aria-hidden="true">+</span>${nhom(q.b, q.vat)}</div>` }
  function toanQ(q, trongBai) {
    let top = '', cls = '';
    if (q.kieu === 'dem') top = nhom(q.n, q.vat);
    if (q.kieu === 'chuc') top = nhom(q.n, q.vat || 'que', { chuc: true });
    if (q.kieu === 'chon-nhom') top = `<div class="tminh nhomchon">${q.nhom.map((n, k) => `<figure>${nhom(n, q.vat)}<figcaption>${esc(q.ten[k])}</figcaption></figure>`).join('')}</div>`;
    if (q.kieu === 'tinh2') top = `<p class="v6formula">${q.a} ${dauTr(q.o1)} ${q.b} ${dauTr(q.o2)} ${q.c} = <span class="blank">?</span></p>`;
    if (q.kieu === 'so-o') top = `<p class="v6formula">${q.an === 'a' ? '<span class="blank">?</span>' : q.a} ${dauTr(q.op)} ${q.an === 'b' ? '<span class="blank">?</span>' : q.b} = ${q.r}</p>`;
    if (q.kieu === 'chon-phep') cls = 'c3';
    if (q.kieu === 'chon' && q.opts.some(x => String(x).length > (q.opts.length > 2 ? 8 : 16))) cls = 'c1';   /* đáp án dài: mỗi đáp án một hàng cho dễ đọc */
    if (q.kieu === 'so-thieu') top = `<div class="tday">${q.day.map(x => x == null ? '<span class="o blank">?</span>' : `<span class="o">${x}</span>`).join('')}</div>`;
    if (q.kieu === 'so-sanh') top = (q.nhom ? `<div class="tss">${nhom(q.a, q.vat)}${nhom(q.b, q.vat)}</div>` : '') + `<p class="v6formula">${q.a} <span class="blank">?</span> ${q.b}</p>`;
    if (q.kieu === 'tinh') top = (q.nhom ? hinhPhep(q) : '') + `<p class="v6formula">${q.a} ${dauTr(q.op)} ${q.b} = <span class="blank">?</span></p>`;
    if (q.kieu === 'tranh-phep') { top = hinhPhep(q); cls = 'c1' }
    if (q.kieu === 'lon-nhat') top = '';
    if (q.kieu === 'hinh-ten') { top = `<div class="tmot">${hinhSvg(q.hinh, 3)}</div>`; cls = 'c1' }
    if (q.kieu === 'dem-hinh') top = `<div class="tcanh">${q.canh.map((h, k) => hinhSvg(h, k)).join('')}</div>`;
    if (q.kieu === 'chon-hinh') { top = `<div class="row">${spk(q.a_dap, 'Nghe tên hình', 'lg')}</div>`; cls = 'imgs' }
    const o = (x, k) => q.kieu === 'chon-hinh' ? `<button class="opt img" data-o="${esc(x)}" aria-label="Hình thứ ${k + 1}">${hinhSvg(x, k + 2)}</button>`
      : `<button class="opt ${String(x).length > 2 ? 'w' : ''}" data-o="${esc(x)}" aria-label="${esc(x === '>' ? 'dấu lớn hơn' : x === '<' ? 'dấu bé hơn' : x === '=' ? 'dấu bằng' : x)}">${hienPt(x)}</button>`;
    return `${top}<p class="qtext">${esc(q.cau)}${trongBai && q.kieu === 'chon' && q.hd ? ' ' + spk(q.hd, 'Nghe đọc câu hỏi') : ''}</p><div class="opts ${cls} ${q.opts.length === 2 ? 'c2' : ''}">${q.opts.map(o).join('')}</div><div class="fb" role="status"></div>`;
  }
  R.demso = { html: b => h2(b.ten) + coachRow('Bấm vào từng hình để đếm. Đếm xong, bấm nút loa để nghe đọc số.', b.hd) +
    `<div class="stage">${b.items.map((x, k) => `<div class="tcard" data-k="${k}">${nhom(x.n, x.vat, { dem: true })}<div class="tso"><span class="g" aria-hidden="true">${x.n}</span>
      <button class="btn gold sm" data-audio="${x.a}">${SPK}Nghe đọc số ${x.n}</button><small>${x.n} ${esc(x.ten)}</small>${x.n ? `<span class="tdem" aria-live="polite">Đã đếm: ${gocChuc(x.n, x.vat, { dem: true })}</span>` : ''}</div></div>`).join('')}</div>`,
    bind: b => $$('#lesson .tcard').forEach(c => { const x = b.items[+c.dataset.k], g = c.querySelector('.tnhom'), base = +(g && g.dataset.goc) || 0;
      c.querySelectorAll('[data-dem]').forEach(t => t.onclick = () => { t.setAttribute('aria-pressed', t.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
        const d = base + c.querySelectorAll('[data-dem][aria-pressed=true]').length; c.querySelector('.tdem').textContent = 'Đã đếm: ' + d; if (d === x.n) play(x.a) }) }) };
  R.vietso = { html: b => h2(b.ten) + coachRow('Tập viết số. Dùng ngón tay tô theo số mờ.', b.hd) + `<div class="stage">${vietHtml(b.items)}</div>`, bind: b => bindViet(b.items) };
  R.tro = { html: b => h2(b.ten) + coachRow('Làm đúng thì bấm Lượt tiếp. Chưa đúng thì thử lại.', b.hd) +
    `<div class="stage"><p class="meta" id="troN" style="text-align:center"></p><div id="troBox"></div><div class="row"><button class="btn ghost sm" id="troLai">Chơi lại từ đầu</button><button class="btn pri sm" id="troTiep" hidden>Lượt tiếp ${ARROW}</button></div></div>`,
    bind: b => { let k = 0; const box = $('#troBox'), tiep = $('#troTiep');
      const draw = () => { tiep.hidden = true;
        if (k >= b.vong.length) { $('#troN').textContent = ''; box.innerHTML = `<div class="fb ok" role="status">Giỏi lắm! Bạn đã làm xong ${b.vong.length} lượt. Bấm Tiếp tục để học bước sau.</div>`; play('gioi-lam'); return }
        const q = { ...b.vong[k], opts: GIU.has(b.vong[k].kieu) ? b.vong[k].opts : shuf(b.vong[k].opts, k + 3) }; $('#troN').textContent = `Lượt ${k + 1}/${b.vong.length}`; box.innerHTML = toanQ(q, true); markAudio();
        choice(box, q.dap, (o, ok) => { if (!ok) return; box.querySelectorAll('[data-o]').forEach(z => z.disabled = true); if (q.a_dap && q.kieu !== 'chon-hinh') setTimeout(() => play(q.a_dap), 1300); tiep.hidden = false; tiep.focus() }) };
      tiep.onclick = () => { k++; draw() }; $('#troLai').onclick = () => { k = 0; draw() }; draw() } };
  R.ghichu = { html: b => h2(b.ten) + coachRow('Nghe cô giảng, rồi đọc to theo cô.', b.hd) +
    `<div class="stage"><ul class="tghi">${b.dong.map(d => `<li>${esc(d)}</li>`).join('')}</ul>${(b.minh || []).length ? `<div class="tminh">${b.minh.map(([n, v]) => `<figure>${nhom(n, v, { chuc: true })}<figcaption>${n} ${esc(tenVat(v))}</figcaption></figure>`).join('')}</div>` : ''}
     ${(b.pt || []).length ? `<p class="cap">Bấm để nghe đọc:</p><div class="words">${b.pt.map(x => wbtn(x.t, x.am)).join('')}</div>` : ''}</div>` };
  R.nhieuit = { html: b => h2(b.ten) + coachRow('Ghép mỗi hình ở hàng trên với một hình ở hàng dưới. Hàng nào còn thừa là hàng nhiều hơn.', b.hd) +
    `<div class="stage">${b.items.map(([a, va, c, vc], k) => { const m = Math.max(a, c), cot = i => `<span class="tv${i >= a ? ' an' : ''}">${i < a ? icon(va) : ''}</span>`, cot2 = i => `<span class="tv${i >= c ? ' an' : ''}">${i < c ? icon(vc) : ''}</span>`;
      const opts = [`${tenVat(va)} nhiều hơn`, `${tenVat(va)} ít hơn`, 'Bằng nhau'], dap = a > c ? opts[0] : a < c ? opts[1] : opts[2];
      return `<div class="tcard ghepdoi" data-k="${k}" data-dap="${esc(dap)}"><div class="tcap" style="--m:${m}"><div class="hang">${Array.from({ length: m }, (_, i) => cot(i)).join('')}</div><div class="hang">${Array.from({ length: m }, (_, i) => cot2(i)).join('')}</div></div>
        <p class="cap">${a} ${esc(tenVat(va))} và ${c} ${esc(tenVat(vc))}. Số ${esc(tenVat(va))} so với số ${esc(tenVat(vc))} thế nào?</p><div class="opts c3">${opts.map(t => `<button class="opt w sm" data-o="${esc(t)}">${esc(t)}</button>`).join('')}</div><div class="fb" role="status"></div></div>` }).join('')}</div>`,
    bind: () => $$('#lesson .ghepdoi').forEach(c => choice(c, c.dataset.dap)) };
  R.dauss = { html: b => h2(b.ten) + coachRow('Đầu nhọn của dấu luôn chỉ vào số bé hơn.', b.hd) +
    `<div class="stage"><div class="v6cards">${b.dau.map(([k, a, t]) => `<button class="v6card dau" data-audio="${a}" aria-label="Dấu ${t}. Bấm để nghe"><span class="g">${k}</span><span class="n">${t}</span><span class="s">${SPK}</span></button>`).join('')}</div>
     ${b.items.map(x => `<div class="tcard"><div class="tss"><figure>${nhom(x.a, x.va || 'cam')}<figcaption>${x.a} ${esc(tenVat(x.va || 'cam'))}</figcaption></figure><figure>${nhom(x.b, x.vb || x.va || 'cam')}<figcaption>${x.b} ${esc(tenVat(x.vb || x.va || 'cam'))}</figcaption></figure></div><p class="v6formula">${x.a} ${x.a > x.b ? '&gt;' : x.a < x.b ? '&lt;' : '='} ${x.b}</p><div class="row">${wbtn(x.a > x.b ? `${x.a} lớn hơn ${x.b}` : x.a < x.b ? `${x.a} bé hơn ${x.b}` : `${x.a} bằng ${x.b}`, x.am)}</div></div>`).join('')}</div>` };
  R.phep = { html: b => h2(b.ten) + coachRow('Nghe cô kể, đếm tất cả, rồi bấm Xem phép tính.', b.hd) +
    `<div class="stage">${b.items.map((x, k) => `<div class="tcard">${hinhPhep(x)}<p class="tke">${esc(x.ke)} ${spk(x.ake, 'Nghe cô kể')}</p>
      <div class="row"><button class="btn gold sm" data-xem="${k}">Xem phép tính</button></div><p class="v6formula" id="tpt${k}" hidden>${x.a} ${dauTr(x.op)} ${x.b} = ${x.op === '-' ? x.a - x.b : x.a + x.b} ${spk(x.apt, 'Nghe đọc phép tính')}</p></div>`).join('')}</div>`,
    bind: b => $$('[data-xem]').forEach(t => t.onclick = () => { const k = +t.dataset.xem; $('#tpt' + k).hidden = false; play(b.items[k].apt); markAudio() }) };
  R.bang = { html: b => h2(b.ten) + coachRow('Bấm vào từng phép tính để nghe đọc. Bấm Che kết quả để tự nhẩm.', b.hd) +
    `<div class="stage"><div class="row" style="justify-content:flex-start"><button class="btn ghost sm" id="tChe" aria-pressed="false">Che kết quả</button></div>
     <div class="tbang">${b.nhom.map(g => `<div class="tcot">${g.map(x => `<button class="tpt" data-audio="${x.am}" aria-label="${x.a} ${b.op === '-' ? 'trừ' : 'cộng'} ${x.b} bằng ${x.r}"><span>${x.a} ${dauTr(b.op)} ${x.b} =</span> <b class="tkq">${x.r}</b></button>`).join('')}</div>`).join('')}</div></div>`,
    bind: () => { const t = $('#tChe'), bg = $('.tbang'); t.onclick = () => { const on = t.getAttribute('aria-pressed') !== 'true'; t.setAttribute('aria-pressed', String(on)); bg.classList.toggle('che', on); $$('.tpt').forEach(x => x.classList.remove('hien')); t.textContent = on ? 'Hiện kết quả' : 'Che kết quả' };
      $$('.tpt').forEach(x => x.addEventListener('click', () => x.classList.add('hien'))) } };
  R.vdtoan = { html: b => h2(b.ten) + coachRow('Thảo luận với bạn hoặc người trong nhà, nói to câu trả lời. Bước này không chấm điểm.', b.hd) +
    `<div class="stage"><ol class="tghi tvd">${b.y.map(x => `<li><span>${esc(x.t)}</span> ${spk(x.a, 'Nghe đọc câu này')}</li>`).join('')}</ol></div>` };
  /* TN&XH (js/hoc-lieu-tnxh.js): sơ đồ thế hệ trong gia đình, họ nội – họ ngoại, bảng hoạt động – sản phẩm */
  R.sodo = { html: b => h2(b.ten) + coachRow('Bấm nút loa để nghe đọc từng sơ đồ, rồi đọc to theo cô.', b.hd) +
    `<div class="stage"><div class="sodo ${esc(b.kieu || '')}">${b.nhom.map(g => `<section class="sdnhom"><h3>${esc(g.ten)} ${spk(g.a, 'Nghe đọc: ' + g.ten)}</h3>${g.hang.map(([n, o]) => `<div class="sdhang"><b>${esc(n)}</b><div class="sdo">${o.map(x => `<span>${esc(x)}</span>`).join('')}</div></div>`).join('')}</section>`).join('')}</div></div>` };
  /* bài GV/Admin soạn trên ứng dụng (js/bai-dang.js): chữ, ảnh minh họa, nghe đọc từng câu */
  R.soan = { html: b => h2(b.ten) + coachRow('Đọc từng câu. Bấm nút loa để nghe đọc.', b.hd) +
    `<div class="stage">${b.anh ? `<figure class="sbanh"><img src="${esc(b.anh)}" alt="Ảnh minh họa: ${esc(b.ten)}" loading="lazy"></figure>` : ''}
     <ul class="tghi sbdong">${b.dong.map(x => `<li><span>${esc(x.t)}</span> ${spk(x.a, 'Nghe đọc câu này')}</li>`).join('')}</ul></div>` };
  R.hinh = { html: b => h2(b.ten) + coachRow('Bấm vào từng hình để nghe tên hình.', b.hd) +
    `<div class="stage"><div class="v6grid">${b.items.map((x, k) => `<button class="v6tile" data-audio="${x.a}" aria-label="${esc(x.ten)}. Bấm để nghe">${hinhSvg(x.h, k)}<b>${esc(x.ten)}</b>${SPK}</button>`).join('')}</div>
     <p class="cap">Đồ vật quanh ta có dạng các hình này:</p><ul class="tghi">${b.vat.map(([h, t]) => `<li><b>${esc(TQ.HINH[h] || h)}:</b> ${esc(t)}.</li>`).join('')}</ul></div>` };
  R.timhinh = { html: b => h2(b.ten) + coachRow('Nghe tên hình, rồi bấm vào tất cả các hình đó.', b.hd) +
    `<div class="stage"><p class="meta" id="thN" style="text-align:center"></p><div id="thBox"></div><div class="row"><button class="btn ghost sm" id="thLai">Chơi lại từ đầu</button><button class="btn pri sm" id="thTiep" hidden>Lượt tiếp ${ARROW}</button></div></div>`,
    bind: b => { let k = 0; const box = $('#thBox'), tiep = $('#thTiep');
      const draw = () => { tiep.hidden = true;
        if (k >= b.vong.length) { $('#thN').textContent = ''; box.innerHTML = '<div class="fb ok" role="status">Giỏi lắm! Bạn đã tìm đúng tất cả các hình. Bấm Tiếp tục để học bước sau.</div>'; play('gioi-lam'); return }
        const v = b.vong[k], can = v.canh.filter(h => h === v.h).length; let tim = 0; $('#thN').textContent = `Lượt ${k + 1}/${b.vong.length}`;
        box.innerHTML = `<p class="qtext">Bấm vào tất cả các ${esc(TQ.HINH[v.h])} ${spk('hinh-' + v.h, 'Nghe tên hình')}</p><div class="tcanh chon">${v.canh.map((h, i) => `<button class="th" data-th="${i}" aria-label="Hình thứ ${i + 1}">${hinhSvg(h, i)}</button>`).join('')}</div><p class="cap" aria-live="polite">Đã tìm: <b id="thDem">0</b>/${can}</p><div class="fb" role="status"></div>`;
        markAudio(); play('hinh-' + v.h); const fb = box.querySelector('.fb');
        box.querySelectorAll('[data-th]').forEach(t => t.onclick = () => { if (t.disabled) return; const ok = v.canh[+t.dataset.th] === v.h;
          if (ok) { t.disabled = true; t.classList.add('right'); tim++; $('#thDem').textContent = tim; if (tim === can) { fb.className = 'fb ok'; fb.textContent = 'Đúng rồi! Bạn đã tìm đủ.'; play('dung-roi'); tiep.hidden = false; tiep.focus() } }
          else { t.classList.add('wrong'); setTimeout(() => t.classList.remove('wrong'), 900); fb.className = 'fb no'; fb.textContent = 'Chưa đúng. Đây không phải ' + TQ.HINH[v.h] + '.'; play('chua-dung') } }) };
      tiep.onclick = () => { k++; draw() }; $('#thLai').onclick = () => { k = 0; draw() }; draw() } };

  /* ---------- khung bài và điều hướng ---------- */
  function frame(title, i, n, inner, foot, label) {
    return `<div class="lbar"><button class="btn ghost sm" data-exit>← Thoát</button><div class="prog" role="progressbar" aria-valuemin="1" aria-valuemax="${n}" aria-valuenow="${i + 1}" aria-label="${label} ${i + 1} trên ${n}">${Array.from({ length: n }, (_, k) => `<i class="${k < i ? 'on' : k === i ? 'now' : ''}"></i>`).join('')}</div><span class="tag wait">${NHAN}</span></div>
     <div class="meta">${st.ma} · Bài ${V6.BAI[st.ma].so}. ${esc(tenBai(st.ma))} · ${label} ${i + 1}/${n}: ${esc(title)}</div>${inner}<div class="lfoot">${foot}</div>`;
  }
  function render(auto) {
    const b = V6.BAI[st.ma], s = b.buoc[st.i], n = b.buoc.length, last = st.i === n - 1, r = R[s.k];
    $('#lesson').innerHTML = frame(s.ten, st.i, n, r.html(s), `<button class="btn ghost" id="prev" ${st.i ? '' : 'disabled'}>← Bước trước</button><button class="btn pri" id="next">${last ? 'Hoàn thành' : 'Tiếp tục'} ${ARROW}</button>`, 'Bước');
    window.scrollTo(0, 0);
    if (r.bind) r.bind(s);
    $('#prev').onclick = () => { if (!st.i) return; st.i--; S().started[st.ma] = st.i; save(); render(true) };
    $('#next').onclick = () => { if (last) return finish(); st.i++; S().started[st.ma] = st.i; save(); render(true) };
    markAudio(); A.scanImgs();
    const h = $('#lesson .v6h'); if (h && !auto) h.focus({ preventScroll: true });
    if (auto && s.hd) play(s.hd);
    if (auto) setTimeout(() => { const hh = $('#lesson .v6h'); if (hh) hh.focus({ preventScroll: true }) }, 30);
  }
  function start(ma, i) { st = { ma, i: i || 0 }; S().started[ma] = st.i; S().v5.last = ma; save(); A.go('hoc'); render(true) }
  function finish() {
    const ma = st.ma, b = V6.BAI[ma]; S().done[ma] = new Date().toLocaleDateString('vi-VN'); delete S().started[ma]; save();
    const mon = m => m.split('-')[0], k = (S().v6kq || {})[ma], nx = ORDER.slice(ORDER.indexOf(ma) + 1).find(m => mon(m) === mon(ma));
    $('#lesson').innerHTML = `<div class="lbar"><button class="btn ghost sm" data-exit>← Về lộ trình</button><span class="tag wait">${NHAN}</span></div><div class="stage res">${coach(120)}<h2 class="v6h" tabindex="-1">Bạn đã học xong bài</h2><p style="font-size:21px">${ma} · Bài ${b.so}. ${esc(tenBai(ma))}</p>
      <p style="color:var(--mut);margin-top:8px">Đã lưu trên máy này. ${k ? `Tự kiểm tra gần nhất: ${k.r}/${k.n}${k.n >= 5 ? (k.r / k.n >= .8 ? ' – Đạt.' : ' – nên học lại các bước có câu chưa đúng.') : '.'}` : 'Bạn có thể tự kiểm tra để biết mình đã nhớ bài chưa.'} Bài học trên máy chỉ hỗ trợ, không thay thế giờ học trên lớp.</p>
      <div class="row" style="margin-top:22px"><button class="btn ghost" data-v6q="luyen">Luyện tập</button><button class="btn gold" data-v6q="kiem">Tự kiểm tra</button>${nx ? `<button class="btn pri" id="nextL">Bài tiếp: Bài ${V6.BAI[nx].so} ${ARROW}</button>` : `<a class="btn pri" href="#lo-trinh">Xem lộ trình ${ARROW}</a>`}</div></div>`;
    $$('[data-v6q]').forEach(x => x.onclick = () => startQuiz(ma, x.dataset.v6q, null));
    if (nx) $('#nextL').onclick = () => sheet(nx);
    play('xong-bai'); $('#lesson .v6h').focus();
  }

  /* ---------- luyện tập, tự kiểm tra ---------- */
  function shuf(a, seed) { a = a.slice(); let x = (seed || 1) * 9301 + 49297; for (let i = a.length - 1; i > 0; i--) { x = (x * 9301 + 49297) % 233280; const j = Math.floor(x / 233280 * (i + 1));[a[i], a[j]] = [a[j], a[i]] } return a }
  const rnd = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]] } return a };
  async function usable(q) {   /* câu chỉ dùng được khi có đủ âm thanh/ảnh cần thiết */
    if (q.kieu === 'tao-tieng' || q.kieu === 'chu-thieu' || TOANK.has(q.kieu)) return true;
    if (q.kieu === 'cau-tranh') return (await Promise.all(q.opts.map(imgOK))).every(Boolean);
    if (q.kieu === 'hinh-chon') return await imgOK(q.hinh);
    if (q.kieu === 'chon-dau' && q.hinh) return (await imgOK(q.hinh)) || (await audioOK(q.am));
    return await audioOK(q.am);
  }
  async function startQuiz(ma, mode, backStep) {
    const b = V6.BAI[ma];
    $('#lesson').innerHTML = `<div class="stage res"><p style="font-size:20px">Đang chuẩn bị câu hỏi…</p></div>`;
    const ok = await Promise.all(b.cau_hoi.map(usable));
    const qs = b.cau_hoi.filter((q, k) => ok[k]).map(q => ({ ...q, opts: rnd(q.opts) }));
    const bo = b.cau_hoi.length - qs.length;
    st = { ma, quiz: { mode, qs, i: 0, ans: [], bo, back: backStep } }; A.go('hoc');
    if (!qs.length) {
      $('#lesson').innerHTML = `<div class="lbar"><button class="btn ghost sm" data-exit>← Về lộ trình</button><span class="tag wait">${NHAN}</span></div><div class="stage res">${coach(110)}<h2 class="v6h" tabindex="-1">Chưa làm được phần này</h2><p style="font-size:19px">Các câu hỏi của bài cần tệp âm thanh hoặc hình ảnh mà máy chủ chưa có. Phần này sẽ mở khi giáo viên bổ sung đủ âm thanh, hình ảnh đã duyệt.</p>${backStep != null ? '<div class="row" style="margin-top:18px"><button class="btn pri" id="veBai">Quay lại bài học</button></div>' : ''}</div>`;
      if (backStep != null) $('#veBai').onclick = () => { st = { ma, i: backStep }; render(false) };
      return;
    }
    renderQ(true);
  }
  const TENKIEU = { 'nghe-chon': 'Nghe, chọn', 'hinh-chon': 'Nhìn hình, chọn', 'tao-tieng': 'Tạo tiếng', 'cau-tranh': 'Đọc câu, chọn tranh', 'chu-thieu': 'Chữ còn thiếu', 'chon-dau': 'Chọn dấu thanh', 'nghe-so': 'Nghe số', 'nghe-net': 'Nghe tên nét', dem: 'Đếm', 'so-thieu': 'Số còn thiếu', 'so-sanh': 'So sánh', tinh: 'Tính', 'tranh-phep': 'Tranh và phép tính', 'lon-nhat': 'Lớn nhất, bé nhất', 'hinh-ten': 'Tên hình', 'chon-hinh': 'Chọn hình', 'dem-hinh': 'Đếm hình', chuc: 'Chục và đơn vị', 'chon-nhom': 'Nhiều hơn, ít hơn', tinh2: 'Tính hai dấu', 'so-o': 'Số trong ô trống', 'chon-phep': 'Chọn phép tính', chon: 'Chọn đáp án' };
  const NETTEN = {}; Object.values(V6.BAI).forEach(b => b.buoc.forEach(s => { if (s.k === 'net') s.items.forEach(([id, t]) => NETTEN[t] = id) }));
  const DAUSYM = { 'không dấu (thanh ngang)': '–', 'huyền': '◌̀', 'sắc': '◌́', 'hỏi': '◌̉', 'ngã': '◌̃', 'nặng': '◌̣' };
  function qHtml(q) {
    if (TOANK.has(q.kieu)) return toanQ(q);
    let top = '', cls = '';
    const o = x => {
      if (q.kieu === 'cau-tranh') return `<button class="opt img" data-o="${x}" aria-label="Tranh">${pic(x, '')}</button>`;
      if (q.kieu === 'nghe-net') return `<button class="opt img" data-o="${esc(x)}" aria-label="Một nét chữ">${netSvg(NETTEN[x])}</button>`;
      if (q.kieu === 'chon-dau') return `<button class="opt w" data-o="${esc(x)}" aria-label="Dấu ${esc(x)}"><span class="g">${DAUSYM[x] || ''}</span><small>dấu ${esc(x)}</small></button>`;
      return `<button class="opt ${x.length > 2 ? 'w' : ''}" data-o="${esc(x)}" aria-label="${esc(x)}">${esc(x)}</button>`;
    };
    if (['nghe-chon', 'nghe-so', 'nghe-net'].includes(q.kieu)) top = `<div class="row"><button class="btn gold" data-audio="${q.am}">${SPK}Bấm để nghe</button></div>`;
    if (q.kieu === 'chon-dau') top = `<div class="big">${q.hinh ? pic(q.hinh, 'Tranh') : ''}<button class="btn gold" data-audio="${q.am}">${SPK}Nghe</button></div>`;
    if (q.kieu === 'hinh-chon') top = `<div class="v6one">${pic(q.hinh, 'Hình cần gọi tên')}</div>`;
    if (q.kieu === 'tao-tieng') top = `<p class="v6formula">${DAUKY(esc(q.cau))}</p>`;
    if (q.kieu === 'cau-tranh') { const m = /"(.+)"/.exec(q.cau); top = `<p class="v6formula ct">${esc(m ? m[1] : q.cau)}</p>`; cls = 'imgs' }
    if (q.kieu === 'chu-thieu') { const m = /"(.+)"/.exec(q.cau); top = `<div class="big">${q.hinh ? pic(q.hinh, 'Tranh gợi ý') : ''}<p class="v6formula">${esc(m ? m[1] : '').replace('_', '<span class="blank">?</span>')}</p></div>` }
    return top + `<p class="qtext">${esc(q.cau.split('"')[0].replace(/[:.]\s*$/, ''))}</p><div class="opts ${cls} ${q.opts.length === 2 ? 'c2' : ''}">${q.opts.map(o).join('')}</div><div class="fb" role="status"></div>`;
  }
  function renderQ(auto) {
    const Z = st.quiz, q = Z.qs[Z.i], n = Z.qs.length, test = Z.mode === 'kiem', last = Z.i === n - 1;
    const intro = test ? 'Chọn đáp án rồi bấm Câu tiếp. Nộp bài xong mới xem kết quả.' : 'Chọn đáp án. Cô báo đúng hay chưa đúng ngay.';
    $('#lesson').innerHTML = frame(TENKIEU[q.kieu], Z.i, n, h2((test ? 'Tự kiểm tra' : 'Luyện tập') + ' – câu ' + (Z.i + 1)) + coachRow(intro, q.hd) +
      `<div class="stage" id="qbox">${qHtml(q)}${Z.bo ? `<p class="note">Tạm bỏ qua ${Z.bo} câu vì chưa có tệp âm thanh hoặc hình ảnh.</p>` : ''}<p class="note">Câu hỏi đang chờ giáo viên duyệt.</p></div>`,
      `<button class="btn ghost" id="prev" ${Z.i ? '' : 'disabled'}>← Câu trước</button><button class="btn ${test && last ? 'gold' : 'pri'}" id="next">${last ? (test ? 'Nộp bài' : 'Xong') : 'Câu tiếp'} ${ARROW}</button>`, 'Câu');
    window.scrollTo(0, 0); markAudio(); A.scanImgs();
    if (test && Z.ans[Z.i]) $$('#qbox [data-o]').forEach(b => { if (b.dataset.o === Z.ans[Z.i]) b.classList.add('pick') });
    choice($('#qbox'), q.dap, (o, ok) => { if (test) Z.ans[Z.i] = o; else { if (Z.ans[Z.i] == null) Z.ans[Z.i] = o; if (ok && q.a_dap) setTimeout(() => play(q.a_dap), 900) } }, test);
    $('#prev').onclick = () => { if (!Z.i) return; Z.i--; renderQ(false) };
    $('#next').onclick = () => { if (!last) { Z.i++; return renderQ(true) }
      if (test) { const miss = Z.qs.filter((x, k) => !Z.ans[k]).length; if (miss && !Z.confirm) { Z.confirm = 1; toast(`Còn ${miss} câu chưa chọn. Bấm Nộp bài lần nữa nếu muốn nộp luôn.`); return } }
      result() };
    if (auto && ['nghe-chon', 'nghe-so', 'nghe-net', 'chon-dau'].includes(q.kieu) && q.am) play(q.am);
    const h = $('#lesson .v6h'); if (h) h.focus({ preventScroll: true });
  }
  function result() {
    const Z = st.quiz, ma = st.ma, test = Z.mode === 'kiem', n = Z.qs.length;
    if (!test) { S().practice++; save();
      $('#lesson').innerHTML = `<div class="lbar"><button class="btn ghost sm" data-exit>← Về lộ trình</button></div><div class="stage res">${coach(110)}<h2 class="v6h" tabindex="-1">Xong phần luyện tập</h2><p style="font-size:19px">Bạn đã làm ${n} câu. Luyện tập không tính điểm, chưa đúng thì thử lại là được.</p><div class="row" style="margin-top:20px"><button class="btn ghost" data-v6q="luyen">Luyện lại</button><button class="btn gold" data-v6q="kiem">Tự kiểm tra</button>${Z.back != null ? '<button class="btn pri" id="veBai">Quay lại bài học</button>' : ''}</div></div>`;
      play('xong-luyen-tap') }
    else {
      const right = Z.qs.filter((q, k) => Z.ans[k] === q.dap).length, wrong = Z.qs.filter((q, k) => Z.ans[k] !== q.dap);
      const d = new Date().toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' });
      S().tests.unshift({ d, src: ma, r: right, n }); S().tests = S().tests.slice(0, 10);
      S().v6kq = S().v6kq || {}; S().v6kq[ma] = { r: right, n, d, bo: Z.bo }; save();
      const dat = n >= 5 && right / n >= .8;
      $('#lesson').innerHTML = `<div class="lbar"><button class="btn ghost sm" data-exit>← Về lộ trình</button><span class="tag wait">Câu hỏi chờ GV duyệt</span></div><div class="stage res"><div class="score">${right}/${n}</div><h2 class="v6h" tabindex="-1">${right === n ? 'Rất tốt! Bạn làm đúng tất cả.' : dat ? 'Đạt. Ôn thêm câu chưa đúng nhé.' : 'Không sao, hãy học lại rồi thử lần nữa.'}</h2>
        ${Z.bo ? `<p class="note">Tạm bỏ qua ${Z.bo} câu vì chưa có tệp âm thanh hoặc hình ảnh, nên chưa xét Đạt theo tiêu chí 4/5.</p>` : ''}
        <div class="rev">${Z.qs.map((q, k) => { const okk = Z.ans[k] === q.dap; return `<div class="${okk ? 'y' : 'n'}"><span>Câu ${k + 1}: ${TENKIEU[q.kieu]}${q.kieu === 'cau-tranh' ? '' : ' – đáp án <b>' + esc(q.dap) + '</b>'}</span><span>${Z.ans[k] ? (q.kieu === 'cau-tranh' ? 'Đã chọn' : 'Bạn chọn ' + esc(Z.ans[k])) : 'Chưa chọn'} · ${okk ? '✓ Đúng' : '✗ Chưa đúng'}</span></div>` }).join('')}</div>
        <div class="row" style="margin-top:20px">${wrong.length ? '<button class="btn gold" data-v6q="luyen">Luyện tập lại</button>' : ''}${Z.back != null ? '<button class="btn ghost" id="veBai">Quay lại bài học</button>' : ''}<a class="btn pri" href="#lo-trinh">Về lộ trình ${ARROW}</a></div></div>`;
      play('da-nop-bai') }
    $$('[data-v6q]').forEach(x => x.onclick = () => startQuiz(ma, x.dataset.v6q, Z.back));
    if ($('#veBai')) $('#veBai').onclick = () => { st = { ma, i: Z.back }; render(false) };
    $('#lesson .v6h').focus();
  }

  /* ---------- hộp chọn cách học ---------- */
  function sheet(ma) {
    const b = V6.BAI[ma], x = BYMA[ma], s = S(), stp = s.started[ma], k = (s.v6kq || {})[ma];
    const mt = b.muc_tieu;
    openSheet(`<div class="kick">${ma} · ${b.soan ? 'BÀI SOẠN TRÊN ỨNG DỤNG – ADMIN ĐÃ ĐĂNG' : 'DÙNG THỬ – CHỜ GV DUYỆT'}</div><h2>Bài ${b.so}. ${esc(tenBai(ma))}</h2>
     <p style="font-size:17px">${b.soan ? '<span class="tag ok">Admin đã đăng</span>' : `<span class="tag wait">${NHAN}</span>`} Bài học trên máy khoảng ${b.phut} phút, ${b.buoc.length} bước. Chỉ hỗ trợ ôn luyện, không thay thế 2 tiết học trên lớp. Không cần nhập tên.</p>
     <div class="row" style="justify-content:flex-start;margin:8px 0"><button class="btn gold sm" data-audio="${x ? x.audio_ten_bai : ''}">${SPK}Nghe tên bài</button></div>
     <div class="modes">
      <button class="mode a" data-v6s="hoc"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="22" fill="#165C43"/><path d="M17 13v18l14-9z" fill="#fff"/></svg><b>${stp != null ? 'Học tiếp từ bước ' + (stp + 1) : s.done[ma] ? 'Học lại bài' : 'Học bài'}</b><span>${b.buoc.map(z => z.ten).slice(0, -1).join(', ')}.</span></button>
      <button class="mode" data-v6s="luyen"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="22" fill="#E3F1E8"/><path d="M14 23l6 6 11-13" fill="none" stroke="#165C43" stroke-width="4" stroke-linecap="round"/></svg><b>Luyện tập</b><span>Biết đúng, chưa đúng ngay sau mỗi câu.</span></button>
      <button class="mode c" data-v6s="kiem"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="22" fill="#E9BC56"/><path d="M14 12h16v20H14zM18 18h8M18 23h8M18 28h5" fill="none" stroke="#173B32" stroke-width="2.6"/></svg><b>Tự kiểm tra</b><span>${k ? 'Lần gần nhất: ' + k.r + '/' + k.n + '. ' : ''}Nộp bài rồi mới xem kết quả. Không tính giờ.</span></button>
     </div>
     <details class="gvnote" style="margin-top:14px"><summary>Thông tin cho giáo viên</summary><table class="kv"><tr><th scope="row">Trang hướng dẫn GV</th><td>${esc(b.gv)}</td></tr><tr><th scope="row">Trang tài liệu học viên</th><td>${esc(b.hv)}</td></tr>${mt.chung ? `<tr><th scope="row">Mục tiêu</th><td>${esc(mt.chung.join(' ') || '–')}</td></tr><tr><th scope="row">Trạng thái</th><td>Bài do giáo viên hoặc quản trị viên soạn trên ứng dụng, Admin đã duyệt và đăng. Lời đọc dùng giọng máy.</td></tr>` : mt.tnxh ? `<tr><th scope="row">Mục tiêu</th><td>${esc(mt.tnxh.join(' '))}</td></tr><tr><th scope="row">Trạng thái</th><td>Bản soạn ngày 09/12/2026 bám ${esc(b.nguon || 'HD GV TN&XH kỳ 3')}. Chưa có ${esc(b.thieu || 'sách học viên')} nên chưa có tranh. Nội dung, câu hỏi, âm thanh: chờ giáo viên duyệt.</td></tr>` : mt.toan ? `<tr><th scope="row">Mục tiêu</th><td>${esc(mt.toan.join(' '))}</td></tr><tr><th scope="row">Trạng thái</th><td>Bản soạn ngày 09/12/2026, chưa đối chiếu từng trang tài liệu Toán kỳ 1. Nội dung, câu hỏi, âm thanh: chờ giáo viên duyệt.</td></tr>` : `<tr><th scope="row">Mục tiêu đọc</th><td>${esc(mt.doc.join(' '))}</td></tr><tr><th scope="row">Mục tiêu viết</th><td>${esc(mt.viet.join(' '))}</td></tr><tr><th scope="row">Nói và nghe</th><td>${esc(mt.noi_nghe.join(' '))}</td></tr><tr><th scope="row">Trạng thái</th><td>Ma trận được duyệt kèm ý kiến ngày ${V6.ngay_duyet_ma_tran}. Âm thanh, hình ảnh, câu hỏi, mẫu chữ: chờ giáo viên duyệt.</td></tr>`}</table>${b.ghi_chu.length ? '<ul>' + b.ghi_chu.map(g => `<li>${esc(g)}</li>`).join('') + '</ul>' : ''}</details>`, 'Chọn cách học bài ' + ma);
    $$('[data-v6s]').forEach(x => x.onclick = () => { closeSheet(); const m = x.dataset.v6s; if (m === 'hoc') start(ma, stp != null ? stp : 0); else startQuiz(ma, m, null) });
  }

  return {
    has: ma => !!V6.BAI[ma], sheet, active: () => !!st, stop: () => { st = null },
    rerender: () => { if (!st) return false; if (st.quiz) renderQ(false); else render(false); return true },
    list: () => ORDER, data: V6
  };
};
