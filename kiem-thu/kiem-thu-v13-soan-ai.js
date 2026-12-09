// Kiểm thử tự động bản -13 – Admin tự soạn bài từ tài liệu PDF bằng Gemini (Node 22.13+, Playwright + Chromium).
// KHÔNG gọi Gemini thật: chạy một máy chủ Gemini GIẢ ở cổng 8794 (đặt GEMINI_URL), giả lập cả trường hợp hết lượt, khóa sai.
// Máy chủ app tạm ở cổng 8795, CSDL riêng trong thư mục tạm.
// Chạy: MK_ADMIN=... MK_GIAOVIEN=... MK_HOCVIEN=... [PW=/đường/dẫn/playwright] [SHOT=thư-mục-ảnh] node kiem-thu/kiem-thu-v13-soan-ai.js
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), http = require('http'), { spawn } = require('child_process');
const ROOT = path.join(__dirname, '..');
const MK = { admin: process.env.MK_ADMIN, giaovien: process.env.MK_GIAOVIEN, user: process.env.MK_HOCVIEN };
if (!MK.admin || !MK.giaovien || !MK.user) { console.error('Cần đặt MK_ADMIN, MK_GIAOVIEN, MK_HOCVIEN (mật khẩu thử nghiệm, xem README).'); process.exit(2); }
const { chromium } = require(process.env.PW || 'playwright');
const SHOT = process.env.SHOT || path.join(__dirname, 'anh-chup'); fs.mkdirSync(SHOT, { recursive: true });
const R = []; const rec = (n, ok, x = '') => { R.push([n, ok]); console.log(ok ? 'Đạt     ' : 'KHÔNG ĐẠT', '|', n, '|', String(x).slice(0, 220)); };
const PORT = 8795, BASE = 'http://localhost:' + PORT, GP = 8794;
const KHOA = 'AIzaSyTHU-NGHIEM-khong-phai-khoa-that_123', KHOA_SAI = 'AIzaSySAI-khoa-nay-bi-tu-choi-0000000000';
const SLOT = 'TNXH-K3-B11';

