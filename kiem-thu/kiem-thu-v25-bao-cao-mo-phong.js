// Kiểm thử bản 25: xuất báo cáo CSV theo quyền, dữ liệu mô phỏng (tạo, nhận biết, xóa), sao lưu và khôi phục.
// Dùng thư mục dữ liệu tạm, không đụng dữ liệu thật.
// Chạy: MK_ADMIN=... MK_GIAOVIEN=... MK_HOCVIEN=... node kiem-thu/kiem-thu-v25-bao-cao-mo-phong.js
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), { spawn, spawnSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const MK = { admin: process.env.MK_ADMIN, giaovien: process.env.MK_GIAOVIEN, user: process.env.MK_HOCVIEN };
if (!MK.admin || !MK.giaovien || !MK.user) { console.error('Cần đặt MK_ADMIN, MK_GIAOVIEN, MK_HOCVIEN (mật khẩu thử nghiệm, xem README).'); process.exit(2); }
const R = []; const rec = (n, ok, x = '') => { R.push([n, ok ? 'Đạt' : 'Không đạt', String(x)]); console.log(ok ? 'Đạt     ' : 'KHÔNG ĐẠT', '|', n, '|', String(x).slice(0, 300)); };
const PORT = 8796, B = 'http://localhost:' + PORT, DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'bls-v25b-'));
const ENV = Object.assign({}, process.env, { PORT: String(PORT), DU_LIEU: DIR, MK_ADMIN: '', MK_GIAOVIEN: '', MK_HOCVIEN: '', CHE_DO: '', TIN_PROXY: '' });
const lenh = (tep, args, them) => spawnSync(process.execPath, ['--no-warnings', path.join(ROOT, tep), ...(args || [])], { env: Object.assign({}, ENV, them || {}), encoding: 'utf8' });
let may = null;
const bat = () => new Promise((ok, hong) => { may = spawn(process.execPath, ['--no-warnings', path.join(ROOT, 'may-chu/server.js')], { env: ENV, stdio: ['ignore', 'pipe', 'pipe'] });
  let log = ''; may.stdout.on('data', d => { log += d; }); may.stderr.on('data', d => { log += d; });
  const t = setInterval(() => { if (/đang chạy/.test(log)) { clearInterval(t); ok(); } }, 100); setTimeout(() => { clearInterval(t); hong(new Error(log)); }, 8000); });
const tat = () => new Promise(ok => { may.on('exit', ok); may.kill(); });
function khach() {
  let ck = '';
  const f = async (method, url, body) => { const headers = { 'X-BLS': '1' }; if (ck) headers.Cookie = ck; let b;
    if (body !== undefined) { headers['Content-Type'] = 'application/json'; b = JSON.stringify(body); }
    const r = await fetch(B + url, { method, headers, body: b, redirect: 'manual' }); const sc = r.headers.get('set-cookie'); if (sc) ck = sc.split(';')[0];
    const raw = Buffer.from(await r.arrayBuffer()), t = raw.toString('utf8'); let j = t; try { j = JSON.parse(t); } catch (e) { /* CSV */ } return { s: r.status, j, t, raw, h: r.headers }; };
  return { f, dn: (ten, mk) => f('POST', '/api/dang-nhap', { ten_dang_nhap: ten, mat_khau: mk }) };
}

