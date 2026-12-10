/* Bản 25 – TẠO DỮ LIỆU MÔ PHỎNG để trình diễn (KHÔNG phải học viên, giáo viên thật).
   Dùng:  npm run mo-phong               → tạo 2 giáo viên, 6 học viên mô phỏng, tiến độ và vài bài nộp mẫu
          npm run mo-phong -- --xoa      → xóa toàn bộ dữ liệu mô phỏng (chỉ các tài khoản "mophong-…")
   Nhận biết dữ liệu mô phỏng:
     - tên đăng nhập bắt đầu bằng "mophong-", họ tên có chữ "(mô phỏng)", ghi chú "DỮ LIỆU MÔ PHỎNG";
     - trang quản trị hiện cảnh báo số tài khoản mô phỏng; báo cáo CSV ghi cột "Loại dữ liệu = MÔ PHỎNG".
   Bài nộp mô phỏng là tệp ghi âm IM LẶNG 1 giây, có lời nhắn "(Mô phỏng)". Không có giọng hay chữ viết của người thật.
   Mật khẩu: đặt bằng biến môi trường MK_MO_PHONG, không đặt thì tạo ngẫu nhiên và in ra một lần.
   Không chạy trên máy chủ chính thức (CHE_DO=chinh-thuc hoặc TIN_PROXY=1) trừ khi thêm --van-tao. */
'use strict';
const fs = require('node:fs'), path = require('node:path');
const xoa = process.argv.includes('--xoa');
if (!xoa && (process.env.CHE_DO === 'chinh-thuc' || process.env.TIN_PROXY === '1') && !process.argv.includes('--van-tao')) {
  console.error('Đang ở chế độ chính thức: không tạo dữ liệu mô phỏng. Nếu chắc chắn (máy trình diễn), thêm --van-tao.');
  process.exit(2);
}
const { db, THU_MUC_TEP } = require('./csdl');
const bm = require('./bao-mat');

function xoaMoPhong() {
  const ds = db.prepare("SELECT id, ten_dang_nhap FROM nguoi_dung WHERE ten_dang_nhap LIKE 'mophong-%'").all();
  for (const u of ds) {
    db.prepare('SELECT ten_tep FROM bai_nop WHERE hoc_vien_id = ?').all(u.id)
      .forEach(b => { try { fs.unlinkSync(path.join(THU_MUC_TEP, path.basename(b.ten_tep))); } catch (e) { /* đã mất */ } });
    db.prepare('DELETE FROM nguoi_dung WHERE id = ?').run(u.id);   /* phiên, phân công, tiến độ, kết quả, bài nộp xóa theo (ON DELETE CASCADE) */
  }
  return ds.length;
}

if (xoa) {
  const n = xoaMoPhong();
  db.prepare("INSERT INTO nhat_ky(hanh_dong, chi_tiet) VALUES ('xoa-du-lieu-mo-phong', ?)").run(`Xóa ${n} tài khoản mô phỏng`);
  console.log(`Đã xóa ${n} tài khoản mô phỏng và dữ liệu đi kèm. Dữ liệu thật không bị động tới.`);
  process.exit(0);
}

const mk = process.env.MK_MO_PHONG || ('MoPhong-' + bm.maNgauNhien(6) + '9');
const loiMk = bm.loiMatKhau(mk); if (loiMk) { console.error('MK_MO_PHONG chưa đủ mạnh: ' + loiMk); process.exit(2); }
const GHI = 'DỮ LIỆU MÔ PHỎNG – không phải người thật, chỉ để trình diễn';
const BAI = Array.from({ length: 10 }, (_, i) => 'TV-K1-HV-B' + String(i + 1).padStart(2, '0'));
/* Mức học khác nhau để bảng thống kê có số liệu đa dạng: [số bài đã học xong, có tự kiểm tra, đúng/8] */
const HV = [[6, 8], [4, 6], [2, 5], [0, 0], [3, 7], [1, 4]];
/* Tệp WAV im lặng 1 giây (8 kHz, 8 bit) – đúng định dạng ghi âm, không có giọng người */
function wavImLang() {
  const n = 8000, b = Buffer.alloc(44 + n, 0x80);
  b.write('RIFF', 0); b.writeUInt32LE(36 + n, 4); b.write('WAVE', 8); b.write('fmt ', 12); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
  b.writeUInt32LE(8000, 24); b.writeUInt32LE(8000, 28); b.writeUInt16LE(1, 32); b.writeUInt16LE(8, 34); b.write('data', 36); b.writeUInt32LE(n, 40);
  return b;
}

