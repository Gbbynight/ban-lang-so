/* Bản 25 – KHÔI PHỤC dữ liệu từ một bản sao lưu do "npm run sao-luu" tạo ra.
   Dùng:  npm run khoi-phuc                         → liệt kê các bản sao lưu đang có
          npm run khoi-phuc -- 20261210-153000       → khôi phục bản đó (tên thư mục trong may-chu/du-lieu/sao-luu/)
          npm run khoi-phuc -- /duong/dan/thu-muc    → khôi phục từ thư mục chép ở nơi khác về
   An toàn:
     - PHẢI DỪNG MÁY CHỦ trước (lệnh tự kiểm tra cổng PORT, mặc định 8080, đang có máy chủ chạy thì dừng lại, không làm gì).
     - Kiểm tra CSDL trong bản sao lưu còn nguyên vẹn (PRAGMA integrity_check) và đúng là CSDL Bản Làng Số.
     - Trước khi chép đè, TỰ SAO LƯU dữ liệu hiện tại vào sao-luu/truoc-khoi-phuc-<giờ>/ để có thể quay lại. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), net = require('node:net');
const { DatabaseSync } = require('node:sqlite');

const THU_MUC = path.resolve(process.env.DU_LIEU || path.join(__dirname, 'du-lieu'));
const KHO = path.join(THU_MUC, 'sao-luu');
const PORT = +process.env.PORT || 8080;
const arg = process.argv.slice(2).find(a => !a.startsWith('--'));

const danhSach = () => (fs.existsSync(KHO) ? fs.readdirSync(KHO) : []).filter(t => fs.existsSync(path.join(KHO, t, 'ban-lang-so.db'))).sort();
if (!arg) {
  const ds = danhSach();
  console.log(ds.length ? 'Các bản sao lưu trong ' + KHO + ':\n  ' + ds.join('\n  ') + '\n\nKhôi phục: npm run khoi-phuc -- <tên bản>' : 'Chưa có bản sao lưu nào trong ' + KHO + '. Tạo bằng: npm run sao-luu');
  process.exit(0);
}
const nguon = path.isAbsolute(arg) ? arg : path.join(KHO, arg);
const dbNguon = path.join(nguon, 'ban-lang-so.db');
if (!fs.existsSync(dbNguon)) { console.error('Không thấy tệp ban-lang-so.db trong ' + nguon); process.exit(2); }

function congDangDung(port) {
  return new Promise(ok => { const s = net.connect({ port, host: '127.0.0.1' }, () => { s.destroy(); ok(true); }); s.on('error', () => ok(false)); s.setTimeout(1500, () => { s.destroy(); ok(false); }); });
}

(async () => {
  if (await congDangDung(PORT)) { console.error(`Máy chủ đang chạy ở cổng ${PORT}. Hãy dừng máy chủ (Ctrl+C hoặc tắt cửa sổ) rồi chạy lại lệnh khôi phục.`); process.exit(3); }
  /* 1. kiểm tra bản sao lưu */
  try {
    const d = new DatabaseSync(dbNguon, { readOnly: true });
    const ok = d.prepare('PRAGMA integrity_check').get();
    const bang = d.prepare("SELECT name FROM sqlite_master WHERE type = 'table'").all().map(r => r.name);
    const soTK = bang.includes('nguoi_dung') ? d.prepare('SELECT COUNT(*) AS n FROM nguoi_dung').get().n : -1;
    d.close();
    if (!ok || Object.values(ok)[0] !== 'ok') throw new Error('CSDL trong bản sao lưu bị hỏng.');
    if (!['nguoi_dung', 'bai_nop', 'tien_do'].every(b => bang.includes(b))) throw new Error('Tệp này không phải CSDL Bản Làng Số.');
    console.log(`Bản sao lưu hợp lệ: ${soTK} tài khoản.`);
  } catch (e) { console.error('Không khôi phục: ' + e.message); process.exit(4); }

  /* 2. tự sao lưu dữ liệu hiện tại trước khi chép đè */
  const so = n => String(n).padStart(2, '0'), t = new Date();
  const truoc = path.join(KHO, `truoc-khoi-phuc-${t.getFullYear()}${so(t.getMonth() + 1)}${so(t.getDate())}-${so(t.getHours())}${so(t.getMinutes())}${so(t.getSeconds())}`);
  fs.mkdirSync(truoc, { recursive: true });
  for (const ten of ['ban-lang-so.db', 'ban-lang-so.db-wal', 'ban-lang-so.db-shm', 'tep-nop', 'anh-bai-soan', 'anh-duyet', 'anh-ai-nhap']) {
    const p = path.join(THU_MUC, ten); if (fs.existsSync(p)) fs.cpSync(p, path.join(truoc, ten), { recursive: true });
  }
  console.log('Đã giữ lại dữ liệu hiện tại ở: ' + truoc);

  /* 3. chép bản sao lưu vào chỗ dữ liệu đang dùng */
  for (const ten of ['ban-lang-so.db-wal', 'ban-lang-so.db-shm']) { try { fs.unlinkSync(path.join(THU_MUC, ten)); } catch (e) { /* không có */ } }
  fs.copyFileSync(dbNguon, path.join(THU_MUC, 'ban-lang-so.db'));
  for (const tm of ['tep-nop', 'anh-bai-soan', 'anh-duyet', 'anh-ai-nhap']) {
    const src = path.join(nguon, tm), dst = path.join(THU_MUC, tm);
    if (fs.existsSync(src)) { fs.rmSync(dst, { recursive: true, force: true }); fs.cpSync(src, dst, { recursive: true }); }
    else fs.mkdirSync(dst, { recursive: true });
  }
  console.log('Đã khôi phục xong từ: ' + nguon + '\nChạy lại máy chủ: npm start');
})();