(async () => {
  await bat();
  const ad = khach(), gv = khach(), hv = khach();
  await ad.dn('admin', MK.admin); await gv.dn('giaovien', MK.giaovien); await hv.dn('user', MK.user);
  /* học viên có tên "độc" để thử chống chèn công thức Excel */
  let r = await ad.f('POST', '/api/qt/tai-khoan', { ho_ten: '=HYPERLINK("http://x")', ten_dang_nhap: 'hvdoc', vai_tro: 'hocvien', mat_khau: 'KhoaHoc#2026x' });
  rec('Chuẩn bị: thêm học viên không phân công cho giáo viên', r.s === 201, r.s);

  /* ===== Xuất báo cáo CSV ===== */
  r = await ad.f('GET', '/api/qt/xuat-ket-qua.csv');
  rec('Admin tải báo cáo CSV toàn hệ thống', r.s === 200 && /text\/csv/.test(r.h.get('content-type')) && /attachment/.test(r.h.get('content-disposition')), r.h.get('content-type'));
  rec('Báo cáo có BOM UTF-8 để Excel hiện đúng tiếng Việt', r.raw[0] === 0xEF && r.raw[1] === 0xBB && r.raw[2] === 0xBF);
  rec('Báo cáo Admin có cả học viên của GV và học viên chưa phân công', /,user,/.test(r.t) && /,hvdoc,/.test(r.t));
  rec('Chống chèn công thức: ô bắt đầu bằng "=" được thêm dấu nháy', /"'=HYPERLINK\(""http:\/\/x""\)"/.test(r.t), (r.t.split('\n').find(l => /hvdoc/.test(l)) || '').slice(0, 80));
  r = await gv.f('GET', '/api/gv/xuat-ket-qua.csv');
  rec('Giáo viên tải báo cáo học viên được phân công', r.s === 200 && /,user,/.test(r.t));
  rec('Báo cáo của giáo viên KHÔNG có học viên không được phân công', !/hvdoc/.test(r.t));
  r = await gv.f('GET', '/api/qt/xuat-ket-qua.csv');
  rec('Giáo viên không tải được báo cáo toàn hệ thống (403)', r.s === 403, r.s);
  r = await hv.f('GET', '/api/qt/xuat-ket-qua.csv'); const r2 = await hv.f('GET', '/api/gv/xuat-ket-qua.csv');
  rec('Học viên không tải được báo cáo nào (403)', r.s === 403 && r2.s === 403, r.s + ' ' + r2.s);
  r = await new khach().f('GET', '/api/qt/xuat-ket-qua.csv');
  rec('Chưa đăng nhập không tải được báo cáo (401)', r.s === 401, r.s);
  r = await ad.f('GET', '/api/qt/nhat-ky');
  rec('Nhật ký ghi lại việc xuất báo cáo', r.j.nhat_ky.some(x => x.hanh_dong === 'xuat-bao-cao'));

  /* ===== Dữ liệu mô phỏng ===== */
  let o = lenh('may-chu/tao-du-lieu-mo-phong.js', [], { CHE_DO: 'chinh-thuc' });
  rec('Chế độ chính thức: từ chối tạo dữ liệu mô phỏng', o.status === 2, o.stderr.trim());
  o = lenh('may-chu/tao-du-lieu-mo-phong.js', [], { MK_MO_PHONG: 'MoPhong#2026x' });
  rec('Tạo dữ liệu mô phỏng', o.status === 0 && /mophong-hv6/.test(o.stdout), o.stdout.split('\n')[0]);
  o = lenh('may-chu/tao-du-lieu-mo-phong.js', [], { MK_MO_PHONG: 'MoPhong#2026x' });
  r = await ad.f('GET', '/api/qt/tai-khoan');
  const mp = r.j.tai_khoan.filter(u => /^mophong-/.test(u.ten_dang_nhap));
  rec('Chạy lại không nhân đôi: đúng 8 tài khoản mô phỏng', mp.length === 8, mp.length);
  rec('Mọi tài khoản mô phỏng đều ghi "(mô phỏng)" trong họ tên và ghi chú DỮ LIỆU MÔ PHỎNG', mp.every(u => /\(mô phỏng\)/.test(u.ho_ten) && /DỮ LIỆU MÔ PHỎNG/.test(u.ghi_chu)));
  r = await ad.f('GET', '/api/qt/thong-ke');
  rec('Thống kê Admin báo số tài khoản mô phỏng', r.j.tai_khoan_mo_phong === 8, r.j.tai_khoan_mo_phong);
  r = await ad.f('GET', '/api/qt/xuat-ket-qua.csv');
  const dongMP = r.t.split('\r\n').filter(l => /mophong-hv/.test(l));
  rec('Báo cáo CSV ghi "MÔ PHỎNG" cho cả 6 học viên mô phỏng, học viên thật ghi "Thật"', dongMP.length === 6 && dongMP.every(l => l.startsWith('MÔ PHỎNG,')) && r.t.split('\r\n').some(l => l.startsWith('Thật,') && /,user,/.test(l)));
  rec('Đầu báo cáo nêu số dữ liệu mô phỏng', /Trong đó dữ liệu mô phỏng,"6 \(dùng để trình diễn/.test(r.t));
  const g1 = khach(); r = await g1.dn('mophong-gv1', 'MoPhong#2026x');
  rec('Giáo viên mô phỏng đăng nhập được', r.s === 200, r.s);
  r = await g1.f('GET', '/api/gv/hoc-vien');
  rec('Giáo viên mô phỏng 1 chỉ thấy 3 học viên được phân công', r.j.hoc_vien.length === 3 && r.j.hoc_vien.every(h => /^mophong-hv[123]$/.test(h.ten_dang_nhap)), r.j.hoc_vien.map(h => h.ten_dang_nhap).join(','));
  rec('Học viên mô phỏng có tiến độ để hiện trên bảng thống kê', r.j.hoc_vien.find(h => h.ten_dang_nhap === 'mophong-hv1').tien_do.da_hoc_xong.length === 6);
  r = await g1.f('GET', '/api/gv/bai-nop');
  rec('Bài nộp mô phỏng ghi rõ "(Mô phỏng)"', r.j.bai_nop.length === 2 && r.j.bai_nop.every(b => /^\(Mô phỏng\)/.test(b.ghi_chu)), r.j.bai_nop.length);
  const t1 = r.j.bai_nop[0] && await g1.f('GET', r.j.bai_nop[0].tep);
  rec('Tệp bài nộp mô phỏng mở được (ghi âm im lặng)', t1 && t1.s === 200, t1 && t1.s);

  /* ===== Sao lưu và khôi phục ===== */
  o = lenh('may-chu/sao-luu.js');
  const banSL = (/sao-luu\/(\d{8}-\d{6})/.exec(o.stdout) || [])[1];
  rec('Sao lưu tạo thư mục có CSDL', o.status === 0 && !!banSL && fs.existsSync(path.join(DIR, 'sao-luu', banSL, 'ban-lang-so.db')), o.stdout.split('\n')[0]);
  o = lenh('may-chu/khoi-phuc.js', [banSL]);
  rec('Khôi phục từ chối khi máy chủ đang chạy', o.status === 3 && /đang chạy/.test(o.stderr), o.stderr.trim());
  /* làm thay đổi dữ liệu sau khi sao lưu: xóa dữ liệu mô phỏng */
  o = lenh('may-chu/tao-du-lieu-mo-phong.js', ['--xoa']);
  r = await ad.f('GET', '/api/qt/tai-khoan');
  rec('Xóa dữ liệu mô phỏng: không còn tài khoản mophong-, tài khoản thật còn nguyên', !r.j.tai_khoan.some(u => /^mophong-/.test(u.ten_dang_nhap)) && ['admin', 'giaovien', 'user', 'hvdoc'].every(t => r.j.tai_khoan.some(u => u.ten_dang_nhap === t)), o.stdout.trim());
  await tat();
  o = lenh('may-chu/khoi-phuc.js', []);
  rec('Khôi phục không tham số: liệt kê bản sao lưu', o.status === 0 && o.stdout.includes(banSL));
  fs.mkdirSync(path.join(DIR, 'sao-luu', 'hong'), { recursive: true }); fs.writeFileSync(path.join(DIR, 'sao-luu', 'hong', 'ban-lang-so.db'), 'khong phai sqlite');
  o = lenh('may-chu/khoi-phuc.js', ['hong']);
  rec('Bản sao lưu hỏng bị từ chối, dữ liệu hiện tại giữ nguyên', o.status === 4, o.stderr.trim());
  o = lenh('may-chu/khoi-phuc.js', [banSL]);
  rec('Khôi phục khi đã dừng máy chủ', o.status === 0 && /Đã khôi phục xong/.test(o.stdout), (o.stdout + o.stderr).trim().split('\n').pop());
  rec('Trước khi chép đè đã tự giữ lại dữ liệu hiện tại', fs.readdirSync(path.join(DIR, 'sao-luu')).some(t => t.startsWith('truoc-khoi-phuc-')));
  await bat();
  const ad2 = khach(); await ad2.dn('admin', MK.admin);
  r = await ad2.f('GET', '/api/qt/tai-khoan');
  rec('Sau khôi phục: dữ liệu quay về lúc sao lưu (có lại 8 tài khoản mô phỏng)', r.j.tai_khoan.filter(u => /^mophong-/.test(u.ten_dang_nhap)).length === 8);
  const g2 = khach(); await g2.dn('mophong-gv1', 'MoPhong#2026x'); r = await g2.f('GET', '/api/gv/bai-nop');
  const t2 = r.j.bai_nop[0] && await g2.f('GET', r.j.bai_nop[0].tep);
  rec('Sau khôi phục: tệp bài nộp mở được', t2 && t2.s === 200, t2 && t2.s);
  await tat();
  fs.rmSync(DIR, { recursive: true, force: true });
  fs.writeFileSync(path.join(__dirname, 'ket-qua-v25-bao-cao-mo-phong.json'), JSON.stringify({ ngay: new Date().toISOString(), ket_qua: R }, null, 1));
  console.log(`\nTỔNG: ${R.filter(x => x[1] === 'Đạt').length}/${R.length} mục đạt`);
  process.exit(R.every(x => x[1] === 'Đạt') ? 0 : 1);
})().catch(e => { console.error(e); try { may && may.kill(); } catch (x) { /* bỏ qua */ } process.exit(1); });
