/* Bản 30 – MẪU CHỮ VIẾT THƯỜNG VÀ CHỮ SỐ TƯƠNG TÁC trên ô li (bước Tập viết 10 bài Học vần, bước viết số của Toán).
   MẪU THAM KHẢO – CHỜ GIÁO VIÊN KIỂM DUYỆT: nét chữ do nhóm phát triển vẽ theo kiểu chữ viết thường trên vở ô li
   (chữ thường cao 2 ô li; b, h, k, l cao 5 ô li; d, đ cao 4 ô li; g có phần khuyết dưới 3 ô li). Chưa phải mẫu chữ chuẩn
   đã được xác nhận chuyên môn. Khi giáo viên chỉnh, chỉ cần sửa đường nét trong bảng CHU dưới đây.
   Tọa độ: đơn vị = 1 ô li, gốc ở đường kẻ chân chữ (y = 0), trục y hướng xuống (lên trên là số âm).
   Mỗi chữ: w = bề rộng, cx = vị trí đặt dấu thanh, s = các nét theo đúng thứ tự viết (đặt bút ở đầu nét, dừng bút ở cuối nét). */
(function () {
  'use strict';
  const KHUYET_TREN = 'M0,-1.6 C0.6,-3 1.1,-4.6 0.75,-5 C0.4,-5.25 0.35,-4.2 0.4,-3 L0.4,0';
  const CHU = {
    a: { w: 2.4, cx: 0.9, s: ['M1.6,-1.7 C1.3,-2.1 0.2,-2.1 0.1,-1 C0.05,-0.1 1.1,0.15 1.65,-0.6', 'M1.75,-2 L1.75,-0.4 C1.75,0 2.05,0.05 2.4,-0.2'] },
    b: { w: 2.1, cx: 1, s: ['M0,-1.6 C0.6,-3 1.1,-4.6 0.75,-5 C0.4,-5.25 0.35,-4.2 0.4,-3 L0.4,-0.3 C0.6,0.1 1.5,0.05 1.6,-0.9 C1.65,-1.8 1.05,-2 0.85,-1.55 C1.1,-1.7 1.65,-1.85 2.1,-1.75'] },
    c: { w: 1.8, cx: 0.9, s: ['M1.5,-1.6 C1.2,-2.1 0.2,-2 0.15,-1 C0.1,-0.1 1.1,0.1 1.7,-0.4'] },
    d: { w: 2.4, cx: 0.9, s: ['M1.6,-1.7 C1.3,-2.1 0.2,-2.1 0.1,-1 C0.05,-0.1 1.1,0.15 1.65,-0.6', 'M1.75,-4 L1.75,-0.4 C1.75,0 2.05,0.05 2.4,-0.2'] },
    e: { w: 1.8, cx: 0.85, s: ['M0.2,-0.9 C0.8,-0.8 1.4,-1.2 1.25,-1.7 C1.05,-2.1 0.2,-1.95 0.15,-1 C0.1,-0.1 1.1,0.1 1.7,-0.45'] },
    g: { w: 2.4, cx: 0.9, s: ['M1.6,-1.7 C1.3,-2.1 0.2,-2.1 0.1,-1 C0.05,-0.1 1.1,0.15 1.65,-0.6', 'M1.75,-2 L1.75,1.8 C1.75,2.9 0.95,3 0.85,2.4 C0.85,1.7 1.55,0.6 2.4,-0.1'] },
    h: { w: 2.3, cx: 1.1, s: [KHUYET_TREN, 'M0.4,-1 C0.6,-1.8 1,-2.05 1.3,-2 C1.6,-1.95 1.65,-1.6 1.65,-1.2 L1.65,-0.4 C1.65,0 1.95,0.05 2.3,-0.2'] },
    i: { w: 1.2, cx: 0.5, s: ['M0,-1.4 C0.2,-1.6 0.4,-1.9 0.5,-2 L0.5,-0.4 C0.5,0 0.8,0.05 1.15,-0.2', 'M0.5,-2.9 L0.52,-2.82'] },
    k: { w: 2.3, cx: 1.1, s: [KHUYET_TREN, 'M0.4,-1 C0.8,-1.9 1.7,-2.2 1.6,-1.6 C1.5,-1.2 1,-1.1 0.8,-1.1 C1.2,-1 1.5,-0.7 1.55,-0.3 C1.6,0 1.95,0.05 2.3,-0.2'] },
    l: { w: 1.2, cx: 0.5, s: ['M0,-1.2 C0.8,-2.4 1.2,-4.4 0.8,-5 C0.4,-5.3 0.3,-4 0.35,-3 L0.4,-0.4 C0.45,0 0.8,0.05 1.15,-0.2'] },
    m: { w: 3, cx: 1.5, s: ['M0,-1.6 C0.2,-1.9 0.4,-2 0.45,-1.8 L0.45,0', 'M0.45,-1.2 C0.6,-1.8 0.9,-2.05 1.15,-2 C1.35,-1.95 1.4,-1.7 1.4,-1.4 L1.4,0', 'M1.4,-1.2 C1.55,-1.8 1.85,-2.05 2.1,-2 C2.3,-1.95 2.35,-1.7 2.35,-1.4 L2.35,-0.4 C2.35,0 2.65,0.05 3,-0.2'] },
    n: { w: 2.2, cx: 1, s: ['M0,-1.6 C0.2,-1.9 0.4,-2 0.45,-1.8 L0.45,0', 'M0.45,-1.2 C0.6,-1.8 0.9,-2.05 1.2,-2 C1.45,-1.95 1.5,-1.7 1.5,-1.4 L1.5,-0.4 C1.5,0 1.8,0.05 2.15,-0.2'] },
    /* chữ số (Toán) cao 4 đơn vị, dấu so sánh – cũng là MẪU THAM KHẢO */
    0: { w: 2.6, cx: 1, s: ['M1,-4 C0.2,-4 0,-2.6 0,-2 C0,-1 0.3,0 1,0 C1.7,0 2,-1 2,-2 C2,-2.8 1.8,-4 1,-4'] },
    1: { w: 2, cx: 1, s: ['M0.2,-2.8 L1.3,-4', 'M1.3,-4 L1.3,0'] },
    2: { w: 2.6, cx: 1, s: ['M0.1,-3.2 C0.3,-4 1.8,-4.2 1.9,-3.1 C2,-2.2 0.6,-1.2 0.05,0 L2.1,0'] },
    3: { w: 2.6, cx: 1, s: ['M0.2,-3.6 C0.8,-4.2 1.9,-4 1.85,-3.1 C1.8,-2.4 1.2,-2.1 0.8,-2.1 C1.6,-2.1 2.05,-1.5 2,-0.9 C1.9,0.1 0.6,0.2 0.1,-0.4'] },
    4: { w: 2.6, cx: 1, s: ['M1.4,-4 L0,-1.2 L2.1,-1.2', 'M1.6,-2.6 L1.6,0'] },
    5: { w: 2.6, cx: 1, s: ['M0.4,-4 L0.2,-2.2 C0.8,-2.6 2,-2.5 2,-1.2 C2,0 0.7,0.2 0.1,-0.4', 'M0.55,-4 L1.9,-4'] },
    6: { w: 2.6, cx: 1, s: ['M1.7,-4 C0.8,-3.4 0,-2.2 0.05,-1.1 C0.1,-0.2 0.6,0 1,0 C1.6,0 2,-0.5 2,-1.2 C2,-1.9 1.5,-2.3 1,-2.3 C0.6,-2.3 0.2,-2 0.08,-1.5'] },
    7: { w: 2.4, cx: 1, s: ['M0.1,-4 L2,-4 L0.7,0'] },
    8: { w: 2.6, cx: 1, s: ['M1.6,-3.6 C1.4,-4.1 0.3,-4.1 0.3,-3.2 C0.3,-2.4 1.8,-2 1.9,-1 C1.95,-0.2 1.4,0 1,0 C0.5,0 0.1,-0.3 0.1,-1 C0.15,-2 1.7,-2.4 1.7,-3.2 C1.7,-3.9 1.2,-4 1,-4'] },
    9: { w: 2.6, cx: 1, s: ['M1.9,-3 C1.9,-3.7 1.5,-4 1,-4 C0.4,-4 0.1,-3.6 0.1,-3 C0.1,-2.3 0.6,-2 1,-2 C1.5,-2 1.9,-2.4 1.9,-3 L1.9,-1.2 C1.9,-0.3 1.3,0 0.3,-0.2'] },
    '>': { w: 2.2, cx: 1, s: ['M0.2,-3 L1.8,-2 L0.2,-1'] },
    '<': { w: 2.2, cx: 1, s: ['M1.8,-3 L0.2,-2 L1.8,-1'] },
    '=': { w: 2.2, cx: 1, s: ['M0.2,-2.4 L1.8,-2.4', 'M0.2,-1.6 L1.8,-1.6'] },
    o: { w: 2.2, cx: 0.95, s: ['M1.1,-2 C0.3,-2 0.05,-1.3 0.1,-0.8 C0.15,-0.2 0.6,0.05 1,0 C1.5,-0.05 1.75,-0.6 1.7,-1.1 C1.65,-1.7 1.4,-2 1.1,-2 C1,-1.7 1.5,-1.75 2.15,-1.9'] }
  };
  /* dấu phụ và dấu thanh, đặt theo tâm cx của chữ; dấu thanh viết sau cùng */
  const MU = c => `M${c - 0.4},-2.45 L${c},-2.95 L${c + 0.4},-2.45`;
  const MOC = () => 'M1.65,-1.85 C1.95,-2.05 2.15,-2.3 2.05,-2.65';
  const GACH = () => 'M1.25,-3 L2.25,-3';
  const THANH = {
    '̀': (c, t) => `M${c - 0.25},${t - 0.6} L${c + 0.15},${t}`,                                   /* huyền */
    '́': (c, t) => `M${c - 0.15},${t} L${c + 0.25},${t - 0.6}`,                                   /* sắc */
    '̉': (c, t) => `M${c - 0.25},${t - 0.5} C${c},${t - 0.85} ${c + 0.4},${t - 0.6} ${c + 0.1},${t - 0.3} L${c},${t}`,   /* hỏi */
    '̃': (c, t) => `M${c - 0.45},${t - 0.2} C${c - 0.25},${t - 0.55} ${c - 0.05},${t - 0.45} ${c},${t - 0.3} C${c + 0.05},${t - 0.15} ${c + 0.25},${t - 0.1} ${c + 0.45},${t - 0.45}`,   /* ngã */
    '̣': c => `M${c},0.75 L${c + 0.02},0.8`                                                           /* nặng */
  };
  const ten = { '̀': 'dấu huyền', '́': 'dấu sắc', '̉': 'dấu hỏi', '̃': 'dấu ngã', '̣': 'dấu nặng' };

  /* tách chữ (có dấu) thành các nét */
  function nhom(text) {
    const out = []; let x = 0;
    for (const ch of String(text).toLowerCase()) {
      if (ch === ' ') { x += 1.3; continue; }
      const nfd = ch === 'đ' ? 'đ' : ch.normalize('NFD'), goc = ch === 'đ' ? 'd' : nfd[0], dau = ch === 'đ' ? '' : nfd.slice(1);
      const g = CHU[goc]; if (!g) return null;
      const s = g.s.slice();
      if (ch === 'đ') s.push(GACH());
      if (dau.includes('̂')) s.push(MU(g.cx));
      if (dau.includes('̛')) s.push(MOC());
      const coMu = dau.includes('̂');
      for (const k of Object.keys(THANH)) if (dau.includes(k)) s.push(THANH[k](g.cx + (coMu ? 0.45 : 0), coMu ? -3.25 : -2.55));
      s.forEach(d => out.push({ d, x }));
      x += g.w;
    }
    return { w: x, net: out };
  }
  /* lấy điểm dọc theo từng nét (dùng SVG của trình duyệt) */
  let SVGP = null;
  function diem(d) {
    if (!SVGP) { const sv = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); sv.setAttribute('width', '0'); sv.setAttribute('height', '0'); sv.style.position = 'absolute';
      SVGP = document.createElementNS('http://www.w3.org/2000/svg', 'path'); sv.appendChild(SVGP); document.body.appendChild(sv); }
    SVGP.setAttribute('d', d); const L = SVGP.getTotalLength(), n = Math.max(2, Math.ceil(L / 0.06)), p = [];
    for (let i = 0; i <= n; i++) { const q = SVGP.getPointAtLength(L * i / n); p.push([q.x, q.y]); }
    return p;
  }
  function dung(text) {
    const g = nhom(text); if (!g) return null;
    return { w: g.w, net: g.net.map(n => diem(n.d).map(([a, b]) => [a + n.x, b])) };
  }
  const co = text => !!nhom(text);
  window.BLS_MAU_CHU = { co, dung, CHU, tenDau: ten };
})();