/* ---------- máy chủ Gemini giả ---------- */
const G = { che_do: 'ok', tai_len: 0, yeu_cau: [], khoa_tren_link: false, cho: 0 };
const cau = (c, da, d, g) => ({ cau: c, dap_an: da, dung: d, giai: g });
const BAI = {
  tim_thay_bai: true, canh_bao: '', phut: 18,
  muc_tieu: ['Nêu được tên các bộ phận của thực vật: rễ, thân, lá, hoa, quả (GV tr.51).', 'Nói được chức năng của rễ, thân, lá (GV tr.51).'],
  buoc: [
    { kieu: 'noi', ten: 'Mở đầu: cây quanh nhà em', hd: 'Kể với bạn tên những cây trồng quanh nhà em.', dong: ['Nhà em trồng những cây gì?', 'Cây đó có những bộ phận nào?'] },
    { kieu: 'doc', ten: 'Các bộ phận của cây', hd: 'Nghe cô đọc từng câu.', dong: ['Cây thường có rễ, thân, lá.', 'Nhiều cây có hoa và quả.'] },
    { kieu: 'tro', ten: 'Đây là bộ phận nào?', hd: 'Chọn câu trả lời đúng.', dong: [], cau_hoi: [cau('Bộ phận nào ở dưới đất?', ['Lá', 'Rễ', 'Hoa'], 1, 'Rễ ở dưới đất, giữ cho cây đứng vững.'), cau('Bộ phận nào màu xanh, quang hợp?', ['Lá', 'Rễ'], 0, 'Lá cây màu xanh.')] },
    { kieu: 'doc', ten: 'Rễ, thân, lá làm gì?', hd: 'Nghe cô đọc.', dong: ['Rễ hút nước và chất khoáng.', 'Thân đưa nước lên lá.'] },
    { kieu: 'noi', ten: 'Thực hành: chỉ bộ phận cây', hd: 'Chỉ và nói tên các bộ phận của một cây.', dong: ['Chỉ rễ, thân, lá của cây ngô.', 'Ghi nhớ: Cây có rễ, thân, lá; nhiều cây có hoa, quả.'] },
    { kieu: 'noi', ten: 'Vận dụng: chăm sóc cây', hd: 'Nói việc em làm để chăm sóc cây.', dong: ['Em tưới nước cho cây.', 'Về nhà: kể tên bộ phận của một cây trong vườn.'] }
  ],
  cau_hoi: [
    cau('Rễ cây thường ở đâu?', ['Dưới đất', 'Trên ngọn'], 0, 'Rễ cây ở dưới đất.'), cau('Bộ phận nào hút nước?', ['Hoa', 'Rễ', 'Quả'], 1, 'Rễ hút nước.'),
    cau('Thân cây làm gì?', ['Đưa nước lên lá', 'Hút nước'], 0, 'Thân đưa nước lên lá.'), cau('Lá cây thường màu gì?', ['Đỏ', 'Xanh'], 1, 'Lá thường màu xanh.'),
    cau('Quả do bộ phận nào tạo thành?', ['Hoa', 'Rễ'], 0, 'Hoa tạo thành quả.'), cau('Cây ngô có rễ không?', ['Có', 'Không'], 0, 'Cây ngô có rễ.'),
    cau('Việc này nên làm hay không nên làm: “Bẻ cành cây non”', ['Nên làm', 'Không nên làm'], 1, 'Bẻ cành cây non là việc không nên làm.'), cau('Cây cần gì để sống?', ['Nước', 'Nhựa'], 0, 'Cây cần nước.')
  ],
  ghi_chu: ['Bám HD GV TN&XH kỳ 3 tr.51–54.', 'Ví dụ cây ngô là tự thêm.']
};
const gsv = http.createServer((req, res) => {
  let body = []; req.on('data', c => body.push(c)); req.on('end', async () => {
    body = Buffer.concat(body);
    const k = req.headers['x-goog-api-key'];
    if (/key=/.test(req.url)) G.khoa_tren_link = true;
    const tl = (code, obj, h) => { res.writeHead(code, Object.assign({ 'Content-Type': 'application/json' }, h || {})); res.end(JSON.stringify(obj)); };
    if (k !== KHOA) return tl(400, { error: { code: 400, message: 'API key not valid. Please pass a valid API key.', status: 'INVALID_ARGUMENT', details: [{ '@type': 'type.googleapis.com/google.rpc.ErrorInfo', reason: 'API_KEY_INVALID' }] } });
    if (req.url.startsWith('/v1beta/models?')) return tl(200, { models: ['gemini-2.5-flash', 'gemini-3.6-flash', 'gemini-3.8-flash-preview', 'gemini-3.5-flash-lite', 'gemini-2.5-flash-image', 'gemini-3.1-pro-preview', 'text-embedding-004']
      .map(n => ({ name: 'models/' + n, supportedGenerationMethods: n.startsWith('text-') ? ['embedContent'] : ['generateContent'] })) });
    if (req.url === '/upload/v1beta/files') return tl(200, {}, { 'x-goog-upload-url': `http://localhost:${GP}/tai-len/1` });
    if (req.url === '/tai-len/1') { G.tai_len++; G.pdf = body.subarray(0, 5).toString(); return tl(200, { file: { name: 'files/abc', uri: `http://localhost:${GP}/v1beta/files/abc`, state: 'PROCESSING', expirationTime: new Date(Date.now() + 48 * 3600e3).toISOString() } }); }
    if (req.url === '/v1beta/files/abc') return tl(200, { name: 'files/abc', uri: `http://localhost:${GP}/v1beta/files/abc`, state: 'ACTIVE', expirationTime: new Date(Date.now() + 48 * 3600e3).toISOString() });
    if (/^\/v1beta\/models\/[^/]+:generateContent$/.test(req.url)) {
      G.yeu_cau.push({ url: req.url, body: JSON.parse(body.toString()) });
      if (G.cho) await new Promise(ok => setTimeout(ok, G.cho));
      if (G.che_do === 'ngay') return tl(429, { error: { code: 429, status: 'RESOURCE_EXHAUSTED', message: 'You exceeded your current quota.', details: [{ '@type': 'type.googleapis.com/google.rpc.QuotaFailure', violations: [{ quotaMetric: 'generativelanguage.googleapis.com/generate_content_free_tier_requests', quotaId: 'GenerateRequestsPerDayPerProjectPerModel-FreeTier' }] }] } });
      if (G.che_do === 'phut') return tl(429, { error: { code: 429, status: 'RESOURCE_EXHAUSTED', message: 'Quota exceeded.', details: [{ '@type': 'type.googleapis.com/google.rpc.QuotaFailure', violations: [{ quotaId: 'GenerateRequestsPerMinutePerProjectPerModel-FreeTier' }] }, { '@type': 'type.googleapis.com/google.rpc.RetryInfo', retryDelay: '30s' }] } });
      if (G.che_do === 'ban') return tl(503, { error: { code: 503, status: 'UNAVAILABLE', message: 'The model is overloaded.' } });
      const kq = G.che_do === 'khong-thay' ? { tim_thay_bai: false, canh_bao: 'Trang 51–54 là bài Các bộ phận của động vật.', phut: 15, muc_tieu: [], buoc: [], cau_hoi: [], ghi_chu: [] } : BAI;
      return tl(200, { candidates: [{ content: { parts: [{ text: JSON.stringify(kq) }], role: 'model' }, finishReason: 'STOP' }] });
    }
    tl(404, { error: { code: 404, message: 'not found', status: 'NOT_FOUND' } });
  });
});

