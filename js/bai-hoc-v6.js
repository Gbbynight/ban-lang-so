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
    const ctx = cv.getContext('2d'); let strokes = [], drawing = null, show = true, g = guide;
    const paint = () => {
      const r = cv.getBoundingClientRect(); if (!r.width) return;
      const d = window.devicePixelRatio || 1; cv.width = r.width * d; cv.height = r.height * d; ctx.setTransform(d, 0, 0, d, 0, 0);
      const W = r.width, H = r.height, u = H / 9;
      ctx.clearRect(0, 0, W, H);
      for (let y = 1; y < 9; y++) { ctx.beginPath(); ctx.moveTo(0, y * u); ctx.lineTo(W, y * u); ctx.strokeStyle = y === 6 ? '#B98A2A' : '#E8D9AE'; ctx.lineWidth = y === 6 ? 2 : 1; ctx.stroke() }
      for (let x = u * 2; x < W; x += u * 2) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.strokeStyle = '#EFE3C1'; ctx.lineWidth = 1; ctx.stroke() }
      if (show && g) {
        ctx.save(); ctx.setLineDash([7, 7]); ctx.strokeStyle = 'rgba(22,92,67,.55)'; ctx.fillStyle = 'rgba(22,92,67,.10)';
        if (g.path) {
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
    return { clear() { strokes = []; paint() }, toggle() { show = !show; paint() }, set(ng) { g = ng; strokes = []; paint() }, n: () => strokes.length };
  }
  const MAU_TAM = '<p class="v6tam" role="note"><b>Mẫu tạm – Chờ giáo viên duyệt.</b> Chữ mờ là chữ in tạm thời, chưa phải mẫu chữ viết chuẩn (ô li, điểm đặt bút, hướng nét, điểm dừng bút). Ứng dụng không chấm chữ viết; người học tự so với mẫu.</p>';
  function vietHtml(items, kind) {
    return `<div class="chips" role="group" aria-label="Chọn mẫu để tô">${items.map((x, k) => `<button class="chip ${k ? '' : 'on'}" data-vi="${k}" aria-pressed="${!k}">${kind === 'net' ? netSvg(x) : esc(x)}</button>`).join('')}</div>
      <div class="slate v6slate"><canvas id="cv6" tabindex="0" aria-label="Bảng tập viết ô li. Dùng ngón tay hoặc chuột để tô theo mẫu mờ."></canvas></div>
      <div class="row"><button class="btn ghost sm" id="cvC">Xóa, viết lại</button><button class="btn ghost sm" id="cvG">${ic('i-eye')}Ẩn/hiện mẫu</button></div>${MAU_TAM}
      <p class="cap" style="font-size:19px">Viết xong, bạn tự đánh giá:</p><div class="row"><button class="btn ghost" data-tdg="lai">Tôi cần viết lại</button><button class="btn ghost" data-tdg="duoc">Tôi đã viết được</button></div><p class="cap" id="tdgKq" role="status"></p>`;
  }
  function bindViet(items, kind) {
    const mk = x => kind === 'net' ? { path: NET[x] } : { text: x };
    const sl = slate($('#cv6'), mk(items[0]));
    $('#cvC').onclick = () => sl.clear(); $('#cvG').onclick = () => sl.toggle();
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
    const k = (S().v6kq || {})[ma], nx = ORDER[ORDER.indexOf(ma) + 1];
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
    if (q.kieu === 'tao-tieng' || q.kieu === 'chu-thieu') return true;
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
  const TENKIEU = { 'nghe-chon': 'Nghe, chọn', 'hinh-chon': 'Nhìn hình, chọn', 'tao-tieng': 'Tạo tiếng', 'cau-tranh': 'Đọc câu, chọn tranh', 'chu-thieu': 'Chữ còn thiếu', 'chon-dau': 'Chọn dấu thanh', 'nghe-so': 'Nghe số', 'nghe-net': 'Nghe tên nét' };
  const NETTEN = {}; Object.values(V6.BAI).forEach(b => b.buoc.forEach(s => { if (s.k === 'net') s.items.forEach(([id, t]) => NETTEN[t] = id) }));
  const DAUSYM = { 'không dấu (thanh ngang)': '–', 'huyền': '◌̀', 'sắc': '◌́', 'hỏi': '◌̉', 'ngã': '◌̃', 'nặng': '◌̣' };
  function qHtml(q) {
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
    openSheet(`<div class="kick">${ma} · DÙNG THỬ – CHỜ GV DUYỆT</div><h2>Bài ${b.so}. ${esc(tenBai(ma))}</h2>
     <p style="font-size:17px"><span class="tag wait">${NHAN}</span> Bài học trên máy khoảng ${b.phut} phút, ${b.buoc.length} bước. Chỉ hỗ trợ ôn luyện, không thay thế 2 tiết học trên lớp. Không cần nhập tên.</p>
     <div class="row" style="justify-content:flex-start;margin:8px 0"><button class="btn gold sm" data-audio="${x ? x.audio_ten_bai : ''}">${SPK}Nghe tên bài</button></div>
     <div class="modes">
      <button class="mode a" data-v6s="hoc"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="22" fill="#165C43"/><path d="M17 13v18l14-9z" fill="#fff"/></svg><b>${stp != null ? 'Học tiếp từ bước ' + (stp + 1) : s.done[ma] ? 'Học lại bài' : 'Học bài'}</b><span>${b.buoc.map(z => z.ten).slice(0, -1).join(', ')}.</span></button>
      <button class="mode" data-v6s="luyen"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="22" fill="#E3F1E8"/><path d="M14 23l6 6 11-13" fill="none" stroke="#165C43" stroke-width="4" stroke-linecap="round"/></svg><b>Luyện tập</b><span>Biết đúng, chưa đúng ngay sau mỗi câu.</span></button>
      <button class="mode c" data-v6s="kiem"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="22" fill="#E9BC56"/><path d="M14 12h16v20H14zM18 18h8M18 23h8M18 28h5" fill="none" stroke="#173B32" stroke-width="2.6"/></svg><b>Tự kiểm tra</b><span>${k ? 'Lần gần nhất: ' + k.r + '/' + k.n + '. ' : ''}Nộp bài rồi mới xem kết quả. Không tính giờ.</span></button>
     </div>
     <details class="gvnote" style="margin-top:14px"><summary>Thông tin cho giáo viên</summary><table class="kv"><tr><th scope="row">Trang hướng dẫn GV</th><td>${esc(b.gv)}</td></tr><tr><th scope="row">Trang tài liệu học viên</th><td>${esc(b.hv)}</td></tr><tr><th scope="row">Mục tiêu đọc</th><td>${esc(mt.doc.join(' '))}</td></tr><tr><th scope="row">Mục tiêu viết</th><td>${esc(mt.viet.join(' '))}</td></tr><tr><th scope="row">Nói và nghe</th><td>${esc(mt.noi_nghe.join(' '))}</td></tr><tr><th scope="row">Trạng thái</th><td>Ma trận được duyệt kèm ý kiến ngày ${V6.ngay_duyet_ma_tran}. Âm thanh, hình ảnh, câu hỏi, mẫu chữ: chờ giáo viên duyệt.</td></tr></table>${b.ghi_chu.length ? '<ul>' + b.ghi_chu.map(g => `<li>${esc(g)}</li>`).join('') + '</ul>' : ''}</details>`, 'Chọn cách học bài ' + ma);
    $$('[data-v6s]').forEach(x => x.onclick = () => { closeSheet(); const m = x.dataset.v6s; if (m === 'hoc') start(ma, stp != null ? stp : 0); else startQuiz(ma, m, null) });
  }

  return {
    has: ma => !!V6.BAI[ma], sheet, active: () => !!st, stop: () => { st = null },
    rerender: () => { if (!st) return false; if (st.quiz) renderQ(false); else render(false); return true },
    list: () => ORDER, data: V6
  };
};
