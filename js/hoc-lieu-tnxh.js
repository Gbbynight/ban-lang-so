/* BẢN LÀNG SỐ V8 – HỌC LIỆU 10 BÀI ĐẦU TỰ NHIÊN VÀ XÃ HỘI KỲ 3 (TNXH-K3-B01 … B10)
   Bám "Tài liệu hướng dẫn dạy học xóa mù chữ Tự nhiên và Xã hội – Kỳ 3" (Bộ GDĐT, NXB Dân trí), tr.11–50:
   mục tiêu, nội dung các hình, mở đầu, khám phá, thực hành, vận dụng, hướng dẫn về nhà của từng bài.
   Chưa có sách học viên (SHV) nên KHÔNG dựng lại tranh trong SHV: chỉ dùng điều tài liệu GV tả về tranh.
   Trạng thái: dùng thử – chờ GV duyệt. Lời đọc chưa có tệp ghi âm thì đọc tạm bằng giọng máy.
   Nạp SAU js/hoc-lieu-toan.js, TRƯỚC api/bai-dang.js, js/bai-dang.js, js/bai-hoc-v6.js và js/app.js. */
(function () {
  'use strict';
  const V6 = window.BLS_V6;
  if (!V6) return;

  const AUDIO = {}, LOAI = {};
  const THEO_LOI = {};   /* cùng một lời đọc thì dùng chung một tệp, đỡ phải thu nhiều lần */
  const am = (id, loi, dung) => { if (!loi) return null; if (THEO_LOI[loi]) return THEO_LOI[loi];
    if (!AUDIO[id] && !V6.AUDIO[id]) { AUDIO[id] = ['tnxh', loi, dung, 'A']; LOAI[id] = 'A' } return (THEO_LOI[loi] = id) };
  let B = '', S = 0, Q = 0, TEN = '';          /* bài đang soạn, đếm bước, đếm câu hỏi (để đặt mã lời đọc ổn định) */
  const ma = x => `tn3-${B}-${x}`;
  const dung = x => `TN&XH K3 Bài ${+B.slice(1)} – ${x}`;
  const cham = t => /[.?!…:"”)]$/.test(t) ? t : t + '.';

  /* ---------- các bước ---------- */
  /* đọc: chữ, nghe đọc từng câu (trình học dùng kiểu bước "soan") */
  const doc = (ten, hd, dong) => { const s = ++S;
    return { k: 'soan', ten, anh: '', hd: am(ma('s' + s), hd, dung('lời dẫn: ' + ten)), dong: dong.map((t, j) => ({ t, a: am(ma(`s${s}-${j + 1}`), cham(t), dung('câu đọc')) })) } };
  /* nói, thảo luận, làm ở nhà: không chấm điểm */
  const noi = (ten, hd, y) => { const s = ++S;
    return { k: 'vdtoan', ten, hd: am(ma('s' + s), hd, dung('lời dẫn: ' + ten)), y: y.map((t, j) => ({ t, a: am(ma(`s${s}-${j + 1}`), cham(t), dung('câu gợi ý')) })) } };
  /* sơ đồ: thế hệ trong gia đình, họ nội – họ ngoại, bảng hoạt động – sản phẩm */
  const sodo = (ten, hd, kieu, nhom) => { const s = ++S;
    return { k: 'sodo', ten, kieu, hd: am(ma('s' + s), hd, dung('lời dẫn: ' + ten)),
      nhom: nhom.map(([t, hang], j) => ({ ten: t, hang, a: am(ma(`s${s}-${j + 1}`), `${cham(t)} ${hang.map(([n, o]) => `${n}: ${o.join(', ')}.`).join(' ')}`, dung('đọc sơ đồ')) })) } };
  /* câu hỏi chọn đáp án (dùng trong trò chơi của bài và trong luyện tập, tự kiểm tra) */
  const q = (cau, d, sai, giai) => { const k = ++Q;
    return { kieu: 'chon', cau, opts: [d, ...sai], dap: d, hd: am(ma('q' + k), cau, dung('câu hỏi')), a_dap: am(ma(`q${k}-g`), cham(giai || 'Đáp án đúng: ' + d), dung('lời giải câu hỏi')) } };
  const NEN = 'Nên làm', KHONG = 'Không nên làm';
  const nn = (viec, nen, vi) => q(`Việc này nên làm hay không nên làm: “${viec}”`, nen ? NEN : KHONG, [nen ? KHONG : NEN], `${cham(viec)} ${nen ? 'Đây là việc nên làm' : 'Đây là việc không nên làm'}${vi ? ', vì ' + vi : ''}.`);
  const tro = (ten, hd, vong) => { const s = ++S; return { k: 'tro', ten, hd: am(ma('s' + s), hd, dung('lời dẫn: ' + ten)), vong } };
  const KT = { k: 'kiemtra', ten: 'Luyện tập và tự kiểm tra' };
  const HV = 'chưa có sách học viên';
  const bai = (so, ten, gv, tiet, phut, mt, ham) => {
    B = 'b' + String(so).padStart(2, '0'); S = 0; Q = 0; TEN = ten;
    const { buoc, cau_hoi, ghi_chu } = ham();
    return { ma: 'TNXH-K3-B' + String(so).padStart(2, '0'), so, ten, mon: 'tnxh', loai: 'tnxh', gv, hv: HV, phut, muc_tieu: { tnxh: mt },
      buoc: [...buoc, KT], cau_hoi,
      ghi_chu: [`Bám HD GV TN&XH kỳ 3 tr.${gv} (${tiet} tiết). Chưa có sách học viên: tranh trong sách chưa đưa vào, chỉ dùng điều tài liệu GV tả về tranh – GV duyệt.`, ...(ghi_chu || [])] };
  };

  const BAI = [
    /* ================= CHỦ ĐỀ GIA ĐÌNH ================= */
    /* ---------- Bài 1. Các thế hệ trong gia đình và họ hàng nội ngoại (tr.11–15) ---------- */
    bai(1, 'Các thế hệ trong gia đình và họ hàng nội ngoại', '11–15', 3, 20,
      ['Nêu được các thành viên trong gia đình hai thế hệ, ba thế hệ và (hoặc) bốn thế hệ (GV tr.11).', 'Nêu được mối quan hệ và cách xưng hô với các thành viên thuộc họ hàng nội, ngoại (GV tr.11).', 'Trình bày được sơ đồ các thế hệ của gia đình mình và họ hàng nội, ngoại theo mẫu (GV tr.11).', 'Nói được sự cần thiết của việc chia sẻ, quan tâm, chăm sóc yêu thương nhau giữa các thế hệ; thể hiện sự gắn bó với gia đình và họ hàng nội, ngoại (GV tr.11).'],
      () => ({
        buoc: [
          noi('Mở đầu: kể về gia đình em', 'Kể với bạn về những người trong gia đình em, hoặc nói tên những người trong họ hàng mà em biết.',
            ['Trong nhà em có những ai?', 'Nói tên những người trong họ hàng mà em biết.']),
          sodo('Gia đình hai thế hệ, ba thế hệ, bốn thế hệ', 'Nghe cô đọc từng sơ đồ. Gia đình bạn A Chứ có hai thế hệ. Gia đình bạn Lan có ba thế hệ.', 'the-he', [
            ['Gia đình hai thế hệ, như gia đình bạn A Chứ', [['Thế hệ thứ nhất', ['bố', 'mẹ']], ['Thế hệ thứ hai', ['các con']]]],
            ['Gia đình ba thế hệ, như gia đình bạn Lan', [['Thế hệ thứ nhất', ['ông', 'bà']], ['Thế hệ thứ hai', ['bố', 'mẹ']], ['Thế hệ thứ ba', ['các con']]]],
            ['Gia đình bốn thế hệ', [['Thế hệ thứ nhất', ['cụ']], ['Thế hệ thứ hai', ['ông', 'bà']], ['Thế hệ thứ ba', ['bố', 'mẹ']], ['Thế hệ thứ tư', ['các con']]]]]),
          tro('Gia đình có mấy thế hệ?', 'Đếm xem trong gia đình có mấy lớp người: ông bà, bố mẹ, các con. Mỗi lớp là một thế hệ.', [
            q('Gia đình có bố, mẹ và các con là gia đình mấy thế hệ?', 'Hai thế hệ', ['Ba thế hệ', 'Bốn thế hệ'], 'Gia đình hai thế hệ thường có bố mẹ và các con'),
            q('Gia đình có ông bà, bố mẹ và các con là gia đình mấy thế hệ?', 'Ba thế hệ', ['Hai thế hệ', 'Bốn thế hệ'], 'Gia đình ba thế hệ có ông bà, bố mẹ và các con'),
            q('Gia đình bạn Lan có ba thế hệ. Gia đình bạn A Chứ có mấy thế hệ?', 'Hai thế hệ', ['Ba thế hệ', 'Bốn thế hệ'], 'Gia đình bạn Lan có ba thế hệ, gia đình bạn A Chứ chỉ có hai thế hệ'),
            q('Trong gia đình ba thế hệ, ai thuộc thế hệ thứ nhất?', 'Ông bà', ['Bố mẹ', 'Các con'], 'Trong gia đình ba thế hệ, ông bà thuộc thế hệ thứ nhất')]),
          noi('Thực hành: sơ đồ gia đình em', 'Vẽ, dán ảnh hoặc viết tên từng người trong gia đình em vào sơ đồ, rồi giới thiệu với bạn.',
            ['Vẽ, dán ảnh hoặc viết tên từng người trong gia đình em vào sơ đồ.', 'Gia đình em có mấy thế hệ? Ai thuộc thế hệ thứ nhất, thứ hai?', 'Gia đình em không giống sơ đồ mẫu cũng không sao: vẽ, điền cho đúng với gia đình em.', 'Nói cách xưng hô giữa các thế hệ trong nhà em.']),
          sodo('Họ nội và họ ngoại', 'Họ nội là họ hàng bên bố. Họ ngoại là họ hàng bên mẹ.', 'ho', [
            ['Họ nội (bên bố)', [['Gồm', ['ông bà sinh ra bố', 'anh chị em của bố', 'vợ hoặc chồng và con của họ']]]],
            ['Họ ngoại (bên mẹ)', [['Gồm', ['ông bà sinh ra mẹ', 'anh chị em của mẹ', 'vợ hoặc chồng và con của họ']]]]]),
          doc('Cách xưng hô ở mỗi vùng miền', 'Mỗi vùng miền có cách xưng hô khác nhau với người trong họ hàng.',
            ['Mỗi vùng miền có cách xưng hô khác nhau với người trong họ hàng.', 'Ví dụ: em gái của bố, ở miền Bắc gọi là cô, xưng là cháu.', 'Ở miền Trung, em gái của bố gọi là o, xưng là cháu.', 'Ở nhà em, em gọi người trong họ nội, họ ngoại thế nào? Hỏi người lớn để biết.']),
          tro('Họ nội hay họ ngoại?', 'Nhớ: bên bố là họ nội, bên mẹ là họ ngoại.', [
            q('Ông bà sinh ra bố thuộc họ nào?', 'Họ nội', ['Họ ngoại'], 'Ông bà sinh ra bố thuộc họ nội'),
            q('Anh chị em của mẹ thuộc họ nào?', 'Họ ngoại', ['Họ nội'], 'Anh chị em của mẹ thuộc họ ngoại'),
            q('Anh chị em của bố thuộc họ nào?', 'Họ nội', ['Họ ngoại'], 'Anh chị em của bố thuộc họ nội'),
            q('Ở miền Bắc, em gái của bố được gọi là gì?', 'Cô', ['Dì', 'Mợ'], 'Ở miền Bắc, em gái của bố gọi là cô')]),
          doc('Quan tâm, gắn bó với họ hàng nội ngoại', 'Đây là những việc làm thể hiện tình cảm với người thân.',
            ['Giúp bà dò sóng đài phát thanh.', 'Giúp người thân trong công việc.', 'Chia sẻ việc nhà.', 'Gọi điện hỏi thăm sức khỏe người thân.', 'Tặng quà cho người thân.']),
          tro('Việc làm nào thể hiện sự quan tâm?', 'Nghe việc làm, rồi chọn: nên làm hay không nên làm.', [
            nn('Gọi điện hỏi thăm sức khỏe ông bà ở xa', true, 'đó là sự quan tâm đến người thân'),
            nn('Bà nhờ giúp một việc, em giả vờ không nghe thấy', false, 'em cần quan tâm, giúp đỡ người thân'),
            nn('Chia sẻ việc nhà với bố mẹ', true, 'đó là sự chia sẻ công việc với người thân')]),
          noi('Vận dụng: ứng xử với người thân', 'Nghĩ về cách em ứng xử với người thân. Cùng người trong nhà đóng vai một tình huống.',
            ['Nhớ lại một lần người thân cần giúp đỡ. Em đã làm gì? Lần sau em sẽ làm gì?', 'Cùng người thân đóng vai: hỏi thăm sức khỏe ông bà, giúp người thân làm việc nhà.', 'Ghi nhớ: Mỗi chúng ta cần quan tâm, yêu quý và chia sẻ công việc với những người thân trong gia đình và họ hàng nội ngoại.', 'Về nhà: thường xuyên làm những việc thể hiện sự quan tâm, chăm sóc người thân.'])],
        cau_hoi: [
          q('Gia đình hai thế hệ thường có những ai?', 'Bố mẹ và các con', ['Ông bà, bố mẹ và các con', 'Chỉ có ông bà'], 'Gia đình hai thế hệ thường có bố mẹ và các con'),
          q('Gia đình ba thế hệ có những ai?', 'Ông bà, bố mẹ và các con', ['Bố mẹ và các con', 'Chỉ có các con'], 'Gia đình ba thế hệ có ông bà, bố mẹ và các con'),
          q('Gia đình bạn Lan có mấy thế hệ?', 'Ba thế hệ', ['Hai thế hệ', 'Bốn thế hệ'], 'Gia đình bạn Lan có ba thế hệ'),
          q('Ông bà sinh ra mẹ thuộc họ nào?', 'Họ ngoại', ['Họ nội'], 'Ông bà sinh ra mẹ thuộc họ ngoại'),
          q('Anh chị em của bố và gia đình của họ thuộc họ nào?', 'Họ nội', ['Họ ngoại'], 'Anh chị em của bố và gia đình của họ thuộc họ nội'),
          q('Ở miền Trung, em gái của bố được gọi là gì?', 'O', ['Dì', 'Mợ'], 'Ở miền Trung, em gái của bố gọi là o'),
          nn('Giúp người thân trong công việc', true, 'đó là việc làm thể hiện tình cảm, sự gắn bó'),
          q('Vì sao cần quan tâm, chia sẻ với người thân?', 'Để gia đình, họ hàng yêu thương, gắn bó', ['Vì được khen', 'Không cần quan tâm'], 'Mỗi chúng ta cần quan tâm, yêu quý và chia sẻ công việc với người thân để gia đình, họ hàng gắn bó')],
        ghi_chu: ['Sơ đồ gia đình bốn thế hệ ghi “cụ” ở thế hệ thứ nhất: cách gọi chung, GV đổi theo cách gọi ở địa phương.', 'Câu “bà nhờ giúp, em giả vờ không nghe thấy” là tình huống ứng dụng tự đặt để luyện nên/không nên (tài liệu chưa tả nội dung hình 9, 10).']
      })),

    /* ---------- Bài 2. Một số kỉ niệm đáng nhớ của gia đình (tr.16–19) ---------- */
    bai(2, 'Một số kỉ niệm đáng nhớ của gia đình', '16–19', 2, 15,
      ['Nêu được tên một số ngày kỉ niệm hay sự kiện quan trọng của gia đình và thông tin liên quan (GV tr.16).', 'Vẽ được đường thời gian theo thứ tự các sự kiện lớn, các mốc quan trọng đã xảy ra trong gia đình (GV tr.16).', 'Nhận xét được sự thay đổi của gia đình theo thời gian (GV tr.16).'],
      () => ({
        buoc: [
          noi('Mở đầu: ngày đáng nhớ của gia đình em', 'Kể với bạn một sự kiện hoặc một ngày kỉ niệm đáng nhớ của gia đình em.',
            ['Kể một sự kiện hoặc ngày kỉ niệm đáng nhớ của gia đình em.', 'Ví dụ: dự lễ hội, lễ cưới, đi tham quan.']),
          doc('Lễ mừng thọ ông bà của gia đình bạn Lan', 'Gia đình bạn Lan tổ chức lễ mừng thọ ông bà.',
            ['Gia đình bạn Lan tổ chức lễ mừng thọ ông bà.', 'Ông bà mặc quần áo đẹp.', 'Ông bà nhận được rất nhiều hoa, quà và lời chúc mừng của con cháu.']),
          doc('Gia đình bạn A Phủ đi dự lễ hội', 'Gia đình bạn A Phủ tham gia lễ hội ở địa phương.',
            ['Gia đình bạn A Phủ tham gia lễ hội ở địa phương.', 'Lễ hội có hai phần: phần lễ và phần hội.', 'Phần lễ trang nghiêm.', 'Phần hội có nhiều cuộc thi và trò chơi dân gian, mọi người hào hứng tham gia.']),
          tro('Ngày kỉ niệm, sự kiện của gia đình', 'Nhớ lại lễ mừng thọ của gia đình bạn Lan và lễ hội gia đình bạn A Phủ tham gia.', [
            q('Trong lễ mừng thọ, ông bà bạn Lan nhận được gì?', 'Hoa, quà và lời chúc mừng của con cháu', ['Sách vở đi học', 'Giấy khen của trường'], 'Ông bà nhận được rất nhiều hoa, quà và lời chúc mừng của con cháu'),
            q('Lễ hội có mấy phần?', 'Hai phần: phần lễ và phần hội', ['Một phần', 'Ba phần'], 'Lễ hội có hai phần: phần lễ và phần hội'),
            q('Phần nào của lễ hội có cuộc thi và trò chơi dân gian?', 'Phần hội', ['Phần lễ'], 'Phần hội có nhiều cuộc thi và trò chơi dân gian')]),
          noi('Thực hành: kể một kỉ niệm đáng nhớ', 'Kể với bạn một kỉ niệm của gia đình em theo các câu gợi ý.',
            ['Tên sự kiện hoặc ngày kỉ niệm là gì?', 'Sự kiện diễn ra khi nào?', 'Những ai đã tham gia?', 'Trong sự kiện có những hoạt động nào?', 'Sự kiện đó có ý nghĩa gì với gia đình em?', 'Ghi nhớ: Mỗi gia đình đều có những ngày kỉ niệm hoặc sự kiện đáng nhớ. Trong những dịp đó, mọi người cùng nhau tham gia các hoạt động.']),
          doc('Gia đình thay đổi theo thời gian', 'Gia đình bạn Lan có nhiều sự kiện. Theo thời gian, gia đình nào cũng có sự thay đổi.',
            ['Gia đình bạn Lan có những sự kiện: đón thành viên mới, bố mẹ đưa Lan đi khai giảng, chuyển đến nhà mới.', 'Theo thời gian, gia đình nào cũng có sự thay đổi.', 'Đó cũng là những sự kiện không thể lãng quên.']),
          doc('Cách vẽ đường thời gian', 'Đường thời gian giúp ta xếp các sự kiện theo thứ tự trước, sau.',
            ['Kẻ một đường thẳng nằm ngang.', 'Sự kiện xảy ra trước ghi ở bên trái, sự kiện xảy ra sau ghi ở bên phải.', 'Ghi năm hoặc thời gian bên cạnh mỗi sự kiện.', 'Có thể vẽ hình hoặc dán ảnh cho từng sự kiện.']),
          tro('Sự thay đổi của gia đình', 'Chọn câu trả lời đúng về sự thay đổi của gia đình và đường thời gian.', [
            q('Việc nào là sự thay đổi của gia đình theo thời gian?', 'Chuyển đến nhà mới', ['Ăn cơm tối', 'Đánh răng buổi sáng'], 'Chuyển đến nhà mới là một sự thay đổi của gia đình'),
            q('Trên đường thời gian, sự kiện xảy ra trước được ghi ở bên nào?', 'Bên trái', ['Bên phải'], 'Sự kiện xảy ra trước ghi ở bên trái, sự kiện xảy ra sau ghi ở bên phải'),
            q('Gia đình nào cũng có sự thay đổi theo thời gian, đúng hay sai?', 'Đúng', ['Sai'], 'Theo thời gian, gia đình nào cũng có sự thay đổi')]),
          noi('Thực hành: đường thời gian của gia đình em', 'Vẽ đường thời gian, ghi các sự kiện lớn của gia đình em theo thứ tự.',
            ['Nhớ lại các sự kiện lớn của gia đình em: chuyến đi đáng nhớ, đón thành viên mới, thay đổi nơi ở, nơi học, công việc của người trong nhà.', 'Xếp các sự kiện theo thứ tự trước, sau trên đường thời gian.', 'Nói với bạn: gia đình em đã thay đổi thế nào theo thời gian?']),
          noi('Vận dụng: món quà tặng người thân', 'Làm một món quà tặng người thân nhân dịp ngày kỉ niệm của gia đình.',
            ['Làm một món quà tặng người thân nhân dịp ngày kỉ niệm: bức tranh vẽ, lá thư, bó hoa, cuốn truyện…', 'Viết hoặc nói lời yêu thương với người thân.', 'Về nhà: làm cuốn album về những ngày kỉ niệm đáng nhớ của gia đình, giới thiệu với người thân.'])],
        cau_hoi: [
          q('Lễ mừng thọ ông bà là gì của gia đình?', 'Một ngày kỉ niệm, sự kiện đáng nhớ', ['Một việc làm hằng ngày', 'Một bài tập ở lớp'], 'Lễ mừng thọ ông bà là một sự kiện đáng nhớ của gia đình'),
          q('Trong lễ mừng thọ, ông bà bạn Lan mặc quần áo thế nào?', 'Quần áo đẹp', ['Quần áo đi làm nương', 'Quần áo ngủ'], 'Trong ngày mừng thọ, ông bà mặc quần áo đẹp'),
          q('Phần lễ của lễ hội thế nào?', 'Trang nghiêm', ['Có nhiều trò chơi dân gian', 'Có cuộc thi chạy'], 'Phần lễ trang nghiêm; phần hội có nhiều cuộc thi và trò chơi dân gian'),
          q('Việc nào là sự kiện đáng nhớ của gia đình?', 'Đón thành viên mới', ['Quét nhà', 'Rửa bát'], 'Đón thành viên mới là một sự kiện đáng nhớ của gia đình'),
          q('Bố mẹ đưa Lan đi dự lễ gì?', 'Lễ khai giảng', ['Lễ cưới', 'Lễ mừng thọ'], 'Bố mẹ đưa Lan đi khai giảng'),
          q('Đường thời gian giúp ta làm gì?', 'Xếp các sự kiện theo thứ tự trước, sau', ['Đếm số người trong nhà', 'Vẽ bản đồ đường đi'], 'Đường thời gian giúp xếp các sự kiện theo thứ tự trước, sau'),
          q('Trên đường thời gian, sự kiện xảy ra sau ghi ở bên nào?', 'Bên phải', ['Bên trái'], 'Sự kiện xảy ra sau ghi ở bên phải'),
          q('Món quà nào em có thể tự làm tặng người thân?', 'Một bức tranh vẽ hoặc một lá thư', ['Không cần tặng gì', 'Một cái điện thoại mới'], 'Em có thể vẽ tranh, viết thư tặng người thân nhân ngày kỉ niệm')],
        ghi_chu: ['Tài liệu GV không nói thứ tự 3 sự kiện của gia đình bạn Lan (hình 4, 5, 6), nên ứng dụng không xếp đường thời gian cho gia đình bạn Lan; chỉ hướng dẫn cách vẽ.', 'Quy ước “trước ở bên trái, sau ở bên phải” là cách vẽ thường dùng; GV đổi theo mẫu trong SHV nếu khác.']
      })),

    /* ---------- Bài 3. Phòng tránh hỏa hoạn khi ở nhà và vệ sinh xung quanh nhà (tr.20–24) ---------- */
    bai(3, 'Phòng tránh hỏa hoạn khi ở nhà và vệ sinh xung quanh nhà', '20–24', 2, 20,
      ['Nêu được một số nguyên nhân dẫn đến cháy nhà và thiệt hại có thể xảy ra (về người và tài sản…) do hỏa hoạn (GV tr.20).', 'Đưa ra cách ứng xử phù hợp khi có cháy; thực hành ứng xử trong tình huống giả định (GV tr.20).', 'Phát hiện những thứ có thể gây cháy trong nhà và thực hiện biện pháp phòng tránh (GV tr.20).', 'Kể tên, làm được một số việc giữ vệ sinh xung quanh nhà; giải thích đơn giản vì sao cần giữ vệ sinh (GV tr.20).'],
      () => ({
        buoc: [
          noi('Mở đầu: gia đình em phòng cháy, giữ sạch nhà thế nào?', 'Kể với bạn những việc người trong gia đình em làm để phòng tránh hỏa hoạn và giữ vệ sinh xung quanh nhà.',
            ['Người trong gia đình em làm gì để phòng tránh cháy nhà?', 'Gia đình em làm gì để giữ sạch xung quanh nhà?']),
          doc('Những việc có thể gây cháy nhà', 'Đây là những việc có nguy cơ gây cháy nhà.',
            ['Đốt lửa gần xe máy.', 'Bình ga bị hở.', 'Chập điện.', 'Dùng điện thoại khi đang sạc điện.', 'Đốt lửa gần những thứ dễ cháy.', 'Hỏa hoạn thường gây thiệt hại lớn về người và tài sản. Vì thế mỗi người cần nâng cao ý thức phòng tránh hỏa hoạn.']),
          tro('Việc nào có thể gây cháy?', 'Nghe câu hỏi, chọn câu trả lời đúng.', [
            q('Việc nào có nguy cơ gây cháy nhà?', 'Dùng điện thoại khi đang sạc điện', ['Úp chum, vại để tránh muỗi', 'Quét dọn sân vườn'], 'Dùng điện thoại khi đang sạc điện có nguy cơ gây cháy'),
            q('Bình ga bị hở có nguy hiểm không?', 'Có, dễ gây cháy', ['Không nguy hiểm'], 'Bình ga bị hở là một nguyên nhân gây cháy nhà'),
            nn('Đốt lửa gần xe máy', false, 'có nguy cơ gây cháy'),
            q('Hỏa hoạn gây thiệt hại về những gì?', 'Về người và tài sản', ['Chỉ làm bẩn nhà', 'Không gây thiệt hại gì'], 'Hỏa hoạn thường gây thiệt hại lớn về người và tài sản')]),
          doc('Khi có cháy, em làm gì?', 'Nếu có cháy, trước tiên cần bình tĩnh, rồi tìm cách xử lí phù hợp.',
            ['Trước tiên phải bình tĩnh.', 'Kêu cứu và tìm cách thoát khỏi đám cháy.', 'Chạy xa đám cháy và kêu cứu: đúng cách.', 'Trùm khăn ướt, bò sát dưới mặt sàn để thoát ra: đúng cách.', 'Dùng bình cứu hỏa để dập lửa: đúng cách.', 'Gọi người giúp đỡ. Số điện thoại báo cháy là 114. Số gọi cấp cứu khi có người bị thương là 115.']),
          tro('Ứng xử khi có cháy', 'Chọn cách ứng xử đúng khi có cháy.', [
            q('Khi có cháy, việc đầu tiên cần làm là gì?', 'Bình tĩnh', ['Hoảng sợ, chạy lung tung', 'Trốn vào gầm giường'], 'Khi có cháy, trước tiên phải bình tĩnh, rồi tìm cách thoát khỏi nơi nguy hiểm'),
            q('Có nhiều khói, thoát ra thế nào là đúng?', 'Trùm khăn ướt, bò sát dưới mặt sàn', ['Đứng thẳng, chạy qua đám khói'], 'Trùm khăn ướt, bò sát dưới mặt sàn để thoát ra là đúng cách'),
            q('Chạy xa đám cháy và kêu cứu là cách làm đúng hay chưa đúng?', 'Đúng', ['Chưa đúng'], 'Chạy xa đám cháy và kêu cứu là đúng cách')]),
          noi('Thực hành: tìm chỗ có thể gây cháy trong nhà em', 'Đi quanh nhà, tìm những thứ có thể gây cháy, rồi nói với người lớn cách phòng tránh.',
            ['Đi một vòng quanh nhà, tìm những thứ có thể gây cháy: bếp, bình ga, ổ cắm, dây điện, chỗ để rơm, củi.', 'Nói với người lớn cách phòng tránh: không đốt lửa gần đồ dễ cháy, không dùng điện thoại khi đang sạc.', 'Cùng người thân đóng vai: khi có cháy, em làm gì?']),
          doc('Giữ vệ sinh xung quanh nhà', 'Đây là những việc làm giữ vệ sinh xung quanh nhà.',
            ['Tham gia quét dọn khu dân cư.', 'Vệ sinh chuồng trại.', 'Dọn dẹp sân vườn.', 'Tỉa cây, cắt cành.', 'Úp chum, vại, thùng để tránh muỗi.', 'Giữ vệ sinh xung quanh nhà giúp môi trường sống sạch đẹp, bảo vệ sức khỏe, phòng tránh dịch bệnh.']),
          tro('Vì sao giữ vệ sinh xung quanh nhà?', 'Chọn câu trả lời đúng về giữ vệ sinh xung quanh nhà.', [
            q('Vì sao phải úp chum, vại, thùng?', 'Để tránh muỗi', ['Để nước mưa chảy vào đầy', 'Để làm đẹp sân'], 'Úp chum, vại, thùng để tránh muỗi'),
            q('Vì sao cần giữ vệ sinh xung quanh nhà?', 'Để sạch đẹp, bảo vệ sức khỏe, phòng tránh dịch bệnh', ['Để có nhiều rác hơn', 'Không cần thiết'], 'Giữ vệ sinh xung quanh nhà tạo môi trường sống sạch đẹp, bảo vệ sức khỏe, phòng tránh dịch bệnh'),
            nn('Vệ sinh chuồng trại', true, 'giữ sạch xung quanh nhà, bảo vệ sức khỏe')]),
          noi('Vận dụng: em sẽ làm gì?', 'Chia sẻ với bạn những việc em làm hằng ngày để phòng tránh hỏa hoạn và giữ vệ sinh xung quanh nhà.',
            ['Hằng ngày em làm gì để phòng tránh cháy nhà và giữ sạch xung quanh nhà?', 'Em sẽ thay đổi việc gì để làm tốt hơn?', 'Về nhà: nhắc người thân và hàng xóm cùng giữ vệ sinh xung quanh nhà và phòng tránh hỏa hoạn.'])],
        cau_hoi: [
          q('Việc nào có thể gây cháy nhà?', 'Chập điện', ['Dọn dẹp sân vườn', 'Tỉa cây, cắt cành'], 'Chập điện là một nguyên nhân gây cháy nhà'),
          nn('Dùng điện thoại khi đang sạc điện', false, 'có nguy cơ gây cháy'),
          nn('Đốt lửa gần những thứ dễ cháy', false, 'dễ gây hỏa hoạn'),
          q('Khi có cháy, trước tiên em cần làm gì?', 'Bình tĩnh, rồi tìm cách thoát ra', ['Ở lại lấy đồ đạc', 'Trốn vào trong tủ'], 'Khi có cháy, trước tiên phải bình tĩnh và tìm cách thoát khỏi nơi nguy hiểm'),
          q('Cách nào đúng khi phải thoát qua nơi có khói?', 'Trùm khăn ướt, bò sát dưới mặt sàn', ['Chạy thẳng người qua đám khói'], 'Trùm khăn ướt, bò sát dưới mặt sàn để thoát ra là đúng cách'),
          q('Số điện thoại báo cháy là số nào?', '114', ['113', '116'], 'Số điện thoại báo cháy là 114'),
          nn('Úp chum, vại, thùng không dùng đến', true, 'để tránh muỗi'),
          q('Việc nào giúp giữ vệ sinh xung quanh nhà?', 'Dọn dẹp sân vườn', ['Vứt rác ra đường', 'Để nước đọng quanh nhà'], 'Dọn dẹp sân vườn giúp giữ vệ sinh xung quanh nhà')],
        ghi_chu: ['SỐ ĐIỆN THOẠI: tài liệu tr.22 ghi “gọi sự hỗ trợ (số điện thoại 115)”. Ứng dụng ghi số báo cháy 114 (Cảnh sát phòng cháy chữa cháy và cứu nạn, cứu hộ) và 115 là cấp cứu y tế. GV kiểm tra, thống nhất trước khi dạy.', 'Hình 6 (“dùng nước dập lửa – không đúng cách”) chưa đưa vào ứng dụng vì chưa có tranh để biết đám cháy do gì; GV giảng theo tranh SHV.', 'Tài liệu nói cả bình cứu hỏa (hình 8) là đúng cách; ứng dụng chỉ nêu, không yêu cầu học viên tự dùng.']
      })),

    /* ---------- Bài 4. Ôn tập chủ đề Gia đình (tr.25–26) ---------- */
    bai(4, 'Ôn tập chủ đề Gia đình', '25–26', 1, 15,
      ['Ghi nhớ, vận dụng những kiến thức đã học về chủ đề gia đình vào cuộc sống (GV tr.25).', 'Xử lí một số tình huống thực tế gắn với nội dung chủ đề (GV tr.25).'],
      () => ({
        buoc: [
          noi('Mở đầu: người thân em yêu quý', 'Kể một sự kiện đáng nhớ của gia đình, hoặc kể về một người họ nội, họ ngoại mà em yêu quý.',
            ['Kể một sự kiện hay một ngày kỉ niệm đáng nhớ của gia đình em.', 'Hoặc kể về một người thuộc họ nội, họ ngoại mà em yêu quý.']),
          noi('Thực hành 1: giới thiệu người họ nội, họ ngoại', 'Chọn một người trong họ hàng, giới thiệu theo các câu gợi ý.',
            ['Người đó tên là gì?', 'Người đó thuộc họ nội hay họ ngoại?', 'Em xưng hô với người đó thế nào?', 'Người đó làm nghề gì?']),
          noi('Thực hành 2: giới thiệu sự kiện đáng nhớ', 'Giới thiệu một sự kiện hay ngày kỉ niệm của gia đình theo các câu gợi ý.',
            ['Tên sự kiện là gì?', 'Diễn ra khi nào, ở đâu?', 'Những ai đã tham gia?', 'Trong sự kiện có những hoạt động nào?']),
          tro('Ôn tập: gia đình và họ hàng', 'Nhớ lại Bài 1 và Bài 2, chọn câu trả lời đúng.', [
            q('Gia đình có ông bà, bố mẹ và các con có mấy thế hệ?', 'Ba thế hệ', ['Hai thế hệ', 'Bốn thế hệ'], 'Gia đình ba thế hệ có ông bà, bố mẹ và các con'),
            q('Anh chị em của mẹ thuộc họ nào?', 'Họ ngoại', ['Họ nội'], 'Anh chị em của mẹ thuộc họ ngoại'),
            q('Ông bà sinh ra bố thuộc họ nào?', 'Họ nội', ['Họ ngoại'], 'Ông bà sinh ra bố thuộc họ nội'),
            q('Việc nào là sự kiện đáng nhớ của gia đình?', 'Chuyển đến nhà mới', ['Ăn cơm trưa', 'Đi ngủ'], 'Chuyển đến nhà mới là một sự kiện đáng nhớ của gia đình')]),
          tro('Ôn tập: phòng cháy, giữ vệ sinh', 'Những việc nên làm để phòng tránh hỏa hoạn và giữ vệ sinh xung quanh nhà.', [
            nn('Tắt bếp khi không dùng', true, 'để phòng tránh hỏa hoạn'),
            nn('Đốt rác ngay cạnh đống rơm', false, 'rơm dễ cháy, có thể gây hỏa hoạn'),
            nn('Quét dọn sân vườn, vệ sinh chuồng trại', true, 'giữ vệ sinh xung quanh nhà'),
            nn('Để nước đọng trong chum, vại không đậy', false, 'muỗi dễ sinh ra')]),
          noi('Vận dụng: xử lí tình huống và lời cam kết', 'Nghĩ xem việc làm nên hay không nên. Nếu là em, em sẽ làm thế nào? Rồi viết lời cam kết.',
            ['Thấy một việc làm của người khác, em tự hỏi: việc đó nên hay không nên làm? Vì sao?', 'Nếu là em trong tình huống đó, em sẽ làm thế nào? Vì sao em chọn cách đó?', 'Viết hoặc nói lời cam kết: em sẽ giữ vệ sinh xung quanh nhà và phòng tránh hỏa hoạn.', 'Ví dụ: “Em sẽ không đốt lửa gần đồ dễ cháy. Em sẽ dọn sân vườn mỗi tuần.”', 'Về nhà: làm đúng điều đã cam kết, nhắc mọi người xung quanh cùng làm.'])],
        cau_hoi: [
          q('Gia đình hai thế hệ thường có những ai?', 'Bố mẹ và các con', ['Ông bà và bố mẹ', 'Chỉ có ông bà'], 'Gia đình hai thế hệ thường có bố mẹ và các con'),
          q('Anh chị em của bố thuộc họ nào?', 'Họ nội', ['Họ ngoại'], 'Anh chị em của bố thuộc họ nội'),
          q('Ông bà sinh ra mẹ thuộc họ nào?', 'Họ ngoại', ['Họ nội'], 'Ông bà sinh ra mẹ thuộc họ ngoại'),
          q('Lễ hội có mấy phần?', 'Hai phần: phần lễ và phần hội', ['Một phần', 'Ba phần'], 'Lễ hội có hai phần: phần lễ và phần hội'),
          q('Trên đường thời gian, sự kiện xảy ra trước ghi ở bên nào?', 'Bên trái', ['Bên phải'], 'Sự kiện xảy ra trước ghi ở bên trái'),
          q('Việc nào có thể gây cháy nhà?', 'Bình ga bị hở', ['Úp chum, vại', 'Tỉa cây, cắt cành'], 'Bình ga bị hở có thể gây cháy nhà'),
          q('Khi có cháy, trước tiên em cần làm gì?', 'Bình tĩnh', ['Hoảng sợ', 'Trốn vào gầm giường'], 'Khi có cháy, trước tiên phải bình tĩnh'),
          nn('Quét dọn khu dân cư cùng hàng xóm', true, 'giữ vệ sinh nơi ở, phòng tránh dịch bệnh')],
        ghi_chu: ['Tài liệu chưa tả nội dung hình 4, 5 (tình huống thực tế): bước Vận dụng hướng dẫn cách xét “nên hay không nên” chung, GV dùng tranh SHV.', 'Các câu “đốt rác cạnh đống rơm”, “để nước đọng trong chum, vại” là tình huống ứng dụng tự đặt từ nội dung Bài 3 (đốt lửa gần đồ dễ cháy; úp chum, vại để tránh muỗi).']
      })),

    /* ================= CHỦ ĐỀ CỘNG ĐỒNG ĐỊA PHƯƠNG ================= */
    /* ---------- Bài 5. Hoạt động kết nối với xã hội (tr.27–30) ---------- */
    bai(5, 'Hoạt động kết nối với xã hội', '27–30', 3, 20,
      ['Nêu được tên và ý nghĩa một đến hai hoạt động kết nối với xã hội (bảo vệ môi trường, truyền thông về an toàn giao thông, ủng hộ đồng bào bị thiên tai…) và mô tả được hoạt động đó (GV tr.27).', 'Nhận xét được sự tham gia của học viên trong các hoạt động (GV tr.27).', 'Có ý thức giữ gìn và thực hiện giữ vệ sinh khi tham gia các hoạt động (GV tr.27).'],
      () => ({
        buoc: [
          noi('Mở đầu: em đã tham gia hoạt động nào?', 'Kể với bạn. Không có câu trả lời đúng hay sai.',
            ['Em đã cùng mọi người trong thôn, bản, xã tham gia hoạt động nào? Kể cho bạn nghe.', 'Không có câu trả lời đúng hay sai.']),
          doc('Hoạt động kết nối với xã hội', 'Đây là một số hoạt động kết nối với xã hội.',
            ['Trồng cây bảo vệ môi trường của cộng đồng.', 'Nhà trường, cộng đồng tổ chức và tham gia lễ kỉ niệm ngày thành lập Quân đội nhân dân.', 'Học viên và nhân dân ủng hộ vùng lũ.', 'Mỗi hoạt động đều có ý nghĩa với cộng đồng.']),
          tro('Ý nghĩa của hoạt động', 'Chọn câu trả lời đúng về hoạt động kết nối với xã hội.', [
            q('Trồng cây giúp gì cho cộng đồng?', 'Bảo vệ môi trường', ['Làm bẩn đường làng', 'Không giúp gì'], 'Trồng cây giúp bảo vệ môi trường của cộng đồng'),
            q('Ủng hộ nhân dân vùng lũ thể hiện điều gì?', 'Sự chia sẻ, yêu thương', ['Sự lãng phí', 'Sự tranh giành'], 'Ủng hộ vùng lũ là chia sẻ, lan tỏa yêu thương'),
            q('Việc nào là hoạt động kết nối với xã hội?', 'Cùng mọi người trồng cây ở thôn, bản', ['Ngồi xem ti vi một mình', 'Ngủ trưa'], 'Cùng mọi người trồng cây là hoạt động kết nối với xã hội')]),
          doc('Ngày hội an toàn giao thông', 'Trong ngày hội an toàn giao thông có nhiều hoạt động.',
            ['Giới thiệu một số biển báo giao thông.', 'Cuộc thi hùng biện.', 'Chỉ dẫn quy định an toàn khi ngồi sau xe máy, ví dụ: đội mũ bảo hiểm, cài quai đúng cách.', 'Ngày hội giúp cộng đồng hiểu rõ hơn về an toàn khi tham gia giao thông.']),
          tro('An toàn giao thông', 'Chọn câu trả lời đúng.', [
            q('Ngày hội an toàn giao thông có ý nghĩa gì?', 'Giúp mọi người hiểu về an toàn khi tham gia giao thông', ['Để bán hàng', 'Để nghỉ làm'], 'Ngày hội nâng cao nhận thức của cộng đồng về an toàn khi tham gia giao thông'),
            q('Khi ngồi sau xe máy, em cần làm gì?', 'Đội mũ bảo hiểm, cài quai', ['Không cần đội mũ', 'Đứng lên yên xe'], 'Ngồi sau xe máy phải đội mũ bảo hiểm và cài quai đúng cách')]),
          doc('Học viên tham gia hoạt động cộng đồng', 'Có nhiều hoạt động kết nối học viên với cộng đồng xã hội.',
            ['Thăm hỏi gia đình thương binh, liệt sĩ.', 'Vệ sinh khu dân cư.', 'Quân dân chung tay chuẩn bị đón Tết.', 'Trồng cây và làm sạch môi trường biển.', 'Qua các hoạt động, học viên được trải nghiệm, học được nhiều điều bổ ích và lan tỏa yêu thương.', 'Khi tham gia hoạt động, nhớ giữ vệ sinh: bỏ rác đúng nơi quy định.']),
          noi('Thực hành: giới thiệu một hoạt động', 'Chọn một hoạt động kết nối với xã hội và giới thiệu với bạn.',
            ['Em thích hoạt động nào nhất? Vì sao?', 'Giới thiệu hoạt động đó: tên hoạt động, làm khi nào, ở đâu.', 'Hoạt động đó có ý nghĩa gì?']),
          noi('Vận dụng: tự nhận xét', 'Tự nhận xét việc em tham gia các hoạt động của cộng đồng.',
            ['Em đã tham gia những hoạt động nào của thôn, bản, xã?', 'Em tham gia có tích cực không? Lần tới em sẽ làm gì?', 'Về nhà: kể với người thân việc em thích làm khi tham gia hoạt động cộng đồng.'])],
        cau_hoi: [
          q('Việc nào là hoạt động bảo vệ môi trường?', 'Trồng cây xanh', ['Vứt rác xuống suối', 'Chặt cây bừa bãi'], 'Trồng cây là hoạt động bảo vệ môi trường'),
          q('Thăm hỏi gia đình thương binh, liệt sĩ là việc làm thế nào?', 'Việc làm có ý nghĩa, thể hiện lòng biết ơn', ['Việc làm không cần thiết'], 'Thăm hỏi gia đình thương binh, liệt sĩ là việc làm có ý nghĩa'),
          q('Ủng hộ nhân dân vùng lũ là hoạt động gì?', 'Ủng hộ đồng bào bị thiên tai', ['Tuyên truyền an toàn giao thông', 'Sản xuất nông nghiệp'], 'Ủng hộ vùng lũ là hoạt động ủng hộ đồng bào bị thiên tai'),
          q('Ngày hội an toàn giao thông có hoạt động nào?', 'Giới thiệu biển báo giao thông', ['Thi nấu ăn', 'Thi trồng lúa'], 'Ngày hội an toàn giao thông giới thiệu một số biển báo, có cuộc thi hùng biện'),
          q('Khi ngồi sau xe máy, cần làm gì?', 'Đội mũ bảo hiểm, cài quai', ['Không đội mũ', 'Ngồi quay ngang'], 'Ngồi sau xe máy cần đội mũ bảo hiểm, cài quai đúng cách'),
          nn('Cùng hàng xóm vệ sinh khu dân cư', true, 'giữ sạch nơi ở của cộng đồng'),
          nn('Vứt rác bừa bãi khi đi dự lễ kỉ niệm', false, 'cần giữ vệ sinh khi tham gia hoạt động'),
          q('Tham gia hoạt động cộng đồng giúp học viên điều gì?', 'Học được nhiều điều bổ ích, lan tỏa yêu thương', ['Không học được gì', 'Mất đoàn kết'], 'Qua các hoạt động, học viên học được nhiều điều bổ ích và lan tỏa yêu thương')],
        ghi_chu: ['“Đội mũ bảo hiểm, cài quai đúng cách” là ví dụ thêm cho “chỉ dẫn quy định an toàn khi ngồi sau xe máy” (GV tr.29); GV đối chiếu tranh SHV.', 'Hình 11 (lễ kỉ niệm 100 năm thành lập tỉnh) không đưa vào vì tài liệu không nói tỉnh nào; GV thay bằng hoạt động ở địa phương.']
      })),

    /* ---------- Bài 6. Hoạt động sản xuất nông nghiệp (tr.31–34) ---------- */
    bai(6, 'Hoạt động sản xuất nông nghiệp', '31–34', 2, 15,
      ['Trình bày, giới thiệu được một số hoạt động sản xuất và sản phẩm nông nghiệp của địa phương dựa trên thông tin, tranh ảnh, vật thật… sưu tầm được (GV tr.31).', 'Trân trọng và có ý thức quảng bá những giá trị nông nghiệp của địa phương (GV tr.31).'],
      () => ({
        buoc: [
          noi('Mở đầu: món ăn làm từ đâu?', 'Kể với bạn những món ăn gia đình em thường ăn, và món đó làm từ gì.',
            ['Kể những món ăn gia đình em thường ăn.', 'Món ăn đó làm từ gì? Gạo, rau, thịt, cá có từ đâu?']),
          doc('Một số hoạt động sản xuất nông nghiệp', 'Đây là một số hoạt động sản xuất nông nghiệp.',
            ['Trồng trọt: cấy lúa, trồng cây ăn quả.', 'Chăn nuôi: nuôi gà, nuôi lợn.', 'Đánh bắt, nuôi trồng thủy sản: nuôi cá, nuôi tôm.', 'Trồng và chăm sóc rừng.', 'Sản xuất nông nghiệp cung cấp lương thực, thực phẩm cho con người và nguyên liệu để sản xuất, xuất khẩu.']),
          sodo('Sản phẩm của hoạt động nông nghiệp', 'Mỗi hoạt động nông nghiệp làm ra những sản phẩm khác nhau.', 'bang', [
            ['Trồng trọt', [['Sản phẩm', ['hoa quả', 'lúa gạo', 'chè']]]],
            ['Chăn nuôi', [['Sản phẩm', ['thịt', 'trứng']]]],
            ['Nuôi trồng thủy sản', [['Sản phẩm', ['tôm', 'cá']]]],
            ['Trồng rừng', [['Sản phẩm', ['đồ gỗ']]]]]),
          tro('Trò chơi: Ai nhanh, ai đúng', 'Sản phẩm này thuộc cột nào? Trồng trọt và chăn nuôi; đánh bắt và nuôi trồng thủy sản; hay lâm nghiệp?', [
            q('Lúa gạo thuộc cột nào?', 'Trồng trọt và chăn nuôi', ['Đánh bắt và nuôi trồng thủy sản', 'Lâm nghiệp'], 'Lúa gạo là sản phẩm của trồng trọt'),
            q('Tôm thuộc cột nào?', 'Đánh bắt và nuôi trồng thủy sản', ['Trồng trọt và chăn nuôi', 'Lâm nghiệp'], 'Tôm là sản phẩm của đánh bắt, nuôi trồng thủy sản'),
            q('Đồ gỗ thuộc cột nào?', 'Lâm nghiệp', ['Trồng trọt và chăn nuôi', 'Đánh bắt và nuôi trồng thủy sản'], 'Đồ gỗ là sản phẩm của trồng rừng, tức là lâm nghiệp'),
            q('Chè thuộc cột nào?', 'Trồng trọt và chăn nuôi', ['Đánh bắt và nuôi trồng thủy sản', 'Lâm nghiệp'], 'Chè là sản phẩm của trồng trọt'),
            q('Thịt lợn thuộc cột nào?', 'Trồng trọt và chăn nuôi', ['Đánh bắt và nuôi trồng thủy sản', 'Lâm nghiệp'], 'Thịt lợn là sản phẩm của chăn nuôi')]),
          doc('Nông sản Việt Nam', 'Việt Nam xuất khẩu nhiều sản phẩm nông nghiệp.',
            ['Việt Nam xuất khẩu nhiều sản phẩm nông nghiệp có giá trị cao: các loại hoa quả, rau củ, đồ gỗ…', 'Việt Nam là nước có số lượng gạo xuất khẩu lớn trên thế giới.']),
          noi('Thực hành: nông nghiệp ở địa phương em', 'Kể và giới thiệu hoạt động, sản phẩm nông nghiệp ở địa phương em.',
            ['Kể tên một hoạt động sản xuất nông nghiệp ở địa phương em. Làm ở đâu? Có lợi ích gì?', 'Giới thiệu một sản phẩm nông nghiệp của địa phương em: tên sản phẩm, làm ra ở đâu, có lợi ích gì.']),
          noi('Vận dụng: bộ sưu tập sản phẩm địa phương', 'Sưu tầm tranh ảnh về sản xuất ở địa phương, làm thành bộ sưu tập.',
            ['Sưu tầm tranh, ảnh về hoạt động sản xuất ở địa phương, làm thành bộ sưu tập sản phẩm địa phương.', 'Giới thiệu bộ sưu tập với bạn bè, người thân.', 'Về nhà: tìm hiểu sản phẩm nông nghiệp sạch và sản phẩm OCOP (Mỗi xã một sản phẩm) ở địa phương.'])],
        cau_hoi: [
          q('Cấy lúa là hoạt động sản xuất gì?', 'Trồng trọt', ['Chăn nuôi', 'Nuôi trồng thủy sản'], 'Cấy lúa là hoạt động trồng trọt'),
          q('Nuôi gà, nuôi lợn là hoạt động gì?', 'Chăn nuôi', ['Trồng trọt', 'Trồng rừng'], 'Nuôi gà, nuôi lợn là hoạt động chăn nuôi'),
          q('Cá, tôm là sản phẩm của hoạt động nào?', 'Nuôi trồng thủy sản', ['Trồng rừng', 'Trồng trọt'], 'Tôm, cá là sản phẩm của nuôi trồng thủy sản'),
          q('Đồ gỗ là sản phẩm của hoạt động nào?', 'Trồng rừng', ['Chăn nuôi', 'Nuôi trồng thủy sản'], 'Đồ gỗ là sản phẩm của trồng rừng'),
          q('Hoa quả, lúa gạo, chè là sản phẩm của hoạt động nào?', 'Trồng trọt', ['Chăn nuôi', 'Trồng rừng'], 'Hoa quả, lúa gạo, chè là sản phẩm của trồng trọt'),
          q('Sản xuất nông nghiệp cung cấp gì cho con người?', 'Lương thực, thực phẩm', ['Ô tô, xe máy', 'Ti vi'], 'Sản xuất nông nghiệp cung cấp lương thực, thực phẩm cho con người'),
          q('Việt Nam xuất khẩu nhiều loại lương thực nào?', 'Gạo', ['Dầu thô', 'Thép'], 'Việt Nam là nước có số lượng gạo xuất khẩu lớn trên thế giới'),
          q('Trồng và chăm sóc rừng có phải là hoạt động nông nghiệp không?', 'Có', ['Không'], 'Trồng và chăm sóc rừng là một hoạt động sản xuất nông nghiệp')],
        ghi_chu: ['Sơ đồ thêm “trứng” cho chăn nuôi là ví dụ phổ biến; tài liệu (GV tr.31, 33) chỉ ghi thịt, cá, tôm, gạo, chè, đồ gỗ, thảo quả. GV bỏ nếu không phù hợp.', 'Trò chơi dùng đúng 3 cột của tài liệu (GV tr.33): Trồng trọt và chăn nuôi; Đánh bắt và nuôi trồng thủy sản; Lâm nghiệp.']
      })),

    /* ---------- Bài 7. Hoạt động sản xuất công nghiệp và thủ công (tr.35–40) ---------- */
    bai(7, 'Hoạt động sản xuất công nghiệp và thủ công', '35–40', 3, 20,
      ['Kể được tên, sản phẩm và lợi ích của một số hoạt động sản xuất công nghiệp và thủ công (GV tr.35).', 'Trình bày, giới thiệu được một số hoạt động sản xuất và sản phẩm công nghiệp của địa phương dựa trên thông tin, tranh ảnh, vật thật… sưu tầm được (GV tr.35).'],
      () => ({
        buoc: [
          noi('Mở đầu: làm bằng tay hay bằng máy?', 'Nhìn đồ dùng trong nhà, nói với bạn đồ nào làm bằng tay, đồ nào làm bằng máy móc. Không có câu trả lời đúng hay sai.',
            ['Nhìn đồ dùng trong nhà em: đồ nào làm bằng tay, đồ nào làm bằng máy móc?', 'Nói với bạn. Không có câu trả lời đúng hay sai.']),
          sodo('Hoạt động sản xuất công nghiệp và sản phẩm', 'Mỗi hoạt động sản xuất công nghiệp làm ra những sản phẩm khác nhau.', 'bang', [
            ['May mặc', [['Sản phẩm', ['quần áo', 'chăn màn', 'khăn']]]],
            ['Sản xuất ô tô', [['Sản phẩm', ['ô tô']]]],
            ['Khai thác dầu khí', [['Sản phẩm', ['dầu thô', 'khí ga']]]],
            ['Sản xuất và lắp ráp ti vi', [['Sản phẩm', ['ti vi']]]],
            ['Sản xuất thép', [['Sản phẩm', ['thép', 'gang', 'sắt']]]],
            ['Sản xuất và lắp ráp xe máy', [['Sản phẩm', ['các loại xe máy']]]]]),
          doc('Lợi ích của sản xuất công nghiệp', 'Sản xuất công nghiệp tạo ra máy móc, nguyên vật liệu, thiết bị, hàng tiêu dùng.',
            ['Sản xuất công nghiệp tạo ra máy móc, nguyên vật liệu, thiết bị, hàng tiêu dùng…', 'Sản phẩm không chỉ phục vụ sản xuất, tiêu dùng trong nước mà còn xuất khẩu.']),
          tro('Trò chơi: sản phẩm của hoạt động nào?', 'Nghe tên sản phẩm, chọn hoạt động sản xuất làm ra sản phẩm đó.', [
            q('Quần áo, khăn là sản phẩm của hoạt động nào?', 'May mặc', ['Khai thác dầu khí', 'Sản xuất thép'], 'Quần áo, khăn là sản phẩm của may mặc'),
            q('Dầu thô là sản phẩm của hoạt động nào?', 'Khai thác dầu khí', ['May mặc', 'Sản xuất ô tô'], 'Dầu thô là sản phẩm của khai thác dầu khí'),
            q('Thép, gang, sắt là sản phẩm của hoạt động nào?', 'Sản xuất thép', ['May mặc', 'Lắp ráp ti vi'], 'Thép, gang, sắt là sản phẩm của sản xuất thép'),
            q('Ti vi là sản phẩm của hoạt động nào?', 'Sản xuất và lắp ráp ti vi', ['Khai thác dầu khí', 'May mặc'], 'Ti vi là sản phẩm của sản xuất và lắp ráp ti vi')]),
          sodo('Hoạt động sản xuất thủ công và sản phẩm', 'Sản phẩm thủ công làm chủ yếu bằng tay.', 'bang', [
            ['Dệt vải thổ cẩm', [['Sản phẩm', ['vải thổ cẩm', 'khăn', 'túi']]]],
            ['Làm gốm', [['Sản phẩm', ['chậu cây', 'lọ hoa', 'bát đĩa']]]],
            ['Làm bún', [['Sản phẩm', ['bún tươi', 'bún khô']]]],
            ['Làm mây tre đan', [['Sản phẩm', ['rổ', 'rá', 'giỏ', 'khay', 'làn']]]],
            ['Dệt chiếu', [['Sản phẩm', ['chiếu']]]],
            ['Thêu', [['Sản phẩm', ['hình thêu trên vải: phong cảnh, chân dung, động vật']]]]]),
          doc('Đặc điểm của sản xuất thủ công', 'Sản xuất thủ công làm chủ yếu bằng tay, dùng công cụ đơn giản.',
            ['Sản phẩm thủ công làm chủ yếu bằng tay.', 'Thường dùng công cụ đơn giản.', 'Nguyên liệu chủ yếu từ thiên nhiên.', 'Nhiều sản phẩm thủ công Việt Nam được ưa thích và xuất khẩu: lụa Vạn Phúc, lụa Bảo Lộc, gốm Bát Tràng, gốm Chu Đậu…']),
          tro('Trò chơi: công nghiệp hay thủ công?', 'Sản phẩm này là sản phẩm công nghiệp hay sản phẩm thủ công?', [
            q('Ô tô là sản phẩm gì?', 'Sản phẩm công nghiệp', ['Sản phẩm thủ công'], 'Ô tô là sản phẩm công nghiệp'),
            q('Rổ, rá là sản phẩm gì?', 'Sản phẩm thủ công', ['Sản phẩm công nghiệp'], 'Rổ, rá là sản phẩm thủ công'),
            q('Ti vi là sản phẩm gì?', 'Sản phẩm công nghiệp', ['Sản phẩm thủ công'], 'Ti vi là sản phẩm công nghiệp'),
            q('Đĩa sơn mài là sản phẩm gì?', 'Sản phẩm thủ công', ['Sản phẩm công nghiệp'], 'Đĩa sơn mài là sản phẩm thủ công'),
            q('Dầu thô là sản phẩm gì?', 'Sản phẩm công nghiệp', ['Sản phẩm thủ công'], 'Dầu thô là sản phẩm công nghiệp'),
            q('Tượng gỗ là sản phẩm gì?', 'Sản phẩm thủ công', ['Sản phẩm công nghiệp'], 'Tượng gỗ là sản phẩm thủ công')]),
          noi('Thực hành: sản phẩm ở địa phương em', 'Kể tên và giới thiệu một sản phẩm công nghiệp hoặc thủ công ở địa phương em.',
            ['Kể tên một số sản phẩm công nghiệp hoặc thủ công ở địa phương em.', 'Chọn một sản phẩm, giới thiệu với bạn: tên sản phẩm, nơi sản xuất, ích lợi của sản phẩm.']),
          noi('Vận dụng: sưu tầm sản phẩm địa phương', 'Sưu tầm, trưng bày và giới thiệu sản phẩm công nghiệp, thủ công ở địa phương.',
            ['Sưu tầm thông tin, tranh ảnh, vật thật về sản phẩm công nghiệp, thủ công ở địa phương.', 'Trưng bày, giới thiệu và nói lợi ích của sản phẩm.', 'Về nhà: hỏi người lớn về những sản phẩm công nghiệp hoặc thủ công ở địa phương.'])],
        cau_hoi: [
          q('Quần áo, chăn màn là sản phẩm của hoạt động nào?', 'May mặc', ['Làm gốm', 'Khai thác dầu khí'], 'Quần áo, chăn màn là sản phẩm của may mặc'),
          q('Khí ga là sản phẩm của hoạt động nào?', 'Khai thác dầu khí', ['Dệt chiếu', 'Làm bún'], 'Khí ga là sản phẩm của khai thác dầu khí'),
          q('Vải thổ cẩm do hoạt động nào làm ra?', 'Dệt thổ cẩm', ['Sản xuất thép', 'Làm gốm'], 'Vải thổ cẩm là sản phẩm của dệt thổ cẩm'),
          q('Chậu cây, lọ hoa, bát đĩa là sản phẩm của hoạt động nào?', 'Làm gốm', ['May mặc', 'Dệt chiếu'], 'Chậu cây, lọ hoa, bát đĩa là sản phẩm của làm gốm'),
          q('Rổ, rá, giỏ, làn là sản phẩm của hoạt động nào?', 'Làm mây tre đan', ['Sản xuất ô tô', 'Làm bún'], 'Rổ, rá, giỏ, làn là sản phẩm của làm mây tre đan'),
          q('Xe đạp là sản phẩm công nghiệp hay thủ công?', 'Sản phẩm công nghiệp', ['Sản phẩm thủ công'], 'Xe đạp là sản phẩm công nghiệp'),
          q('Sản phẩm thủ công làm chủ yếu bằng gì?', 'Bằng tay, công cụ đơn giản', ['Bằng máy móc lớn', 'Bằng dây chuyền tự động'], 'Sản phẩm thủ công làm chủ yếu bằng tay, dùng công cụ đơn giản'),
          q('Gốm Bát Tràng là sản phẩm gì?', 'Sản phẩm thủ công', ['Sản phẩm công nghiệp'], 'Gốm Bát Tràng là sản phẩm thủ công nổi tiếng của Việt Nam')],
        ghi_chu: ['Hai bảng hoạt động – sản phẩm lấy đúng bảng tổng hợp của tài liệu (GV tr.36 và tr.38).', 'Trò chơi “công nghiệp hay thủ công” dùng đúng danh sách tổng hợp GV tr.39. Không hỏi “dao” vì dao có thể làm thủ công hoặc công nghiệp.']
      })),

    /* ---------- Bài 8. Tiêu dùng tiết kiệm, bảo vệ môi trường (tr.41–43) ---------- */
    bai(8, 'Tiêu dùng tiết kiệm, bảo vệ môi trường', '41–43', 2, 15,
      ['Viết, vẽ hoặc dùng tranh ảnh, video… để chia sẻ với những người xung quanh về sự cần thiết của tiêu dùng tiết kiệm và bảo vệ môi trường (GV tr.41).', 'Thực hiện tiêu dùng tiết kiệm, bảo vệ môi trường và tuyên truyền để mọi người cùng thực hiện (GV tr.41).'],
      () => ({
        buoc: [
          noi('Mở đầu: tiết kiệm hay lãng phí?', 'Kể một việc làm tiết kiệm và một việc làm lãng phí mà em biết. Không có câu trả lời đúng hay sai.',
            ['Kể một việc làm tiết kiệm mà em biết.', 'Kể một việc làm lãng phí mà em biết.', 'Không có câu trả lời đúng hay sai.']),
          doc('Việc làm tiết kiệm, việc làm lãng phí', 'Nghe từng việc làm: việc nào tiết kiệm, việc nào lãng phí?',
            ['Ủ rác làm phân bón: tiết kiệm, bảo vệ môi trường.', 'Tiết kiệm điện: việc nên làm.', 'Để nước chảy, xả nước bừa bãi: lãng phí.', 'Xả rác thải bừa bãi làm mất vệ sinh môi trường.', 'Bỏ thức ăn thừa, dùng giấy bừa bãi: lãng phí.']),
          doc('Vì sao cần tiêu dùng tiết kiệm?', 'Không lãng phí thực phẩm, đồ dùng; dùng hợp lí điện, nước là tiêu dùng tiết kiệm.',
            ['Không lãng phí thực phẩm, đồ dùng; sử dụng hợp lí điện, nước… là tiêu dùng tiết kiệm.', 'Đây là việc làm cần thiết, góp phần tiết kiệm, hạn chế rác thải và bảo vệ môi trường.']),
          tro('Nên làm hay không nên làm?', 'Nghe việc làm, rồi chọn: nên làm hay không nên làm.', [
            nn('Quần áo của chị để lại cho em mặc', true, 'tiết kiệm, không lãng phí đồ dùng'),
            nn('Ủ phân bằng gốc, lá rau', true, 'tận dụng rác, bảo vệ môi trường'),
            nn('Dùng bìa các tông làm hộp', true, 'tận dụng đồ cũ, hạn chế rác thải'),
            nn('Tết chổi bằng rơm', true, 'tận dụng rơm, tiết kiệm'),
            nn('Để vòi nước chảy khi không dùng', false, 'lãng phí nước'),
            nn('Bỏ thức ăn thừa', false, 'lãng phí thực phẩm')]),
          doc('Những việc làm tiết kiệm khác', 'Đây là thêm những việc làm tiết kiệm, bảo vệ môi trường.',
            ['Dùng chai nhựa làm bình tưới cây.', 'Quần áo cũ làm thành túi xách hoặc đồ dùng khác.', 'Dùng bóng đèn tiết kiệm điện.', 'Tắt điện khi ra khỏi phòng.', 'Tiết kiệm giấy cũng là bảo vệ môi trường.', 'Mỗi người hãy tự giác làm và nhắc nhở người khác cùng tiêu dùng tiết kiệm, bảo vệ môi trường.']),
          tro('Em chọn cách nào?', 'Chọn cách làm tiết kiệm, bảo vệ môi trường.', [
            q('Ra khỏi phòng, em cần làm gì?', 'Tắt điện', ['Để điện sáng', 'Bật thêm quạt'], 'Tắt điện khi ra khỏi phòng là tiết kiệm điện'),
            q('Chai nhựa cũ có thể dùng làm gì?', 'Làm bình tưới cây', ['Vứt xuống suối', 'Đốt đi'], 'Có thể dùng chai nhựa làm bình tưới cây'),
            q('Tiêu dùng tiết kiệm giúp gì?', 'Hạn chế rác thải, bảo vệ môi trường', ['Làm nhiều rác hơn', 'Tốn thêm tiền'], 'Tiêu dùng tiết kiệm góp phần hạn chế rác thải và bảo vệ môi trường')]),
          noi('Thực hành: em và gia đình đã làm gì?', 'Kể với bạn những việc em và gia đình đã làm để tiết kiệm và bảo vệ môi trường.',
            ['Kể những việc em và gia đình đã làm để tiêu dùng tiết kiệm và bảo vệ môi trường.', 'Việc nào em muốn làm thêm?']),
          noi('Vận dụng: tuyên truyền với mọi người', 'Sưu tầm tranh ảnh, rồi nói với mọi người vì sao cần tiêu dùng tiết kiệm và bảo vệ môi trường.',
            ['Sưu tầm tranh ảnh việc làm tiết kiệm, bảo vệ môi trường của người dân địa phương.', 'Nói với người xung quanh: vì sao cần tiêu dùng tiết kiệm và bảo vệ môi trường.'])],
        cau_hoi: [
          nn('Ủ rác làm phân bón', true, 'tiết kiệm, bảo vệ môi trường'),
          nn('Xả rác thải bừa bãi', false, 'làm mất vệ sinh môi trường'),
          nn('Dùng giấy bừa bãi', false, 'lãng phí giấy'),
          q('Việc nào là tiêu dùng tiết kiệm?', 'Sử dụng hợp lí điện, nước', ['Để đèn sáng cả ngày', 'Bỏ thức ăn thừa'], 'Sử dụng hợp lí điện, nước là tiêu dùng tiết kiệm'),
          q('Quần áo cũ có thể làm gì?', 'Làm túi xách hoặc đồ dùng khác', ['Vứt ra đường', 'Đốt đi'], 'Quần áo cũ có thể làm thành túi xách hoặc đồ dùng khác'),
          q('Loại bóng đèn nào nên dùng?', 'Bóng đèn tiết kiệm điện', ['Bóng đèn tốn nhiều điện'], 'Nên dùng bóng đèn tiết kiệm điện'),
          q('Tiết kiệm giấy có phải là bảo vệ môi trường không?', 'Có', ['Không'], 'Tiết kiệm giấy cũng là việc làm bảo vệ môi trường'),
          q('Thấy người khác lãng phí nước, em làm gì?', 'Nhắc nhở nhẹ nhàng cùng tiết kiệm', ['Làm theo', 'Mặc kệ'], 'Mỗi người hãy tự giác làm và nhắc nhở người khác cùng tiêu dùng tiết kiệm')],
        ghi_chu: ['Tài liệu tr.42–43 khuyến khích việc làm như hình 8, 10, 12: theo nội dung hình (GV tr.41) là ủ phân bằng gốc, lá rau; dùng bìa các tông làm hộp; tết chổi bằng rơm… GV đối chiếu đúng số hình trong SHV.', 'Mục “Bạn có biết” về tiết kiệm giấy chưa có nội dung (cần SHV); ứng dụng chỉ nêu ý chính của GV tr.43.']
      })),

    /* ---------- Bài 9. Di tích lịch sử – văn hóa và cảnh quan thiên nhiên (tr.44–47) ---------- */
    bai(9, 'Di tích lịch sử – văn hóa và cảnh quan thiên nhiên', '44–47', 3, 20,
      ['Giới thiệu được (bằng lời hoặc kết hợp lời nói với hình ảnh) một di tích lịch sử – văn hóa hoặc cảnh quan thiên nhiên ở địa phương (GV tr.44).', 'Thể hiện được sự tôn trọng và có ý thức giữ vệ sinh khi tham quan di tích lịch sử – văn hóa hoặc cảnh quan thiên nhiên (GV tr.44).'],
      () => ({
        buoc: [
          noi('Mở đầu: nơi đẹp ở quê em', 'Kể với bạn một di tích lịch sử, văn hóa hoặc một cảnh đẹp thiên nhiên ở địa phương em. Không có câu trả lời đúng hay sai.',
            ['Kể với bạn một di tích lịch sử, văn hóa hoặc một cảnh đẹp thiên nhiên ở địa phương em.', 'Không có câu trả lời đúng hay sai.']),
          sodo('Một số di tích và cảnh quan của đất nước', 'Đây là một số di tích lịch sử, văn hóa và cảnh quan thiên nhiên nổi tiếng.', 'bang', [
            ['Kinh thành Huế', [['Ở', ['thành phố Huế']]]],
            ['Văn Miếu – Quốc Tử Giám', [['Ở', ['Hà Nội']]]],
            ['Di tích nhà tù Phú Quốc', [['Ở', ['đảo Phú Quốc']]]],
            ['Bến cảng Nhà Rồng', [['Ở', ['Thành phố Hồ Chí Minh']]]],
            ['Vịnh Hạ Long', [['Ở', ['tỉnh Quảng Ninh']]]]]),
          doc('Còn nhiều di tích, cảnh đẹp khác', 'Đất nước ta còn nhiều di tích và cảnh quan đẹp.',
            ['Hoàng thành Thăng Long, Hồ Gươm.', 'Địa đạo Củ Chi, Dinh Độc Lập.', 'Thác Bản Giốc, hồ Lắk.', 'Việt Nam có nhiều di sản thế giới được UNESCO công nhận.']),
          tro('Di tích, cảnh quan ở đâu?', 'Chọn câu trả lời đúng.', [
            q('Vịnh Hạ Long ở tỉnh nào?', 'Quảng Ninh', ['Lạng Sơn', 'Cao Bằng'], 'Vịnh Hạ Long ở tỉnh Quảng Ninh'),
            q('Văn Miếu – Quốc Tử Giám ở đâu?', 'Hà Nội', ['Huế', 'Thành phố Hồ Chí Minh'], 'Văn Miếu – Quốc Tử Giám ở Hà Nội'),
            q('Vịnh Hạ Long là di tích lịch sử hay cảnh quan thiên nhiên?', 'Cảnh quan thiên nhiên', ['Di tích lịch sử – văn hóa'], 'Vịnh Hạ Long là cảnh quan thiên nhiên'),
            q('Kinh thành Huế là di tích lịch sử hay cảnh quan thiên nhiên?', 'Di tích lịch sử – văn hóa', ['Cảnh quan thiên nhiên'], 'Kinh thành Huế là di tích lịch sử – văn hóa')]),
          noi('Thực hành: giới thiệu nơi em yêu thích', 'Giới thiệu với bạn một di tích hoặc cảnh đẹp ở địa phương em.',
            ['Tên di tích hoặc cảnh quan là gì?', 'Ở đâu?', 'Có gì đẹp, có gì đặc biệt?', 'Em thích điều gì nhất?']),
          doc('Tôn trọng di tích, giữ vệ sinh khi tham quan', 'Khi đi tham quan, chúng ta cần giữ vệ sinh và chấp hành quy định chung.',
            ['Thu gom rác sau khi tham quan.', 'Không vẽ bậy lên di tích.', 'Không leo trèo lên di tích.', 'Không vứt rác bừa bãi nơi công cộng.', 'Bảo vệ cảnh quan khi tham quan.', 'Chấp hành quy định chung khi tham quan và nhắc nhở mọi người cùng làm.']),
          tro('Nên làm hay không nên làm khi tham quan?', 'Nghe việc làm, rồi chọn: nên làm hay không nên làm.', [
            nn('Vẽ bậy lên di tích', false, 'làm hỏng di tích'),
            nn('Thu gom rác sau khi tham quan', true, 'giữ vệ sinh nơi tham quan'),
            nn('Leo trèo lên di tích để chụp ảnh', false, 'vi phạm quy định bảo vệ di tích'),
            nn('Vớt rác khi đi du lịch', true, 'bảo vệ cảnh quan, môi trường'),
            nn('Vứt rác bừa bãi nơi công cộng', false, 'làm bẩn môi trường')]),
          noi('Vận dụng: đi thăm một nơi ở địa phương', 'Cùng bạn hoặc người thân đi thăm một di tích hoặc cảnh đẹp ở địa phương.',
            ['Cùng bạn hoặc người thân đi thăm một di tích hoặc cảnh đẹp ở địa phương.', 'Kể điều em ấn tượng nhất.', 'Nói những việc nên làm để giữ gìn di tích, cảnh quan.', 'Về nhà: tìm hiểu thông tin về di tích, cảnh quan ở địa phương và chia sẻ với người thân.'])],
        cau_hoi: [
          q('Bến cảng Nhà Rồng ở đâu?', 'Thành phố Hồ Chí Minh', ['Hà Nội', 'Huế'], 'Bến cảng Nhà Rồng ở Thành phố Hồ Chí Minh'),
          q('Kinh thành Huế ở đâu?', 'Thành phố Huế', ['Hà Nội', 'Quảng Ninh'], 'Kinh thành Huế ở thành phố Huế'),
          q('Văn Miếu – Quốc Tử Giám là gì?', 'Di tích lịch sử – văn hóa', ['Cảnh quan thiên nhiên'], 'Văn Miếu – Quốc Tử Giám là di tích lịch sử – văn hóa'),
          q('Thác Bản Giốc là gì?', 'Cảnh quan thiên nhiên', ['Di tích lịch sử – văn hóa'], 'Thác Bản Giốc là cảnh quan thiên nhiên'),
          nn('Không leo trèo lên di tích', true, 'để bảo vệ di tích'),
          nn('Vẽ, khắc tên lên tường di tích', false, 'làm hỏng di tích'),
          q('Khi tham quan xong, em làm gì với rác?', 'Thu gom, bỏ đúng nơi quy định', ['Để lại tại chỗ', 'Vứt xuống hồ'], 'Thu gom rác sau khi tham quan, bỏ đúng nơi quy định'),
          q('Vì sao phải giữ vệ sinh khi tham quan?', 'Để bảo vệ di tích, cảnh quan sạch đẹp', ['Không cần thiết', 'Để có nhiều rác hơn'], 'Giữ vệ sinh khi tham quan để bảo vệ di tích, cảnh quan')],
        ghi_chu: ['Nơi có di tích (Huế, Hà Nội, đảo Phú Quốc, Thành phố Hồ Chí Minh, tỉnh Quảng Ninh) và thác Bản Giốc là cảnh quan thiên nhiên: ứng dụng ghi thêm để học viên trả lời câu hỏi “thuộc địa phương nào” (GV tr.45). GV kiểm tra, nhất là tên tỉnh sau sắp xếp đơn vị hành chính.', 'Chưa có di tích, cảnh quan của Tràng Định, Lạng Sơn trong bài: GV gửi tên và thông tin để thêm vào bước Mở đầu, Thực hành.']
      })),

    /* ---------- Bài 10. Ôn tập chủ đề Cộng đồng địa phương (tr.48–50) ---------- */
    bai(10, 'Ôn tập chủ đề Cộng đồng địa phương', '48–50', 1, 15,
      ['Vận dụng những kiến thức đã học về chủ đề cộng đồng địa phương vào thực tế cuộc sống hằng ngày (GV tr.48).', 'Xử lí hợp lí một số tình huống tiết kiệm trong tiêu dùng (GV tr.48).'],
      () => ({
        buoc: [
          noi('Mở đầu: nhớ lại chủ đề', 'Kể những điều đã học trong chủ đề Cộng đồng địa phương, hoặc giới thiệu một sản phẩm, một nơi đẹp ở địa phương mà em thích.',
            ['Kể những điều đã học trong chủ đề Cộng đồng địa phương.', 'Hoặc giới thiệu một sản phẩm nông nghiệp, công nghiệp, thủ công, hay một di tích, cảnh đẹp ở địa phương mà em thích.']),
          sodo('Sơ đồ tư duy: hoạt động sản xuất', 'Nhìn sơ đồ, nhớ lại ba loại hoạt động sản xuất.', 'bang', [
            ['Nông nghiệp', [['Gồm', ['trồng trọt', 'chăn nuôi', 'đánh bắt, nuôi trồng thủy sản', 'trồng và chăm sóc rừng']]]],
            ['Công nghiệp', [['Ví dụ', ['may mặc', 'sản xuất ô tô', 'khai thác dầu khí', 'lắp ráp ti vi', 'sản xuất thép']]]],
            ['Thủ công', [['Ví dụ', ['dệt thổ cẩm', 'làm gốm', 'làm bún', 'mây tre đan', 'dệt chiếu', 'thêu']]]]]),
          tro('Ôn tập: sản phẩm và di tích', 'Chọn câu trả lời đúng.', [
            q('Lúa gạo là sản phẩm của hoạt động sản xuất nào?', 'Nông nghiệp', ['Công nghiệp', 'Thủ công'], 'Lúa gạo là sản phẩm nông nghiệp'),
            q('Ti vi là sản phẩm của hoạt động sản xuất nào?', 'Công nghiệp', ['Nông nghiệp', 'Thủ công'], 'Ti vi là sản phẩm công nghiệp'),
            q('Rổ, rá mây tre đan là sản phẩm của hoạt động sản xuất nào?', 'Thủ công', ['Công nghiệp', 'Nông nghiệp'], 'Rổ, rá mây tre đan là sản phẩm thủ công'),
            q('Vịnh Hạ Long là gì?', 'Cảnh quan thiên nhiên', ['Di tích lịch sử – văn hóa'], 'Vịnh Hạ Long là cảnh quan thiên nhiên')]),
          noi('Thực hành: giới thiệu sản phẩm của địa phương', 'Chọn và giới thiệu một sản phẩm đặc trưng của địa phương em.',
            ['Chọn một sản phẩm nông nghiệp, thủ công hoặc công nghiệp đặc trưng của địa phương em.', 'Giới thiệu: tên sản phẩm, nơi làm ra, lợi ích của sản phẩm.', 'Kể những việc hằng ngày em và gia đình làm để tiêu dùng tiết kiệm và bảo vệ môi trường.']),
          tro('Xử lí tình huống', 'Nghe tình huống, chọn cách xử lí hợp lí.', [
            q('Bữa cơm nhà em hay thừa nhiều cơm. Em nên làm gì?', 'Nói với người nấu: lần sau nấu vừa đủ ăn', ['Đổ bỏ hết cơm thừa', 'Mặc kệ'], 'Nấu vừa đủ ăn để không lãng phí thực phẩm'),
            q('Thấy vòi nước đang chảy mà không ai dùng. Em làm gì?', 'Khóa vòi nước lại', ['Để nước chảy tiếp'], 'Khóa vòi nước để không lãng phí nước'),
            q('Thấy có người vứt rác xuống suối. Em làm gì?', 'Nhắc nhở nhẹ nhàng, bỏ rác đúng chỗ', ['Vứt rác theo', 'Mặc kệ'], 'Nhắc nhở mọi người bỏ rác đúng chỗ để bảo vệ môi trường'),
            q('Sắp ra khỏi nhà mà đèn vẫn sáng. Em làm gì?', 'Tắt đèn trước khi đi', ['Để đèn sáng'], 'Tắt đèn khi ra khỏi nhà để tiết kiệm điện')]),
          noi('Vận dụng: tuyên truyền ở địa phương', 'Sưu tầm tranh ảnh, viết bài hoặc vẽ tranh tuyên truyền tiêu dùng tiết kiệm và bảo vệ môi trường.',
            ['Sưu tầm tranh ảnh về tiêu dùng tiết kiệm và bảo vệ môi trường ở địa phương, giới thiệu với người thân, bạn bè.', 'Viết bài hoặc vẽ tranh tuyên truyền với người dân địa phương về sự cần thiết phải tiêu dùng tiết kiệm và bảo vệ môi trường.', 'Về nhà: tìm hiểu người dân địa phương sử dụng thực vật, động vật thế nào: hợp lí hay chưa hợp lí?'])],
        cau_hoi: [
          q('Nuôi cá, nuôi tôm là hoạt động sản xuất gì?', 'Nông nghiệp (nuôi trồng thủy sản)', ['Công nghiệp', 'Thủ công'], 'Nuôi cá, nuôi tôm là nuôi trồng thủy sản, thuộc nông nghiệp'),
          q('Khai thác dầu khí là hoạt động sản xuất gì?', 'Công nghiệp', ['Nông nghiệp', 'Thủ công'], 'Khai thác dầu khí là hoạt động sản xuất công nghiệp'),
          q('Dệt thổ cẩm là hoạt động sản xuất gì?', 'Thủ công', ['Công nghiệp', 'Nông nghiệp'], 'Dệt thổ cẩm là hoạt động sản xuất thủ công'),
          q('Văn Miếu – Quốc Tử Giám là gì?', 'Di tích lịch sử – văn hóa', ['Cảnh quan thiên nhiên'], 'Văn Miếu – Quốc Tử Giám là di tích lịch sử – văn hóa'),
          nn('Vẽ bậy lên di tích', false, 'làm hỏng di tích'),
          nn('Tắt điện khi ra khỏi phòng', true, 'tiết kiệm điện'),
          nn('Bỏ thức ăn thừa', false, 'lãng phí thực phẩm'),
          q('Trồng cây ở thôn, bản là hoạt động gì?', 'Hoạt động kết nối với xã hội, bảo vệ môi trường', ['Hoạt động lãng phí'], 'Trồng cây là hoạt động kết nối với xã hội, bảo vệ môi trường')],
        ghi_chu: ['Tài liệu không tả chi tiết hình 2 (tiêu dùng lãng phí), hình 3 (gây ô nhiễm môi trường): tình huống ở bước Xử lí tình huống là tình huống ứng dụng tự đặt theo kết luận Bài 8, GV duyệt hoặc thay bằng tranh SHV.']
      }))
  ];

  /* gộp vào dữ liệu chung của trình học V6 */
  BAI.forEach(b => { V6.BAI[b.ma] = b });
  Object.assign(V6.AUDIO, AUDIO); Object.assign(V6.LOAI, LOAI);
  window.BLS_TNXH = { BAI: BAI.map(b => b.ma), AUDIO };
})();