db.exec('BEGIN');
try {
  const daXoa = xoaMoPhong();   /* chạy lại thì làm mới, không nhân đôi */
  const them = db.prepare(`INSERT INTO nguoi_dung(ten_dang_nhap, ho_ten, vai_tro, mat_khau_bam, phai_doi_mk, ghi_chu) VALUES (?, ?, ?, ?, 0, ?)`);
  const bam = bm.bamMatKhau(mk);
  const gv = [1, 2].map(i => Number(them.run(`mophong-gv${i}`, `Giáo viên ${i} (mô phỏng)`, 'giaovien', bam, GHI).lastInsertRowid));
  const hom = new Date();
  const ngay = d => { const x = new Date(hom.getTime() - d * 86400e3); return `${String(x.getDate()).padStart(2, '0')}/${String(x.getMonth() + 1).padStart(2, '0')}/${x.getFullYear()}`; };
  HV.forEach(([soXong, dung], i) => {
    const id = Number(them.run(`mophong-hv${i + 1}`, `Học viên ${i + 1} (mô phỏng)`, 'hocvien', bam, GHI).lastInsertRowid);
    db.prepare('INSERT INTO phan_cong VALUES (?, ?)').run(gv[i < 3 ? 0 : 1], id);
    const done = {}, v6kq = {};
    BAI.slice(0, soXong).forEach((ma, k) => { done[ma] = ngay(soXong - k); });
    if (soXong) v6kq[BAI[soXong - 1]] = { r: dung, n: 8, d: ngay(1) };
    const s = { done, started: soXong < 10 ? { [BAI[soXong]]: 1 } : {}, tests: [], practice: soXong * 2, v5: { last: BAI[soXong] || null, lastBy: {} }, v6kq, mo_phong: true };
    db.prepare("INSERT INTO tien_do(nguoi_dung_id, du_lieu, sua_luc) VALUES (?, ?, datetime('now'))").run(id, JSON.stringify(s));
    const kq = db.prepare('INSERT OR IGNORE INTO ket_qua(nguoi_dung_id, loai, ma_bai, dung, tong, khoa) VALUES (?, ?, ?, ?, ?, ?)');
    Object.keys(done).forEach(ma => kq.run(id, 'hoan-thanh', ma, null, null, 'xong|' + ma));
    Object.entries(v6kq).forEach(([ma, k]) => kq.run(id, 'tu-kiem-tra', ma, k.r, k.n, `v6|${ma}|${k.d}|${k.r}/${k.n}`));
    if (i === 0 || i === 1 || i === 4) {   /* 3 bài nộp mẫu: 1 chờ duyệt, 1 đã duyệt, 1 phải làm lại */
      const ten = bm.maNgauNhien(16) + '.wav', buf = wavImLang();
      fs.writeFileSync(path.join(THU_MUC_TEP, ten), buf, { mode: 0o600 });
      const tt = i === 0 ? 'cho-duyet' : i === 1 ? 'da-duyet' : 'lam-lai';
      const nx = tt === 'da-duyet' ? '(Mô phỏng) Đọc rõ ràng, đúng dấu thanh.' : tt === 'lam-lai' ? '(Mô phỏng) Hãy đọc lại tiếng có dấu hỏi.' : '';
      db.prepare(`INSERT INTO bai_nop(hoc_vien_id, ma_bai, loai, ghi_chu, ten_tep, kieu_tep, co_tep, trang_thai, nhan_xet, nguoi_duyet_id, duyet_luc)
        VALUES (?, ?, 'ghi-am', ?, ?, 'audio/wav', ?, ?, ?, ?, ?)`).run(id, BAI[Math.max(0, soXong - 1)], '(Mô phỏng) Tệp im lặng để trình diễn, không phải giọng người thật', ten, buf.length,
        tt, nx, tt === 'cho-duyet' ? null : gv[i < 3 ? 0 : 1], tt === 'cho-duyet' ? null : new Date().toISOString().replace('T', ' ').slice(0, 19));
    }
  });
  db.prepare("INSERT INTO nhat_ky(hanh_dong, chi_tiet) VALUES ('tao-du-lieu-mo-phong', ?)").run(`2 giáo viên, ${HV.length} học viên mô phỏng${daXoa ? ' (làm mới ' + daXoa + ' tài khoản cũ)' : ''}`);
  db.exec('COMMIT');
} catch (e) { db.exec('ROLLBACK'); throw e; }

console.log('Đã tạo DỮ LIỆU MÔ PHỎNG: 2 giáo viên (mophong-gv1, mophong-gv2), 6 học viên (mophong-hv1 … mophong-hv6).');
console.log('Phân công: mophong-gv1 → hv1, hv2, hv3;  mophong-gv2 → hv4, hv5, hv6.');
console.log('Mật khẩu chung của các tài khoản mô phỏng: ' + mk + (process.env.MK_MO_PHONG ? ' (từ MK_MO_PHONG)' : '  (tạo ngẫu nhiên, hãy ghi lại)'));
console.log('Xóa toàn bộ dữ liệu mô phỏng: npm run mo-phong -- --xoa');
