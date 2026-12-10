/* Sao lưu CSDL và tệp bài nộp (chạy được cả khi máy chủ đang chạy).
   Dùng: npm run sao-luu      → tạo thư mục may-chu/du-lieu/sao-luu/<ngày-giờ>/
   Bản 26: máy chủ tự gọi saoLuuTuDong() mỗi ngày một lần → thư mục sao-luu/tu-dong-<ngày-giờ>/, giữ 7 bản mới nhất.
     SAO_LUU_TU_DONG=0   tắt sao lưu tự động          SAO_LUU_GIU=7   số bản tự động giữ lại (1–60)
   Bản tự động dùng "liên kết cứng" cho tệp bài nộp (tệp không bao giờ bị sửa) nên 7 bản không tốn gấp 7 dung lượng;
   ổ đĩa không hỗ trợ thì tự chép thường. Sao lưu tự động nằm CÙNG Ổ ĐĨA với dữ liệu: vẫn cần chép ra USB mỗi tuần. */
'use strict';
const fs = require('node:fs'), path = require('node:path');
const { db, THU_MUC, THU_MUC_TEP, THU_MUC_ANH_SOAN } = require('./csdl');
const KHO = path.join(THU_MUC, 'sao-luu');
const so = n => String(n).padStart(2, '0');
const tenGio = t => `${t.getFullYear()}${so(t.getMonth() + 1)}${so(t.getDate())}-${so(t.getHours())}${so(t.getMinutes())}${so(t.getSeconds())}`;

function chepThuMuc(nguon, dich, lienKet) {
  if (!lienKet) return fs.cpSync(nguon, dich, { recursive: true });
  fs.mkdirSync(dich, { recursive: true });
  for (const e of fs.readdirSync(nguon, { withFileTypes: true })) {
    const a = path.join(nguon, e.name), b = path.join(dich, e.name);
    if (e.isDirectory()) chepThuMuc(a, b, true);
    else if (e.isFile()) { try { fs.linkSync(a, b); } catch (x) { fs.copyFileSync(a, b); } }
  }
}
function saoLuu(ten, lienKet) {
  const dich = path.join(KHO, ten);
  fs.mkdirSync(dich, { recursive: true });
  db.exec(`VACUUM INTO '${path.join(dich, 'ban-lang-so.db').replace(/'/g, "''")}'`);
  chepThuMuc(THU_MUC_TEP, path.join(dich, 'tep-nop'), lienKet);
  chepThuMuc(THU_MUC_ANH_SOAN, path.join(dich, 'anh-bai-soan'), lienKet);   /* ảnh trong bài soạn trên ứng dụng */
  for (const tm of ['anh-duyet', 'anh-ai-nhap']) { const n = path.join(THU_MUC, tm); if (fs.existsSync(n)) chepThuMuc(n, path.join(dich, tm), lienKet); }   /* bản 27: ảnh AI đã duyệt và bản nháp */
  return dich;
}
const banTuDong = () => (fs.existsSync(KHO) ? fs.readdirSync(KHO) : []).filter(t => /^tu-dong-\d{8}-\d{6}$/.test(t) && fs.existsSync(path.join(KHO, t, 'ban-lang-so.db'))).sort();
/* Lần sao lưu gần nhất (tự động hoặc bấm tay), để trang quản trị hiển thị */
function saoLuuGanNhat() {
  let moi = null;
  for (const t of (fs.existsSync(KHO) ? fs.readdirSync(KHO) : [])) {
    if (!/^(tu-dong-)?\d{8}-\d{6}$/.test(t)) continue;
    try { const m = fs.statSync(path.join(KHO, t, 'ban-lang-so.db')).mtimeMs; if (!moi || m > moi.luc) moi = { ten: t, luc: m, tu_dong: t.startsWith('tu-dong-') }; } catch (e) { /* bản dở dang */ }
  }
  return moi;
}
/* Gọi định kỳ: nếu bản tự động mới nhất đã quá 24 giờ thì tạo bản mới và xóa bản tự động cũ (không đụng bản bấm tay) */
function saoLuuTuDong() {
  if (process.env.SAO_LUU_TU_DONG === '0') return null;
  const ds = banTuDong(), cuoi = ds.length ? fs.statSync(path.join(KHO, ds[ds.length - 1], 'ban-lang-so.db')).mtimeMs : 0;
  if (Date.now() - cuoi < 24 * 3600e3) return null;
  const dich = saoLuu('tu-dong-' + tenGio(new Date()), true);
  const giu = Math.min(60, Math.max(1, Math.round(+process.env.SAO_LUU_GIU) || 7));
  banTuDong().slice(0, -giu).forEach(t => fs.rmSync(path.join(KHO, t), { recursive: true, force: true }));
  return dich;
}
module.exports = { saoLuu, saoLuuTuDong, saoLuuGanNhat, KHO };

if (require.main === module) {
  const dich = saoLuu(tenGio(new Date()), false);
  console.log('Đã sao lưu vào: ' + dich);
  console.log('Khôi phục: dừng máy chủ, rồi chạy: npm run khoi-phuc -- ' + path.basename(dich));
}
