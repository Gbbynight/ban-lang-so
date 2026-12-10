/* Bản Làng Số V8 – cơ sở dữ liệu SQLite (dùng node:sqlite có sẵn trong Node 22.13 trở lên).
   Tệp CSDL mặc định: may-chu/du-lieu/ban-lang-so.db (đổi bằng biến môi trường DU_LIEU).
   Bảng: nguoi_dung, phien, phan_cong, tien_do, ket_qua, bai_nop, noi_dung_bai, bai_soan, cai_dat, nhat_ky. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');
const { bamMatKhau, kiemTraMatKhau } = require('./bao-mat');

const THU_MUC = path.resolve(process.env.DU_LIEU || path.join(__dirname, 'du-lieu'));
const THU_MUC_TEP = path.join(THU_MUC, 'tep-nop');
const THU_MUC_ANH_SOAN = path.join(THU_MUC, 'anh-bai-soan');   /* ảnh minh họa trong bài GV/Admin soạn trên ứng dụng */
fs.mkdirSync(THU_MUC_TEP, { recursive: true });
fs.mkdirSync(THU_MUC_ANH_SOAN, { recursive: true });

const db = new DatabaseSync(path.join(THU_MUC, 'ban-lang-so.db'));
db.exec('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000;');

db.exec(`
CREATE TABLE IF NOT EXISTS nguoi_dung (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ten_dang_nhap TEXT NOT NULL UNIQUE COLLATE NOCASE,
  ho_ten TEXT NOT NULL,
  vai_tro TEXT NOT NULL CHECK (vai_tro IN ('admin','giaovien','hocvien')),
  mat_khau_bam TEXT NOT NULL,
  bi_khoa INTEGER NOT NULL DEFAULT 0,
  phai_doi_mk INTEGER NOT NULL DEFAULT 0,
  la_tk_thu INTEGER NOT NULL DEFAULT 0,
  ghi_chu TEXT NOT NULL DEFAULT '',
  tao_luc TEXT NOT NULL DEFAULT (datetime('now')),
  sua_luc TEXT NOT NULL DEFAULT (datetime('now')),
  dang_nhap_cuoi TEXT
);
CREATE TABLE IF NOT EXISTS phien (
  ma_bam TEXT PRIMARY KEY,
  nguoi_dung_id INTEGER NOT NULL REFERENCES nguoi_dung(id) ON DELETE CASCADE,
  het_han INTEGER NOT NULL,
  tao_luc TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS phan_cong (
  giao_vien_id INTEGER NOT NULL REFERENCES nguoi_dung(id) ON DELETE CASCADE,
  hoc_vien_id INTEGER NOT NULL REFERENCES nguoi_dung(id) ON DELETE CASCADE,
  PRIMARY KEY (giao_vien_id, hoc_vien_id)
);
CREATE TABLE IF NOT EXISTS tien_do (
  nguoi_dung_id INTEGER PRIMARY KEY REFERENCES nguoi_dung(id) ON DELETE CASCADE,
  du_lieu TEXT NOT NULL,
  sua_luc TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS ket_qua (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nguoi_dung_id INTEGER NOT NULL REFERENCES nguoi_dung(id) ON DELETE CASCADE,
  loai TEXT NOT NULL,              -- 'hoan-thanh' | 'tu-kiem-tra'
  ma_bai TEXT NOT NULL DEFAULT '',
  dung INTEGER, tong INTEGER,
  khoa TEXT NOT NULL,              -- chống ghi trùng khi đồng bộ lại
  ghi_luc TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (nguoi_dung_id, khoa)
);
CREATE TABLE IF NOT EXISTS bai_nop (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  hoc_vien_id INTEGER NOT NULL REFERENCES nguoi_dung(id) ON DELETE CASCADE,
  ma_bai TEXT NOT NULL,
  loai TEXT NOT NULL CHECK (loai IN ('ghi-am','anh-viet')),
  ghi_chu TEXT NOT NULL DEFAULT '',
  ten_tep TEXT NOT NULL,           -- tên ngẫu nhiên do máy chủ đặt
  kieu_tep TEXT NOT NULL,
  co_tep INTEGER NOT NULL,
  trang_thai TEXT NOT NULL DEFAULT 'cho-duyet' CHECK (trang_thai IN ('cho-duyet','da-duyet','lam-lai')),
  nhan_xet TEXT NOT NULL DEFAULT '',
  nguoi_duyet_id INTEGER REFERENCES nguoi_dung(id) ON DELETE SET NULL,
  duyet_luc TEXT,
  nop_luc TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS ix_bai_nop_hv ON bai_nop(hoc_vien_id, nop_luc);
CREATE TABLE IF NOT EXISTS noi_dung_bai (
  ma_bai TEXT PRIMARY KEY,
  ten_hien_thi TEXT NOT NULL DEFAULT '',
  trang_thai TEXT NOT NULL DEFAULT '' CHECK (trang_thai IN ('','duyet','an')),
  ghi_chu TEXT NOT NULL DEFAULT '',
  nguoi_sua_id INTEGER REFERENCES nguoi_dung(id) ON DELETE SET NULL,
  sua_luc TEXT NOT NULL DEFAULT (datetime('now'))
);
/* Bài học soạn trên ứng dụng (09/12/2026). Giáo viên soạn nháp và gửi duyệt; chỉ Admin được đăng, trả lại, gỡ.
   Mỗi mục bài trong lộ trình chỉ có tối đa 1 bài đang đăng; không soạn đè lên bài đã có học liệu sẵn. */
CREATE TABLE IF NOT EXISTS bai_soan (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ma_bai TEXT NOT NULL,
  noi_dung TEXT NOT NULL,          -- JSON: muc_tieu, phut, buoc[], cau_hoi[], ghi_chu
  trang_thai TEXT NOT NULL DEFAULT 'nhap' CHECK (trang_thai IN ('nhap','cho-duyet','tra-lai','da-dang','da-go')),
  tac_gia_id INTEGER REFERENCES nguoi_dung(id) ON DELETE SET NULL,
  nhan_xet TEXT NOT NULL DEFAULT '',
  nguoi_duyet_id INTEGER REFERENCES nguoi_dung(id) ON DELETE SET NULL,
  gui_luc TEXT, dang_luc TEXT,
  tao_luc TEXT NOT NULL DEFAULT (datetime('now')),
  sua_luc TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS ix_bai_soan_tt ON bai_soan(trang_thai, ma_bai);
CREATE TABLE IF NOT EXISTS cai_dat (khoa TEXT PRIMARY KEY, gia_tri TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS nhat_ky (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nguoi_dung_id INTEGER, ten_dang_nhap TEXT,
  hanh_dong TEXT NOT NULL, chi_tiet TEXT NOT NULL DEFAULT '', ip TEXT NOT NULL DEFAULT '',
  luc TEXT NOT NULL DEFAULT (datetime('now'))
);
`);

