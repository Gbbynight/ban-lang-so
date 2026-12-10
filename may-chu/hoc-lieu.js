/* Bản 27 – DANH MỤC HỌC LIỆU đọc thẳng từ mã nguồn (js/media.js, js/lo-trinh.js, js/hoc-lieu-*.js), không nhập tay.
   Dùng chung cho: máy chủ (trang Admin: ảnh, âm thanh), công cụ lập danh mục (cong-cu/danh_muc_hoc_lieu_27.js), kiểm thử.
   - Ảnh: mã, đường dẫn, kích thước yêu cầu, mô tả, bài dùng, có tệp hay chưa, có cần vẽ bằng SVG không, lời nhắc (prompt) tạo ảnh.
   - Âm thanh: mã, thư mục, lời đọc, nơi dùng, nhóm A (lời dẫn, được đọc tạm bằng giọng máy) / B (chỉ dùng tệp ghi âm).
   - Lộ trình: 341 mục bài, bài nào có học liệu, thiếu gì. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const GOC = path.resolve(__dirname, '..');
const TEP_JS = ['js/media.js', 'js/lo-trinh.js', 'js/hoc-lieu-v6.js', 'js/hoc-lieu-v7.js', 'js/hoc-lieu-toan.js', 'js/hoc-lieu-tnxh-k2.js', 'js/hoc-lieu-tnxh.js'];

function nap() {
  const w = {}; const ctx = { window: w };
  for (const f of TEP_JS) vm.runInNewContext(fs.readFileSync(path.join(GOC, f), 'utf8'), ctx);
  return w;
}

/* Phong cách chung cho ảnh học liệu: khớp 29 ảnh đã có (ảnh minh họa màu, rõ, nền đơn giản, người Tày – Nùng – Dao Lạng Sơn) */
const PHONG_CACH = 'Phong cách: tranh minh họa kỹ thuật số màu tươi, nét rõ, ánh sáng ban ngày tự nhiên, giống tranh sách học cho người lớn ' +
  '(không hoạt hình trẻ con, không chữ, không số, không logo, không khung viền). Bối cảnh miền núi Lạng Sơn, Việt Nam: nhà sàn, ruộng bậc thang, ' +
  'núi đá vôi, đồi chè, bản làng người Tày, Nùng, Dao. Nếu có người: người Việt Nam vùng cao, trang phục thường ngày giản dị ' +
  '(áo chàm Tày – Nùng khi phù hợp), dáng vẻ tôn trọng, đời thường. Một chủ thể chính ở giữa, dễ nhận ra ngay, nền gọn để người mới học chữ nhìn rõ.';
/* Không dùng AI tạo ảnh cho: mẫu chữ viết, ô li, nét viết, hình học, phép tính, số – phải vẽ bằng mã (SVG/canvas) để đúng chuẩn */
const LA_SVG = (k, mt) => /^(net-|mau-|chu-|so-|hinh-|phep-|o-li)/.test(k) || /ô li|nét (chữ|viết)|mẫu chữ|phép (cộng|trừ)|hình (vuông|tròn|tam giác|chữ nhật)/i.test(mt || '');

function kichThuoc(s) { const m = /(\d{3,4})\s*×\s*(\d{3,4})/.exec(s || ''); return m ? { r: +m[1], c: +m[2] } : { r: 600, c: 600 }; }
function tiLe(kt) { const t = kt.r / kt.c; return t > 2 ? '21:9' : t > 1.2 ? '4:3' : t < 0.85 ? '3:4' : '1:1'; }

function taoPrompt(k, mo_ta, kt, bai) {
  return `Vẽ một bức tranh minh họa học liệu xóa mù chữ: ${mo_ta.replace(/\s*CHỈ TẠO SAU.*$/i, '').trim()} ` +
    `${bai.length ? `(Dùng cho ${bai.join(', ')}, chương trình xóa mù chữ Tiếng Việt kỳ 1.) ` : ''}${PHONG_CACH} ` +
    `Khung hình ${tiLe(kt)}, kích thước gợi ý ${kt.r}×${kt.c} điểm ảnh.`;
}

