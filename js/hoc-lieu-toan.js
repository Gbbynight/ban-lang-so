/* BẢN LÀNG SỐ V8 – HỌC LIỆU 10 BÀI ĐẦU TOÁN (TOÁN KỲ 1, BÀI 1–10)
   Bám "Tài liệu hướng dẫn GV môn Toán – Kỳ 1" (Bộ GDĐT, 144 trang), tr.39–69: yêu cầu cần đạt, khởi động,
   hình thành kiến thức, luyện tập, vận dụng của từng bài. Chưa có tài liệu học viên (TLH) nên số lượng đồ vật
   trong tranh của TLH là số minh họa; hình vẽ bằng máy. Trạng thái: dùng thử – chờ GV duyệt.
   Nạp SAU js/hoc-lieu-v6.js, TRƯỚC js/bai-hoc-v6.js và js/app.js: gộp bài, âm thanh vào window.BLS_V6.
   Âm thanh chưa có tệp ghi âm thì đọc tạm bằng giọng máy (nhóm A). */
(function () {
  'use strict';
  const V6 = window.BLS_V6;
  if (!V6) return;

  /* ---------- đọc số, phép tính bằng chữ ---------- */
  const SO = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười'];
  const chu = n => n <= 10 ? SO[n] : n < 20 ? 'mười ' + (n === 15 ? 'lăm' : SO[n - 10]) : 'hai mươi';
  const Hoa = t => t.charAt(0).toUpperCase() + t.slice(1);
  const AUDIO = {}, LOAI = {};
  const am = (id, thu_muc, loi, dung_o) => { if (!AUDIO[id] && !V6.AUDIO[id]) { AUDIO[id] = [thu_muc, loi, dung_o, 'A']; LOAI[id] = 'A' } return id };
  const soAm = n => n <= 9 ? 'so-' + n : am('so-' + n, 'chu', chu(n), 'Toán – đọc số ' + n);
  for (let n = 10; n <= 20; n++) soAm(n);
  const tinh = (a, op, b) => op === '+' ? a + b : a - b;
  const pt = (a, op, b) => am(`pt-${a}-${op === '+' ? 'c' : 't'}-${b}`, 'toan', `${Hoa(chu(a))} ${op === '+' ? 'cộng' : 'trừ'} ${chu(b)} bằng ${chu(tinh(a, op, b))}.`, 'Toán – đọc phép tính');
  const pt2 = (a, o1, b, o2, c) => { const r = tinh(tinh(a, o1, b), o2, c), d = o => o === '+' ? 'cộng' : 'trừ';
    return am(`pt-${a}-${o1 === '+' ? 'c' : 't'}-${b}-${o2 === '+' ? 'c' : 't'}-${c}`, 'toan', `${Hoa(chu(a))} ${d(o1)} ${chu(b)} ${d(o2)} ${chu(c)} bằng ${chu(r)}.`, 'Toán Bài 8 – phép tính có hai dấu') };
  const ss = (a, b) => am(`ss-${a}-${b}`, 'toan', `${Hoa(chu(a))} ${a > b ? 'lớn hơn' : a < b ? 'bé hơn' : 'bằng'} ${chu(b)}.`, 'Toán – đọc so sánh');
  const hd = (id, loi, dung_o) => am(id, 'huong-dan', loi, dung_o);

  /* đồ vật vẽ bằng máy (js/bai-hoc-v6.js vẽ hình); tên dùng trong câu */
  const VAT = { cham: 'chấm tròn', tao: 'quả táo', cam: 'quả cam', hoa: 'bông hoa', que: 'que tính', ngo: 'hạt ngô', coc: 'cái ca', thia: 'cái thìa', bat: 'cái bát', dia: 'cái đĩa',
    nguoi: 'người', ga: 'con gà', vit: 'con vịt', de: 'con dê', tho: 'con thỏ', nhim: 'con nhím', bo: 'con bò', meo: 'con mèo', buom: 'con bướm', ong: 'con ong',
    buoi: 'quả bưởi', cay: 'cây xanh', bap: 'cây bắp cải', suhao: 'cây su hào', dua: 'miếng dưa hấu', ca: 'con cá', bi: 'viên bi', la: 'chiếc lá' };
  const HINH = { vuong: 'hình vuông', tron: 'hình tròn', 'tam-giac': 'hình tam giác', 'chu-nhat': 'hình chữ nhật' };
  Object.entries(HINH).forEach(([k, t]) => am('hinh-' + k, 'toan', Hoa(t) + '.', 'Toán Bài 9 – tên hình'));

  /* ---------- câu hỏi: dùng cho trò chơi trong bài và cho luyện tập, tự kiểm tra ---------- */
  const ops = (d, ...khac) => [...new Set([String(d), ...khac.map(String)])];
  const qDem = (n, vat, o, cau) => ({ kieu: 'dem', cau: cau || `Có mấy ${VAT[vat]}? Đếm rồi chọn số đúng.`, n, vat, opts: ops(n, ...o), dap: String(n), a_dap: soAm(n) });
  const qThieu = (day, o) => { const k = day.indexOf(null), L = day.length;
    const d = k > 0 && k < L - 1 ? (day[k - 1] + day[k + 1]) / 2 : k === 0 ? 2 * day[1] - day[2] : 2 * day[L - 2] - day[L - 3];
    return { kieu: 'so-thieu', cau: 'Số nào còn thiếu trong ô trống?', day, opts: ops(d, ...o), dap: String(d), a_dap: soAm(d) } };
  const qSS = (a, b, vat) => ({ kieu: 'so-sanh', cau: 'Chọn dấu phù hợp: lớn hơn, bé hơn hay bằng?', a, b, nhom: !!vat, vat: vat || 'cham', opts: ['>', '<', '='], dap: a > b ? '>' : a < b ? '<' : '=', a_dap: ss(a, b) });
  const qBen = (a, b, vat, loai) => ({ kieu: 'chon-nhom', cau: `Bên nào ${loai === 'it' ? 'ít' : 'nhiều'} ${VAT[vat]} hơn?`, nhom: [a, b], ten: ['Bên trái', 'Bên phải'], vat, opts: ['Bên trái', 'Bên phải'], dap: (loai === 'it' ? a < b : a > b) ? 'Bên trái' : 'Bên phải', a_dap: ss(a, b) });
  const qChau = (so, loai) => { const m = loai === 'it' ? Math.min(...so) : Math.max(...so), ten = so.map((_, i) => 'Chậu ' + (i + 1));
    return { kieu: 'chon-nhom', cau: `Chậu hoa nào có ${loai === 'it' ? 'ít' : 'nhiều'} bông hoa nhất?`, nhom: so, ten, vat: 'hoa', opts: ten, dap: ten[so.indexOf(m)], a_dap: soAm(m) } };
  const qTinh = (a, op, b, o, vat) => { const r = tinh(a, op, b); return { kieu: 'tinh', cau: 'Tính, rồi chọn kết quả đúng.', a, op, b, nhom: !!vat, vat: vat || 'cham', opts: ops(r, ...o), dap: String(r), a_dap: pt(a, op, b) } };
  const qTinh2 = (a, o1, b, o2, c, o) => { const r = tinh(tinh(a, o1, b), o2, c); return { kieu: 'tinh2', cau: 'Tính từ trái sang phải, rồi chọn kết quả đúng.', a, o1, b, o2, c, opts: ops(r, ...o), dap: String(r), a_dap: pt2(a, o1, b, o2, c) } };
  const qO = (a, op, b, an, o) => { const r = tinh(a, op, b), d = an === 'a' ? a : b;
    return { kieu: 'so-o', cau: 'Số nào điền vào ô trống?', a, op, b, r, an, opts: ops(d, ...o), dap: String(d), a_dap: pt(a, op, b) } };
  const qTranh = (a, op, b, vat, sai, ke) => { const dung = `${a} ${op} ${b} = ${tinh(a, op, b)}`;
    return { kieu: 'tranh-phep', cau: ke || 'Nhìn tranh, chọn phép tính thích hợp.', a, op, b, vat, opts: ops(dung, ...sai), dap: dung, a_dap: pt(a, op, b) } };
  const qKQ = (r, dung, sai) => { const [a, op, b] = dung; const t = `${a} ${op} ${b}`;
    return { kieu: 'chon-phep', cau: `Phép tính nào có kết quả bằng ${r}?`, r, opts: ops(t, ...sai), dap: t, a_dap: pt(a, op, b) } };
  const qLon = (so, loai) => { const d = loai === 'lon' ? Math.max(...so) : Math.min(...so);
    return { kieu: 'lon-nhat', cau: loai === 'lon' ? 'Trong các số dưới đây, số nào lớn nhất?' : 'Trong các số dưới đây, số nào bé nhất?', so, loai, opts: so.map(String), dap: String(d), a_dap: soAm(d) } };
  const qNghe = (n, o) => ({ kieu: 'nghe-so', cau: 'Nghe cô đọc số, chọn số đúng.', am: soAm(n), opts: ops(n, ...o), dap: String(n), a_dap: null, hd: 'hd-cau-so' });
  const qHinhTen = (h, o, dap, cau) => ({ kieu: 'hinh-ten', cau: cau || 'Đây là hình gì?', hinh: h, opts: [HINH[dap || h], ...o.map(x => HINH[x])], dap: HINH[dap || h], a_dap: 'hinh-' + (dap || h) });
  const qChonHinh = (h, o) => ({ kieu: 'chon-hinh', cau: `Hình nào là ${HINH[h]}?`, ten: HINH[h], opts: [h, ...o], dap: h, a_dap: 'hinh-' + h });
  const qDemHinh = (h, canh, o) => { const n = canh.filter(x => x === h).length; return { kieu: 'dem-hinh', cau: `Có mấy ${HINH[h]}?`, hinh: h, canh, n, opts: ops(n, ...o), dap: String(n), a_dap: soAm(n) } };
  const qChuc = (n, vat, o) => ({ kieu: 'chuc', cau: `Có mấy ${VAT[vat]}? (1 túi là 1 chục, tức là 10)`, n, vat, opts: ops(n, ...o), dap: String(n), a_dap: soAm(n) });
  const HDCAU = {
    dem: hd('hd-t-cau-dem', 'Đếm xem có bao nhiêu, rồi chọn số đúng.', 'Toán – câu hỏi đếm'),
    'so-thieu': hd('hd-t-cau-thieu', 'Đếm theo thứ tự, tìm số còn thiếu trong ô trống.', 'Toán – câu hỏi số còn thiếu'),
    'so-sanh': hd('hd-t-cau-ss', 'Chọn dấu lớn hơn, dấu bé hơn hoặc dấu bằng.', 'Toán – câu hỏi so sánh'),
    'chon-nhom': hd('hd-t-cau-nhom', 'Đếm từng nhóm, rồi chọn theo câu hỏi.', 'Toán – câu hỏi chọn nhóm nhiều hơn, ít hơn'),
    tinh: hd('hd-t-cau-tinh', 'Tính, rồi chọn kết quả đúng.', 'Toán – câu hỏi tính'),
    tinh2: hd('hd-t-cau-tinh2', 'Tính từ trái sang phải: tính phép thứ nhất trước, rồi lấy kết quả tính tiếp.', 'Toán Bài 8 – câu hỏi hai dấu phép tính'),
    'so-o': hd('hd-t-cau-o', 'Tìm số thích hợp điền vào ô trống để được phép tính đúng.', 'Toán – câu hỏi số trong ô trống'),
    'tranh-phep': hd('hd-t-cau-tranh', 'Nhìn tranh, nói tình huống, rồi chọn phép tính thích hợp.', 'Toán – câu hỏi tranh và phép tính'),
    'chon-phep': hd('hd-t-cau-kq', 'Tính nhẩm từng phép tính, rồi chọn phép tính có kết quả như câu hỏi.', 'Toán Bài 5 – câu hỏi phép tính cùng kết quả'),
    'lon-nhat': hd('hd-t-cau-lon', 'Đọc các số, rồi chọn số lớn nhất hoặc số bé nhất theo câu hỏi.', 'Toán – câu hỏi lớn nhất, bé nhất'),
    'hinh-ten': hd('hd-t-cau-hinh', 'Nhìn hình, chọn tên hình đúng.', 'Toán – câu hỏi tên hình'),
    'chon-hinh': hd('hd-t-cau-chon-hinh', 'Nghe tên hình, chọn hình đúng.', 'Toán – câu hỏi chọn hình'),
    'dem-hinh': hd('hd-t-cau-dem-hinh', 'Đếm các hình theo câu hỏi, rồi chọn số đúng.', 'Toán – câu hỏi đếm hình'),
    chuc: hd('hd-t-cau-chuc', 'Một túi là một chục. Đếm chục rồi đếm tiếp phần lẻ.', 'Toán Bài 10 – câu hỏi chục và đơn vị')
  };
  const coHd = q => (q.hd = q.hd || HDCAU[q.kieu], q);

  /* ---------- các bước ---------- */
  const demso = (ten, items, hdId) => ({ k: 'demso', ten, hd: hdId, items: items.map(([n, vat]) => ({ n, vat, ten: VAT[vat], a: soAm(n) })) });
  const vietso = (ten, items, hdId) => ({ k: 'vietso', ten, hd: hdId || hd('hd-t-viet-so', 'Tập viết số. Dùng ngón tay tô theo số mờ. Viết xong, bấm Tiếp tục.', 'Toán – bước tập viết số'), items: items.map(String) });
  const tro = (ten, hdId, vong) => ({ k: 'tro', ten, hd: hdId, vong: vong.map(coHd) });
  const ghi = (ten, hdId, dong, minh, pts) => ({ k: 'ghichu', ten, hd: hdId, dong, minh: minh || [], pt: (pts || []).map(([a, o, b]) => ({ t: `${a} ${o === '-' ? '−' : '+'} ${b} = ${tinh(a, o, b)}`, am: pt(a, o, b) })) });
  const phep = (ten, hdId, ma, items) => ({ k: 'phep', ten, hd: hdId, items: items.map(([a, op, b, vat, ke], i) => ({ a, op, b, vat, ke, ake: am(`tk-${ma}-${i + 1}`, 'toan', ke, `Toán ${ma} – tình huống ${i + 1}`), apt: pt(a, op, b) })) });
  const bang = (ten, hdId, op, nhom) => ({ k: 'bang', ten, hd: hdId, op, nhom: nhom.map(g => g.map(([a, b]) => ({ a, b, r: tinh(a, op, b), am: pt(a, op, b) }))) });
  const vd = (ten, ma, y) => ({ k: 'vdtoan', ten, hd: 'hd-t-van-dung', y: y.map((t, i) => ({ t, a: am(`vd-${ma}-${i + 1}`, 'toan', t, `Toán ${ma} – vận dụng ${i + 1}`) })) });
  hd('hd-t-van-dung', 'Vận dụng. Thảo luận với bạn hoặc người trong nhà, nói to câu trả lời. Bước này không chấm điểm.', 'Toán – bước vận dụng');
  const KT = { k: 'kiemtra', ten: 'Luyện tập và tự kiểm tra' };
  const bai = (so, ten, gv, hv, phut, yccd, buoc, cau_hoi, ghi_chu) => ({ ma: 'TOAN-K1-B' + String(so).padStart(2, '0'), so, ten, mon: 'toan', loai: 'toan', gv, hv, phut, muc_tieu: { toan: yccd },
    buoc: [...buoc, KT], cau_hoi: cau_hoi.map(coHd), ghi_chu: ['Bám HD GV Toán kỳ 1 tr.' + gv + '. Chưa có tài liệu học viên: số đồ vật trong tranh là số minh họa, hình vẽ bằng máy – GV duyệt.', ...(ghi_chu || [])] });
  const HV = '(theo mục lục, chưa có TLH)';

  const BAI = [
    /* ---------- Bài 1. CÁC SỐ TỪ 1 ĐẾN 9 (HD GV tr.39–41) ---------- */
    bai(1, 'CÁC SỐ TỪ 1 ĐẾN 9', '39–41', '7 ' + HV, 15,
      ['Đếm, đọc, viết được các số từ 1 đến 9 (GV tr.39).', 'Thông qua các số, nhận biết được số lượng, hình thành biểu tượng về các số từ 1 đến 9 (GV tr.39).'],
      [demso('Khởi động: đếm con vật, cây trong tranh', [[6, 'de'], [3, 'vit'], [2, 'cay']], hd('hd-t-b01-kd', 'Trong tranh có mấy con dê, mấy con vịt, mấy cây xanh? Chỉ vào từng con và đếm: một, hai, ba… Bấm vào từng hình để đếm cùng cô.', 'Toán Bài 1 – khởi động')),
       demso('Số và số chấm tròn: 1, 2, 3, 4, 5', [[1, 'cham'], [2, 'cham'], [3, 'cham'], [4, 'cham'], [5, 'cham']], hd('hd-t-b01-ht', 'Mỗi số ứng với một số chấm tròn. Đếm số chấm, đọc số. Rồi che số, nhìn chấm tròn và đọc lại.', 'Toán Bài 1 – hình thành kiến thức')),
       demso('Số và số chấm tròn: 6, 7, 8, 9', [[6, 'cham'], [7, 'cham'], [8, 'cham'], [9, 'cham']], 'hd-t-b01-ht'),
       tro('Bài 1. Đếm số quả trong từng túi', hd('hd-t-b01-l1', 'Đếm số quả trong từng túi, rồi đọc số tương ứng.', 'Toán Bài 1 – luyện tập bài 1'), [qDem(4, 'cam', [3, 5], 'Túi này có mấy quả cam?'), qDem(7, 'tao', [6, 8], 'Túi này có mấy quả táo?'), qDem(9, 'cam', [8, 6], 'Túi này có mấy quả cam?'), qDem(5, 'buoi', [4, 6], 'Túi này có mấy quả bưởi?')]),
       tro('Bài 2. Đọc các số còn thiếu trong ô trống', hd('hd-t-b01-l2', 'Đếm từ 1 đến 9, rồi đếm ngược lại từ 9 về 1. Chỉ tay vào từng số để tìm số còn thiếu.', 'Toán Bài 1 – luyện tập bài 2'),
         [qThieu([1, 2, null, 4, 5], [6, 2]), qThieu([5, 6, 7, null, 9], [6, 3]), qThieu([9, 8, null, 6, 5], [5, 4]), qThieu([4, 3, 2, null], [0, 3])]),
       vietso('Bài 3. Tập viết số', [1, 2, 3, 4, 5, 6, 7, 8, 9]),
       tro('Bài 4. Số?', hd('hd-t-b01-l4', 'Đếm rồi nói: có sáu con bướm, có năm con ong…', 'Toán Bài 1 – luyện tập bài 4'), [qDem(6, 'buom', [5, 7]), qDem(5, 'ong', [4, 6]), qDem(8, 'ga', [7, 9]), qDem(3, 'ca', [2, 4])]),
       vd('Bài 5. Vận dụng', 'b01', ['Đếm số người trong nhà em.', 'Đếm số miếng dưa hấu, số bông hoa, số cốc nước trên bàn.', 'Nói to: có mấy người, mấy miếng dưa, mấy bông hoa, mấy cốc nước.'])],
      [qDem(4, 'tao', [3, 5]), qDem(8, 'hoa', [7, 9]), qDem(2, 'nguoi', [3, 1]), qNghe(5, [3, 8]), qNghe(7, [1, 4]), qThieu([2, 3, null, 5], [6, 1]), qThieu([9, 8, 7, null], [5, 4]), qDem(9, 'cham', [8, 6])],
      ['Số 1–9 dùng lại tệp đọc số của Bài 1 Tiếng Việt (chu/so-1 … so-9).']),

    /* ---------- Bài 2. SỐ 0 VÀ SỐ 10 (HD GV tr.42–44) ---------- */
    bai(2, 'CÁC SỐ 0 VÀ SỐ 10', '42–44', '12 ' + HV, 15,
      ['Biết đọc, viết và bước đầu hiểu được ý nghĩa của số 0, số 10 (GV tr.42).', 'Biết cách đếm các nhóm có đến 10 đồ vật; hình thành biểu tượng số 10 (GV tr.42).', 'Nhận biết vị trí số 0, 10 trong các số từ 0 đến 10 (GV tr.42).'],
      [ghi('Khởi động: hai cái đĩa', hd('hd-t-b02-kd', 'Trên đĩa bên trái có năm quả, ta viết số năm. Trên đĩa bên phải không có quả nào, ta viết số không và đọc là không.', 'Toán Bài 2 – khởi động'),
         ['Đĩa bên trái có 5 quả: viết số 5, đọc là "năm".', 'Đĩa bên phải không có quả nào: viết số 0, đọc là "không".'], [[5, 'tao'], [0, 'tao']]),
       demso('Số quả táo trên mỗi khay', [[3, 'tao'], [2, 'tao'], [1, 'tao'], [0, 'tao']], hd('hd-t-b02-ht', 'Đếm số quả táo trên từng khay. Khay cuối cùng không có quả táo nào: ta viết số không.', 'Toán Bài 2 – hình thành số 0')),
       demso('Số 10', [[10, 'cham'], [10, 'ngo']], hd('hd-t-b02-ht10', 'Đếm mười chấm tròn: có mười chấm, ta viết số mười. Số mười gồm hai chữ số: chữ số một đứng trước, chữ số không đứng sau. Hai bàn tay em có mười ngón tay.', 'Toán Bài 2 – hình thành số 10')),
       tro('Bài 1. Mỗi chậu cây có mấy bông hoa?', hd('hd-t-b02-l1', 'Đếm số bông hoa trên mỗi chậu, rồi chọn số.', 'Toán Bài 2 – luyện tập bài 1'), [qDem(3, 'hoa', [2, 4], 'Chậu cây này có mấy bông hoa?'), qDem(0, 'hoa', [1, 10], 'Chậu cây này có mấy bông hoa?'), qDem(10, 'hoa', [9, 8], 'Chậu cây này có mấy bông hoa?')]),
       tro('Bài 2. Chọn số tương ứng với tranh', 'hd-t-cau-dem', [qDem(0, 'ca', [1, 10]), qDem(10, 'bi', [9, 1]), qDem(9, 'la', [10, 8]), qDem(1, 'cam', [0, 10])]),
       vietso('Bài 3. Viết số 0 và số 10', [0, 10]),
       tro('Thứ tự các số từ 0 đến 10', 'hd-t-cau-thieu', [qThieu([0, 1, null, 3], [4, 10]), qThieu([7, 8, 9, null], [0, 6]), qThieu([null, 1, 2, 3], [4, 10]), qThieu([10, 9, null, 7], [6, 5])]),
       vd('Bài 4, 5. Vận dụng', 'b02', ['Đếm số cánh hoa trên một bông hoa ở nhà em.', 'Đếm số bàn, số ghế trong lớp hoặc trong nhà.', 'Kể tên những người trong gia đình em, rồi đếm xem có mấy người.'])],
      [qDem(0, 'tao', [1, 10]), qDem(10, 'cham', [9, 7]), qNghe(0, [6, 9]), qThieu([8, 9, null], [7, 0]), qThieu([null, 1, 2], [3, 10]), qLon([10, 0, 7], 'lon'), qLon([4, 0, 6], 'be'), qDem(9, 'hoa', [10, 8])],
      ['Số 10 có hai chữ số: 1 đứng trước, 0 đứng sau (GV tr.43).']),

    /* ---------- Bài 3. SO SÁNH CÁC SỐ TRONG PHẠM VI 10 (HD GV tr.45–47) ---------- */
    bai(3, 'SO SÁNH CÁC SỐ TRONG PHẠM VI 10', '45–47', '15 ' + HV, 20,
      ['Nhận biết được cách so sánh, xếp thứ tự các số trong phạm vi 10 (GV tr.45).', 'Bước đầu biết so sánh số lượng trong phạm vi 10; đọc được các dấu <, >, = (GV tr.45).', 'Bước đầu biết dùng các từ "lớn hơn", "bé hơn", "bằng nhau" và các dấu >, <, = khi so sánh các số (GV tr.45).'],
      [{ k: 'nhieuit', ten: 'Khởi động: nhiều hơn, ít hơn, bằng nhau', hd: hd('hd-t-b03-kd', 'Trong tranh có sáu người. Ghép mỗi người với một cái ca: số cái ca nhiều hơn số người. Số cái thìa ít hơn số người. Số cái đĩa bằng số cái bát.', 'Toán Bài 3 – khởi động'),
         items: [[7, 'coc', 6, 'nguoi'], [5, 'thia', 6, 'nguoi'], [6, 'dia', 6, 'bat']] },
       { k: 'dauss', ten: 'Dấu lớn hơn, bé hơn, bằng', hd: hd('hd-t-b03-ht', 'Bảy cái ca nhiều hơn sáu cái bát, ta viết bảy lớn hơn sáu. Năm bé hơn sáu. Sáu cái đĩa bằng sáu cái bát, ta viết sáu bằng sáu.', 'Toán Bài 3 – hình thành kiến thức'),
         items: [[7, 6, 'coc', 'bat'], [5, 6, 'thia', 'nguoi'], [6, 6, 'dia', 'bat']].map(([a, b, va, vb]) => ({ a, b, va, vb, am: ss(a, b) })),
         dau: [['>', hd('dau-lon-hon', 'Dấu lớn hơn.', 'Toán Bài 3 – tên dấu'), 'lớn hơn'], ['<', hd('dau-be-hon', 'Dấu bé hơn.', 'Toán Bài 3 – tên dấu'), 'bé hơn'], ['=', hd('dau-bang', 'Dấu bằng.', 'Toán Bài 3 – tên dấu'), 'bằng']] },
       tro('Bài 2, 3. Chọn bên nhiều hơn, bên ít hơn', hd('hd-t-b03-l2', 'Đếm số đồ vật mỗi bên trước, rồi chọn bên nhiều hơn hoặc bên ít hơn.', 'Toán Bài 3 – luyện tập bài 2, 3'),
         [qBen(5, 3, 'tao'), qBen(4, 7, 'ga'), qBen(6, 2, 'hoa', 'it'), qBen(3, 8, 'bi', 'it')]),
       tro('Bài 4–7. Chọn dấu phù hợp', 'hd-t-cau-ss', [qSS(3, 5, 'cham'), qSS(6, 2, 'cam'), qSS(4, 4, 'coc'), qSS(7, 9), qSS(8, 1), qSS(0, 3), qSS(10, 6), qSS(5, 5)]),
       vietso('Bài 8. Viết dấu', ['>', '<', '='], hd('hd-t-viet-dau', 'Tập viết dấu lớn hơn, dấu bé hơn và dấu bằng.', 'Toán Bài 3 – tập viết dấu')),
       tro('Bài 9. Số nào lớn nhất, số nào bé nhất?', hd('hd-t-b03-l9', 'Nhớ thứ tự các số: không, một, hai… đến mười. Trong ba số, số nào lớn nhất, số nào bé nhất?', 'Toán Bài 3 – vận dụng bài 9'),
         [qLon([4, 9, 6], 'lon'), qLon([7, 2, 5], 'be'), qLon([10, 8, 3], 'lon'), qLon([6, 0, 1], 'be')]),
       tro('Bài 10. Chậu hoa nào có nhiều bông hoa nhất?', hd('hd-t-b03-l10', 'Đếm số bông hoa ở từng chậu, ghi số, rồi so sánh.', 'Toán Bài 3 – vận dụng bài 10'), [qChau([4, 7, 5], 'nhieu'), qChau([6, 3, 8], 'it')])],
      [qSS(2, 6, 'ca'), qSS(9, 4), qSS(3, 3), qSS(1, 8), qBen(7, 4, 'cam'), qBen(5, 9, 'la', 'it'), qLon([5, 1, 9], 'lon'), qChau([3, 9, 6], 'nhieu')],
      ['Dùng đúng cách nói của tài liệu: "lớn hơn", "bé hơn", "bằng nhau".']),

    /* ---------- Bài 4. PHÉP CỘNG TRONG PHẠM VI 10 (HD GV tr.48–50) ---------- */
    bai(4, 'PHÉP CỘNG TRONG PHẠM VI 10', '48–50', '21 ' + HV, 20,
      ['Nhận biết được ý nghĩa của phép cộng (GV tr.48).', 'Thực hiện được phép cộng trong phạm vi 10 (GV tr.48).', 'Vận dụng phép cộng vào một số tình huống gắn với thực tế (GV tr.48).'],
      [phep('Khởi động và hình thành kiến thức: gộp lại', hd('hd-t-b04-ht', 'Gộp hai nhóm lại rồi đếm tất cả. Ba que tính và hai que tính là năm que tính. Ta viết ba cộng hai bằng năm.', 'Toán Bài 4 – hình thành kiến thức'), 'b04',
        [[4, '+', 3, 'ngo', 'Có 4 hạt ngô và 3 hạt ngô. Gộp lại thì được tất cả mấy hạt ngô?'], [3, '+', 2, 'que', 'Tay phải có 3 que tính, tay trái có 2 que tính. Gộp hai tay lại, có tất cả mấy que tính?']]),
       ghi('Dấu cộng, cách viết và cách đọc', hd('hd-t-dau-cong', 'Đây là dấu cộng. Ba và hai là năm, ta viết: ba, dấu cộng, hai, dấu bằng, năm. Đọc là: ba cộng hai bằng năm.', 'Toán Bài 4 – dấu cộng'),
         ['Dấu cộng: +   ·   Dấu bằng: =', '3 và 2 là 5, ta viết 3 + 2 = 5.', 'Đọc là: "ba cộng hai bằng năm".'], [], [[3, '+', 2]]),
       tro('Bài 1–4. Tính', hd('hd-t-b04-l1', 'Đếm tất cả các chấm tròn, đồ vật, rồi chọn kết quả. Hai chấm tròn và một chấm tròn là ba chấm tròn.', 'Toán Bài 4 – luyện tập bài 1 đến 4'),
         [qTinh(2, '+', 1, [2, 4], 'cham'), qTinh(3, '+', 4, [6, 8], 'cham'), qTinh(4, '+', 2, [5, 7], 'tao'), qTinh(1, '+', 5, [5, 7], 'que'), qTinh(6, '+', 3, [8, 10]), qTinh(5, '+', 5, [9, 0])]),
       tro('Bài 5. Quan sát tranh, lập phép tính', hd('hd-t-b04-l5', 'Nhìn tranh, nói tình huống, rồi chọn phép tính thích hợp. Có hai con nhím và một con nhím. Có tất cả mấy con nhím?', 'Toán Bài 4 – vận dụng bài 5'),
         [qTranh(2, '+', 1, 'nhim', ['2 + 2 = 4', '3 + 1 = 4'], 'Có 2 con nhím và 1 con nhím. Có tất cả mấy con nhím?'), qTranh(5, '+', 2, 'ga', ['5 + 1 = 6', '4 + 2 = 6'], 'Có 5 con gà con, thêm 2 con gà con. Có tất cả mấy con gà con?')]),
       tro('Bài 6. Lập phép tính thích hợp theo tranh', HDCAU['tranh-phep'], [qTranh(4, '+', 3, 'tho', ['4 + 2 = 6', '3 + 3 = 6'], 'Có 4 con thỏ đang ăn cỏ, 3 con thỏ đến cùng ăn. Tất cả có mấy con thỏ?'), qTranh(6, '+', 2, 'vit', ['6 + 1 = 7', '5 + 2 = 7'])]),
       vd('Bài 7. Kể một tình huống dùng phép cộng', 'b04', ['Kể một chuyện trong nhà hoặc khi làm nương, làm ruộng có "thêm vào" hay "gộp lại".', 'Ví dụ: Nhà em có 3 con gà, mẹ mua thêm 2 con. Nhà em có tất cả mấy con gà?', 'Bước này chỉ kể, chưa cần làm phép tính.'])],
      [qTinh(2, '+', 2, [3, 5], 'cham'), qTinh(4, '+', 3, [6, 8]), qTinh(0, '+', 7, [0, 8]), qTinh(6, '+', 4, [9, 8]), qTranh(3, '+', 1, 'hoa', ['3 + 2 = 5', '2 + 1 = 3']), qTinh(5, '+', 3, [7, 9]), qTranh(4, '+', 4, 'tho', ['4 + 3 = 7', '3 + 4 = 7']), qTinh(1, '+', 8, [8, 10])],
      ['Bài 7 (kể chuyện) không yêu cầu làm phép tính (GV tr.48).']),

    /* ---------- Bài 5. BẢNG CỘNG TRONG PHẠM VI 10 (HD GV tr.51–54) ---------- */
    bai(5, 'BẢNG CỘNG TRONG PHẠM VI 10', '51–54', '25 ' + HV, 20,
      ['Thực hiện được phép cộng, cộng nhẩm các số trong phạm vi 10 (GV tr.51).', 'Tìm được kết quả các phép cộng có kết quả đến 10 và thành lập Bảng cộng trong phạm vi 10 (GV tr.51).', 'Vận dụng phép cộng vào tình huống gắn với thực tế (GV tr.51).'],
      [bang('Bảng cộng trong phạm vi 10', hd('hd-t-bang-cong', 'Đây là bảng cộng trong phạm vi mười. Đọc kết quả theo từng cột. Bấm vào phép tính để nghe đọc. Bấm Che kết quả để tự nhẩm.', 'Toán Bài 5 – bảng cộng'), '+',
        [2, 3, 4, 5, 6, 7, 8, 9, 10].map(r => Array.from({ length: r - 1 }, (_, k) => [k + 1, r - k - 1]))),
       tro('Bài 1. Tính nhẩm', hd('hd-t-b05-l1', 'Dùng bảng cộng để tính nhẩm, rồi chọn kết quả.', 'Toán Bài 5 – luyện tập bài 1'), [qTinh(3, '+', 3, [5, 7]), qTinh(4, '+', 5, [8, 10]), qTinh(7, '+', 2, [8, 10]), qTinh(6, '+', 4, [9, 8]), qTinh(1, '+', 9, [9, 8])]),
       ghi('Bài 2. Kết quả trong từng cột bằng nhau', hd('hd-t-b05-l2', 'Một cộng bốn, hai cộng ba, ba cộng hai, bốn cộng một đều bằng năm. Các phép tính trong cùng một cột có kết quả bằng nhau.', 'Toán Bài 5 – luyện tập bài 2'),
         ['1 + 4 = 5   ·   2 + 3 = 5   ·   3 + 2 = 5   ·   4 + 1 = 5', 'Các phép tính trong một cột có kết quả bằng nhau.', 'Hai cộng ba và ba cộng hai đều bằng năm.'], [], [[1, '+', 4], [2, '+', 3], [3, '+', 2], [4, '+', 1]]),
       tro('Bài 3. Phép tính nào cho kết quả này?', HDCAU['chon-phep'], [qKQ(7, [2, '+', 5], ['2 + 4', '3 + 5']), qKQ(8, [5, '+', 3], ['5 + 2', '4 + 3']), qKQ(9, [6, '+', 3], ['6 + 2', '5 + 3'])]),
       tro('Bài 4. Nêu phép tính thích hợp', HDCAU['tranh-phep'], [qTranh(6, '+', 4, 'bo', ['6 + 3 = 9', '5 + 4 = 9'], 'Anh Lâm có 6 con bò, mua thêm 4 con bò. Anh Lâm có tất cả mấy con bò?'), qTranh(3, '+', 5, 'vit', ['3 + 4 = 7', '2 + 5 = 7'])]),
       vd('Bài 5. Kể một tình huống dùng phép cộng', 'b05', ['Kể một chuyện có phép cộng trong nhà hoặc khi lao động sản xuất.', 'Ví dụ: Anh Lâm có 6 con bò, vừa mua thêm 4 con bò. Anh Lâm có 10 con bò. Sáu cộng bốn bằng mười.'])],
      [qTinh(2, '+', 6, [7, 9]), qTinh(3, '+', 5, [7, 9]), qTinh(4, '+', 4, [7, 9]), qTinh(7, '+', 3, [9, 8]), qKQ(10, [4, '+', 6], ['4 + 5', '3 + 6']), qTinh(5, '+', 4, [8, 10]), qKQ(6, [1, '+', 5], ['1 + 4', '2 + 5']), qTinh(8, '+', 2, [9, 6])],
      ['Bảng cộng xếp theo kết quả, mỗi cột cùng một kết quả (GV tr.52–53: đọc kết quả theo cột, Bài 2b).']),

    /* ---------- Bài 6. PHÉP TRỪ TRONG PHẠM VI 10 (HD GV tr.55–57) ---------- */
    bai(6, 'PHÉP TRỪ TRONG PHẠM VI 10', '55–57', '28 ' + HV, 20,
      ['Nhận biết được ý nghĩa của phép trừ (GV tr.55).', 'Thực hiện được phép trừ các số trong phạm vi 10 (GV tr.55).', 'Nhận biết ý nghĩa thực tiễn của phép trừ qua tranh, hình vẽ, tình huống; vận dụng vào thực tế (GV tr.55).'],
      [phep('Khởi động và hình thành kiến thức: bớt đi', hd('hd-t-b06-ht', 'Có năm chấm, bớt đi hai chấm, gạch đi hai chấm. Còn lại ba chấm. Ta viết năm trừ hai bằng ba.', 'Toán Bài 6 – hình thành kiến thức'), 'b06',
        [[5, '-', 2, 'cham', 'Có 5 chấm tròn, bớt đi 2 chấm. Còn lại mấy chấm tròn?'], [4, '-', 2, 'buoi', 'Có 4 quả bưởi, bớt đi 2 quả. Còn lại mấy quả bưởi?'], [5, '-', 1, 'buoi', 'Có 5 quả bưởi, bớt đi 1 quả. Còn lại mấy quả bưởi?'], [4, '-', 3, 'que', 'Có 4 que tính, bớt đi 3 que. Còn lại mấy que tính?']]),
       ghi('Dấu trừ, cách viết và cách đọc', hd('hd-t-dau-tru', 'Đây là dấu trừ. Bốn trừ ba bằng một. Năm trừ hai bằng ba.', 'Toán Bài 6 – dấu trừ'),
         ['Dấu trừ: −   ·   Dấu bằng: =', '5 bớt 2 còn 3, ta viết 5 − 2 = 3.', 'Đọc là: "năm trừ hai bằng ba".'], [], [[4, '-', 3], [5, '-', 2]]),
       tro('Bài 1. Số?', hd('hd-t-b06-l1', 'Hình bị gạch là phần bớt đi. Đếm số còn lại, rồi chọn số.', 'Toán Bài 6 – luyện tập bài 1'), [qTinh(3, '-', 1, [1, 3], 'cham'), qTinh(6, '-', 2, [3, 5], 'cham'), qTinh(5, '-', 4, [2, 0], 'tao'), qTinh(7, '-', 3, [3, 5], 'cham')]),
       tro('Bài 2, 3. Tính', 'hd-t-cau-tinh', [qTinh(8, '-', 2, [5, 7]), qTinh(9, '-', 5, [3, 5]), qTinh(7, '-', 0, [0, 6]), qTinh(6, '-', 6, [6, 1]), qTinh(10, '-', 3, [6, 8])]),
       tro('Bài 4, 5. Quan sát tranh, lập phép tính', hd('hd-t-b06-l5', 'Nhìn tranh, nói tình huống, rồi chọn phép tính thích hợp. Có năm chú mèo con, một chú bỏ đi. Còn lại mấy chú mèo?', 'Toán Bài 6 – vận dụng bài 4, 5'),
         [qTranh(5, '-', 1, 'meo', ['5 - 2 = 3', '5 + 1 = 6'], 'Có 5 chú mèo con, 1 chú bỏ đi khỏi đàn. Còn lại mấy chú mèo?'), qTranh(6, '-', 3, 'ga', ['6 - 2 = 4', '3 + 3 = 6'], 'Có 6 con gà, 3 con chạy đi. Còn lại mấy con gà?'), qTranh(8, '-', 2, 'cam', ['8 - 3 = 5', '6 - 2 = 4'], 'Có 8 quả cam, hái đi 2 quả. Còn lại mấy quả cam?')]),
       vd('Bài 6. Kể một tình huống dùng phép trừ', 'b06', ['Kể một chuyện có "bớt đi", "cho đi", "hái đi", "bán đi".', 'Ví dụ: Chị Lan nuôi 10 con gà, bán đi 3 con. Chị Lan còn lại 7 con gà. Mười trừ ba bằng bảy.', 'Bước này chỉ kể, chưa cần làm phép tính.'])],
      [qTinh(4, '-', 2, [1, 3], 'cham'), qTinh(6, '-', 4, [3, 1]), qTinh(8, '-', 0, [0, 7]), qTinh(5, '-', 5, [5, 1]), qTranh(5, '-', 3, 'buoi', ['5 - 2 = 3', '5 + 3 = 8']), qTinh(9, '-', 4, [4, 6]), qTranh(10, '-', 3, 'ga', ['10 - 2 = 8', '7 + 3 = 10'], 'Chị Lan nuôi 10 con gà, bán đi 3 con. Còn lại mấy con gà?'), qTinh(10, '-', 6, [3, 5])],
      ['Trên màn hình dấu trừ viết là "−".', 'Bài 6 (kể chuyện) không yêu cầu làm phép tính (GV tr.55).']),

    /* ---------- Bài 7. BẢNG TRỪ TRONG PHẠM VI 10 (HD GV tr.58–60) ---------- */
    bai(7, 'BẢNG TRỪ TRONG PHẠM VI 10', '58–60', '31 ' + HV, 20,
      ['Củng cố ý nghĩa của phép trừ; thực hiện được phép trừ, tính nhẩm trong phạm vi 10 (GV tr.58).', 'Nhận biết ý nghĩa thực tiễn của phép trừ qua tranh, hình vẽ, tình huống (GV tr.58).', 'Vận dụng phép trừ vào tình huống gắn với thực tế (GV tr.58).'],
      [bang('Bảng trừ trong phạm vi 10', hd('hd-t-bang-tru', 'Đây là bảng trừ trong phạm vi mười. Kết quả giảm dần theo từng cột. Bấm vào phép tính để nghe đọc. Bấm Che kết quả để tự nhẩm.', 'Toán Bài 7 – bảng trừ'), '-',
        [2, 3, 4, 5, 6, 7, 8, 9, 10].map(a => Array.from({ length: a - 1 }, (_, k) => [a, k + 1]))),
       tro('Bài 1. Tính nhẩm', hd('hd-t-b07-l1', 'Dùng bảng trừ để tính nhẩm, rồi chọn kết quả.', 'Toán Bài 7 – luyện tập bài 1'), [qTinh(6, '-', 2, [3, 5]), qTinh(9, '-', 5, [3, 5]), qTinh(10, '-', 4, [5, 7]), qTinh(8, '-', 7, [2, 0]), qTinh(7, '-', 5, [3, 1])]),
       tro('Bài 4. Số?', HDCAU['so-o'], [qO(7, '-', 3, 'b', [4, 2]), qO(9, '-', 4, 'b', [5, 3]), qO(5, '-', 2, 'a', [3, 4]), qO(10, '-', 8, 'b', [3, 1])]),
       tro('Bài 5. Viết phép tính thích hợp', HDCAU['tranh-phep'], [qTranh(7, '-', 2, 'vit', ['7 - 3 = 4', '5 + 2 = 7'], 'Có 7 con vịt, 2 con bơi đi. Còn lại mấy con vịt?'), qTranh(9, '-', 4, 'tao', ['9 - 3 = 6', '5 + 4 = 9'])]),
       vd('Bài 6. Kể một tình huống dùng phép trừ', 'b07', ['Kể một chuyện có phép trừ trong nhà hoặc khi lao động sản xuất.', 'Ví dụ: Anh Lâm có 6 con bò, vừa bán đi 4 con. Anh Lâm còn 2 con bò. Sáu trừ bốn bằng hai.'])],
      [qTinh(9, '-', 3, [5, 7]), qTinh(8, '-', 4, [3, 5]), qTinh(10, '-', 7, [2, 4]), qTinh(6, '-', 5, [0, 2]), qO(8, '-', 5, 'b', [4, 2]), qTinh(10, '-', 2, [7, 9]), qO(6, '-', 1, 'a', [5, 7]), qTinh(9, '-', 8, [0, 2])],
      ['Bảng trừ xếp theo số bị trừ, kết quả giảm dần theo cột (GV tr.59).']),

    /* ---------- Bài 8. LUYỆN TẬP CHUNG (HD GV tr.61–63) ---------- */
    bai(8, 'LUYỆN TẬP CHUNG', '61–63', '34 ' + HV, 20,
      ['Thực hiện được phép cộng, phép trừ, tính nhẩm trong phạm vi 10 (GV tr.61).', 'Nhận biết ý nghĩa thực tiễn của phép cộng, phép trừ qua tranh, hình vẽ, tình huống (GV tr.61).', 'Làm quen với phép tính có hai dấu cộng, trừ (tính từ trái sang phải) (GV tr.61).'],
      [tro('Khởi động: nhìn tranh, nêu phép tính', HDCAU['tranh-phep'], [qTranh(4, '+', 3, 'ga', ['4 + 2 = 6', '4 - 3 = 1']), qTranh(9, '-', 4, 'cam', ['9 - 3 = 6', '5 + 4 = 9'])]),
       tro('Bài 1, 2. Tính', hd('hd-t-b08-l1', 'Tính các phép cộng, phép trừ từ trái qua phải.', 'Toán Bài 8 – luyện tập bài 1, 2'), [qTinh(3, '+', 6, [8, 10]), qTinh(9, '-', 2, [6, 8]), qTinh(4, '+', 4, [7, 9]), qTinh(10, '-', 5, [4, 6]), qTinh(0, '+', 9, [0, 8]), qTinh(6, '-', 6, [6, 1])]),
       ghi('Bài 3. Phép tính có hai dấu', hd('hd-t-b08-ht', 'Tính từ trái sang phải. Ba cộng hai bằng năm, năm trừ một bằng bốn. Vậy ba cộng hai trừ một bằng bốn.', 'Toán Bài 8 – phép tính có hai dấu'),
         ['Tính từ trái sang phải.', '3 + 2 − 1: lấy 3 + 2 = 5, rồi 5 − 1 = 4.', 'Vậy 3 + 2 − 1 = 4.']),
       tro('Bài 3. Tính', HDCAU.tinh2, [qTinh2(3, '+', 2, '-', 1, [5, 6]), qTinh2(6, '-', 2, '+', 3, [1, 8]), qTinh2(2, '+', 4, '+', 1, [6, 8]), qTinh2(9, '-', 3, '-', 2, [6, 5])]),
       tro('Bài 4. Số?', HDCAU['so-o'], [qO(4, '+', 3, 'b', [2, 4]), qO(8, '-', 6, 'b', [3, 1]), qO(5, '+', 5, 'a', [4, 6])]),
       tro('Bài 5, 6. Quan sát tranh, viết phép tính', HDCAU['tranh-phep'], [qTranh(5, '+', 5, 'hoa', ['5 + 4 = 9', '10 - 5 = 5']), qTranh(8, '-', 3, 'bi', ['8 - 2 = 6', '5 + 3 = 8']), qTranh(6, '+', 2, 'tho', ['6 + 1 = 7', '6 - 2 = 4'])])],
      [qTinh(2, '+', 7, [8, 10]), qTinh(10, '-', 1, [8, 10]), qTinh2(4, '+', 3, '-', 2, [7, 6]), qTinh2(10, '-', 5, '+', 2, [3, 8]), qO(3, '+', 4, 'b', [3, 5]), qTinh(5, '+', 3, [7, 9]), qTranh(8, '-', 3, 'meo', ['8 - 2 = 6', '5 + 3 = 8']), qSS(7, 9)],
      ['Bài 6 trong TLH có phép tính ba số hạng từ tranh: ứng dụng dùng phép tính hai dấu (Bài 3) thay cho tranh.']),

    /* ---------- Bài 9. HÌNH VUÔNG, HÌNH TRÒN, HÌNH TAM GIÁC, HÌNH CHỮ NHẬT (HD GV tr.64–66) ---------- */
    bai(9, 'HÌNH VUÔNG, HÌNH TRÒN, HÌNH TAM GIÁC, HÌNH CHỮ NHẬT', '64–66', '36 ' + HV, 15,
      ['Nhận dạng được hình vuông, hình tròn, hình tam giác, hình chữ nhật qua đồ dùng học tập hoặc vật thật (GV tr.64).', 'Ghép được các hình đã biết thành một hình mới (GV tr.64).'],
      [{ k: 'hinh', ten: 'Khởi động và hình thành kiến thức', hd: hd('hd-t-hinh', 'Bấm vào từng hình để nghe tên hình. Mặt đồng hồ là hình tròn, viên gạch hoa là hình vuông, khung ảnh là hình chữ nhật, biển báo nguy hiểm là hình tam giác.', 'Toán Bài 9 – làm quen các hình'),
         items: Object.keys(HINH).map(h => ({ h, ten: HINH[h], a: 'hinh-' + h })),
         vat: [['tron', 'mặt đồng hồ, cái đĩa, bánh xe'], ['vuong', 'viên gạch hoa, khăn tay'], ['tam-giac', 'biển báo nguy hiểm, mái nhà'], ['chu-nhat', 'khung ảnh, cửa ra vào, quyển vở, bảng lớp']] },
       { k: 'timhinh', ten: 'Bài 1–4. Chỉ vào các hình', hd: hd('hd-t-tim-hinh', 'Nghe tên hình, rồi bấm vào tất cả các hình đó.', 'Toán Bài 9 – luyện tập bài 1 đến 4'),
         vong: [{ h: 'tron', canh: ['tron', 'vuong', 'tam-giac', 'tron', 'chu-nhat', 'tron', 'vuong', 'tam-giac'] }, { h: 'vuong', canh: ['chu-nhat', 'vuong', 'tron', 'vuong', 'tam-giac', 'chu-nhat', 'vuong', 'tron'] },
           { h: 'tam-giac', canh: ['vuong', 'tam-giac', 'tron', 'tam-giac', 'chu-nhat', 'vuong', 'tam-giac', 'tron'] }, { h: 'chu-nhat', canh: ['vuong', 'chu-nhat', 'tam-giac', 'chu-nhat', 'tron', 'chu-nhat', 'vuong', 'tam-giac'] }] },
       tro('Bài 5. Biển báo giao thông có hình gì?', hd('hd-t-b09-l5', 'Nhìn biển báo giao thông, nói biển báo có hình gì.', 'Toán Bài 9 – vận dụng bài 5'),
         [qHinhTen('bien-cam', ['tam-giac', 'vuong'], 'tron', 'Biển báo này có hình gì?'), qHinhTen('bien-nguy', ['tron', 'chu-nhat'], 'tam-giac', 'Biển báo này có hình gì?'), qHinhTen('bien-chi', ['tron', 'tam-giac'], 'chu-nhat', 'Biển báo này có hình gì?')]),
       tro('Ghép hình', hd('hd-t-ghep-hinh', 'Ghép hai hình đã biết, ta được một hình mới. Hình mới là hình gì?', 'Toán Bài 9 – ghép hình'),
         [qHinhTen('ghep-vuong', ['tam-giac', 'tron'], 'vuong', 'Ghép hai hình tam giác này, ta được hình gì?'), qHinhTen('ghep-cn', ['tron', 'tam-giac'], 'chu-nhat', 'Ghép hai hình vuông này, ta được hình gì?')]),
       vd('Bài 6. Kể tên đồ vật', 'b09', ['Kể tên những đồ vật có dạng hình vuông trong nhà em.', 'Kể tên những đồ vật có dạng hình tròn, hình tam giác, hình chữ nhật.'])],
      [qHinhTen('tron', ['vuong', 'tam-giac']), qHinhTen('vuong', ['chu-nhat', 'tron']), qChonHinh('tam-giac', ['vuong', 'tron']), qChonHinh('chu-nhat', ['vuong', 'tam-giac']),
       qDemHinh('tam-giac', ['tam-giac', 'tron', 'tam-giac', 'vuong', 'chu-nhat', 'tam-giac', 'tam-giac'], [3, 5]), qDemHinh('tron', ['vuong', 'tron', 'tron', 'tam-giac', 'chu-nhat'], [1, 3]), qHinhTen('bien-nguy', ['tron', 'vuong'], 'tam-giac', 'Biển báo này có hình gì?'), qHinhTen('ghep-vuong', ['tam-giac', 'chu-nhat'], 'vuong', 'Ghép hai hình tam giác này, ta được hình gì?')],
      ['Nhận biết hình bằng trực quan, chưa yêu cầu nêu đặc điểm; chưa đếm hình phức tạp (GV tr.65).', 'Hình vẽ màu khác nhau để nhận hình theo hình dạng, không theo màu.']),

    /* ---------- Bài 10. CÁC SỐ TRONG PHẠM VI 20 (HD GV tr.67–69) ---------- */
    bai(10, 'CÁC SỐ TRONG PHẠM VI 20', '67–69', '39 ' + HV, 20,
      ['Đếm, đọc, viết được các số trong phạm vi 20 (GV tr.67).', 'Bước đầu thấy được sự "khái quát hoá" trong việc hình thành các số trong phạm vi 20: các số gồm 1 chục và các đơn vị (GV tr.67).'],
      [ghi('Khởi động: 10 là 1 chục', hd('hd-t-b10-kd', 'Một túi có mười quả, mười là một chục. Một chục và một đơn vị là mười một. Một chục và năm đơn vị là mười lăm, đọc là mười lăm, không đọc mười năm.', 'Toán Bài 10 – khởi động'),
         ['1 túi có 10 quả: 10 là 1 chục.', '1 chục và 1 đơn vị là 11, đọc là "mười một".', '1 chục và 5 đơn vị là 15, đọc là "mười lăm" (không đọc "mười năm").'], [[10, 'cam'], [11, 'cam'], [15, 'cam']]),
       demso('Các số từ 11 đến 15', [[11, 'cham'], [12, 'cham'], [13, 'cham'], [14, 'cham'], [15, 'cham']], hd('hd-t-b10-ht', 'Cột đầu là một chục. Không cần đếm lại cột đầu: đếm tiếp các chấm lẻ. Bấm nút loa để nghe đọc số.', 'Toán Bài 10 – hình thành kiến thức')),
       demso('Các số từ 16 đến 20', [[16, 'cham'], [17, 'cham'], [18, 'cham'], [19, 'cham'], [20, 'cham']], 'hd-t-b10-ht'),
       tro('Bài 1. Số?', HDCAU.chuc, [qChuc(12, 'cam', [11, 21]), qChuc(15, 'tao', [14, 51]), qChuc(17, 'cam', [16, 18]), qChuc(20, 'cham', [10, 19])]),
       tro('Bài 2. Đếm rồi đọc số thích hợp', 'hd-t-cau-dem', [qDem(13, 'cham', [12, 31]), qDem(16, 'que', [15, 17]), qDem(19, 'cham', [18, 20])]),
       tro('Bài 3. Đếm và viết số thích hợp', 'hd-t-cau-thieu', [qThieu([11, 12, null, 14], [15, 10]), qThieu([17, 18, 19, null], [21, 10]), qThieu([20, 19, null, 17], [16, 21]), qThieu([15, 14, 13, null], [11, 10])]),
       vietso('Tập viết số 11 đến 20', [11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
       tro('Bài 4, 5. Có bao nhiêu?', hd('hd-t-b10-l4', 'Đếm số bông hoa, số cây rau trong vườn. Đếm đủ mười thì nhớ là một chục, rồi đếm tiếp.', 'Toán Bài 10 – vận dụng bài 4, 5'),
         [qDem(14, 'hoa', [13, 41], 'Có bao nhiêu bông hoa?'), qDem(12, 'bap', [11, 13], 'Có bao nhiêu cây bắp cải?'), qDem(18, 'suhao', [17, 19], 'Có bao nhiêu cây su hào?')])],
      [qChuc(11, 'cam', [10, 12]), qChuc(14, 'tao', [13, 41]), qChuc(19, 'cham', [18, 20]), qThieu([14, 15, null, 17], [18, 13]), qThieu([null, 11, 12], [13, 9]), qSS(18, 12), qNghe(15, [5, 10]), qLon([16, 13, 19], 'be')],
      ['Số 15 đọc là "mười lăm", không đọc "mười năm" (GV tr.67).', 'Mỗi cột chấm tròn đầu (hoặc 1 túi, 1 bó que tính) là 1 chục (GV tr.68).'])
  ];

  /* gộp vào dữ liệu chung của trình học V6 */
  BAI.forEach(b => { V6.BAI[b.ma] = b });
  Object.assign(V6.AUDIO, AUDIO); Object.assign(V6.LOAI, LOAI);
  window.BLS_TOAN = { BAI: BAI.map(b => b.ma), AUDIO, VAT, HINH, chu };
})();