/* Nâng cấp CSDL cũ (không mất dữ liệu): thêm cột còn thiếu vào bảng đã có.
   cho_duyet = 1: tài khoản học viên tự đăng ký, chờ Admin duyệt mới đăng nhập được (09/12/2026). */
const cotCo = (bang, cot) => db.prepare(`PRAGMA table_info(${bang})`).all().some(c => c.name === cot);
if (!cotCo('nguoi_dung', 'cho_duyet')) db.exec('ALTER TABLE nguoi_dung ADD COLUMN cho_duyet INTEGER NOT NULL DEFAULT 0');
if (!cotCo('nguoi_dung', 'tu_dang_ky')) db.exec('ALTER TABLE nguoi_dung ADD COLUMN tu_dang_ky INTEGER NOT NULL DEFAULT 0');
/* bản 27: mã gửi do máy học viên tạo cho mỗi bài nộp – gửi lại cùng bài thì không tạo bài trùng */
if (!cotCo('bai_nop', 'ma_gui')) db.exec('ALTER TABLE bai_nop ADD COLUMN ma_gui TEXT');
db.exec('CREATE UNIQUE INDEX IF NOT EXISTS ux_bai_nop_ma_gui ON bai_nop(hoc_vien_id, ma_gui) WHERE ma_gui IS NOT NULL');

/* Cài đặt mặc định (Admin sửa được ở trang Quản trị → Cài đặt) */
const CAI_DAT_MAC_DINH = {
  ten_don_vi: 'Xã Tràng Định – tỉnh Lạng Sơn',
  cho_phep_nop_bai: '1',
  cho_phep_dang_ky: '1',          // học viên tự đăng ký trên trang đăng nhập; tài khoản mới chờ Admin duyệt
  gio_phien_hoc_vien: '720',     // 30 ngày
  gio_phien_can_bo: '12',
  dung_luong_ghi_am_mb: '10',
  dung_luong_anh_mb: '8'
};
for (const [k, v] of Object.entries(CAI_DAT_MAC_DINH)) db.prepare('INSERT OR IGNORE INTO cai_dat(khoa, gia_tri) VALUES (?, ?)').run(k, v);

