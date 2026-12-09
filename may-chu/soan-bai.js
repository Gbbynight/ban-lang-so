/* Bản Làng Số V8 – soạn và đăng bài học ngay trên ứng dụng (09/12/2026).
   Phân quyền (kiểm tra ở máy chủ):
   - Giáo viên: soạn nháp, sửa bài của mình khi còn nháp hoặc bị trả lại, gửi Admin duyệt, rút lại khi chưa duyệt, xóa nháp.
     Giáo viên KHÔNG đăng được bài và không sửa được bài đã đăng (giữ đúng yêu cầu: giáo viên không sửa nội dung bài học).
   - Admin: soạn, sửa mọi bài, Đăng bài, Trả lại (bắt buộc ghi nhận xét), Gỡ bài.
   - Học viên: chỉ nhận bài đã đăng (api/bai-dang.js), không gọi được API soạn bài.
   Bài soạn gắn vào một mục bài trong lộ trình 341 mục; không soạn đè lên 40 bài đã có học liệu sẵn. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

module.exports = function taoSoanBai(o) {
  const { db, GOC, LT, THU_MUC_ANH_SOAN, json, loi, docJSON, docThan, chuoi, ghiNhatKy, guiTep, nhanDangTep, maNgauNhien } = o;

  /* mã bài đã có học liệu sẵn trong mã nguồn (đọc từ js/hoc-lieu-*.js) */
  let V6_GOC = {};
  const CO_SAN = (() => {
    const w = {}, c = { window: w }; vm.createContext(c);
    for (const f of ['js/hoc-lieu-v6.js', 'js/hoc-lieu-v7.js', 'js/hoc-lieu-toan.js', 'js/hoc-lieu-tnxh-k2.js', 'js/hoc-lieu-tnxh.js']) {
      try { vm.runInContext(fs.readFileSync(path.join(GOC, f), 'utf8'), c); } catch (e) { /* thiếu tệp thì bỏ qua */ }
    }
    V6_GOC = w.BLS_V6 || {};
    return new Set(Object.keys(V6_GOC.BAI || {}));
  })();

  const TEN_TT = { nhap: 'Nháp', 'cho-duyet': 'Chờ Admin duyệt', 'tra-lai': 'Bị trả lại', 'da-dang': 'Đã đăng', 'da-go': 'Đã gỡ' };
  const loiND = t => Object.assign(new Error(t), { code: 400 });
  const ANH = /^[A-Za-z0-9_-]{16}\.(jpg|png|webp)$/;
  const DEM_ANH = new Map();

  /* Kiểm tra và làm sạch nội dung bài. dayDu = true khi gửi duyệt hoặc đăng: bắt buộc đủ phần.
     Bản -13: mỗi bước có kiểu (doc: đọc từng câu; noi: thảo luận, không chấm điểm; tro: trò chơi có câu hỏi),
     lời dẫn (hd), câu hỏi có lời giải (giai); ghi chú cho GV dài hơn; nguon: bài soạn tự động từ tài liệu PDF. */
  const KIEU_BUOC = ['doc', 'noi', 'tro'];
  function chuanCau(ds, nMax, dayDu, nhan) {
    const out = (Array.isArray(ds) ? ds : []).slice(0, nMax).map(q => {
      const da = (Array.isArray(q && q.dap_an) ? q.dap_an : []).map(x => chuoi(x, 80)).slice(0, 4);
      return { cau: chuoi(q && q.cau, 200), dap_an: da, dung: Math.max(0, Math.min(3, Math.round(+(q && q.dung)) || 0)), giai: chuoi(q && q.giai, 200) };
    }).filter(q => q.cau || q.dap_an.some(Boolean));
    out.forEach((q, i) => {
      const dung = q.dap_an[q.dung];
      q.dap_an = q.dap_an.filter(Boolean);
      q.dung = Math.max(0, q.dap_an.indexOf(dung));
      if (!q.giai) delete q.giai;
      if (dayDu) {
        if (!q.cau) throw loiND(`${nhan} ${i + 1}: hãy nhập câu hỏi.`);
        if (q.dap_an.length < 2) throw loiND(`${nhan} ${i + 1}: cần ít nhất 2 phương án trả lời.`);
        if (new Set(q.dap_an).size !== q.dap_an.length) throw loiND(`${nhan} ${i + 1}: có hai phương án giống nhau.`);
        if (!dung) throw loiND(`${nhan} ${i + 1}: hãy chọn đáp án đúng.`);
      }
    });
    return out;
  }
  function chuanHoa(nd, dayDu) {
    if (!nd || typeof nd !== 'object' || Array.isArray(nd)) throw loiND('Nội dung bài không hợp lệ.');
    const dong = (v, max, nMax) => (Array.isArray(v) ? v : String(v || '').split('\n')).map(x => chuoi(x, max)).filter(Boolean).slice(0, nMax);
    const out = {
      phut: Math.min(60, Math.max(5, Math.round(+nd.phut) || 15)),
      muc_tieu: dong(nd.muc_tieu, 200, 6),
      buoc: (Array.isArray(nd.buoc) ? nd.buoc : []).slice(0, 16).map((b, i) => {
        const kieu = KIEU_BUOC.includes(b && b.kieu) ? b.kieu : 'doc';
        const x = { kieu, ten: chuoi(b && b.ten, 120), hd: chuoi(b && b.hd, 300), dong: dong(b && b.dong, 300, 12), anh: ANH.test(String(b && b.anh)) ? b.anh : '' };
        if (kieu === 'tro') x.cau_hoi = chuanCau(b && b.cau_hoi, 6, dayDu, `Bước ${i + 1}, câu`);
        if (!x.hd) delete x.hd;
        return x;
      }).filter(b => b.ten || b.dong.length || b.anh || (b.cau_hoi || []).length),
      cau_hoi: chuanCau(nd.cau_hoi, 12, dayDu, 'Câu hỏi'),
      ghi_chu: chuoi(nd.ghi_chu, 1500)
    };
    if (nd.nguon && typeof nd.nguon === 'object') {
      const n = { tai_lieu: chuoi(nd.nguon.tai_lieu, 160), trang: chuoi(nd.nguon.trang, 40), mo_hinh: chuoi(nd.nguon.mo_hinh, 60), luc: chuoi(nd.nguon.luc, 30) };
      if (n.tai_lieu) out.nguon = n;
    }
    out.buoc.forEach((b, i) => { if (!b.ten) b.ten = 'Bước ' + (i + 1); });
    if (dayDu) {
      if (!out.buoc.length) throw loiND('Bài cần ít nhất 1 bước học.');
      out.buoc.forEach((b, i) => {
        if (b.kieu === 'tro') { if (!b.cau_hoi.length) throw loiND(`Bước ${i + 1} là trò chơi: cần ít nhất 1 câu hỏi.`); }
        else if (!b.dong.length) throw loiND(`Bước ${i + 1}: hãy nhập nội dung.`);
      });
      if (out.cau_hoi.length < 2) throw loiND('Bài cần ít nhất 2 câu hỏi luyện tập.');
    }
    return out;
  }

  const SQL = `SELECT s.*, a.ho_ten AS tac_gia, a.vai_tro AS tac_gia_vai_tro, d.ho_ten AS nguoi_duyet
    FROM bai_soan s LEFT JOIN nguoi_dung a ON a.id = s.tac_gia_id LEFT JOIN nguoi_dung d ON d.id = s.nguoi_duyet_id`;
  const moRong = r => {
    const x = LT.get(r.ma_bai) || {};
    let nd = {}; try { nd = JSON.parse(r.noi_dung); } catch (e) { nd = {}; }
    return Object.assign(r, { noi_dung: nd, ten_trang_thai: TEN_TT[r.trang_thai], ten_bai: x.so_bai ? `Bài ${x.so_bai}. ${x.ten_hien_thi}` : r.ma_bai,
      mon: x.mon || '', ky: x.ky || '' });
  };
  const lay = id => { const r = db.prepare(SQL + ' WHERE s.id = ?').get(id); return r ? moRong(r) : null; };
  const kiemMaBai = ma => {
    if (!LT.has(ma)) throw loiND('Hãy chọn mục bài trong lộ trình.');
    if (CO_SAN.has(ma)) throw loiND('Mục bài này đã có học liệu sẵn trong ứng dụng, không soạn đè. Hãy chọn mục bài khác.');
  };
  const dangCua = (ma, truId) => db.prepare("SELECT id FROM bai_soan WHERE ma_bai = ? AND trang_thai = 'da-dang' AND id <> ?").get(ma, truId || 0);
  const laChu = (nd, r) => nd.vai_tro === 'admin' || r.tac_gia_id === nd.id;

  /* Bài đã đăng gửi cho ứng dụng học (mọi người đã đăng nhập) */
  function baiDangJS() {
    const ds = db.prepare(SQL + " WHERE s.trang_thai = 'da-dang' ORDER BY s.ma_bai").all().map(moRong).filter(r => !CO_SAN.has(r.ma_bai))
      .map(r => ({ id: r.id, ma_bai: r.ma_bai, noi_dung: r.noi_dung, tac_gia: r.tac_gia || '', nguoi_duyet: r.nguoi_duyet || '', dang_luc: r.dang_luc }));
    return `window.BLS_BAI_DANG=${JSON.stringify(ds).replace(/[<\u2028\u2029]/g, c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'))};`;
  }

  /* trả về true nếu đã xử lý yêu cầu */
  async function xuLy(req, res, url, nd) {
    const p = url.pathname, m = req.method;
    let k;

    if (p === '/api/bai-dang.js' && m === 'GET') {
      res.writeHead(200, { 'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(baiDangJS()); return true;
    }
    k = /^\/api\/anh-soan\/([A-Za-z0-9_.-]+)$/.exec(p);
    if (k && (m === 'GET' || m === 'HEAD')) {
      if (!ANH.test(k[1])) { loi(res, 404, 'Không tìm thấy ảnh.'); return true; }
      const ext = k[1].split('.').pop();
      res.setHeader('Content-Security-Policy', "default-src 'none'; img-src 'self'; sandbox");
      guiTep(req, res, path.join(THU_MUC_ANH_SOAN, k[1]), { jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp' }[ext], 'private, max-age=86400');
      return true;
    }

    /* Admin: đăng, trả lại, gỡ */
    k = /^\/api\/qt\/soan\/(\d+)\/(dang|tra-lai|go)$/.exec(p);
    if (k && m === 'POST') {
      if (nd.vai_tro !== 'admin') { ghiNhatKy(nd, 'tu-choi-truy-cap', p, req); loi(res, 403, 'Chỉ quản trị viên được đăng, trả lại hoặc gỡ bài.'); return true; }
      const r = lay(+k[1]); if (!r) { loi(res, 404, 'Không tìm thấy bài soạn.'); return true; }
      const b = await docJSON(req);
      if (k[2] === 'dang') {
        kiemMaBai(r.ma_bai); chuanHoa(r.noi_dung, true);
        const kia = dangCua(r.ma_bai, r.id);
        if (kia) { loi(res, 409, `Mục bài này đang có bài đăng khác (bài soạn số ${kia.id}). Hãy gỡ bài đó trước.`); return true; }
        db.prepare("UPDATE bai_soan SET trang_thai = 'da-dang', nguoi_duyet_id = ?, dang_luc = datetime('now'), nhan_xet = ?, sua_luc = datetime('now') WHERE id = ?")
          .run(nd.id, chuoi(b.nhan_xet, 1000) || r.nhan_xet, r.id);
        ghiNhatKy(nd, 'dang-bai-soan', `Bài soạn #${r.id} (${r.ma_bai})`, req);
      } else if (k[2] === 'tra-lai') {
        if (!['cho-duyet', 'da-dang'].includes(r.trang_thai)) { loi(res, 400, 'Chỉ trả lại bài đang chờ duyệt hoặc đang đăng.'); return true; }
        const nx = chuoi(b.nhan_xet, 1000);
        if (!nx) { loi(res, 400, 'Hãy ghi nhận xét để người soạn biết cần sửa phần nào.'); return true; }
        db.prepare("UPDATE bai_soan SET trang_thai = 'tra-lai', nhan_xet = ?, nguoi_duyet_id = ?, sua_luc = datetime('now') WHERE id = ?").run(nx, nd.id, r.id);
        ghiNhatKy(nd, 'tra-lai-bai-soan', `Bài soạn #${r.id} (${r.ma_bai})`, req);
      } else {
        if (r.trang_thai !== 'da-dang') { loi(res, 400, 'Bài này chưa đăng.'); return true; }
        db.prepare("UPDATE bai_soan SET trang_thai = 'da-go', nhan_xet = ?, nguoi_duyet_id = ?, sua_luc = datetime('now') WHERE id = ?").run(chuoi(b.nhan_xet, 1000) || r.nhan_xet, nd.id, r.id);
        ghiNhatKy(nd, 'go-bai-soan', `Bài soạn #${r.id} (${r.ma_bai})`, req);
      }
      json(res, 200, { ok: true, bai: lay(r.id) }); return true;
    }

    if (!p.startsWith('/api/soan')) return false;
    if (!['admin', 'giaovien'].includes(nd.vai_tro)) { ghiNhatKy(nd, 'tu-choi-truy-cap', p, req); loi(res, 403, 'Chỉ giáo viên và quản trị viên được soạn bài.'); return true; }

    if (p === '/api/soan/muc-bai' && m === 'GET') {
      const dang = {}; db.prepare("SELECT id, ma_bai FROM bai_soan WHERE trang_thai = 'da-dang'").all().forEach(r => { dang[r.ma_bai] = r.id; });
      json(res, 200, { muc_bai: [...LT.values()].map(x => ({ ma_bai: x.ma_bai, so_bai: x.so_bai, ten: x.ten_hien_thi, mon: x.mon, ky: x.ky, chu_de: x.chu_de,
        co_san: CO_SAN.has(x.ma_bai), dang: dang[x.ma_bai] || null })) });
      return true;
    }
    if (p === '/api/soan/anh' && m === 'POST') {
      /* chống làm đầy ổ đĩa: mỗi người tối đa 60 ảnh mỗi giờ */
      const now = Date.now(), dem = (DEM_ANH.get(nd.id) || []).filter(t => now - t < 3600e3);
      if (dem.length >= 60) { loi(res, 429, 'Bạn đã tải nhiều ảnh trong một giờ. Hãy đợi một lát rồi thử lại.'); return true; }
      dem.push(now); DEM_ANH.set(nd.id, dem);
      let buf; try { buf = await docThan(req, 3 * 1024 * 1024); } catch (e) { loi(res, 413, 'Ảnh quá lớn. Tối đa 3 MB.'); return true; }
      const kieu = buf.length > 64 && nhanDangTep(buf, 'anh-viet');
      const duoi = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp' }[kieu];
      if (!duoi) { loi(res, 415, 'Chỉ nhận ảnh JPG, PNG hoặc WEBP.'); return true; }
      const ten = maNgauNhien(16).replace(/[^A-Za-z0-9_-]/g, 'x').slice(0, 16).padEnd(16, 'x') + duoi;
      fs.writeFileSync(path.join(THU_MUC_ANH_SOAN, ten), buf, { mode: 0o600 });
      ghiNhatKy(nd, 'tai-anh-bai-soan', ten, req);
      json(res, 201, { ok: true, anh: ten, url: 'api/anh-soan/' + ten }); return true;
    }
    if (p === '/api/soan' && m === 'GET') {
      const tt = url.searchParams.get('trang_thai'), coTT = Object.keys(TEN_TT).includes(tt);
      const dk = [], ts = [];
      if (nd.vai_tro !== 'admin') { dk.push('s.tac_gia_id = ?'); ts.push(nd.id); }
      if (coTT) { dk.push('s.trang_thai = ?'); ts.push(tt); }
      const rows = db.prepare(SQL + (dk.length ? ' WHERE ' + dk.join(' AND ') : '') + " ORDER BY s.trang_thai = 'cho-duyet' DESC, s.sua_luc DESC LIMIT 300").all(...ts).map(moRong);
      json(res, 200, { bai_soan: rows }); return true;
    }
    if (p === '/api/soan' && m === 'POST') {
      const b = await docJSON(req), ma = chuoi(b.ma_bai, 40);
      kiemMaBai(ma);
      const nd2 = chuanHoa(b.noi_dung, false);
      const id = Number(db.prepare('INSERT INTO bai_soan(ma_bai, noi_dung, tac_gia_id) VALUES (?, ?, ?)').run(ma, JSON.stringify(nd2), nd.id).lastInsertRowid);
      ghiNhatKy(nd, 'tao-bai-soan', `Bài soạn #${id} (${ma})`, req);
      json(res, 201, { ok: true, bai: lay(id) }); return true;
    }
    k = /^\/api\/soan\/(\d+)(?:\/(gui|rut))?$/.exec(p);
    if (k) {
      const r = lay(+k[1]);
      if (!r || !laChu(nd, r)) { loi(res, 404, 'Không tìm thấy bài soạn, hoặc bài này không phải của bạn.'); return true; }
      if (!k[2] && m === 'GET') { json(res, 200, { bai: r }); return true; }
      if (!k[2] && m === 'PUT') {
        if (nd.vai_tro !== 'admin' && !['nhap', 'tra-lai'].includes(r.trang_thai)) {
          loi(res, 403, r.trang_thai === 'cho-duyet' ? 'Bài đang chờ Admin duyệt. Bấm "Rút lại" nếu muốn sửa tiếp.' : 'Giáo viên không sửa được bài đã đăng hoặc đã gỡ. Hãy soạn bài mới hoặc nhờ Admin.');
          return true;
        }
        const b = await docJSON(req), ma = chuoi(b.ma_bai || r.ma_bai, 40);
        kiemMaBai(ma);
        const nd2 = chuanHoa(b.noi_dung, r.trang_thai === 'da-dang');
        if (r.trang_thai === 'da-dang' && ma !== r.ma_bai && dangCua(ma, r.id)) { loi(res, 409, 'Mục bài mới đang có bài đăng khác.'); return true; }
        db.prepare("UPDATE bai_soan SET ma_bai = ?, noi_dung = ?, sua_luc = datetime('now') WHERE id = ?").run(ma, JSON.stringify(nd2), r.id);
        ghiNhatKy(nd, 'sua-bai-soan', `Bài soạn #${r.id} (${ma})${r.trang_thai === 'da-dang' ? ' – đang đăng' : ''}`, req);
        json(res, 200, { ok: true, bai: lay(r.id) }); return true;
      }
      if (!k[2] && m === 'DELETE') {
        if (r.trang_thai === 'da-dang') { loi(res, 400, 'Bài đang đăng. Admin cần gỡ bài trước khi xóa.'); return true; }
        if (nd.vai_tro !== 'admin' && r.trang_thai === 'cho-duyet') { loi(res, 400, 'Bài đang chờ duyệt. Bấm "Rút lại" trước khi xóa.'); return true; }
        db.prepare('DELETE FROM bai_soan WHERE id = ?').run(r.id);
        ghiNhatKy(nd, 'xoa-bai-soan', `Bài soạn #${r.id} (${r.ma_bai})`, req);
        json(res, 200, { ok: true }); return true;
      }
      if (k[2] === 'gui' && m === 'POST') {
        if (!['nhap', 'tra-lai'].includes(r.trang_thai)) { loi(res, 400, 'Chỉ gửi duyệt được bài nháp hoặc bài bị trả lại.'); return true; }
        kiemMaBai(r.ma_bai); chuanHoa(r.noi_dung, true);
        db.prepare("UPDATE bai_soan SET trang_thai = 'cho-duyet', gui_luc = datetime('now'), sua_luc = datetime('now') WHERE id = ?").run(r.id);
        ghiNhatKy(nd, 'gui-duyet-bai-soan', `Bài soạn #${r.id} (${r.ma_bai})`, req);
        json(res, 200, { ok: true, bai: lay(r.id) }); return true;
      }
      if (k[2] === 'rut' && m === 'POST') {
        if (r.trang_thai !== 'cho-duyet') { loi(res, 400, 'Chỉ rút lại được bài đang chờ duyệt.'); return true; }
        db.prepare("UPDATE bai_soan SET trang_thai = 'nhap', sua_luc = datetime('now') WHERE id = ?").run(r.id);
        ghiNhatKy(nd, 'rut-bai-soan', `Bài soạn #${r.id} (${r.ma_bai})`, req);
        json(res, 200, { ok: true, bai: lay(r.id) }); return true;
      }
    }
    loi(res, 404, 'Không có chức năng này.'); return true;
  }

  return { xuLy, CO_SAN, V6_GOC, chuanHoa, kiemMaBai, lay, demChoDuyet: () => db.prepare("SELECT COUNT(*) AS n FROM bai_soan WHERE trang_thai = 'cho-duyet'").get().n };
};
