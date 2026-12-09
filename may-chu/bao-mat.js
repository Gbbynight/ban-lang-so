/* Bản Làng Số V8 – băm mật khẩu và mã phiên.
   Mật khẩu băm bằng scrypt (có sẵn trong Node, không cần thư viện ngoài), mỗi mật khẩu một "muối" riêng.
   Không bao giờ lưu hay ghi nhật ký mật khẩu dạng văn bản thuần. */
'use strict';
const crypto = require('node:crypto');

const N = 16384, R = 8, P = 1, LEN = 64;

function bamMatKhau(matKhau) {
  const muoi = crypto.randomBytes(16);
  const bam = crypto.scryptSync(String(matKhau).normalize('NFC'), muoi, LEN, { N, r: R, p: P, maxmem: 64 * 1024 * 1024 });
  return `scrypt$${N}$${R}$${P}$${muoi.toString('base64')}$${bam.toString('base64')}`;
}

function kiemTraMatKhau(matKhau, chuoiBam) {
  try {
    const [loai, n, r, p, muoi, bam] = String(chuoiBam).split('$');
    if (loai !== 'scrypt') return false;
    const mong = Buffer.from(bam, 'base64');
    const tinh = crypto.scryptSync(String(matKhau).normalize('NFC'), Buffer.from(muoi, 'base64'), mong.length,
      { N: +n, r: +r, p: +p, maxmem: 64 * 1024 * 1024 });
    return mong.length === tinh.length && crypto.timingSafeEqual(mong, tinh);
  } catch (e) { return false; }
}

/* Mật khẩu giả để so sánh khi tên đăng nhập không tồn tại (thời gian phản hồi như nhau) */
const BAM_GIA = bamMatKhau(crypto.randomBytes(12).toString('hex'));

/* Quy tắc mật khẩu: ít nhất 8 ký tự, có chữ và có số. Trả về câu báo lỗi tiếng Việt hoặc null. */
function loiMatKhau(mk) {
  mk = String(mk || '');
  if (mk.length < 8) return 'Mật khẩu cần ít nhất 8 ký tự.';
  if (mk.length > 128) return 'Mật khẩu quá dài (tối đa 128 ký tự).';
  if (!/\p{L}/u.test(mk) || !/\d/.test(mk)) return 'Mật khẩu cần có cả chữ và số.';
  return null;
}

const taoMaPhien = () => crypto.randomBytes(32).toString('base64url');
const bamMaPhien = t => crypto.createHash('sha256').update(String(t)).digest('hex');
const maNgauNhien = (n = 16) => crypto.randomBytes(n).toString('hex');

module.exports = { bamMatKhau, kiemTraMatKhau, BAM_GIA, loiMatKhau, taoMaPhien, bamMaPhien, maNgauNhien };
