/* BẢN LÀNG SỐ V8 – HỌC LIỆU 10 BÀI ĐẦU TỰ NHIÊN VÀ XÃ HỘI KỲ 2 (TNXH-K2-B01 … B10)
   Bám "Tài liệu hướng dẫn dạy học xóa mù chữ Tự nhiên và Xã hội – Kỳ 2" (Bộ GDĐT), tr.13–47:
   mục tiêu, nội dung các hình, mở đầu, khám phá, thực hành, vận dụng, hướng dẫn về nhà của từng bài.
   Chưa có tài liệu học (TLH) của học viên nên KHÔNG dựng lại tranh trong TLH: chỉ dùng điều tài liệu GV tả về tranh.
   Trạng thái: dùng thử – chờ GV duyệt. Lời đọc chưa có tệp ghi âm thì đọc tạm bằng giọng máy.
   Nạp SAU js/hoc-lieu-toan.js, TRƯỚC js/hoc-lieu-tnxh.js (để kỳ 2 đứng trước kỳ 3 khi bấm "Bài tiếp"),
   TRƯỚC api/bai-dang.js, js/bai-dang.js, js/bai-hoc-v6.js và js/app.js. */
(function () {
  'use strict';
  const V6 = window.BLS_V6;
  if (!V6) return;

  const AUDIO = {}, LOAI = {};
  const THEO_LOI = {};   /* cùng một lời đọc thì dùng chung một tệp, đỡ phải thu nhiều lần */
  const am = (id, loi, dung) => { if (!loi) return null; if (THEO_LOI[loi]) return THEO_LOI[loi];
    if (!AUDIO[id] && !V6.AUDIO[id]) { AUDIO[id] = ['tnxh', loi, dung, 'A']; LOAI[id] = 'A' } return (THEO_LOI[loi] = id) };
  let B = '', S = 0, Q = 0;                    /* bài đang soạn, đếm bước, đếm câu hỏi (để đặt mã lời đọc ổn định) */
  const ma = x => `tn2-${B}-${x}`;
  const dung = x => `TN&XH K2 Bài ${+B.slice(1)} – ${x}`;
  const cham = t => /[.?!…:"”)]$/.test(t) ? t : t + '.';

  /* ---------- các bước (giống js/hoc-lieu-tnxh.js) ---------- */
  const doc = (ten, hd, dong) => { const s = ++S;
    return { k: 'soan', ten, anh: '', hd: am(ma('s' + s), hd, dung('lời dẫn: ' + ten)), dong: dong.map((t, j) => ({ t, a: am(ma(`s${s}-${j + 1}`), cham(t), dung('câu đọc')) })) } };
  const noi = (ten, hd, y) => { const s = ++S;
    return { k: 'vdtoan', ten, hd: am(ma('s' + s), hd, dung('lời dẫn: ' + ten)), y: y.map((t, j) => ({ t, a: am(ma(`s${s}-${j + 1}`), cham(t), dung('câu gợi ý')) })) } };
  const sodo = (ten, hd, kieu, nhom) => { const s = ++S;
    return { k: 'sodo', ten, kieu, hd: am(ma('s' + s), hd, dung('lời dẫn: ' + ten)),
      nhom: nhom.map(([t, hang], j) => ({ ten: t, hang, a: am(ma(`s${s}-${j + 1}`), `${cham(t)} ${hang.map(([n, o]) => `${n}: ${o.join(', ')}.`).join(' ')}`, dung('đọc sơ đồ')) })) } };
  const q = (cau, d, sai, giai) => { const k = ++Q;
    return { kieu: 'chon', cau, opts: [d, ...sai], dap: d, hd: am(ma('q' + k), cau, dung('câu hỏi')), a_dap: am(ma(`q${k}-g`), cham(giai || 'Đáp án đúng: ' + d), dung('lời giải câu hỏi')) } };
  const NEN = 'Nên làm', KHONG = 'Không nên làm';
  const nn = (viec, nen, vi) => q(`Việc này nên làm hay không nên làm: “${viec}”`, nen ? NEN : KHONG, [nen ? KHONG : NEN], `${cham(viec)} ${nen ? 'Đây là việc nên làm' : 'Đây là việc không nên làm'}${vi ? ', vì ' + vi : ''}.`);
  const tro = (ten, hd, vong) => { const s = ++S; return { k: 'tro', ten, hd: am(ma('s' + s), hd, dung('lời dẫn: ' + ten)), vong } };
  const KT = { k: 'kiemtra', ten: 'Luyện tập và tự kiểm tra' };
  const HV = 'chưa có tài liệu học (TLH)';
  const bai = (so, ten, gv, phut, mt, ham) => {
    B = 'b' + String(so).padStart(2, '0'); S = 0; Q = 0;
    const { buoc, cau_hoi, ghi_chu } = ham();
    return { ma: 'TNXH-K2-B' + String(so).padStart(2, '0'), so, ten, mon: 'tnxh', loai: 'tnxh', gv, hv: HV, phut,
      nguon: 'HD GV TN&XH kỳ 2', thieu: 'tài liệu học (TLH) của học viên',
      muc_tieu: { tnxh: mt }, buoc: [...buoc, KT], cau_hoi,
      ghi_chu: [`Bám HD GV TN&XH kỳ 2 tr.${gv}. Chưa có tài liệu học (TLH): tranh trong TLH chưa đưa vào, chỉ dùng điều tài liệu GV tả về tranh – GV duyệt.`, ...(ghi_chu || [])] };
  };

  const BAI = [
    /* ================= CHỦ ĐỀ GIA ĐÌNH ================= */
    /* ---------- Bài 1. Gia đình (tr.13–16) ---------- */
    bai(1, 'Gia đình', '13–16', 15,
      ['Giới thiệu được bản thân và các thành viên trong gia đình (GV tr.13).', 'Nêu được ví dụ về bản thân và các thành viên trong gia đình làm công việc nhà và chia sẻ thời gian nghỉ ngơi, vui chơi cùng nhau (GV tr.13).', 'Thể hiện được tình cảm và cách ứng xử phù hợp với các thành viên trong gia đình (GV tr.13).'],
      () => ({
        buoc: [
          noi('Mở đầu: giới thiệu gia đình em', 'Giới thiệu với bạn những người trong gia đình em. Em có thể nói, viết, vẽ hoặc cho bạn xem ảnh.',
            ['Gia đình em có những ai?', 'Em có thể nói, viết, vẽ hoặc cho bạn xem ảnh gia đình em.']),
          doc('Các thành viên trong gia đình', 'Bạn An và bạn A Páo giới thiệu bản thân và các thành viên trong gia đình mình.',
            ['Bạn An giới thiệu bản thân và các thành viên trong gia đình mình.', 'Bạn A Páo cũng giới thiệu bản thân và gia đình mình.', 'Mỗi gia đình thường có bố, mẹ và các con; nhưng cũng có gia đình có cả ông, bà.']),
          noi('Thực hành: giới thiệu gia đình em', 'Giới thiệu với bạn các thành viên trong gia đình em.',
            ['Em tên là gì? Gia đình em có mấy người?', 'Kể tên từng người và nói người đó là ai của em: ông, bà, bố, mẹ, anh, chị, em…', 'Nói một điều em yêu quý ở mỗi người.']),
          doc('Gia đình hạnh phúc', 'Đây là những việc làm thể hiện sự chia sẻ việc nhà, quan tâm, yêu thương nhau.',
            ['Bố, con tham gia nấu ăn cùng mẹ.', 'Mọi người đều có thể giặt, phơi, gấp quần áo.', 'Hỏi thăm sức khỏe ông bà.', 'Bố mẹ cùng học với con.', 'Mọi người trong gia đình cần chia sẻ việc nhà, quan tâm, chăm sóc, yêu thương nhau.']),
          tro('Việc làm thể hiện yêu thương', 'Nghe việc làm, rồi chọn: nên làm hay không nên làm.', [
            nn('Bố và con cùng nấu ăn với mẹ', true, 'đó là chia sẻ việc nhà'),
            nn('Hỏi thăm sức khỏe ông bà', true, 'đó là quan tâm, yêu thương ông bà'),
            nn('Để mẹ làm hết việc nhà một mình', false, 'mọi người đều có thể chia sẻ việc nhà'),
            q('Ai có thể giặt, phơi, gấp quần áo?', 'Mọi người trong gia đình', ['Chỉ có mẹ', 'Chỉ có bà'], 'Mọi người đều có thể giặt, phơi, gấp quần áo')]),
          noi('Thực hành: việc nhà và lúc nghỉ ngơi', 'Kể với bạn về việc nhà và lúc nghỉ ngơi của gia đình em.',
            ['Kể công việc nhà của từng người trong gia đình em.', 'Lúc nghỉ ngơi, mọi người trong nhà em thường làm gì cùng nhau?', 'Vì sao các thành viên trong gia đình cần chia sẻ, quan tâm, chăm sóc, yêu thương nhau?']),
          tro('Cách ứng xử trong gia đình', 'Nghe tình huống, chọn cách ứng xử phù hợp.', [
            nn('Khi bà bị ốm, hỏi thăm và lấy nước cho bà uống', true, 'đó là quan tâm, chăm sóc người thân'),
            nn('Khi mẹ bị ốm, vẫn bật ti vi thật to', false, 'cần giữ yên tĩnh cho người ốm nghỉ ngơi'),
            nn('Mọi người cùng dọn dẹp nhà cửa', true, 'đó là chia sẻ công việc gia đình')]),
          noi('Vận dụng: em chia sẻ việc nhà', 'Nghĩ về những việc em đã làm cho gia đình.',
            ['Kể một việc em đã làm để chia sẻ việc nhà. Khi làm việc đó, em nghĩ gì?', 'Em đã làm gì để thể hiện sự quan tâm, chăm sóc người trong gia đình?', 'Về nhà: làm những việc thể hiện yêu thương, chia sẻ việc nhà và cùng nghỉ ngơi, vui chơi với gia đình.'])],
        cau_hoi: [
          q('Mỗi gia đình thường có những ai?', 'Bố, mẹ và các con', ['Chỉ có ông bà', 'Chỉ có các con'], 'Mỗi gia đình thường có bố, mẹ và các con; cũng có gia đình có cả ông, bà'),
          q('Có gia đình có cả ông, bà không?', 'Có', ['Không'], 'Cũng có gia đình có cả ông, bà'),
          nn('Bố mẹ cùng học với con', true, 'đó là quan tâm, yêu thương nhau'),
          nn('Để mẹ làm hết việc nhà một mình', false, 'mọi người đều có thể chia sẻ việc nhà'),
          q('Việc nào thể hiện sự quan tâm đến ông bà?', 'Hỏi thăm sức khỏe ông bà', ['Làm ồn khi ông bà ngủ', 'Không chào ông bà'], 'Hỏi thăm sức khỏe ông bà là việc làm thể hiện sự quan tâm'),
          q('Vì sao các thành viên cần chia sẻ, yêu thương nhau?', 'Để gia đình hạnh phúc', ['Để được khen', 'Không cần'], 'Chia sẻ, quan tâm, yêu thương nhau giúp gia đình hạnh phúc'),
          nn('Khi bà bị ốm, hỏi thăm và lấy nước cho bà uống', true, 'đó là quan tâm, chăm sóc người thân'),
          q('Lúc nghỉ ngơi, gia đình nên làm gì?', 'Cùng nhau nghỉ ngơi, vui chơi', ['Không ai để ý đến ai'], 'Gia đình chia sẻ thời gian nghỉ ngơi, vui chơi cùng nhau')],
        ghi_chu: ['Tài liệu GV không tả cụ thể gia đình bạn An, bạn A Páo (hình 1, 2) nên ứng dụng không kể tên từng người trong hai gia đình này.', 'Các tình huống ở bước “Cách ứng xử trong gia đình” (bà ốm, mẹ ốm, cùng dọn nhà) là tình huống tự đặt theo ý hình 7–9 (ứng xử khi có người bị bệnh, chia sẻ việc nhà): GV duyệt hoặc thay bằng tranh TLH.']
      })),

    /* ---------- Bài 2. Nghề nghiệp của các thành viên trong gia đình (tr.17–19) ---------- */
    bai(2, 'Nghề nghiệp của các thành viên trong gia đình', '17–19', 15,
      ['Nêu được tên công việc, nghề nghiệp của các thành viên trong gia đình và ý nghĩa của những công việc, nghề nghiệp đó đối với gia đình và xã hội (GV tr.17).', 'Thu thập được một số thông tin về công việc, nghề nghiệp có thu nhập, những công việc tình nguyện không nhận lương (GV tr.17).', 'Chia sẻ được với các bạn, người thân về công việc, nghề nghiệp yêu thích hoặc nghề nghiệp của mình (GV tr.17).'],
      () => ({
        buoc: [
          noi('Mở đầu: nghề của người thân', 'Kể với bạn về công việc, nghề nghiệp của người thân trong gia đình em.',
            ['Người thân trong gia đình em làm công việc gì?', 'Kể về công việc của một người mà em biết.']),
          doc('Một số công việc, nghề nghiệp', 'Đây là một số công việc, nghề nghiệp trong xã hội.',
            ['Nghề nông.', 'Chiến sĩ hải quân bảo vệ đất nước.', 'Nghề rèn.', 'Dệt thổ cẩm.', 'Làm muối.', 'Công nghệ thông tin, chế tạo máy, cơ khí cũng là những nghề đem lại lợi ích lớn cho xã hội.', 'Các công việc, nghề nghiệp đã tạo ra của cải vật chất, đảm bảo cuộc sống cho con người và tạo điều kiện để xã hội phát triển.']),
          tro('Đố bạn nghề gì?', 'Nghe câu đố, chọn tên công việc, nghề nghiệp.', [
            q('Người trồng lúa, trồng rau, chăn nuôi làm nghề gì?', 'Nghề nông', ['Làm muối', 'Nghề rèn'], 'Người trồng lúa, trồng rau, chăn nuôi làm nghề nông'),
            q('Người làm ra muối từ nước biển làm nghề gì?', 'Làm muối', ['Nghề rèn', 'Dệt thổ cẩm'], 'Người làm ra muối từ nước biển làm nghề làm muối'),
            q('Người dệt vải có hoa văn nhiều màu làm nghề gì?', 'Dệt thổ cẩm', ['Nghề nông', 'Làm muối'], 'Người dệt vải có hoa văn nhiều màu làm nghề dệt thổ cẩm'),
            q('Người dùng lửa và búa làm dao, cuốc bằng sắt làm nghề gì?', 'Nghề rèn', ['Dệt thổ cẩm', 'Nghề nông'], 'Người dùng lửa và búa làm dao, cuốc bằng sắt làm nghề rèn'),
            q('Ai bảo vệ biển đảo của đất nước?', 'Chiến sĩ hải quân', ['Thợ rèn', 'Người làm muối'], 'Chiến sĩ hải quân bảo vệ đất nước')]),
          noi('Thực hành: kể về nghề của người thân', 'Kể với bạn trong nhóm về công việc của người thân.',
            ['Kể với bạn công việc, nghề nghiệp của người thân trong gia đình em.', 'Công việc đó có lợi ích gì cho gia đình và xã hội?']),
          doc('Một số công việc tình nguyện', 'Công việc tình nguyện là công việc mọi người tự nguyện làm, không nhận lương, để giúp đỡ người khác.',
            ['Khám chữa bệnh miễn phí.', 'Lợp nhà giúp dân.', 'Thu gom rác thải.', 'Dạy học miễn phí.', 'Ngoài ra còn có: dạy đàn cho trẻ khuyết tật, phát cơm cho người nghèo, bữa cơm 0 đồng, hiến máu nhân đạo.', 'Công việc tình nguyện là tự nguyện, không nhận lương để giúp đỡ mọi người.']),
          tro('Có thu nhập hay tình nguyện?', 'Nhớ: công việc tình nguyện thì không nhận lương.', [
            q('Dạy học miễn phí là công việc gì?', 'Công việc tình nguyện', ['Nghề có thu nhập'], 'Dạy học miễn phí là công việc tình nguyện'),
            q('Người làm công việc tình nguyện có nhận lương không?', 'Không nhận lương', ['Có nhận lương'], 'Công việc tình nguyện là tự nguyện, không nhận lương'),
            q('Hiến máu nhân đạo là công việc gì?', 'Công việc tình nguyện', ['Nghề có thu nhập'], 'Hiến máu nhân đạo là công việc tình nguyện'),
            q('May mặc là nghề có thu nhập hay công việc tình nguyện?', 'Nghề có thu nhập', ['Công việc tình nguyện'], 'May mặc là nghề có thu nhập')]),
          noi('Thực hành: mong muốn của em', 'Chia sẻ với bạn về công việc tình nguyện và nghề em mong muốn.',
            ['Kể một công việc tình nguyện em biết hoặc đã tham gia. Công việc đó có ý nghĩa gì?', 'Sau này em mong muốn làm công việc, nghề nghiệp gì? Vì sao?', 'Ghi nhớ: Mỗi người có công việc, nghề nghiệp khác nhau. Các công việc, nghề nghiệp có ý nghĩa đối với gia đình và xã hội đều được trân trọng.']),
          noi('Vận dụng: thu thập thông tin', 'Tìm hiểu về công việc có thu nhập và công việc tình nguyện.',
            ['Hỏi người thân, bạn bè hoặc tìm trên internet về công việc có thu nhập và công việc tình nguyện.', 'Ghi lại: tên công việc, ai làm, có thu nhập hay tình nguyện, lợi ích của công việc.', 'Chia sẻ với bạn cách em thu thập thông tin và những điều em biết được.', 'Về nhà: hoàn thiện bản thu thập thông tin; tự giác tham gia các công việc tình nguyện.'])],
        cau_hoi: [
          q('Nghề nào trong bài bảo vệ đất nước?', 'Chiến sĩ hải quân', ['Nghề rèn', 'Dệt thổ cẩm'], 'Chiến sĩ hải quân bảo vệ đất nước'),
          q('Người trồng lúa, trồng rau, chăn nuôi làm nghề gì?', 'Nghề nông', ['Làm muối', 'Nghề rèn'], 'Người trồng lúa, trồng rau, chăn nuôi làm nghề nông'),
          q('Các công việc, nghề nghiệp có lợi ích gì?', 'Tạo ra của cải, đảm bảo cuộc sống', ['Không có lợi ích gì'], 'Các công việc, nghề nghiệp tạo ra của cải vật chất, đảm bảo cuộc sống cho con người và giúp xã hội phát triển'),
          q('Công việc tình nguyện là gì?', 'Tự nguyện giúp đỡ, không nhận lương', ['Làm để nhận lương cao', 'Bắt buộc phải làm'], 'Công việc tình nguyện là tự nguyện, không nhận lương để giúp đỡ mọi người'),
          q('Khám chữa bệnh miễn phí là công việc gì?', 'Công việc tình nguyện', ['Nghề có thu nhập'], 'Khám chữa bệnh miễn phí là công việc tình nguyện'),
          q('Phát cơm cho người nghèo là công việc gì?', 'Công việc tình nguyện', ['Nghề có thu nhập'], 'Phát cơm cho người nghèo là công việc tình nguyện'),
          q('Muốn biết thêm về một nghề, em có thể làm gì?', 'Hỏi bạn bè, người thân, tìm trên internet', ['Không cần tìm hiểu'], 'Em có thể hỏi bạn bè, người thân hoặc tìm trên internet'),
          q('Công việc nào đáng được trân trọng?', 'Mọi công việc có ích cho gia đình, xã hội', ['Chỉ công việc nhiều tiền'], 'Các công việc, nghề nghiệp có ý nghĩa đối với gia đình và xã hội đều được trân trọng')],
        ghi_chu: ['Câu đố ở trò chơi “Đố bạn nghề gì?” là câu đố tự đặt theo 5 nghề ở hình 1–5 (tài liệu GV để GV tự chuẩn bị phiếu câu đố): GV duyệt hoặc thay bằng câu đố của lớp.', 'Bảng thu thập thông tin ở bước Vận dụng chưa theo đúng bảng gợi ý của TLH (chưa có TLH): các cột “tên công việc, ai làm, có thu nhập hay tình nguyện, lợi ích” là gợi ý tạm.', '“May mặc là nghề có thu nhập” lấy từ hình 2 Bài 5 (GV tr.29).']
      })),

    /* ---------- Bài 3. Nhà ở và đồ dùng trong gia đình (tr.20–23) ---------- */
    bai(3, 'Nhà ở và đồ dùng trong gia đình', '20–23', 20,
      ['Nêu được một số đặc điểm của nhà ở hoặc nơi gia đình đang sống (GV tr.20).', 'Kể được tên những đồ dùng, thiết bị trong nhà nếu sử dụng không cẩn thận có thể làm bản thân hoặc người khác gặp nguy hiểm (GV tr.20).', 'Đề xuất và thực hiện được việc sử dụng an toàn một số đồ dùng trong gia đình; lựa chọn được cách xử lý tình huống khi bản thân hoặc người nhà có nguy cơ bị thương hoặc đã bị thương (GV tr.20).'],
      () => ({
        buoc: [
          noi('Mở đầu: nhà em ở đâu?', 'Nói với bạn địa chỉ nhà em và tả qua cảnh vật quanh nhà.',
            ['Nhà em ở đâu? Nói địa chỉ nhà em.', 'Xung quanh nhà em có gì? Tả sơ lược cảnh quan nơi gia đình em sống.']),
          doc('Nhà ở các vùng miền', 'Ở Việt Nam có nhiều kiểu nhà ở khác nhau.',
            ['Nhà ở vùng sông nước.', 'Nhà sàn, nhà dài ở Tây Nguyên.', 'Nhà sàn ở miền núi phía Bắc.', 'Nhà mái ngói ở nông thôn Bắc Bộ.', 'Ở Việt Nam có nhiều loại hình nhà ở với các đặc điểm khác nhau, nhưng tất cả các nhà đều là nơi gia đình chung sống.']),
          tro('Nhà ở', 'Chọn câu trả lời đúng về các kiểu nhà ở.', [
            q('Nhà dài là kiểu nhà ở vùng nào?', 'Tây Nguyên', ['Vùng sông nước', 'Nông thôn Bắc Bộ'], 'Nhà sàn, nhà dài ở Tây Nguyên'),
            q('Nhà mái ngói trong bài ở vùng nào?', 'Nông thôn Bắc Bộ', ['Tây Nguyên', 'Vùng sông nước'], 'Nhà mái ngói ở nông thôn Bắc Bộ'),
            q('Các ngôi nhà khác nhau giống nhau ở điểm nào?', 'Đều là nơi gia đình chung sống', ['Đều là nhà sàn', 'Đều ở vùng sông nước'], 'Tất cả các nhà đều là nơi gia đình chung sống')]),
          noi('Thực hành: tả ngôi nhà của em', 'Cùng bạn tả ngôi nhà gia đình mình đang sống.',
            ['Nhà em là kiểu nhà gì? Nhà có mấy gian, mấy phòng?', 'Giới thiệu địa chỉ và cảnh quan xung quanh nhà em.']),
          sodo('Đồ dùng có thể gây nguy hiểm', 'Nếu dùng không cẩn thận, những đồ dùng này có thể gây nguy hiểm.', 'bang', [
            ['Đồ dùng sắc nhọn', [['Ví dụ', ['dao', 'kéo', 'dĩa']]]],
            ['Đồ dùng điện, đồ dùng nóng', [['Ví dụ', ['lò vi sóng', 'ổ điện, nhất là ổ điện bị chập', 'bàn là đang nóng', 'nồi cơm đang nấu', 'ấm điện đang sôi', 'vòi nước nóng']]]]]),
          doc('Sử dụng đồ dùng an toàn', 'Đây là những việc làm giúp dùng đồ dùng trong nhà an toàn.',
            ['Cầm dao, kéo, dĩa đúng cách.', 'Lau nồi cơm trước khi nấu.', 'Không mở nắp khi nồi cơm, ấm điện đang sôi.', 'Không mở lò vi sóng khi đang hoạt động.', 'Ngắt các thiết bị điện khi ra khỏi nhà hoặc khi có mưa, bão.', 'Không cầm phích cắm vào ổ điện khi tay ướt.', 'Không nô đùa trong bếp khi đang nấu ăn.']),
          tro('An toàn hay chưa an toàn?', 'Nghe việc làm, rồi chọn: nên làm hay không nên làm.', [
            nn('Tay ướt cầm phích cắm vào ổ điện', false, 'có thể bị điện giật'),
            nn('Trẻ nô đùa trong bếp khi đang nấu ăn', false, 'có thể bị bỏng'),
            nn('Cầm dao đúng cách', true, 'để không bị đứt tay'),
            nn('Ngắt các thiết bị điện khi ra khỏi nhà', true, 'để đảm bảo an toàn')]),
          tro('Điều gì có thể xảy ra?', 'Nghe tình huống, đoán điều có thể xảy ra.', [
            q('Phích nước nóng bị đổ. Điều gì có thể xảy ra?', 'Bị bỏng', ['Không sao cả'], 'Phích nước nóng bị đổ có thể gây bỏng'),
            q('Chọc vật bằng kim loại vào ổ điện. Điều gì có thể xảy ra?', 'Bị điện giật', ['Không sao cả'], 'Chọc vật bằng kim loại vào ổ điện có thể bị điện giật'),
            q('Dùng điện thoại khi đang sạc pin có an toàn không?', 'Không an toàn', ['An toàn'], 'Dùng điện thoại khi đang sạc pin là không an toàn'),
            q('Bình hoa để trên bàn có thể gây nguy hiểm gì?', 'Có thể bị đổ, vỡ', ['Không gây nguy hiểm'], 'Bình hoa để trên bàn có thể bị đổ, vỡ')]),
          noi('Thực hành: xử lý tình huống', 'Cùng bạn nói cách xử lý từng tình huống nguy hiểm.',
            ['Với mỗi tình huống: điều gì có thể xảy ra? Em sẽ làm gì để phòng tránh?', 'Khi em hoặc người nhà bị thương, báo ngay cho người lớn để được giúp đỡ.']),
          noi('Vận dụng: dùng đồ dùng an toàn', 'Nói về đồ dùng trong nhà em và cách dùng an toàn.',
            ['Kể tên 3 đồ dùng, thiết bị trong nhà em và lưu ý khi dùng để đảm bảo an toàn.', 'Về nhà: tìm trong nhà những đồ dùng, thiết bị nếu dùng không cẩn thận có thể gây nguy hiểm.', 'Nhắc người thân sử dụng an toàn đồ dùng, thiết bị trong gia đình.'])],
        cau_hoi: [
          q('Nhà sàn trong bài có ở vùng nào?', 'Miền núi phía Bắc và Tây Nguyên', ['Chỉ ở vùng sông nước'], 'Nhà sàn có ở miền núi phía Bắc và Tây Nguyên'),
          q('Nhà ở là nơi để làm gì?', 'Nơi gia đình chung sống', ['Nơi họp chợ', 'Nơi học tập của cả lớp'], 'Tất cả các nhà đều là nơi gia đình chung sống'),
          q('Đồ dùng nào có thể gây đứt tay?', 'Dao, kéo', ['Gối, chăn', 'Sách, vở'], 'Dao, kéo dùng không cẩn thận có thể gây đứt tay'),
          nn('Mở nắp nồi cơm khi đang sôi', false, 'có thể bị bỏng'),
          nn('Mở lò vi sóng khi đang hoạt động', false, 'không an toàn'),
          nn('Ngắt các thiết bị điện khi có mưa, bão', true, 'để đảm bảo an toàn'),
          q('Phích nước nóng bị đổ có thể gây gì?', 'Bỏng', ['Cảm lạnh', 'Không sao'], 'Phích nước nóng bị đổ có thể gây bỏng'),
          q('Khi em hoặc người nhà bị thương, em nên làm gì?', 'Báo ngay cho người lớn', ['Giấu đi, không nói với ai'], 'Báo ngay cho người lớn để được giúp đỡ')],
        ghi_chu: ['Lý do trong các câu “nên làm, không nên làm” (bị điện giật, bị bỏng, đứt tay) là lời giải tự viết; tài liệu GV chỉ gọi là tình huống an toàn, chưa an toàn, nguy hiểm.', 'Tài liệu GV không tả nội dung hình 13–16 (cụm từ cho phù hợp với hình) nên ứng dụng chưa có bài tập này.', 'Cách xử lý khi bị thương: ứng dụng chỉ ghi “báo ngay cho người lớn”; GV bổ sung cách sơ cứu theo TLH nếu có.']
      })),

    /* ---------- Bài 4. Giữ vệ sinh nhà ở và phòng tránh ngộ độc khi ở nhà (tr.24–28) ---------- */
    bai(4, 'Giữ vệ sinh nhà ở và phòng tránh ngộ độc khi ở nhà', '24–28', 20,
      ['Giải thích được tại sao phải sắp xếp đồ dùng cá nhân gọn gàng, ngăn nắp và giữ sạch sẽ nhà ở (GV tr.24).', 'Đề xuất và thực hiện được các việc làm để giữ nhà ở gọn gàng, ngăn nắp, sạch sẽ (GV tr.24).', 'Thu thập được một số thông tin về đồ dùng và thức ăn, đồ uống nếu không được cất giữ, bảo quản cẩn thận có thể gây ngộ độc (GV tr.24).', 'Đề xuất và thực hiện được những việc làm để phòng tránh ngộ độc; đưa ra được cách xử lý tình huống khi bản thân hoặc người nhà bị ngộ độc (GV tr.24).'],
      () => ({
        buoc: [
          noi('Mở đầu: nhà sạch thì mát', 'Nghe câu tục ngữ, rồi nói cảm nghĩ của em.',
            ['Câu tục ngữ: “Nhà sạch thì mát, bát sạch ngon cơm.”', 'Em hiểu câu tục ngữ này thế nào? Em có đồng ý không?']),
          doc('Giữ nhà cửa gọn gàng, sạch sẽ', 'Đây là những việc nên làm thường xuyên để giữ vệ sinh nhà ở.',
            ['Sắp xếp quần áo, sách vở đúng chỗ.', 'Lau dọn, vệ sinh bàn ghế, nhà cửa.', 'Đi vệ sinh đúng nơi quy định.', 'Không khạc nhổ bừa bãi.', 'Hằng ngày, mỗi chúng ta cần sắp xếp đồ dùng cá nhân gọn gàng và giữ nhà ở ngăn nắp, sạch sẽ.']),
          tro('Gọn gàng hay bừa bãi?', 'Nghe việc làm, rồi chọn: nên làm hay không nên làm.', [
            nn('Sắp xếp quần áo, sách vở đúng chỗ', true, 'nhà ở gọn gàng, ngăn nắp'),
            nn('Dùng giấy vệ sinh, giấy trắng lãng phí', false, 'làm nhà ở bừa bãi, mất vệ sinh'),
            nn('Khạc nhổ bừa bãi', false, 'làm mất vệ sinh'),
            q('Phòng ngủ lộn xộn, mất vệ sinh. Em nên làm gì?', 'Dọn dẹp, sắp xếp lại gọn gàng', ['Để nguyên như vậy'], 'Em nên dọn dẹp, sắp xếp phòng gọn gàng, sạch sẽ')]),
          sodo('Nguyên nhân gây ngộ độc qua đường ăn uống', 'Nghe cô đọc những nguyên nhân có thể gây ngộ độc.', 'bang', [
            ['Thức ăn, đồ uống', [['Ví dụ', ['thức ăn ôi thiu', 'hoa quả bị hỏng hoặc hoa quả độc', 'nước ngọt, sữa để lâu', 'thức ăn, đồ uống quá hạn sử dụng', 'nước chưa đun sôi']]]],
            ['Cất giữ, sử dụng chưa đúng', [['Ví dụ', ['thức ăn không đậy lồng bàn', 'thức ăn không bảo quản trong tủ lạnh', 'hóa chất dùng không đúng cách']]]]]),
          tro('Có thể gây ngộ độc không?', 'Chọn câu trả lời đúng.', [
            q('Ăn thức ăn ôi thiu có thể bị gì?', 'Bị ngộ độc', ['Khỏe mạnh hơn'], 'Thức ăn ôi thiu là nguyên nhân dẫn đến ngộ độc'),
            q('Uống nước thế nào để phòng ngộ độc?', 'Uống nước đã đun sôi', ['Uống nước chưa đun sôi'], 'Nước chưa đun sôi có thể gây ngộ độc; cần uống nước đã đun sôi'),
            q('Trước khi uống sữa, nước ngọt, em cần xem gì trên vỏ hộp?', 'Hạn sử dụng', ['Màu của vỏ hộp'], 'Đồ uống quá hạn sử dụng có thể gây ngộ độc'),
            q('Muốn biết nguyên nhân gây ngộ độc, em có thể hỏi ai?', 'Hỏi bác sĩ, người thân', ['Không cần hỏi ai'], 'Có thể hỏi người thân, bác sĩ, xem báo, ti vi hoặc tìm trên internet')]),
          doc('Phòng tránh ngộ độc qua đường ăn uống', 'Đây là những việc làm giúp phòng tránh ngộ độc.',
            ['Ăn chín, uống sôi.', 'Cất giữ, bảo quản thức ăn, đồ uống, đồ dùng đảm bảo vệ sinh.', 'Rửa và gọt vỏ quả khi ăn.', 'Luộc kỹ măng trước khi chế biến.', 'Không ăn các loại quả khi không rõ nguồn gốc.', 'Sử dụng thuốc theo đúng hướng dẫn của bác sĩ.']),
          tro('Phòng tránh ngộ độc', 'Nghe việc làm, rồi chọn: nên làm hay không nên làm.', [
            nn('Ăn quả lạ không rõ nguồn gốc', false, 'có thể bị ngộ độc'),
            nn('Luộc kỹ măng trước khi chế biến', true, 'để phòng tránh ngộ độc'),
            nn('Tự ý uống thuốc, không theo hướng dẫn của bác sĩ', false, 'có thể bị ngộ độc'),
            nn('Đậy thức ăn bằng lồng bàn', true, 'để giữ thức ăn sạch sẽ')]),
          noi('Thực hành: khi người thân bị ngộ độc', 'Cùng bạn thảo luận: nếu người thân bị ngộ độc thức ăn, em sẽ làm gì?',
            ['Nếu người thân bị ngộ độc thức ăn, em sẽ làm gì? Nói với bạn.', 'Báo ngay cho người lớn; khi cần, gọi cấp cứu 115 hoặc đưa người bệnh đến cơ sở y tế gần nhất.', 'Xem các hình trong phần “Bạn có biết” của tài liệu học để biết cách xử lý ngay khi bị ngộ độc.']),
          noi('Vận dụng: nói với người thân', 'Nói với người thân những việc cần làm để phòng tránh ngộ độc.',
            ['Nói với người thân những việc cần làm để phòng tránh ngộ độc qua đường ăn uống.', 'Về nhà: giữ vệ sinh nhà ở; phòng tránh ngộ độc qua đường ăn uống và nhắc mọi người trong gia đình cùng thực hiện.'])],
        cau_hoi: [
          q('Vì sao cần giữ nhà ở gọn gàng, sạch sẽ?', 'Để nhà thoáng mát, sạch sẽ, khỏe mạnh', ['Để được khen', 'Không cần giữ'], 'Nhà sạch thì mát; giữ nhà gọn gàng, sạch sẽ giúp mọi người sống khỏe'),
          nn('Lau dọn, vệ sinh bàn ghế, nhà cửa', true, 'giữ nhà ở sạch sẽ'),
          nn('Đi vệ sinh đúng nơi quy định', true, 'giữ vệ sinh nhà ở'),
          q('Thức ăn nào có thể gây ngộ độc?', 'Thức ăn ôi thiu', ['Cơm vừa nấu chín', 'Rau đã rửa sạch, nấu chín'], 'Thức ăn ôi thiu có thể gây ngộ độc'),
          q('Câu nào giúp phòng tránh ngộ độc?', 'Ăn chín, uống sôi', ['Ăn sống, uống nước lã'], 'Ăn chín, uống sôi để phòng tránh ngộ độc'),
          q('Trước khi chế biến măng, cần làm gì?', 'Luộc kỹ măng', ['Ăn sống luôn'], 'Luộc kỹ măng trước khi chế biến để phòng tránh ngộ độc'),
          q('Dùng thuốc thế nào cho đúng?', 'Theo đúng hướng dẫn của bác sĩ', ['Tự ý uống nhiều cho nhanh khỏi'], 'Sử dụng thuốc theo đúng hướng dẫn của bác sĩ'),
          q('Người thân bị ngộ độc thức ăn, em làm gì trước tiên?', 'Báo ngay cho người lớn', ['Không nói với ai'], 'Báo ngay cho người lớn; khi cần, gọi cấp cứu 115 hoặc đưa đến cơ sở y tế')],
        ghi_chu: ['Tài liệu GV không tả các bước xử lý ngay trong phần “Bạn có biết” (chưa có TLH). Ứng dụng tự ghi: “báo ngay cho người lớn; khi cần, gọi cấp cứu 115 hoặc đưa đến cơ sở y tế gần nhất” – 115 là số cấp cứu y tế; GV duyệt và bổ sung theo TLH.', 'Câu “Vì sao cần giữ nhà ở gọn gàng, sạch sẽ?” có lời giải tự viết theo câu tục ngữ mở đầu bài; GV chỉnh nếu cần.']
      })),

    /* ---------- Bài 5. Ôn tập chủ đề Gia đình (tr.29–31) ---------- */
    bai(5, 'Ôn tập chủ đề Gia đình', '29–31', 15,
      ['Hệ thống được kiến thức đã học về chủ đề Gia đình (GV tr.29).', 'Xử lý tình huống đảm bảo vệ sinh và phòng tránh ngộ độc qua đường ăn uống (GV tr.29).'],
      () => ({
        buoc: [
          noi('Mở đầu: nhớ lại chủ đề Gia đình', 'Giới thiệu một điều em đã học trong chủ đề Gia đình.',
            ['Giới thiệu một điều em đã học trong chủ đề Gia đình bằng cách nói, viết, vẽ hoặc cho xem ảnh.']),
          sodo('Sơ đồ ôn tập chủ đề Gia đình', 'Nhìn sơ đồ, nhớ lại những điều đã học.', 'bang', [
            ['Gia đình', [['Thành viên', ['bố, mẹ, các con', 'có gia đình có cả ông, bà']], ['Yêu thương', ['chia sẻ việc nhà', 'quan tâm, chăm sóc nhau']]]],
            ['Nghề nghiệp', [['Có thu nhập', ['nghề nông', 'may mặc', 'nghề rèn', 'làm muối']], ['Tình nguyện', ['khám chữa bệnh miễn phí', 'dạy học miễn phí']]]],
            ['Nhà ở', [['An toàn', ['dùng đồ dùng đúng cách']], ['Vệ sinh', ['nhà gọn gàng, sạch sẽ', 'ăn chín, uống sôi']]]]]),
          noi('Thực hành: gia đình và nghề nghiệp', 'Giới thiệu với bạn trong nhóm theo các câu gợi ý.',
            ['Giới thiệu các thành viên trong gia đình em.', 'Kể những việc làm thể hiện sự chia sẻ việc nhà, yêu thương nhau.', 'Kể công việc, nghề nghiệp của các thành viên trong gia đình.', 'Sau này em mong muốn làm công việc, nghề nghiệp gì?', 'Ghi nhớ: Gia đình có nhiều thành viên. Mỗi thành viên có các công việc, nghề nghiệp khác nhau. Công việc, nghề nghiệp nào tạo ra của cải vật chất cho gia đình và xã hội đều đáng trân trọng.']),
          noi('Thực hành: nhà ở, an toàn, vệ sinh', 'Thảo luận với bạn theo các câu gợi ý.',
            ['Tả ngôi nhà và cảnh quan xung quanh nơi em sống.', 'Nói những việc nên làm để sử dụng đồ dùng trong gia đình an toàn.', 'Nêu những việc nên làm để phòng tránh ngộ độc qua đường ăn uống.']),
          tro('Ôn tập chủ đề Gia đình', 'Chọn câu trả lời đúng.', [
            q('May mặc là nghề có thu nhập hay công việc tình nguyện?', 'Nghề có thu nhập', ['Công việc tình nguyện'], 'May mặc là nghề có thu nhập'),
            q('Người làm công việc tình nguyện có nhận lương không?', 'Không nhận lương', ['Có nhận lương'], 'Công việc tình nguyện là tự nguyện, không nhận lương'),
            nn('Không mở nắp nồi cơm khi đang sôi', true, 'để không bị bỏng'),
            nn('Để thức ăn thừa không đậy', false, 'thức ăn dễ bị bẩn, ôi thiu'),
            q('Câu nào đúng về nhà ở?', 'Nhà nào cũng là nơi gia đình chung sống', ['Nhà nào cũng là nhà sàn'], 'Tất cả các nhà đều là nơi gia đình chung sống')]),
          tro('Xử lý tình huống', 'Nghe tình huống, chọn cách ứng xử phù hợp.', [
            q('Bà bị ốm. Em nên làm gì?', 'Hỏi thăm, chăm sóc bà', ['Làm ồn cạnh bà', 'Mặc kệ bà'], 'Khi người thân bị ốm, em hỏi thăm, chăm sóc và báo cho người lớn'),
            q('Em trai đau bụng sau khi ăn thức ăn ôi thiu. Em nên làm gì?', 'Báo ngay cho người lớn', ['Cho em ăn tiếp', 'Không nói với ai'], 'Báo ngay cho người lớn; khi cần, đưa em đến cơ sở y tế'),
            q('Thấy em nhỏ nghịch ổ điện. Em nên làm gì?', 'Ngăn em lại, nói cho người lớn biết', ['Đứng xem'], 'Nghịch ổ điện rất nguy hiểm: ngăn em lại và nói cho người lớn biết')]),
          noi('Vận dụng: tuyên truyền và cam kết', 'Cùng nhóm làm sản phẩm, rồi viết cam kết của em.',
            ['Cùng nhóm vẽ áp phích tuyên truyền giữ vệ sinh nhà ở và phòng tránh ngộ độc qua đường ăn uống.', 'Sắp xếp ảnh các công việc có thu nhập và công việc tình nguyện thành một bảng để giới thiệu với bạn.', 'Viết cam kết giữ nhà cửa gọn gàng, sạch sẽ.', 'Về nhà: ôn lại chủ đề; làm việc thể hiện yêu thương; giữ an toàn khi dùng đồ dùng; giữ vệ sinh để phòng tránh ngộ độc.'])],
        cau_hoi: [
          q('Mỗi gia đình thường có những ai?', 'Bố, mẹ và các con', ['Chỉ có ông bà', 'Chỉ có các con'], 'Mỗi gia đình thường có bố, mẹ và các con; cũng có gia đình có cả ông, bà'),
          nn('Chia sẻ việc nhà với bố mẹ', true, 'đó là việc làm thể hiện yêu thương'),
          q('Dạy học miễn phí là công việc gì?', 'Công việc tình nguyện', ['Nghề có thu nhập'], 'Dạy học miễn phí là công việc tình nguyện'),
          q('Các ngôi nhà khác nhau giống nhau ở điểm nào?', 'Đều là nơi gia đình chung sống', ['Đều là nhà sàn', 'Đều ở vùng sông nước'], 'Tất cả các nhà đều là nơi gia đình chung sống'),
          nn('Tay ướt cầm phích cắm vào ổ điện', false, 'có thể bị điện giật'),
          q('Câu nào giúp phòng tránh ngộ độc?', 'Ăn chín, uống sôi', ['Ăn sống, uống nước lã'], 'Ăn chín, uống sôi để phòng tránh ngộ độc'),
          nn('Sắp xếp quần áo, sách vở đúng chỗ', true, 'nhà ở gọn gàng, ngăn nắp'),
          q('Người thân bị ngộ độc thức ăn, em làm gì trước tiên?', 'Báo ngay cho người lớn', ['Không nói với ai'], 'Báo ngay cho người lớn; khi cần, gọi cấp cứu 115 hoặc đưa đến cơ sở y tế')],
        ghi_chu: ['Tài liệu GV không tả cụ thể tình huống hình 6, 7 (người nhà bị bệnh, bị ngộ độc): các tình huống ở bước “Xử lý tình huống” là tình huống tự đặt, GV duyệt hoặc thay bằng tranh TLH.', 'Sơ đồ ôn tập do ứng dụng tóm tắt từ Bài 1–4; GV chỉnh theo sơ đồ của lớp.']
      })),

    /* ================= CHỦ ĐỀ CỘNG ĐỒNG ĐỊA PHƯƠNG ================= */
    /* ---------- Bài 6. Các thành viên, nhiệm vụ của một số thành viên trong lớp học (tr.32–35) ---------- */
    bai(6, 'Các thành viên, nhiệm vụ của một số thành viên trong lớp học', '32–35', 15,
      ['Xác định được các thành viên trong lớp học và nhiệm vụ của một số thành viên (GV tr.32).', 'Kể được tên các hoạt động chính trong lớp học, nêu được cảm nhận của bản thân khi tham gia các hoạt động đó (GV tr.32).', 'Thể hiện được tình cảm và cách ứng xử phù hợp với bạn bè, GV và các thành viên khác trong nhà trường (GV tr.32).'],
      () => ({
        buoc: [
          noi('Mở đầu: lớp học của em', 'Kể với bạn về các thành viên trong lớp học của em.',
            ['Lớp học của em có những ai?', 'Em có thể nói, viết, vẽ hoặc cho bạn xem ảnh lớp học.']),
          doc('Các thành viên trong lớp học', 'Lớp học có nhiều thành viên, mỗi người có nhiệm vụ riêng.',
            ['Lớp học thường có thầy, cô giáo và học viên.', 'Trong lớp có lớp trưởng, lớp phó, tổ trưởng…', 'Mỗi thành viên có nhiệm vụ riêng.']),
          tro('Lớp học có những ai?', 'Chọn câu trả lời đúng.', [
            q('Lớp học thường có những ai?', 'Thầy, cô giáo và học viên', ['Chỉ có học viên', 'Chỉ có thầy, cô giáo'], 'Lớp học thường có thầy, cô giáo và học viên'),
            q('Lớp trưởng, lớp phó, tổ trưởng là ai?', 'Học viên trong lớp', ['Người bán hàng', 'Bác sĩ'], 'Lớp trưởng, lớp phó, tổ trưởng là học viên trong lớp'),
            q('Ở lớp học, trường học, ai có nhiệm vụ riêng?', 'Mỗi người đều có nhiệm vụ riêng', ['Chỉ thầy, cô giáo', 'Không ai cả'], 'Ở lớp học, trường học, mỗi người đều có nhiệm vụ riêng')]),
          noi('Thực hành: tổ em, lớp em', 'Giới thiệu với bạn trong nhóm về tổ em, lớp em.',
            ['Giới thiệu các thành viên trong tổ em, lớp em và nhiệm vụ của họ.', 'Kể tên các hoạt động trong lớp học của em. Khi tham gia, em cảm thấy thế nào?', 'Giờ ra chơi, mọi người có thể trao đổi về công việc, cuộc sống với nhau.']),
          doc('Lớp học thân yêu', 'Nghe lời chốt của Mặt Trời.',
            ['Ở lớp học, trường học, mỗi người đều có nhiệm vụ riêng.', 'Bạn cần kính trọng và biết ơn thầy, cô giáo, các cán bộ quản lý và nhân viên của nhà trường.', 'Ứng xử hòa nhã với bạn bè, hỗ trợ lẫn nhau trong học tập và cuộc sống.']),
          tro('Ứng xử trong lớp học', 'Nghe việc làm, rồi chọn: nên làm hay không nên làm.', [
            nn('Chào hỏi lễ phép thầy, cô giáo', true, 'thể hiện sự kính trọng'),
            nn('Giúp bạn ôn lại bài khi bạn nghỉ học', true, 'đó là hỗ trợ nhau trong học tập'),
            nn('Cãi nhau to tiếng với bạn trong lớp', false, 'cần ứng xử hòa nhã với bạn bè'),
            nn('Cảm ơn bác bảo vệ, cô lao công của trường', true, 'thể hiện sự biết ơn nhân viên nhà trường')]),
          noi('Thực hành: tình cảm với lớp học', 'Kể với bạn trong nhóm.',
            ['Kể những việc em đã làm thể hiện tình cảm với bạn bè, thầy cô và các thành viên khác trong trường.', 'Lúc ra chơi, các thành viên trong lớp em thường làm gì?']),
          noi('Vận dụng: việc làm đáng nhớ', 'Chia sẻ với các bạn một việc làm đáng nhớ.',
            ['Chia sẻ một việc em đã làm trong lớp học thể hiện tình cảm với các thành viên, để lại cho em nhiều cảm xúc nhất.', 'Về nhà: hoàn thành các công việc thầy, cô giáo giao; học bù những bài bị thiếu khi không đến lớp được.'])],
        cau_hoi: [
          q('Lớp học thường có những ai?', 'Thầy, cô giáo và học viên', ['Chỉ có học viên', 'Chỉ có thầy, cô giáo'], 'Lớp học thường có thầy, cô giáo và học viên'),
          q('Người nào là thành viên của lớp học?', 'Lớp trưởng', ['Người bán hàng ở chợ'], 'Lớp trưởng là thành viên của lớp học'),
          q('Với thầy, cô giáo, em cần làm gì?', 'Kính trọng và biết ơn', ['Không chào hỏi'], 'Bạn cần kính trọng và biết ơn thầy, cô giáo'),
          q('Với bạn bè, em cần ứng xử thế nào?', 'Hòa nhã, hỗ trợ lẫn nhau', ['Hay cãi nhau', 'Không giúp ai'], 'Ứng xử hòa nhã với bạn bè, hỗ trợ lẫn nhau trong học tập và cuộc sống'),
          nn('Giúp bạn ôn lại bài khi bạn nghỉ học', true, 'đó là hỗ trợ nhau trong học tập'),
          nn('Cãi nhau to tiếng với bạn trong lớp', false, 'cần ứng xử hòa nhã với bạn bè'),
          q('Ai cần được em kính trọng, biết ơn trong trường?', 'Thầy cô, cán bộ quản lý, nhân viên', ['Không ai cả'], 'Bạn cần kính trọng và biết ơn thầy, cô giáo, các cán bộ quản lý và nhân viên của nhà trường'),
          q('Khi không đến lớp được, em nên làm gì?', 'Học bù bài bị thiếu', ['Bỏ qua bài đó'], 'Em nên học bù những bài bị thiếu khi không đến lớp được')],
        ghi_chu: ['Tài liệu GV không nêu nhiệm vụ cụ thể của lớp trưởng, lớp phó, tổ trưởng nên ứng dụng chỉ nói “mỗi thành viên có nhiệm vụ riêng”; GV bổ sung theo lớp mình.', 'Tình huống ở bước “Ứng xử trong lớp học” là tình huống tự đặt theo ý hình 5–8 và lời chốt Mặt Trời; GV duyệt hoặc thay bằng tranh TLH.']
      })),

    /* ---------- Bài 7. Một số công việc của người dân trong cộng đồng (tr.36–38) ---------- */
    bai(7, 'Một số công việc của người dân trong cộng đồng', '36–38', 15,
      ['Nêu được một số công việc của người dân trong cộng đồng và đóng góp của những công việc đó cho xã hội (GV tr.36).', 'Thực hiện được một số việc làm để đóng góp cho cộng đồng địa phương (GV tr.36).'],
      () => ({
        buoc: [
          noi('Mở đầu: công việc của bác hàng xóm', 'Kể với người thân, bạn bè về công việc của những người sống quanh em.',
            ['Bác hàng xóm nhà em làm công việc gì? Kể với người thân.', 'Giới thiệu công việc của người dân nơi em sống bằng cách nói, viết, vẽ hoặc cho xem ảnh.']),
          doc('Công việc của người dân trong cộng đồng', 'Mỗi người trong cộng đồng đều có công việc của mình.',
            ['Mỗi người đều có công việc của mình.', 'Người dân trong cộng đồng làm các công việc khác nhau.', 'Các công việc đem lại lợi ích cho xã hội đều đáng quý.', 'Chúng ta cần biết ơn và trân trọng công việc của mọi người.']),
          tro('Công việc này đóng góp gì?', 'Nghe tên công việc, chọn đóng góp của công việc đó.', [
            q('Người trồng lúa, trồng rau đóng góp gì cho cộng đồng?', 'Làm ra lương thực, thực phẩm', ['Khám chữa bệnh', 'Dạy học'], 'Người trồng lúa, trồng rau làm ra lương thực, thực phẩm'),
            q('Người thu gom rác đóng góp gì cho cộng đồng?', 'Giữ cho nơi ở sạch sẽ', ['Làm ra lúa gạo', 'Dạy học'], 'Người thu gom rác giữ cho nơi ở sạch sẽ'),
            q('Thầy, cô giáo đóng góp gì cho cộng đồng?', 'Dạy chữ, dạy kiến thức', ['Bán hàng', 'Làm muối'], 'Thầy, cô giáo dạy chữ, dạy kiến thức cho mọi người'),
            q('Bác sĩ đóng góp gì cho cộng đồng?', 'Khám, chữa bệnh cho mọi người', ['Thu gom rác', 'Dệt vải'], 'Bác sĩ khám, chữa bệnh cho mọi người')]),
          noi('Thực hành: công việc ở nơi em sống', 'Thảo luận với bạn trong nhóm.',
            ['Nêu các công việc của người dân nơi em sống và đóng góp của các công việc đó cho cộng đồng.', 'Kể một việc em đã làm để đóng góp cho nơi mình đang sống.', 'Mọi người nên tham gia các công việc phù hợp để đóng góp cho cộng đồng, xã hội.']),
          tro('Ứng xử với công việc của mọi người', 'Nghe việc làm, rồi chọn: nên làm hay không nên làm.', [
            nn('Cùng hàng xóm dọn vệ sinh đường làng', true, 'góp phần làm sạch nơi ở'),
            nn('Chê bai công việc của người khác', false, 'cần trân trọng công việc của mọi người'),
            nn('Cảm ơn người đã giúp đỡ mình', true, 'thể hiện sự biết ơn')]),
          noi('Vận dụng: công việc em yêu thích', 'Chia sẻ với bạn, rồi lập kế hoạch đóng góp cho cộng đồng.',
            ['Chia sẻ một công việc em yêu thích. Công việc đó đóng góp gì cho cộng đồng? Vì sao em thích?', 'Lập kế hoạch và thực hiện một việc đóng góp cho cộng đồng địa phương.', 'Về nhà: làm những công việc phù hợp với bản thân tại nơi mình sinh sống.'])],
        cau_hoi: [
          q('Người dân trong cộng đồng làm công việc thế nào?', 'Các công việc khác nhau', ['Ai cũng làm một việc giống nhau'], 'Người dân trong cộng đồng làm các công việc khác nhau'),
          q('Công việc nào đáng quý?', 'Công việc đem lại lợi ích cho xã hội', ['Chỉ công việc nhiều tiền'], 'Các công việc đem lại lợi ích cho xã hội đều đáng quý'),
          q('Chúng ta cần làm gì với công việc của mọi người?', 'Biết ơn và trân trọng', ['Chê bai', 'Không quan tâm'], 'Chúng ta cần biết ơn và trân trọng công việc của mọi người'),
          q('Người thu gom rác đóng góp gì cho cộng đồng?', 'Giữ cho nơi ở sạch sẽ', ['Làm ra lúa gạo', 'Dạy học'], 'Người thu gom rác giữ cho nơi ở sạch sẽ'),
          q('Bác sĩ đóng góp gì cho cộng đồng?', 'Khám, chữa bệnh cho mọi người', ['Thu gom rác', 'Dệt vải'], 'Bác sĩ khám, chữa bệnh cho mọi người'),
          nn('Cùng hàng xóm dọn vệ sinh đường làng', true, 'góp phần làm sạch nơi ở'),
          nn('Chê bai công việc của người khác', false, 'cần trân trọng công việc của mọi người'),
          q('Em có thể đóng góp cho cộng đồng không?', 'Có, bằng những việc phù hợp với em', ['Không, chỉ người lớn mới làm được'], 'Mọi người nên tham gia các công việc phù hợp để đóng góp cho cộng đồng')],
        ghi_chu: ['Tài liệu GV không nêu tên công việc trong hình 1–6. Các công việc ở trò chơi “Công việc này đóng góp gì?” (trồng lúa, thu gom rác, thầy cô giáo, bác sĩ) là ví dụ tự chọn, có liên hệ Bài 2: GV thay bằng công việc trong TLH hoặc ở địa phương.', 'Tình huống ở bước “Ứng xử với công việc của mọi người” là tình huống tự đặt (tài liệu GV không tả hình tình huống).']
      })),

    /* ---------- Bài 8. Một số hoạt động mua bán hàng hóa, lễ hội ở địa phương (tr.39–41) ---------- */
    bai(8, 'Một số hoạt động mua bán hàng hóa, lễ hội ở địa phương', '39–41', 20,
      ['Giới thiệu được tên, thời gian diễn ra một lễ hội truyền thống ở địa phương và nêu được cảm xúc khi tham gia lễ hội đó (GV tr.39).', 'Kể được một số công việc của các thành viên trong gia đình, người dân cho lễ hội đó (GV tr.39).', 'Nêu được cách mua, bán hàng hóa trong cửa hàng, chợ, siêu thị hoặc trung tâm thương mại và lý do vì sao phải lựa chọn hàng hóa trước khi mua (GV tr.39).'],
      () => ({
        buoc: [
          noi('Mở đầu: trang phục đi lễ hội', 'Kể với bạn về việc chuẩn bị đi lễ hội của gia đình em.',
            ['Giới thiệu một bộ trang phục em đã mua để chuẩn bị cho một lễ hội ở địa phương.', 'Em đã mua trang phục đó ở đâu?']),
          doc('Lễ hội ở địa phương', 'Lễ hội mừng năm mới là một lễ hội ở địa phương.',
            ['Lễ hội mừng năm mới là một lễ hội ở địa phương.', 'Để chuẩn bị cho lễ hội, các thành viên trong gia đình và người dân đều có công việc của mình.', 'Khi tham gia lễ hội, em cảm thấy thế nào?']),
          noi('Thực hành: giới thiệu một lễ hội', 'Giới thiệu với bạn trong nhóm về một lễ hội ở địa phương em.',
            ['Tên lễ hội là gì?', 'Lễ hội diễn ra vào thời gian nào?', 'Lễ hội được tổ chức ở đâu?', 'Trong lễ hội có những hoạt động gì?', 'Gia đình em và người dân làm những công việc gì cho lễ hội?', 'Cảm xúc của em khi tham gia lễ hội?']),
          doc('Lựa chọn và mua bán hàng hóa', 'Nghe cách lựa chọn và mua bán hàng hóa.',
            ['Có thể mua hàng ở chợ, cửa hàng, siêu thị hoặc trung tâm thương mại.', 'Khi lựa chọn hàng hóa cần lưu ý về giá, chất lượng và hạn sử dụng của món hàng.', 'Kiểm tra hàng hóa trước khi mua.', 'Chúng ta có thể trả tiền cho người bán hàng hoặc nhân viên thu ngân ở quầy thanh toán, tùy vào nơi mua bán hàng hóa.']),
          tro('Đi mua hàng', 'Chọn câu trả lời đúng.', [
            q('Khi chọn hàng hóa, cần lưu ý điều gì?', 'Giá, chất lượng và hạn sử dụng', ['Không cần lưu ý gì'], 'Khi lựa chọn hàng hóa cần lưu ý về giá, chất lượng và hạn sử dụng'),
            q('Ở siêu thị, em trả tiền ở đâu?', 'Quầy thanh toán', ['Không cần trả tiền'], 'Ở siêu thị, trả tiền cho nhân viên thu ngân ở quầy thanh toán'),
            q('Ở chợ, em thường trả tiền cho ai?', 'Người bán hàng', ['Không cần trả tiền'], 'Ở chợ, trả tiền cho người bán hàng'),
            q('Vì sao cần kiểm tra hàng hóa trước khi mua?', 'Để mua được hàng tốt, còn hạn', ['Không cần kiểm tra'], 'Kiểm tra hàng hóa trước khi mua để chọn được hàng tốt, còn hạn sử dụng'),
            nn('Mua hộp sữa đã quá hạn sử dụng vì giá rẻ', false, 'hàng quá hạn có thể gây ngộ độc')]),
          noi('Thực hành: em đi mua hàng', 'Thảo luận với bạn theo các câu gợi ý.',
            ['Em đã mua hàng hóa ở những đâu? Em đã làm gì khi mua hàng?', 'Mua hàng ở chợ, cửa hàng, siêu thị, trung tâm thương mại có gì khác nhau?', 'Vì sao cần lựa chọn hàng hóa trước khi mua?']),
          noi('Vận dụng: mua bán hàng hóa', 'Kể với bạn về việc mua bán hàng hóa của em.',
            ['Kể về những lần em mua bán hàng hóa.', 'Chia sẻ với bạn bè, người thân cách mua, bán hàng trực tuyến qua điện thoại thông minh và máy tính.', 'Về nhà: cùng gia đình, người thân mua bán hàng hóa; chia sẻ cách mua bán với họ.'])],
        cau_hoi: [
          q('Lễ hội trong bài là lễ hội gì?', 'Lễ hội mừng năm mới', ['Lễ khai giảng', 'Lễ cưới'], 'Lễ hội trong bài là lễ hội mừng năm mới'),
          q('Khi giới thiệu lễ hội, em nói những gì?', 'Tên, thời gian, nơi tổ chức, hoạt động', ['Chỉ nói tên của em'], 'Giới thiệu tên lễ hội, thời gian, nơi tổ chức, các hoạt động và cảm xúc của em'),
          q('Có thể mua hàng ở đâu?', 'Chợ, cửa hàng, siêu thị', ['Chỉ ở trường học'], 'Có thể mua hàng ở chợ, cửa hàng, siêu thị hoặc trung tâm thương mại'),
          q('Khi chọn hàng hóa, cần lưu ý điều gì?', 'Giá, chất lượng và hạn sử dụng', ['Không cần lưu ý gì'], 'Khi lựa chọn hàng hóa cần lưu ý về giá, chất lượng và hạn sử dụng'),
          q('Ở siêu thị, em trả tiền ở đâu?', 'Quầy thanh toán', ['Không cần trả tiền'], 'Ở siêu thị, trả tiền cho nhân viên thu ngân ở quầy thanh toán'),
          nn('Kiểm tra hàng hóa trước khi mua', true, 'để mua được hàng tốt'),
          nn('Mua hộp sữa đã quá hạn sử dụng vì giá rẻ', false, 'hàng quá hạn có thể gây ngộ độc'),
          q('Có thể mua bán hàng hóa bằng cách nào khác ngoài đến chợ, cửa hàng?', 'Mua bán trực tuyến qua điện thoại, máy tính', ['Không có cách nào khác'], 'Có thể mua, bán hàng trực tuyến qua điện thoại thông minh và máy tính')],
        ghi_chu: ['Tài liệu GV không tả chi tiết hình 1 (a–d) về lễ hội năm mới và hình 2–7 (một số loại hàng hóa) nên ứng dụng không kể tên từng hoạt động, từng món hàng.', 'Tình huống đóng vai (HĐ3) tài liệu GV không tả: ứng dụng chưa có; câu “mua sữa quá hạn vì giá rẻ” là tình huống tự đặt, nối với Bài 4.', 'Chưa có lễ hội của địa phương học viên: GV gửi tên lễ hội để thêm vào bài.']
      })),

    /* ---------- Bài 9. An toàn khi tham gia giao thông (tr.42–45) ---------- */
    bai(9, 'An toàn khi tham gia giao thông', '42–45', 20,
      ['Phân biệt được một số loại biển báo giao thông (biển báo chỉ dẫn, biển báo cấm, biển báo nguy hiểm) và đèn tín hiệu giao thông (GV tr.42).', 'Nêu được quy định khi đi trên một số phương tiện giao thông (xe máy, xe buýt, đò, thuyền…) và chia sẻ với những người xung quanh cùng thực hiện (GV tr.42).', 'Dự đoán được một số tình huống nguy hiểm, các rủi ro có thể xảy ra trên đường và nêu được cách phòng tránh (GV tr.42).'],
      () => ({
        buoc: [
          noi('Mở đầu: tình huống giao thông', 'Kể với bạn về một tình huống giao thông nguy hiểm em đã gặp.',
            ['Kể về một tình huống giao thông nguy hiểm em đã gặp hoặc đã thấy.']),
          sodo('Các loại biển báo giao thông', 'Có các loại biển báo giao thông: biển báo cấm, biển báo nguy hiểm và biển chỉ dẫn. Nghe cô đọc hình dạng, màu sắc của từng loại.', 'bang', [
            ['Biển báo cấm', [['Hình dạng', ['hình tròn']], ['Màu sắc', ['viền đỏ, nền trắng, hình vẽ màu đen']]]],
            ['Biển báo nguy hiểm', [['Hình dạng', ['hình tam giác']], ['Màu sắc', ['viền đỏ, nền vàng, hình vẽ màu đen']]]],
            ['Biển chỉ dẫn', [['Hình dạng', ['hình vuông hoặc hình chữ nhật']], ['Màu sắc', ['nền xanh, hình vẽ màu trắng']]]]]),
          tro('Đây là biển báo gì?', 'Nhớ hình dạng và màu sắc của từng loại biển báo.', [
            q('Biển báo hình tròn, viền đỏ là loại biển gì?', 'Biển báo cấm', ['Biển báo nguy hiểm', 'Biển chỉ dẫn'], 'Biển báo cấm có hình tròn, viền đỏ'),
            q('Biển báo hình tam giác, nền vàng, viền đỏ là loại biển gì?', 'Biển báo nguy hiểm', ['Biển báo cấm', 'Biển chỉ dẫn'], 'Biển báo nguy hiểm có hình tam giác, nền vàng, viền đỏ'),
            q('Biển báo hình vuông hoặc chữ nhật, nền xanh là loại biển gì?', 'Biển chỉ dẫn', ['Biển báo cấm', 'Biển báo nguy hiểm'], 'Biển chỉ dẫn có hình vuông hoặc hình chữ nhật, nền xanh'),
            q('Bài học này nói đến mấy loại biển báo?', 'Ba loại', ['Hai loại', 'Năm loại'], 'Bài học nói đến ba loại: biển báo cấm, biển báo nguy hiểm và biển chỉ dẫn')]),
          doc('Đèn tín hiệu giao thông', 'Nghe ý nghĩa của các màu đèn tín hiệu giao thông.',
            ['Đèn đỏ: cấm đi.', 'Đèn vàng: phải dừng lại trước vạch dừng.', 'Đèn xanh: được đi.', 'Phải tuân thủ biển báo và đèn tín hiệu để giữ an toàn cho mình và mọi người.']),
          tro('Đèn tín hiệu', 'Chọn câu trả lời đúng.', [
            q('Đèn đỏ bật, người đi đường phải làm gì?', 'Dừng lại', ['Đi tiếp', 'Đi nhanh hơn'], 'Đèn đỏ là cấm đi, phải dừng lại'),
            q('Đèn xanh bật thì sao?', 'Được đi', ['Cấm đi'], 'Đèn xanh là được đi'),
            q('Vì sao phải tuân thủ biển báo giao thông?', 'Để giữ an toàn cho mình và mọi người', ['Để đi nhanh hơn', 'Không cần tuân thủ'], 'Tuân thủ biển báo giao thông để giữ an toàn cho mình và mọi người')]),
          doc('Đội mũ bảo hiểm đúng cách', 'Mũ bảo hiểm giúp bảo vệ đầu khi đi xe máy.',
            ['Mũ bảo hiểm giúp bảo vệ đầu khi tham gia giao thông bằng xe máy.', 'Đội mũ ngay ngắn, phía trước mũ ở ngay trên lông mày.', 'Cài quai mũ, chỉnh quai vừa khít dưới cằm.', 'Bạn cần đội mũ bảo hiểm đúng cách để giữ an toàn khi tham gia giao thông bằng xe máy.']),
          tro('Đi lại an toàn', 'Nghe việc làm, rồi chọn: nên làm hay không nên làm.', [
            nn('Ngồi sau xe máy mà không đội mũ bảo hiểm', false, 'dễ bị chấn thương đầu khi có tai nạn'),
            nn('Đội mũ bảo hiểm và cài quai cẩn thận', true, 'để bảo vệ đầu'),
            nn('Đứng lên, chạy nhảy trên đò, thuyền', false, 'có thể bị ngã xuống nước'),
            nn('Đi xe máy vượt đèn đỏ', false, 'đèn đỏ là cấm đi, dễ gây tai nạn')]),
          noi('Thực hành: tình huống nguy hiểm', 'Thảo luận với bạn theo các câu gợi ý.',
            ['Kể các tình huống nguy hiểm khi tham gia giao thông mà em biết. Điều gì có thể xảy ra? Vì sao?', 'Chia sẻ với bạn cách phòng tránh các tình huống đó.', 'Ở địa phương em, mọi người thường đi lại bằng phương tiện gì? Khi đi phương tiện đó cần theo quy định nào?', 'Em đã làm gì để giữ an toàn khi ngồi trên các phương tiện giao thông?']),
          noi('Vận dụng: tuyên truyền an toàn giao thông', 'Thực hành và làm sản phẩm tuyên truyền.',
            ['Thực hành đội mũ bảo hiểm đúng cách.', 'Vẽ tranh tuyên truyền về an toàn giao thông.', 'Viết một thông điệp về quy định khi tham gia các phương tiện giao thông.'])],
        cau_hoi: [
          q('Có những loại biển báo giao thông nào trong bài?', 'Biển cấm, biển nguy hiểm, biển chỉ dẫn', ['Chỉ có biển cấm'], 'Có các loại biển báo giao thông: biển báo cấm, biển báo nguy hiểm và biển chỉ dẫn'),
          q('Biển báo hình tròn, viền đỏ là loại biển gì?', 'Biển báo cấm', ['Biển báo nguy hiểm', 'Biển chỉ dẫn'], 'Biển báo cấm có hình tròn, viền đỏ'),
          q('Biển báo hình tam giác, nền vàng, viền đỏ là loại biển gì?', 'Biển báo nguy hiểm', ['Biển báo cấm', 'Biển chỉ dẫn'], 'Biển báo nguy hiểm có hình tam giác, nền vàng, viền đỏ'),
          q('Đèn đỏ bật, người đi đường phải làm gì?', 'Dừng lại', ['Đi tiếp', 'Đi nhanh hơn'], 'Đèn đỏ là cấm đi, phải dừng lại'),
          q('Đèn vàng bật khi xe chưa đến vạch dừng thì phải làm gì?', 'Dừng lại trước vạch dừng', ['Đi thật nhanh qua'], 'Đèn vàng: phải dừng lại trước vạch dừng'),
          nn('Đội mũ bảo hiểm và cài quai cẩn thận', true, 'để bảo vệ đầu'),
          nn('Đứng lên, chạy nhảy trên đò, thuyền', false, 'có thể bị ngã xuống nước'),
          q('Mũ bảo hiểm giúp gì khi đi xe máy?', 'Bảo vệ đầu', ['Làm xe đi nhanh hơn'], 'Mũ bảo hiểm giúp bảo vệ đầu khi tham gia giao thông bằng xe máy')],
        ghi_chu: ['Hình dạng, màu sắc biển báo do ứng dụng ghi thêm (tài liệu GV chỉ hỏi học viên nhận xét màu sắc, hình dạng trên tranh), đã đối chiếu QCVN 41:2024/BGTVT: biển cấm hình tròn viền đỏ nền trắng; biển nguy hiểm hình tam giác viền đỏ nền vàng; biển chỉ dẫn hình vuông hoặc chữ nhật nền xanh. Một số biển có ngoại lệ; GV dùng tranh TLH để học viên nhìn.', 'Ý nghĩa đèn tín hiệu ghi theo Luật Trật tự, an toàn giao thông đường bộ 2024 (đỏ cấm đi; vàng dừng trước vạch dừng, đã qua vạch thì đi tiếp; xanh được đi). Ứng dụng chỉ ghi phần chính; GV giải thích thêm trường hợp đèn vàng nhấp nháy.', 'Các bước đội mũ bảo hiểm là cách làm thường được hướng dẫn, tài liệu GV không ghi chữ (chỉ có tranh trong TLH): GV đối chiếu tranh TLH.', 'Tình huống đò, thuyền, vượt đèn đỏ là tình huống tự đặt; tài liệu GV không tả hình 3–12 và 2 tình huống ở HĐ2 vận dụng.']
      })),

    /* ---------- Bài 10. Ôn tập chủ đề Cộng đồng địa phương (tr.46–47) ---------- */
    bai(10, 'Ôn tập chủ đề Cộng đồng địa phương', '46–47', 15,
      ['Hệ thống được kiến thức đã học về chủ đề Cộng đồng địa phương (GV tr.46).', 'Xử lý tình huống để đảm bảo tham gia giao thông an toàn (GV tr.46).'],
      () => ({
        buoc: [
          noi('Mở đầu: nhớ lại chủ đề', 'Kể những điều em đã học trong chủ đề Cộng đồng địa phương.',
            ['Kể những điều em đã học trong chủ đề Cộng đồng địa phương.']),
          sodo('Sơ đồ ôn tập chủ đề Cộng đồng địa phương', 'Nhìn sơ đồ, nhớ lại bốn nội dung đã học.', 'bang', [
            ['Mua bán hàng hóa, lễ hội', [['Mua ở', ['chợ', 'cửa hàng', 'siêu thị', 'trung tâm thương mại']], ['Lưu ý', ['giá', 'chất lượng', 'hạn sử dụng']]]],
            ['Lớp học', [['Thành viên', ['thầy, cô giáo', 'học viên: lớp trưởng, lớp phó, tổ trưởng…']], ['Ứng xử', ['kính trọng thầy cô', 'hòa nhã, hỗ trợ bạn bè']]]],
            ['An toàn giao thông', [['Biển báo', ['biển báo cấm', 'biển báo nguy hiểm', 'biển chỉ dẫn']], ['Đi xe máy', ['đội mũ bảo hiểm đúng cách']]]],
            ['Công việc của người dân', [['Ghi nhớ', ['mỗi người có công việc của mình', 'trân trọng công việc của mọi người']]]]]),
          noi('Thực hành: hoàn thành sơ đồ', 'Chọn một nội dung và tự vẽ sơ đồ của em.',
            ['Chọn một nội dung để vẽ sơ đồ: mua bán hàng hóa, lễ hội; thành viên lớp học; an toàn giao thông; công việc của người dân.', 'Góp ý cho sơ đồ của bạn và hoàn thiện sơ đồ của mình.']),
          tro('Ôn tập chủ đề Cộng đồng địa phương', 'Chọn câu trả lời đúng.', [
            q('Lớp học thường có những ai?', 'Thầy, cô giáo và học viên', ['Chỉ có học viên', 'Chỉ có thầy, cô giáo'], 'Lớp học thường có thầy, cô giáo và học viên'),
            q('Chúng ta cần làm gì với công việc của mọi người?', 'Biết ơn và trân trọng', ['Chê bai', 'Không quan tâm'], 'Chúng ta cần biết ơn và trân trọng công việc của mọi người'),
            q('Khi chọn hàng hóa, cần lưu ý điều gì?', 'Giá, chất lượng và hạn sử dụng', ['Không cần lưu ý gì'], 'Khi lựa chọn hàng hóa cần lưu ý về giá, chất lượng và hạn sử dụng'),
            q('Biển báo hình tròn, viền đỏ là loại biển gì?', 'Biển báo cấm', ['Biển báo nguy hiểm', 'Biển chỉ dẫn'], 'Biển báo cấm có hình tròn, viền đỏ')]),
          noi('Vận dụng: phiên chợ vùng cao', 'Sưu tầm tranh, ảnh phiên chợ vùng cao và thảo luận với nhóm.',
            ['Sưu tầm tranh, ảnh về các phiên chợ vùng cao.', 'Trong tranh, ảnh, mọi người mua bán hàng hóa thế nào?', 'Giới thiệu với bạn bức tranh, ảnh đặc sắc nhất về phiên chợ vùng cao.']),
          tro('Xử lý tình huống giao thông', 'Nghe tình huống, chọn cách xử lý an toàn.', [
            q('Bạn rủ em đi xe máy không đội mũ bảo hiểm vì đi gần. Em làm gì?', 'Đội mũ và nhắc bạn cùng đội', ['Không đội mũ', 'Đội mũ, không cài quai'], 'Đi gần cũng phải đội mũ bảo hiểm đúng cách'),
            q('Đèn vàng bật khi xe chưa đến vạch dừng. Người lái xe phải làm gì?', 'Dừng lại trước vạch dừng', ['Đi thật nhanh qua'], 'Đèn vàng: phải dừng lại trước vạch dừng'),
            q('Đi đò qua sông, em nên làm gì?', 'Ngồi yên, không chạy nhảy', ['Đứng lên, chạy nhảy trên đò'], 'Ngồi yên trên đò để không bị ngã xuống nước'),
            q('Đèn đỏ bật nhưng đường vắng. Người lái xe phải làm gì?', 'Vẫn dừng lại chờ đèn xanh', ['Đi qua vì đường vắng'], 'Đèn đỏ là cấm đi, kể cả khi đường vắng')]),
          noi('Vận dụng: chia sẻ với người thân', 'Chia sẻ những điều đã học với người thân.',
            ['Về nhà: chia sẻ với người thân những điều em đã học về an toàn giao thông.', 'Cùng người thân thực hiện đúng quy định khi tham gia giao thông.'])],
        cau_hoi: [
          q('Lớp trưởng, lớp phó, tổ trưởng là ai?', 'Học viên trong lớp', ['Người bán hàng', 'Bác sĩ'], 'Lớp trưởng, lớp phó, tổ trưởng là học viên trong lớp'),
          q('Người thu gom rác đóng góp gì cho cộng đồng?', 'Giữ cho nơi ở sạch sẽ', ['Làm ra lúa gạo', 'Dạy học'], 'Người thu gom rác giữ cho nơi ở sạch sẽ'),
          q('Ở chợ, em thường trả tiền cho ai?', 'Người bán hàng', ['Không cần trả tiền'], 'Ở chợ, trả tiền cho người bán hàng'),
          q('Biển báo hình tam giác, nền vàng, viền đỏ là loại biển gì?', 'Biển báo nguy hiểm', ['Biển báo cấm', 'Biển chỉ dẫn'], 'Biển báo nguy hiểm có hình tam giác, nền vàng, viền đỏ'),
          q('Đèn xanh bật thì sao?', 'Được đi', ['Cấm đi'], 'Đèn xanh là được đi'),
          nn('Ngồi sau xe máy mà không đội mũ bảo hiểm', false, 'dễ bị chấn thương đầu khi có tai nạn'),
          q('Đèn đỏ bật nhưng đường vắng. Người lái xe phải làm gì?', 'Vẫn dừng lại chờ đèn xanh', ['Đi qua vì đường vắng'], 'Đèn đỏ là cấm đi, kể cả khi đường vắng'),
          nn('Mua hộp sữa đã quá hạn sử dụng vì giá rẻ', false, 'hàng quá hạn có thể gây ngộ độc')],
        ghi_chu: ['Tài liệu GV để GV chuẩn bị sơ đồ trên giấy A0 nhưng không in mẫu: sơ đồ ôn tập trong ứng dụng do ứng dụng tóm tắt từ Bài 6–9, GV chỉnh theo sơ đồ của lớp.', 'Tình huống giao thông ở HĐ2 vận dụng nằm trong TLH (chưa có): các tình huống trong ứng dụng là tình huống tự đặt, GV duyệt hoặc thay.']
      }))
  ];

  /* gộp vào dữ liệu chung của trình học V6 */
  BAI.forEach(b => { V6.BAI[b.ma] = b });
  Object.assign(V6.AUDIO, AUDIO); Object.assign(V6.LOAI, LOAI);
  window.BLS_TNXH2 = { BAI: BAI.map(b => b.ma), AUDIO };
})();