/* Ba tài khoản THỬ NGHIỆM. Trong mã chỉ có chuỗi băm scrypt của mật khẩu, không có mật khẩu dạng chữ.
   Mật khẩu thử nghiệm được ghi trong README để kiểm thử; phải đổi trước khi dùng chính thức.
   Muốn đặt mật khẩu khác ngay từ đầu: đặt biến môi trường MK_ADMIN, MK_GIAOVIEN, MK_HOCVIEN trước lần chạy đầu. */
const TK_THU = [
  { ten: 'admin', ho_ten: 'Quản trị viên', vai_tro: 'admin', env: 'MK_ADMIN',
    bam: 'scrypt$16384$8$1$27ZQEi104fRi2nx0gVErUw==$8DOwNpJ902UJA0cjn2VFMldyOlXCXHXttWxi90o6OnqbRtWBjieudUlUQa81xYcMMJvGHaPDDpSD5LC+I4sr9A==' },
  { ten: 'giaovien', ho_ten: 'Giáo viên thử nghiệm', vai_tro: 'giaovien', env: 'MK_GIAOVIEN',
    bam: 'scrypt$16384$8$1$63XqWfBFstkDXOvoUiGFzQ==$YQLCTOtUApsfOf/wWxvM3wAKx4oU6E9QedxUx1aX2b9SdQ98yiIng10CFH8QSzcxRzthswhXir9rfSyRsX8FHQ==' },
  { ten: 'user', ho_ten: 'Học viên thử nghiệm', vai_tro: 'hocvien', env: 'MK_HOCVIEN',
    bam: 'scrypt$16384$8$1$ZqPMRAvHLSlAZV24E/Y9oQ==$e0I7kC2T+Im7AkgjqL3wz+QzWGt5SKWP/PuZhdfliRELH6iI3jqjkVAc1XdZ/yJj+QdQwv9fZm/vXwbkissNDQ==' }
];

function khoiTaoTaiKhoan() {
  const co = db.prepare('SELECT COUNT(*) AS n FROM nguoi_dung').get().n;
  if (co > 0) return false;
  const them = db.prepare(`INSERT INTO nguoi_dung(ten_dang_nhap, ho_ten, vai_tro, mat_khau_bam, phai_doi_mk, la_tk_thu, ghi_chu)
                           VALUES (?, ?, ?, ?, ?, 1, 'Tài khoản thử nghiệm – đổi mật khẩu trước khi dùng chính thức')`);
  const ids = {};
  for (const t of TK_THU) {
    const mkEnv = process.env[t.env];
    const bam = mkEnv ? bamMatKhau(mkEnv) : t.bam;
    ids[t.ten] = Number(them.run(t.ten, t.ho_ten, t.vai_tro, bam, mkEnv ? 0 : 1).lastInsertRowid);
  }
  db.prepare('INSERT OR IGNORE INTO phan_cong(giao_vien_id, hoc_vien_id) VALUES (?, ?)').run(ids.giaovien, ids.user);
  db.prepare("INSERT INTO nhat_ky(hanh_dong, chi_tiet) VALUES ('khoi-tao', 'Tạo 3 tài khoản thử nghiệm: admin, giaovien, user; phân công user cho giaovien')").run();
  return true;
}

/* Tài khoản còn đúng chuỗi băm của mật khẩu thử nghiệm công khai (README) */
const BAM_THU = new Set(TK_THU.map(t => t.bam));
const laMatKhauThuNghiem = u => !!u && BAM_THU.has(u.mat_khau_bam);
/* Mật khẩu người dùng định đặt có trùng mật khẩu thử nghiệm công khai không (so bằng chuỗi băm, trong mã không có mật khẩu dạng chữ) */
const laMatKhauCongKhai = mk => TK_THU.some(t => kiemTraMatKhau(String(mk || ''), t.bam));

const caiDat = () => Object.fromEntries(db.prepare('SELECT khoa, gia_tri FROM cai_dat').all().map(r => [r.khoa, r.gia_tri]));

module.exports = { db, THU_MUC, THU_MUC_TEP, THU_MUC_ANH_SOAN, khoiTaoTaiKhoan, caiDat, CAI_DAT_MAC_DINH, laMatKhauThuNghiem, laMatKhauCongKhai };