function khach() {
  let ck = '';
  const f = async (method, url, body, ct) => {
    const headers = { 'X-BLS': '1' }; if (ck) headers.Cookie = ck;
    let b = body; if (body !== undefined && !(body instanceof Buffer)) { headers['Content-Type'] = 'application/json'; b = JSON.stringify(body); } else if (body) headers['Content-Type'] = ct || 'application/pdf';
    const r = await fetch(BASE + url, { method, headers, body: b, redirect: 'manual' });
    const sc = r.headers.get('set-cookie'); if (sc) ck = sc.split(';')[0];
    let j = null; const t = await r.text(); try { j = JSON.parse(t); } catch (e) { j = t; }
    return { s: r.status, j, t, h: r.headers };
  };
  return { f, dn: (ten, mk) => f('POST', '/api/dang-nhap', { ten_dang_nhap: ten, mat_khau: mk }) };
}
const doi = async (ad, vid) => { for (let i = 0; i < 100; i++) { const v = (await ad.f('GET', '/api/qt/ai/viec/' + vid)).j.viec; if (v.trang_thai !== 'dang-chay') return v; await new Promise(ok => setTimeout(ok, 200)); } return null; };

(async () => {
  await new Promise(ok => gsv.listen(GP, ok));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'bls-ai-'));
  const sv = spawn(process.execPath, ['--no-warnings', path.join(ROOT, 'may-chu/server.js')], { env: Object.assign({}, process.env, { PORT: String(PORT), DU_LIEU: dir, GEMINI_URL: `http://localhost:${GP}`, GEMINI_API_KEY: '' }) });
  let log = ''; sv.stdout.on('data', d => { log += d; }); sv.stderr.on('data', d => { log += d; });
  await new Promise((ok, hong) => { const t = setInterval(() => { if (/đang chạy/.test(log)) { clearInterval(t); ok(); } }, 100); setTimeout(() => hong(new Error(log)), 8000); });
  const b = await chromium.launch();
  const errs = [];
  const trang = async (ten, w) => {
    const c = await b.newContext({ viewport: { width: w || 390, height: 900 }, serviceWorkers: 'block' }); const p = await c.newPage();
    p.on('pageerror', e => errs.push(ten + ': ' + e.message));
    p.on('console', m => { if (m.type() === 'error' && !/mp3|Failed to load resource|404/.test(m.text())) errs.push(ten + ': ' + m.text()); });
    await p.goto(BASE + '/dang-nhap.html'); await p.fill('#ten', ten); await p.fill('#mk', MK[ten]);
    await Promise.all([p.waitForNavigation(), p.click('#nutDN')]); await p.waitForTimeout(600); return p;
  };
  try {
    const hv = khach(), gv = khach(), ad = khach();
    await hv.dn('user', MK.user); await gv.dn('giaovien', MK.giaovien); await ad.dn('admin', MK.admin);

    /* ---- phân quyền ---- */
    rec('Giáo viên không dùng được chức năng soạn bằng AI (403)', (await gv.f('GET', '/api/qt/ai/trang-thai')).s === 403 && (await gv.f('POST', '/api/qt/ai/soan', {})).s === 403);
    rec('Học viên không dùng được chức năng soạn bằng AI (403)', (await hv.f('GET', '/api/qt/ai/trang-thai')).s === 403);
    rec('Giáo viên không tải được gói lời đọc của Admin (403)', (await gv.f('GET', '/api/qt/ai/loi-doc/1.csv')).s === 403);
    rec('Không đặt khóa qua trang khác được (thiếu tiêu đề X-BLS → 403)', (await fetch(BASE + '/api/qt/ai/khoa', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: '{}' })).status === 403);

    /* ---- khóa ---- */
    let t = (await ad.f('GET', '/api/qt/ai/trang-thai')).j;
    rec('Ban đầu chưa có khóa', t.co_khoa === false);
    const chuaKhoa = await ad.f('POST', '/api/qt/ai/soan', { tai_lieu_id: 1, ma_bai: SLOT, trang_tu: 51, trang_den: 54 });
    rec('Chưa có khóa thì báo rõ, không soạn', chuaKhoa.s === 400 && /Chưa nhập khóa/.test(chuaKhoa.j.loi), chuaKhoa.j.loi);
    const sai = await ad.f('PUT', '/api/qt/ai/khoa', { khoa: KHOA_SAI });
    rec('Khóa sai: báo "Khóa API Gemini không đúng", không lưu', sai.s === 400 && /không đúng/.test(sai.j.loi) && !(await ad.f('GET', '/api/qt/ai/trang-thai')).j.co_khoa, sai.j.loi);
    rec('Khóa sai dạng bị chặn ngay', (await ad.f('PUT', '/api/qt/ai/khoa', { khoa: 'abc def' })).s === 400);
    const dung = await ad.f('PUT', '/api/qt/ai/khoa', { khoa: KHOA });
    rec('Khóa đúng: lưu, tự chọn mô hình Flash chính thức mới nhất', dung.s === 200 && dung.j.mo_hinh === 'gemini-3.6-flash', JSON.stringify(dung.j));
    rec('Danh sách mô hình bỏ loại ảnh, nhúng', !dung.j.mo_hinh_ds.some(m => /image|embedding/.test(m)), dung.j.mo_hinh_ds.join(','));
    t = await ad.f('GET', '/api/qt/ai/trang-thai');
    rec('Khóa không bao giờ gửi về trình duyệt (chỉ đuôi 4 ký tự)', t.j.co_khoa && t.j.khoa_duoi === KHOA.slice(-4) && !t.t.includes(KHOA) && !(await ad.f('GET', '/api/qt/cai-dat')).t.includes(KHOA));
    const tepKhoa = path.join(dir, 'khoa-gemini.txt'), quyen = (fs.statSync(tepKhoa).mode & 0o777).toString(8);
    rec('Tệp khóa trên máy chủ chỉ chủ máy đọc được (quyền 600)', quyen === '600', quyen);
    rec('Không chọn được mô hình ngoài danh sách', (await ad.f('PUT', '/api/qt/ai/mo-hinh', { mo_hinh: 'mo-hinh-la' })).s === 400);

    /* ---- tải PDF ---- */
    const khongPdf = await ad.f('POST', '/api/qt/ai/tai-lieu', { ten: 'anh.pdf', kich_thuoc: 200 });
    rec('Tệp không phải PDF bị từ chối', (await ad.f('POST', `/api/qt/ai/tai-lieu/${khongPdf.j.id}/phan?tu=0`, Buffer.alloc(200, 65))).s === 415);
    rec('Tệp quá 50 MB bị từ chối', (await ad.f('POST', '/api/qt/ai/tai-lieu', { ten: 'to.pdf', kich_thuoc: 60 * 1048576 })).s === 413);
    const pdf = Buffer.concat([Buffer.from('%PDF-1.4\n'), Buffer.alloc(5 * 1048576, 32), Buffer.from('\n%%EOF')]);
    const bd = await ad.f('POST', '/api/qt/ai/tai-lieu', { ten: '08-202~1(1).PDF', kich_thuoc: pdf.length });
    const p1 = await ad.f('POST', `/api/qt/ai/tai-lieu/${bd.j.id}/phan?tu=0`, pdf.subarray(0, bd.j.phan));
    const lech = await ad.f('POST', `/api/qt/ai/tai-lieu/${bd.j.id}/phan?tu=0`, pdf.subarray(0, 100));
    rec('Tải lại sai vị trí: máy chủ báo vị trí đã nhận để tải tiếp', lech.s === 409 && lech.j.da_nhan === bd.j.phan);
    const p2 = await ad.f('POST', `/api/qt/ai/tai-lieu/${bd.j.id}/phan?tu=${p1.j.da_nhan}`, pdf.subarray(p1.j.da_nhan));
    rec('Tải PDF 5 MB lên theo từng phần', p2.s === 200 && p2.j.xong === true);
    const TL = bd.j.id;
    rec('Tệp PDF lưu trên máy chủ đúng kích thước', fs.statSync(path.join(dir, 'tai-lieu-pdf', fs.readdirSync(path.join(dir, 'tai-lieu-pdf'))[0])).size === pdf.length);

    /* ---- kiểm tra đầu vào ---- */
    rec('Không soạn đè bài có học liệu sẵn', (await ad.f('POST', '/api/qt/ai/soan', { tai_lieu_id: TL, ma_bai: 'TNXH-K3-B01', trang_tu: 11, trang_den: 15 })).s === 400);
    rec('Số trang sai bị chặn', (await ad.f('POST', '/api/qt/ai/soan', { tai_lieu_id: TL, ma_bai: SLOT, trang_tu: 54, trang_den: 51 })).s === 400);
    rec('Quá 31 trang một lần bị chặn', (await ad.f('POST', '/api/qt/ai/soan', { tai_lieu_id: TL, ma_bai: SLOT, trang_tu: 1, trang_den: 100 })).s === 400);

    /* ---- hết lượt ---- */
    G.che_do = 'ngay';
    let v = await doi(ad, (await ad.f('POST', '/api/qt/ai/soan', { tai_lieu_id: TL, ma_bai: SLOT, trang_tu: 51, trang_den: 54 })).j.viec_id);
    rec('Hết lượt trong ngày: báo rõ và giờ làm mới (giờ Việt Nam)', v.trang_thai === 'loi' && v.het_luot === 1 && /hết lượt miễn phí hôm nay/.test(v.loi) && /lúc \d\d:00 ngày/.test(v.loi), v.loi);
    rec('Hết lượt thì không tạo bản nháp nào', (await ad.f('GET', '/api/soan')).j.bai_soan.length === 0);
    G.che_do = 'phut';
    v = await doi(ad, (await ad.f('POST', '/api/qt/ai/soan', { tai_lieu_id: TL, ma_bai: SLOT, trang_tu: 51, trang_den: 54 })).j.viec_id);
    rec('Giới hạn mỗi phút: báo đợi bao nhiêu giây', v.het_luot === 1 && /đợi khoảng 31 giây/.test(v.loi), v.loi);
    G.che_do = 'ban';
    v = await doi(ad, (await ad.f('POST', '/api/qt/ai/soan', { tai_lieu_id: TL, ma_bai: SLOT, trang_tu: 51, trang_den: 54 })).j.viec_id);
    rec('Gemini bận: báo thử lại sau', /bận/.test(v.loi), v.loi);
    G.che_do = 'khong-thay';
    v = await doi(ad, (await ad.f('POST', '/api/qt/ai/soan', { tai_lieu_id: TL, ma_bai: SLOT, trang_tu: 51, trang_den: 54 })).j.viec_id);
    rec('Trang chọn không có bài: báo kiểm tra lại số trang', /không tìm thấy bài/.test(v.loi) && /động vật/.test(v.loi), v.loi);
    rec('Tài liệu chỉ gửi lên Gemini 1 lần (dùng lại trong 48 giờ)', G.tai_len === 1 && G.pdf === '%PDF-', G.tai_len);

    /* ---- soạn thành công ---- */
    G.che_do = 'ok'; G.cho = 1500;
    const bat = await ad.f('POST', '/api/qt/ai/soan', { tai_lieu_id: TL, ma_bai: SLOT, trang_tu: 51, trang_den: 54, yeu_cau_them: 'Ví dụ gắn với cây hồi.' });
    rec('Đang soạn thì không cho soạn bài thứ hai cùng lúc', (await ad.f('POST', '/api/qt/ai/soan', { tai_lieu_id: TL, ma_bai: SLOT, trang_tu: 51, trang_den: 54 })).s === 409);
    v = await doi(ad, bat.j.viec_id); G.cho = 0;
    rec('Soạn xong: tạo bản nháp', v.trang_thai === 'xong' && v.bai_soan_id > 0, JSON.stringify(v));
    const yc = G.yeu_cau[G.yeu_cau.length - 1], lp = yc.body.contents[0].parts;
    rec('Gửi Gemini: tệp PDF + yêu cầu đúng bài, đúng trang, có bài mẫu, có yêu cầu thêm', /gemini-3\.6-flash:generateContent/.test(yc.url) && lp[0].file_data && /TNXH-K3-B11/.test(lp[1].text) && /trang 51–54/.test(lp[1].text) && /BÀI MẪU/.test(lp[1].text) && /cây hồi/.test(lp[1].text));
    rec('Yêu cầu Gemini trả đúng khuôn JSON (responseSchema)', yc.body.generationConfig.responseMimeType === 'application/json' && !!yc.body.generationConfig.responseSchema.properties.cau_hoi);
    rec('Yêu cầu gửi Gemini không có thông tin học viên', !/Học viên thử nghiệm|Giáo viên thử nghiệm|Quản trị viên/.test(JSON.stringify(yc.body)));
    rec('Khóa gửi bằng tiêu đề, không nằm trên đường link', !G.khoa_tren_link);
    const ID = v.bai_soan_id, nh = (await ad.f('GET', '/api/soan/' + ID)).j.bai;
    rec('Bản nháp: trạng thái Nháp, chưa đăng', nh.trang_thai === 'nhap');
    rec('Bản nháp giữ khuôn: bước nói/đọc/trò chơi, 8 câu tự kiểm tra có lời giải', nh.noi_dung.buoc.map(x => x.kieu).join(',') === 'noi,doc,tro,doc,noi,noi' && nh.noi_dung.buoc[2].cau_hoi.length === 2 && nh.noi_dung.cau_hoi.length === 8 && nh.noi_dung.cau_hoi.every(q => q.giai));
    rec('Thông tin cho GV ghi rõ "soạn tự động", tài liệu, trang', /^SOẠN TỰ ĐỘNG bằng AI \(Gemini, gemini-3\.6-flash\) từ "08-202~1\(1\)\.PDF" tr\.51–54/.test(nh.noi_dung.ghi_chu) && nh.noi_dung.nguon.trang === '51–54', nh.noi_dung.ghi_chu.slice(0, 120));
    rec('Học viên chưa thấy bài AI soạn khi chưa đăng', !/TNXH-K3-B11/.test((await hv.f('GET', '/api/bai-dang.js')).t));

    /* ---- gói lời đọc ---- */
    const csv = await ad.f('GET', `/api/qt/ai/loi-doc/${ID}.csv`), dongCsv = csv.t.replace(/^\uFEFF/, '').trim().split('\r\n');
    rec('Gói lời đọc: CSV cùng cột với các gói thu âm trước, đánh số Đ tiếp theo (Đ1850…)', /^Đoạn;Tên tệp;Thư mục;Lời đọc gốc;Văn bản dán AI;Nhóm;Lô;Mã bài dùng$/.test(dongCsv[0]) && /^Đ1850;sb-\d+-b1\.mp3;assets\/audio\/soan\//.test(dongCsv[1]), dongCsv.slice(0, 2).join(' | '));
    rec('Gói lời đọc có câu hỏi trò chơi và lời giải', /-b3-q1\.mp3;.*Bộ phận nào ở dưới đất/.test(csv.t) && /-q8-g\.mp3/.test(csv.t));
    const csv2 = await ad.f('GET', `/api/qt/ai/loi-doc/${ID}.csv`);
    rec('Tải lại gói lời đọc giữ nguyên số Đ', csv2.t === csv.t);

    /* ---- giao diện Admin ---- */
    const pa = await trang('admin', 1100);
    await pa.click('[data-tab="soan-ai"]'); await pa.waitForSelector('#aiMa');
    rec('Mục "Tự soạn từ PDF" hiện khóa (chỉ đuôi), tài liệu, lịch sử', /…/.test(await pa.textContent('[data-ai="khoa"]')) && /08-202/.test(await pa.textContent('[data-ai="tai-lieu"]')) && /Hết lượt/.test(await pa.textContent('[data-ai="lich-su"]')));
    rec('Trang không chứa khóa', !(await pa.content()).includes(KHOA));
    await pa.fill('#aiTim', 'TNXH-K3-B12'); await pa.selectOption('#aiMa', 'TNXH-K3-B12');
    const tu = await pa.inputValue('#aiTu'), den = await pa.inputValue('#aiDen'), tlChon = await pa.inputValue('#aiTL');
    rec('Chọn bài thì tự điền trang theo mục lục và tự chọn đúng tài liệu', +tu > 51 && +den >= +tu && tlChon === String(TL), `${tu}–${den}, tài liệu ${tlChon}`);
    rec('Bài có học liệu sẵn không có trong danh sách chọn', !(await pa.$('#aiMa option[value="TNXH-K3-B01"]')));
    await pa.screenshot({ path: path.join(SHOT, 'ai-1-man-hinh.png'), fullPage: true });
    G.cho = 1200;
    await pa.click('[data-ais="soan"]'); await pa.waitForTimeout(500);
    rec('Đang soạn: hiện tiến độ', /Gemini đang soạn|Đang/.test(await pa.textContent('#aiTD')));
    await pa.waitForSelector('[data-ais="mo"]', { timeout: 15000 }); G.cho = 0;
    await pa.screenshot({ path: path.join(SHOT, 'ai-2-xong.png'), fullPage: true });
    await pa.click('#aiTD [data-ais="mo"]'); await pa.waitForSelector('.sb-form:not([hidden]) #sbMa');
    rec('Bấm "Mở bản nháp" mở thẳng biểu mẫu sửa, có cảnh báo AI soạn', /AI soạn tự động/.test(await pa.textContent('.sb-form')) && await pa.inputValue('#sbMa') === 'TNXH-K3-B12');
    rec('Biểu mẫu có kiểu bước và câu hỏi trò chơi', await pa.inputValue('#sbk-2') === 'tro' && !!(await pa.$('.sb-buoc[data-i="2"] .sb-cau')));
    await pa.screenshot({ path: path.join(SHOT, 'ai-3-sua-nhap.png'), fullPage: true });
    await pa.fill('#sbq-b2-0', 'Bộ phận nào của cây ở dưới đất?');
    await pa.selectOption('#sbk-1', 'noi'); await pa.waitForTimeout(150);
    rec('Đổi kiểu bước giữ nguyên nội dung đã sửa', await pa.inputValue('#sbq-b2-0') === 'Bộ phận nào của cây ở dưới đất?' && /Cây thường có rễ/.test(await pa.inputValue('#sbd-1')));
    await pa.selectOption('#sbk-1', 'doc'); await pa.waitForTimeout(150);
    await pa.click('[data-sbf="xem"]'); await pa.waitForTimeout(200);
    const xem = await pa.textContent('.sb-xem');
    rec('Xem trước có lời dẫn, trò chơi, lời giải, thông tin cho GV', /Cô giáo:/.test(xem) && /Trò chơi/.test(xem) && /Lời giải:/.test(xem) && /Thông tin cho giáo viên/.test(xem));
    await pa.click('[data-sbx="ve"]');
    await pa.click('[data-sbf="luu-dang"]'); await pa.waitForTimeout(800);
    const ds = (await ad.f('GET', '/api/soan?trang_thai=da-dang')).j.bai_soan, dang = ds.find(x => x.ma_bai === 'TNXH-K3-B12');
    rec('Admin sửa rồi đăng bài AI soạn', !!dang && dang.noi_dung.buoc[2].cau_hoi[0].cau === 'Bộ phận nào của cây ở dưới đất?' && !!dang.noi_dung.nguon);

    /* ---- học viên học ---- */
    const ph = await trang('user');
    const B = await ph.evaluate(() => { const b = window.BLS_V6.BAI['TNXH-K3-B12']; return b && { k: b.buoc.map(s => s.k), n: b.cau_hoi.length, g: !!b.cau_hoi[0].a_dap }; });
    rec('Học viên nhận bài: đúng kiểu bước (thảo luận, đọc, trò chơi, tự kiểm tra)', B && B.k.join(',') === 'vdtoan,soan,tro,soan,vdtoan,vdtoan,kiemtra' && B.n === 8 && B.g, JSON.stringify(B));
    await ph.evaluate(ma => { const x = document.createElement('button'); x.dataset.find6 = ma; document.body.append(x); x.click(); x.remove(); }, 'TNXH-K3-B12');
    await ph.waitForTimeout(400); await ph.click('[data-v6s="hoc"]'); await ph.waitForTimeout(400);
    await ph.click('#next'); await ph.waitForTimeout(300); await ph.click('#next'); await ph.waitForTimeout(400);
    rec('Bước trò chơi chạy được, có câu hỏi', /Lượt 1\/2/.test(await ph.textContent('#lesson')) && /Bộ phận nào của cây ở dưới đất/.test(await ph.textContent('#lesson')));
    await ph.screenshot({ path: path.join(SHOT, 'ai-4-hoc-vien-tro-choi.png'), fullPage: true });
    const tran = await ph.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    rec('Màn hình học vừa điện thoại 390px', tran <= 0, tran + 'px');

    /* ---- xóa khóa ---- */
    await ad.f('DELETE', '/api/qt/ai/khoa');
    rec('Xóa khóa: xóa tệp khóa trên máy chủ', !fs.existsSync(tepKhoa) && !(await ad.f('GET', '/api/qt/ai/trang-thai')).j.co_khoa);
    const nk = (await ad.f('GET', '/api/qt/nhat-ky')).j.nhat_ky;
    rec('Nhật ký ghi: đặt khóa, tải tài liệu, soạn, hết lượt, tải gói lời đọc (không ghi khóa)', ['ai-dat-khoa', 'ai-tai-tai-lieu', 'ai-soan-bai', 'ai-soan-loi', 'ai-tai-goi-loi-doc'].every(h => nk.some(x => x.hanh_dong === h)) && !JSON.stringify(nk).includes(KHOA));
    rec('Không có lỗi JavaScript trên các trang', !errs.length, errs.join(' | '));
  } catch (e) { rec('Chạy hết kịch bản', false, e.stack); }
  await b.close(); sv.kill(); gsv.close();
  const dat = R.filter(x => x[1]).length;
  console.log(`\nTỔNG: ${dat}/${R.length} mục đạt`); process.exit(dat === R.length ? 0 : 1);
})();