function danhMuc(thuMucDuyet) {
  const w = nap(), V6 = w.BLS_V6 || { BAI: {}, IMAGES: {}, AUDIO: {}, LOAI: {} }, M = w.BLS_MEDIA || { IMAGES: {}, AUDIO: {} };
  const LT = (w.BLS_LO_TRINH || { lessons: [] }).lessons;
  const IMG = Object.assign({}, V6.IMAGES, M.IMAGES), AUD = Object.assign({}, V6.AUDIO, M.AUDIO);
  const CHO_XN = (w.BLS_V7 && w.BLS_V7.ANH_CHO_XAC_NHAN) || {};
  /* bài nào dùng ảnh nào, âm thanh nào */
  const dungAnh = {}, dungAm = {}, mauChu = {};
  for (const [ma, b] of Object.entries(V6.BAI)) {
    const di = (x, k) => {
      if (Array.isArray(x)) return x.forEach(y => di(y, k));
      if (x && typeof x === 'object') { if (x.k === 'viet') (x.items || []).forEach(t => { (mauChu[ma] = mauChu[ma] || new Set()).add(typeof t === 'string' ? t : JSON.stringify(t)); });
        for (const [kk, v] of Object.entries(x)) di(v, kk); return; }
      if (typeof x !== 'string') return;
      if (IMG[x]) (dungAnh[x] = dungAnh[x] || new Set()).add(ma);
      if (AUD[x]) (dungAm[x] = dungAm[x] || new Set()).add(ma);
    };
    di(b);
  }
  const coTep = rel => fs.existsSync(path.join(GOC, rel)) ? 'goc' : (thuMucDuyet && fs.existsSync(path.join(thuMucDuyet, rel)) ? 'duyet' : '');
  const anh = Object.entries(IMG).map(([k, v]) => {
    const kt = kichThuoc(v[1]), bai = [...(dungAnh[k] || [])].sort(), mo_ta = v[3] || v[2] || k, nguon = coTep(v[0]);
    return { khoa: k, duong: v[0], yeu_cau: v[1] || '', dung_o: v[2] || '', mo_ta, bai, kt, ti_le: tiLe(kt),
      co_tep: !!nguon, nguon, cho_xac_nhan: CHO_XN[k] || '', svg: LA_SVG(k, mo_ta), prompt: taoPrompt(k, mo_ta, kt, bai) };
  }).sort((a, b) => (a.bai[0] || 'zz').localeCompare(b.bai[0] || 'zz') || a.khoa.localeCompare(b.khoa));
  const loaiAm = id => V6.LOAI[id] || (AUD[id] || [])[3] || 'A';
  const amBai = {}; LT.forEach(x => { if (x.audio_ten_bai) amBai[x.audio_ten_bai] = ['bai', x.loi_doc_ten_bai, 'Lộ trình – ' + x.ma_bai]; });
  const am = Object.entries(Object.assign({}, amBai, AUD)).map(([id, v]) => {
    const rel = `assets/audio/${v[0]}/${id}.mp3`;
    return { id, thu_muc: v[0], loi_doc: v[1] || '', dung_o: v[2] || '', loai: v[0] === 'bai' ? 'A' : loaiAm(id), duong: rel,
      co_tep: fs.existsSync(path.join(GOC, rel)), bai: [...(dungAm[id] || [])].sort() };
  });
  const lo_trinh = LT.map(x => {
    const b = V6.BAI[x.ma_bai], dsAnh = anh.filter(a => a.bai.includes(x.ma_bai)), dsAm = am.filter(a => a.bai.includes(x.ma_bai));
    const thieuAnh = dsAnh.filter(a => !a.co_tep).length, thieuAm = dsAm.filter(a => !a.co_tep).length;
    const muc = !b ? 'chua-co-hoc-lieu' : (thieuAnh || thieuAm) ? 'thieu-tep' : 'du-tep-cho-duyet';
    return { ma_bai: x.ma_bai, mon: x.mon, ky: x.ky, so_bai: x.so_bai, ten: x.ten_hien_thi, loai_muc: x.loai_muc, muc,
      anh: dsAnh.length, thieu_anh: thieuAnh, am: dsAm.length, thieu_am: thieuAm, mau_chu: mauChu[x.ma_bai] ? mauChu[x.ma_bai].size : 0 };
  });
  return { anh, am, lo_trinh, PHONG_CACH };
}

module.exports = { danhMuc, taoPrompt, PHONG_CACH, LA_SVG, GOC };
