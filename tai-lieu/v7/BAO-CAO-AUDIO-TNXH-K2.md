# Báo cáo tách và gắn audio Tự nhiên và Xã hội kỳ 2 (khtn.rar, 10/12/2026)

Nguồn: `khtn.rar` gồm 23 tệp WAV (Google AI Studio, 24 kHz, 1 kênh, tổng khoảng 45 phút), đối chiếu theo `LO-THU-AM-TNXH-K2.csv` (23 lô, Đ1375–Đ1849).

## Kết quả

- 23 tệp khớp **đúng 23 lô, không trùng, không thiếu lô**. Tên tệp không theo thứ tự lô (ví dụ tệp 3_34PM (1) là Lô 3, tệp 3_34PM là Lô 2; tệp 4_11PM là Lô 22, 4_11PM (1) là Lô 23); đã nhận ra lô theo số đoạn và độ dài từng câu.
- **Đã gắn 472/475 tệp** vào ứng dụng (`assets/audio/tnxh/`). Thử tải trong app (đăng nhập học viên) cả 475 đường dẫn của gói: 472 phát được; 3 chưa có (Đ1416–Đ1418).
- Cuối mỗi tệp có chữ đệm "Hết.", đã bỏ. Không tệp nào bị cắt cuối.
- Danh sách còn thiếu `AM-THANH-CON-THIEU-V7.csv` còn 574 dòng: Đ1416–Đ1418 và 571 đoạn TN&XH kỳ 3 (Đ804–Đ1374).


## Cập nhật: đã thu lại Đ1416–Đ1418 (tệp 16h20)

Tệp thu lại dài 16,6 giây, có 3 đoạn và chữ đệm "Hết." ở cuối. Đ1416 (7,7 giây, nghỉ 1,6 giây ở dấu chấm phẩy), Đ1417 (1,5 giây), Đ1418 (1,9 giây). Đã gắn cả ba. **TN&XH kỳ 2 đủ 475/475**; thử tải trong app cả 475 tệp: 475/475 phát được. Danh sách còn thiếu còn 571 dòng, đều là TN&XH kỳ 3 (Đ804–Đ1374).

Nên nghe Đ1416: chỗ nghỉ ở giữa câu gần dài bằng khoảng nghỉ giữa hai đoạn.

## (Trước khi thu lại) Đ1416–Đ1418 (đầu Lô 3)

Đầu tệp Lô 3 chỉ có khoảng 3,7 giây lời đọc trước Đ1417, quá ngắn cho Đ1416 (21 tiếng). Có thể máy cắt mất đầu tệp hoặc bỏ sót một câu (cuối Đ1416 trùng y nguyên câu Đ1418 "cũng có gia đình có cả ông, bà"). Vì không chắc đoạn nào là đoạn nào, cả ba đoạn chưa gắn. Đoạn đầu tệp để trong `can-nghe-lai/dau-tep-lo3-D1416-D1418.mp3`.

Dán lại vào AI Studio (cùng câu hướng dẫn giọng):

```
Mỗi gia đình thường có bố, mẹ và các con; cũng có gia đình có cả ông, bà.
Có gia đình có cả ông, bà không?
Cũng có gia đình có cả ông, bà.
Hết.
```

## Cần giáo viên nghe trước

| Đoạn | Lý do |
|---|---|
| Đ1419 | ngay sau đoạn đầu không rõ của Lô 3; ranh giới đặt theo số vế câu |
| Đ1468, Đ1470, Đ1534, Đ1623, Đ1636, Đ1652, Đ1686, Đ1716, Đ1828 | câu nhiều vế, nghỉ giữa câu dài gần bằng nghỉ giữa hai đoạn; nghe xem không lẫn câu bên cạnh |
| Đ1384, Đ1656, Đ1697 | đọc chậm, nghỉ nhiều giữa các vế liệt kê |
| Đ1456, Đ1537, Đ1600, Đ1619 | số đã viết thành chữ khi thu ("không đồng", "ba", "một một năm"); chữ trên màn hình vẫn là số |

Máy không nghe hiểu được lời nên chỉ kiểm tra được số cụm âm và độ dài, không kiểm tra được phát âm. Toàn bộ là giọng AI, cần GV nghe duyệt trước khi dùng chính thức.

## Tệp nào là lô nào

| Lô | Đoạn | Số dòng | Tệp trong khtn.rar | Đã gắn |
|---|---|---|---|---|
| 1 | Đ1375–Đ1396 | 22 | 3_31PM.wav | 22 |
| 2 | Đ1397–Đ1415 | 19 | 3_34PM.wav | 19 |
| 3 | Đ1416–Đ1437 | 22 | 3_34PM (1).wav | 19 |
| 4 | Đ1438–Đ1459 | 22 | 3_36PM.wav | 22 |
| 5 | Đ1460–Đ1481 | 22 | 3_38PM.wav | 22 |
| 6 | Đ1482–Đ1503 | 22 | 3_39PM.wav | 22 |
| 7 | Đ1504–Đ1525 | 22 | 3_41PM.wav | 22 |
| 8 | Đ1526–Đ1547 | 22 | 3_51PM.wav | 22 |
| 9 | Đ1548–Đ1569 | 22 | 3_52PM.wav | 22 |
| 10 | Đ1570–Đ1591 | 22 | 3_53PM.wav | 22 |
| 11 | Đ1592–Đ1609 | 18 | 3_57PM.wav | 18 |
| 12 | Đ1610–Đ1631 | 22 | 3_58PM.wav | 22 |
| 13 | Đ1632–Đ1652 | 21 | 4_00PM.wav | 21 |
| 14 | Đ1653–Đ1674 | 22 | 4_01PM.wav | 22 |
| 15 | Đ1675–Đ1695 | 21 | 4_02PM.wav | 21 |
| 16 | Đ1696–Đ1717 | 22 | 4_03PM.wav | 22 |
| 17 | Đ1718–Đ1739 | 22 | 4_04PM.wav | 22 |
| 18 | Đ1740–Đ1761 | 22 | 4_06PM.wav | 22 |
| 19 | Đ1762–Đ1783 | 22 | 4_07PM.wav | 22 |
| 20 | Đ1784–Đ1805 | 22 | 4_08PM.wav | 22 |
| 21 | Đ1806–Đ1825 | 20 | 4_09PM.wav | 20 |
| 22 | Đ1826–Đ1846 | 21 | 4_11PM.wav | 21 |
| 23 | Đ1847–Đ1849 | 3 | 4_11PM (1).wav | 3 |

## Danh sách 472 đoạn đã gắn

| Đoạn | Lô | Tệp | Lời đọc | Dài (giây) | Trạng thái |
|---|---|---|---|---|---|
| Đ1375 | 1 | tnxh/tn2-b01-s1.mp3 | Giới thiệu với bạn những người trong gia đình em. Em có thể nói, viết, vẽ hoặc cho bạn xem ảnh. | 9.8 | Đã gắn |
| Đ1376 | 1 | tnxh/tn2-b01-s1-1.mp3 | Gia đình em có những ai? | 2.1 | Đã gắn |
| Đ1377 | 1 | tnxh/tn2-b01-s1-2.mp3 | Em có thể nói, viết, vẽ hoặc cho bạn xem ảnh gia đình em. | 5.7 | Đã gắn |
| Đ1378 | 1 | tnxh/tn2-b01-s2.mp3 | Bạn An và bạn A Páo giới thiệu bản thân và các thành viên trong gia đình mình. | 5.8 | Đã gắn |
| Đ1379 | 1 | tnxh/tn2-b01-s2-1.mp3 | Bạn An giới thiệu bản thân và các thành viên trong gia đình mình. | 4.3 | Đã gắn |
| Đ1380 | 1 | tnxh/tn2-b01-s2-2.mp3 | Bạn A Páo cũng giới thiệu bản thân và gia đình mình. | 4.0 | Đã gắn |
| Đ1381 | 1 | tnxh/tn2-b01-s2-3.mp3 | Mỗi gia đình thường có bố, mẹ và các con; nhưng cũng có gia đình có cả ông, bà. | 8.4 | Đã gắn |
| Đ1382 | 1 | tnxh/tn2-b01-s3.mp3 | Giới thiệu với bạn các thành viên trong gia đình em. | 3.6 | Đã gắn |
| Đ1383 | 1 | tnxh/tn2-b01-s3-1.mp3 | Em tên là gì? Gia đình em có mấy người? | 4.4 | Đã gắn |
| Đ1384 | 1 | tnxh/tn2-b01-s3-2.mp3 | Kể tên từng người và nói người đó là ai của em: ông, bà, bố, mẹ, anh, chị, em… | 11.2 | Đã gắn |
| Đ1385 | 1 | tnxh/tn2-b01-s3-3.mp3 | Nói một điều em yêu quý ở mỗi người. | 3.1 | Đã gắn |
| Đ1386 | 1 | tnxh/tn2-b01-s4.mp3 | Đây là những việc làm thể hiện sự chia sẻ việc nhà, quan tâm, yêu thương nhau. | 6.1 | Đã gắn |
| Đ1387 | 1 | tnxh/tn2-b01-s4-1.mp3 | Bố, con tham gia nấu ăn cùng mẹ. | 3.0 | Đã gắn |
| Đ1388 | 1 | tnxh/tn2-b01-s4-2.mp3 | Mọi người đều có thể giặt, phơi, gấp quần áo. | 4.4 | Đã gắn |
| Đ1389 | 1 | tnxh/tn2-b01-s4-3.mp3 | Hỏi thăm sức khỏe ông bà. | 2.0 | Đã gắn |
| Đ1390 | 1 | tnxh/tn2-b01-s4-4.mp3 | Bố mẹ cùng học với con. | 2.3 | Đã gắn |
| Đ1391 | 1 | tnxh/tn2-b01-s4-5.mp3 | Mọi người trong gia đình cần chia sẻ việc nhà, quan tâm, chăm sóc, yêu thương nhau. | 6.3 | Đã gắn |
| Đ1392 | 1 | tnxh/tn2-b01-s5.mp3 | Nghe việc làm, rồi chọn: nên làm hay không nên làm. | 4.6 | Đã gắn |
| Đ1393 | 1 | tnxh/tn2-b01-q1.mp3 | Việc này nên làm hay không nên làm: “Bố và con cùng nấu ăn với mẹ” | 6.6 | Đã gắn |
| Đ1394 | 1 | tnxh/tn2-b01-q1-g.mp3 | Bố và con cùng nấu ăn với mẹ. Đây là việc nên làm, vì đó là chia sẻ việc nhà. | 7.0 | Đã gắn |
| Đ1395 | 1 | tnxh/tn2-b01-q2.mp3 | Việc này nên làm hay không nên làm: “Hỏi thăm sức khỏe ông bà” | 5.5 | Đã gắn |
| Đ1396 | 1 | tnxh/tn2-b01-q2-g.mp3 | Hỏi thăm sức khỏe ông bà. Đây là việc nên làm, vì đó là quan tâm, yêu thương ông bà. | 6.6 | Đã gắn |
| Đ1419 | 3 | tnxh/tn2-b01-q10.mp3 | Việc này nên làm hay không nên làm: “Bố mẹ cùng học với con” | 3.9 | Đã gắn |
| Đ1420 | 3 | tnxh/tn2-b01-q10-g.mp3 | Bố mẹ cùng học với con. Đây là việc nên làm, vì đó là quan tâm, yêu thương nhau. | 7.2 | Đã gắn |
| Đ1421 | 3 | tnxh/tn2-b01-q12.mp3 | Việc nào thể hiện sự quan tâm đến ông bà? | 3.2 | Đã gắn |
| Đ1422 | 3 | tnxh/tn2-b01-q12-g.mp3 | Hỏi thăm sức khỏe ông bà là việc làm thể hiện sự quan tâm. | 4.6 | Đã gắn |
| Đ1423 | 3 | tnxh/tn2-b01-q13.mp3 | Vì sao các thành viên cần chia sẻ, yêu thương nhau? | 3.7 | Đã gắn |
| Đ1424 | 3 | tnxh/tn2-b01-q13-g.mp3 | Chia sẻ, quan tâm, yêu thương nhau giúp gia đình hạnh phúc. | 4.5 | Đã gắn |
| Đ1425 | 3 | tnxh/tn2-b01-q15.mp3 | Lúc nghỉ ngơi, gia đình nên làm gì? | 3.0 | Đã gắn |
| Đ1426 | 3 | tnxh/tn2-b01-q15-g.mp3 | Gia đình chia sẻ thời gian nghỉ ngơi, vui chơi cùng nhau. | 4.3 | Đã gắn |
| Đ1427 | 3 | tnxh/tn2-b02-s1.mp3 | Kể với bạn về công việc, nghề nghiệp của người thân trong gia đình em. | 5.0 | Đã gắn |
| Đ1428 | 3 | tnxh/tn2-b02-s1-1.mp3 | Người thân trong gia đình em làm công việc gì? | 2.9 | Đã gắn |
| Đ1429 | 3 | tnxh/tn2-b02-s1-2.mp3 | Kể về công việc của một người mà em biết. | 2.9 | Đã gắn |
| Đ1430 | 3 | tnxh/tn2-b02-s2.mp3 | Đây là một số công việc, nghề nghiệp trong xã hội. | 3.7 | Đã gắn |
| Đ1431 | 3 | tnxh/tn2-b02-s2-1.mp3 | Nghề nông. | 1.1 | Đã gắn |
| Đ1432 | 3 | tnxh/tn2-b02-s2-2.mp3 | Chiến sĩ hải quân bảo vệ đất nước. | 2.7 | Đã gắn |
| Đ1433 | 3 | tnxh/tn2-b02-s2-3.mp3 | Nghề rèn. | 1.1 | Đã gắn |
| Đ1434 | 3 | tnxh/tn2-b02-s2-4.mp3 | Dệt thổ cẩm. | 1.4 | Đã gắn |
| Đ1435 | 3 | tnxh/tn2-b02-s2-5.mp3 | Làm muối. | 1.2 | Đã gắn |
| Đ1436 | 3 | tnxh/tn2-b02-s2-6.mp3 | Công nghệ thông tin, chế tạo máy, cơ khí cũng là những nghề đem lại lợi ích lớn cho xã hội. | 6.6 | Đã gắn |
| Đ1437 | 3 | tnxh/tn2-b02-s2-7.mp3 | Các công việc, nghề nghiệp đã tạo ra của cải vật chất, đảm bảo cuộc sống cho con người và tạo điều kiện để xã hội phát triển. | 8.9 | Đã gắn |
| Đ1397 | 2 | tnxh/tn2-b01-q3.mp3 | Việc này nên làm hay không nên làm: “Để mẹ làm hết việc nhà một mình” | 5.9 | Đã gắn |
| Đ1398 | 2 | tnxh/tn2-b01-q3-g.mp3 | Để mẹ làm hết việc nhà một mình. Đây là việc không nên làm, vì mọi người đều có thể chia sẻ việc nhà. | 7.8 | Đã gắn |
| Đ1399 | 2 | tnxh/tn2-b01-q4.mp3 | Ai có thể giặt, phơi, gấp quần áo? | 3.6 | Đã gắn |
| Đ1400 | 2 | tnxh/tn2-b01-s6.mp3 | Kể với bạn về việc nhà và lúc nghỉ ngơi của gia đình em. | 4.5 | Đã gắn |
| Đ1401 | 2 | tnxh/tn2-b01-s6-1.mp3 | Kể công việc nhà của từng người trong gia đình em. | 3.0 | Đã gắn |
| Đ1402 | 2 | tnxh/tn2-b01-s6-2.mp3 | Lúc nghỉ ngơi, mọi người trong nhà em thường làm gì cùng nhau? | 3.9 | Đã gắn |
| Đ1403 | 2 | tnxh/tn2-b01-s6-3.mp3 | Vì sao các thành viên trong gia đình cần chia sẻ, quan tâm, chăm sóc, yêu thương nhau? | 5.9 | Đã gắn |
| Đ1404 | 2 | tnxh/tn2-b01-s7.mp3 | Nghe tình huống, chọn cách ứng xử phù hợp. | 3.0 | Đã gắn |
| Đ1405 | 2 | tnxh/tn2-b01-q5.mp3 | Việc này nên làm hay không nên làm: “Khi bà bị ốm, hỏi thăm và lấy nước cho bà uống” | 7.4 | Đã gắn |
| Đ1406 | 2 | tnxh/tn2-b01-q5-g.mp3 | Khi bà bị ốm, hỏi thăm và lấy nước cho bà uống. Đây là việc nên làm, vì đó là quan tâm, chăm sóc người thân. | 8.5 | Đã gắn |
| Đ1407 | 2 | tnxh/tn2-b01-q6.mp3 | Việc này nên làm hay không nên làm: “Khi mẹ bị ốm, vẫn bật ti vi thật to” | 6.9 | Đã gắn |
| Đ1408 | 2 | tnxh/tn2-b01-q6-g.mp3 | Khi mẹ bị ốm, vẫn bật ti vi thật to. Đây là việc không nên làm, vì cần giữ yên tĩnh cho người ốm nghỉ ngơi. | 8.7 | Đã gắn |
| Đ1409 | 2 | tnxh/tn2-b01-q7.mp3 | Việc này nên làm hay không nên làm: “Mọi người cùng dọn dẹp nhà cửa” | 6.0 | Đã gắn |
| Đ1410 | 2 | tnxh/tn2-b01-q7-g.mp3 | Mọi người cùng dọn dẹp nhà cửa. Đây là việc nên làm, vì đó là chia sẻ công việc gia đình. | 6.8 | Đã gắn |
| Đ1411 | 2 | tnxh/tn2-b01-s8.mp3 | Nghĩ về những việc em đã làm cho gia đình. | 2.6 | Đã gắn |
| Đ1412 | 2 | tnxh/tn2-b01-s8-1.mp3 | Kể một việc em đã làm để chia sẻ việc nhà. Khi làm việc đó, em nghĩ gì? | 5.9 | Đã gắn |
| Đ1413 | 2 | tnxh/tn2-b01-s8-2.mp3 | Em đã làm gì để thể hiện sự quan tâm, chăm sóc người trong gia đình? | 4.0 | Đã gắn |
| Đ1414 | 2 | tnxh/tn2-b01-s8-3.mp3 | Về nhà: làm những việc thể hiện yêu thương, chia sẻ việc nhà và cùng nghỉ ngơi, vui chơi với gia đình. | 7.5 | Đã gắn |
| Đ1415 | 2 | tnxh/tn2-b01-q8.mp3 | Mỗi gia đình thường có những ai? | 2.1 | Đã gắn |
| Đ1438 | 4 | tnxh/tn2-b02-s3.mp3 | Nghe câu đố, chọn tên công việc, nghề nghiệp. | 4.3 | Đã gắn |
| Đ1439 | 4 | tnxh/tn2-b02-q1.mp3 | Người trồng lúa, trồng rau, chăn nuôi làm nghề gì? | 5.0 | Đã gắn |
| Đ1440 | 4 | tnxh/tn2-b02-q1-g.mp3 | Người trồng lúa, trồng rau, chăn nuôi làm nghề nông. | 4.8 | Đã gắn |
| Đ1441 | 4 | tnxh/tn2-b02-q2.mp3 | Người làm ra muối từ nước biển làm nghề gì? | 3.6 | Đã gắn |
| Đ1442 | 4 | tnxh/tn2-b02-q2-g.mp3 | Người làm ra muối từ nước biển làm nghề làm muối. | 3.8 | Đã gắn |
| Đ1443 | 4 | tnxh/tn2-b02-q3.mp3 | Người dệt vải có hoa văn nhiều màu làm nghề gì? | 4.0 | Đã gắn |
| Đ1444 | 4 | tnxh/tn2-b02-q3-g.mp3 | Người dệt vải có hoa văn nhiều màu làm nghề dệt thổ cẩm. | 4.5 | Đã gắn |
| Đ1445 | 4 | tnxh/tn2-b02-q4.mp3 | Người dùng lửa và búa làm dao, cuốc bằng sắt làm nghề gì? | 5.5 | Đã gắn |
| Đ1446 | 4 | tnxh/tn2-b02-q4-g.mp3 | Người dùng lửa và búa làm dao, cuốc bằng sắt làm nghề rèn. | 5.3 | Đã gắn |
| Đ1447 | 4 | tnxh/tn2-b02-q5.mp3 | Ai bảo vệ biển đảo của đất nước? | 2.4 | Đã gắn |
| Đ1448 | 4 | tnxh/tn2-b02-s4.mp3 | Kể với bạn trong nhóm về công việc của người thân. | 3.4 | Đã gắn |
| Đ1449 | 4 | tnxh/tn2-b02-s4-1.mp3 | Kể với bạn công việc, nghề nghiệp của người thân trong gia đình em. | 4.2 | Đã gắn |
| Đ1450 | 4 | tnxh/tn2-b02-s4-2.mp3 | Công việc đó có lợi ích gì cho gia đình và xã hội? | 3.7 | Đã gắn |
| Đ1451 | 4 | tnxh/tn2-b02-s5.mp3 | Công việc tình nguyện là công việc mọi người tự nguyện làm, không nhận lương, để giúp đỡ người khác. | 6.6 | Đã gắn |
| Đ1452 | 4 | tnxh/tn2-b02-s5-1.mp3 | Khám chữa bệnh miễn phí. | 1.9 | Đã gắn |
| Đ1453 | 4 | tnxh/tn2-b02-s5-2.mp3 | Lợp nhà giúp dân. | 1.7 | Đã gắn |
| Đ1454 | 4 | tnxh/tn2-b02-s5-3.mp3 | Thu gom rác thải. | 1.5 | Đã gắn |
| Đ1455 | 4 | tnxh/tn2-b02-s5-4.mp3 | Dạy học miễn phí. | 1.6 | Đã gắn |
| Đ1456 | 4 | tnxh/tn2-b02-s5-5.mp3 | Ngoài ra còn có: dạy đàn cho trẻ khuyết tật, phát cơm cho người nghèo, bữa cơm không đồng, hiến máu nhân đạo. | 10.2 | Đã gắn |
| Đ1457 | 4 | tnxh/tn2-b02-s5-6.mp3 | Công việc tình nguyện là tự nguyện, không nhận lương để giúp đỡ mọi người. | 5.2 | Đã gắn |
| Đ1458 | 4 | tnxh/tn2-b02-s6.mp3 | Nhớ: công việc tình nguyện thì không nhận lương. | 3.2 | Đã gắn |
| Đ1459 | 4 | tnxh/tn2-b02-q6.mp3 | Dạy học miễn phí là công việc gì? | 2.6 | Đã gắn |
| Đ1460 | 5 | tnxh/tn2-b02-q6-g.mp3 | Dạy học miễn phí là công việc tình nguyện. | 3.4 | Đã gắn |
| Đ1461 | 5 | tnxh/tn2-b02-q7.mp3 | Người làm công việc tình nguyện có nhận lương không? | 3.3 | Đã gắn |
| Đ1462 | 5 | tnxh/tn2-b02-q7-g.mp3 | Công việc tình nguyện là tự nguyện, không nhận lương. | 4.4 | Đã gắn |
| Đ1463 | 5 | tnxh/tn2-b02-q8.mp3 | Hiến máu nhân đạo là công việc gì? | 2.6 | Đã gắn |
| Đ1464 | 5 | tnxh/tn2-b02-q8-g.mp3 | Hiến máu nhân đạo là công việc tình nguyện. | 3.2 | Đã gắn |
| Đ1465 | 5 | tnxh/tn2-b02-q9.mp3 | May mặc là nghề có thu nhập hay công việc tình nguyện? | 4.0 | Đã gắn |
| Đ1466 | 5 | tnxh/tn2-b02-q9-g.mp3 | May mặc là nghề có thu nhập. | 2.4 | Đã gắn |
| Đ1467 | 5 | tnxh/tn2-b02-s7.mp3 | Chia sẻ với bạn về công việc tình nguyện và nghề em mong muốn. | 4.3 | Đã gắn |
| Đ1468 | 5 | tnxh/tn2-b02-s7-1.mp3 | Kể một công việc tình nguyện em biết hoặc đã tham gia. Công việc đó có ý nghĩa gì? | 6.4 | Đã gắn |
| Đ1469 | 5 | tnxh/tn2-b02-s7-2.mp3 | Sau này em mong muốn làm công việc, nghề nghiệp gì? Vì sao? | 5.0 | Đã gắn |
| Đ1470 | 5 | tnxh/tn2-b02-s7-3.mp3 | Ghi nhớ: Mỗi người có công việc, nghề nghiệp khác nhau. Các công việc, nghề nghiệp có ý nghĩa đối với gia đình và xã hội đều được trân trọng. | 10.9 | Đã gắn |
| Đ1471 | 5 | tnxh/tn2-b02-s8.mp3 | Tìm hiểu về công việc có thu nhập và công việc tình nguyện. | 4.5 | Đã gắn |
| Đ1472 | 5 | tnxh/tn2-b02-s8-1.mp3 | Hỏi người thân, bạn bè hoặc tìm trên internet về công việc có thu nhập và công việc tình nguyện. | 7.1 | Đã gắn |
| Đ1473 | 5 | tnxh/tn2-b02-s8-2.mp3 | Ghi lại: tên công việc, ai làm, có thu nhập hay tình nguyện, lợi ích của công việc. | 7.8 | Đã gắn |
| Đ1474 | 5 | tnxh/tn2-b02-s8-3.mp3 | Chia sẻ với bạn cách em thu thập thông tin và những điều em biết được. | 4.8 | Đã gắn |
| Đ1475 | 5 | tnxh/tn2-b02-s8-4.mp3 | Về nhà: hoàn thiện bản thu thập thông tin; tự giác tham gia các công việc tình nguyện. | 6.0 | Đã gắn |
| Đ1476 | 5 | tnxh/tn2-b02-q10.mp3 | Nghề nào trong bài bảo vệ đất nước? | 2.3 | Đã gắn |
| Đ1477 | 5 | tnxh/tn2-b02-q12.mp3 | Các công việc, nghề nghiệp có lợi ích gì? | 2.9 | Đã gắn |
| Đ1478 | 5 | tnxh/tn2-b02-q12-g.mp3 | Các công việc, nghề nghiệp tạo ra của cải vật chất, đảm bảo cuộc sống cho con người và giúp xã hội phát triển. | 6.8 | Đã gắn |
| Đ1479 | 5 | tnxh/tn2-b02-q13.mp3 | Công việc tình nguyện là gì? | 1.8 | Đã gắn |
| Đ1480 | 5 | tnxh/tn2-b02-q14.mp3 | Khám chữa bệnh miễn phí là công việc gì? | 2.9 | Đã gắn |
| Đ1481 | 5 | tnxh/tn2-b02-q14-g.mp3 | Khám chữa bệnh miễn phí là công việc tình nguyện. | 3.2 | Đã gắn |
| Đ1482 | 6 | tnxh/tn2-b02-q15.mp3 | Phát cơm cho người nghèo là công việc gì? | 3.2 | Đã gắn |
| Đ1483 | 6 | tnxh/tn2-b02-q15-g.mp3 | Phát cơm cho người nghèo là công việc tình nguyện. | 3.3 | Đã gắn |
| Đ1484 | 6 | tnxh/tn2-b02-q16.mp3 | Muốn biết thêm về một nghề, em có thể làm gì? | 3.4 | Đã gắn |
| Đ1485 | 6 | tnxh/tn2-b02-q16-g.mp3 | Em có thể hỏi bạn bè, người thân hoặc tìm trên internet. | 4.9 | Đã gắn |
| Đ1486 | 6 | tnxh/tn2-b02-q17.mp3 | Công việc nào đáng được trân trọng? | 2.2 | Đã gắn |
| Đ1487 | 6 | tnxh/tn2-b02-q17-g.mp3 | Các công việc, nghề nghiệp có ý nghĩa đối với gia đình và xã hội đều được trân trọng. | 5.4 | Đã gắn |
| Đ1488 | 6 | tnxh/tn2-b03-s1.mp3 | Nói với bạn địa chỉ nhà em và tả qua cảnh vật quanh nhà. | 4.8 | Đã gắn |
| Đ1489 | 6 | tnxh/tn2-b03-s1-1.mp3 | Nhà em ở đâu? Nói địa chỉ nhà em. | 3.1 | Đã gắn |
| Đ1490 | 6 | tnxh/tn2-b03-s1-2.mp3 | Xung quanh nhà em có gì? Tả sơ lược cảnh quan nơi gia đình em sống. | 5.2 | Đã gắn |
| Đ1491 | 6 | tnxh/tn2-b03-s2.mp3 | Ở Việt Nam có nhiều kiểu nhà ở khác nhau. | 3.2 | Đã gắn |
| Đ1492 | 6 | tnxh/tn2-b03-s2-1.mp3 | Nhà ở vùng sông nước. | 1.7 | Đã gắn |
| Đ1493 | 6 | tnxh/tn2-b03-s2-2.mp3 | Nhà sàn, nhà dài ở Tây Nguyên. | 3.0 | Đã gắn |
| Đ1494 | 6 | tnxh/tn2-b03-s2-3.mp3 | Nhà sàn ở miền núi phía Bắc. | 2.3 | Đã gắn |
| Đ1495 | 6 | tnxh/tn2-b03-s2-4.mp3 | Nhà mái ngói ở nông thôn Bắc Bộ. | 2.6 | Đã gắn |
| Đ1496 | 6 | tnxh/tn2-b03-s2-5.mp3 | Ở Việt Nam có nhiều loại hình nhà ở với các đặc điểm khác nhau, nhưng tất cả các nhà đều là nơi gia đình chung sống. | 8.0 | Đã gắn |
| Đ1497 | 6 | tnxh/tn2-b03-s3.mp3 | Chọn câu trả lời đúng về các kiểu nhà ở. | 3.1 | Đã gắn |
| Đ1498 | 6 | tnxh/tn2-b03-q1.mp3 | Nhà dài là kiểu nhà ở vùng nào? | 2.7 | Đã gắn |
| Đ1499 | 6 | tnxh/tn2-b03-q2.mp3 | Nhà mái ngói trong bài ở vùng nào? | 2.6 | Đã gắn |
| Đ1500 | 6 | tnxh/tn2-b03-q3.mp3 | Các ngôi nhà khác nhau giống nhau ở điểm nào? | 3.0 | Đã gắn |
| Đ1501 | 6 | tnxh/tn2-b03-q3-g.mp3 | Tất cả các nhà đều là nơi gia đình chung sống. | 3.5 | Đã gắn |
| Đ1502 | 6 | tnxh/tn2-b03-s4.mp3 | Cùng bạn tả ngôi nhà gia đình mình đang sống. | 3.6 | Đã gắn |
| Đ1503 | 6 | tnxh/tn2-b03-s4-1.mp3 | Nhà em là kiểu nhà gì? Nhà có mấy gian, mấy phòng? | 4.5 | Đã gắn |
| Đ1504 | 7 | tnxh/tn2-b03-s4-2.mp3 | Giới thiệu địa chỉ và cảnh quan xung quanh nhà em. | 3.8 | Đã gắn |
| Đ1505 | 7 | tnxh/tn2-b03-s5.mp3 | Nếu dùng không cẩn thận, những đồ dùng này có thể gây nguy hiểm. | 4.4 | Đã gắn |
| Đ1506 | 7 | tnxh/tn2-b03-s5-1.mp3 | Đồ dùng sắc nhọn. Ví dụ: dao, kéo, dĩa. | 5.3 | Đã gắn |
| Đ1507 | 7 | tnxh/tn2-b03-s5-2.mp3 | Đồ dùng điện, đồ dùng nóng. Ví dụ: lò vi sóng, ổ điện, nhất là ổ điện bị chập, bàn là đang nóng, nồi cơm đang nấu, ấm điện đang sôi, vòi nước nóng. | 14.8 | Đã gắn |
| Đ1508 | 7 | tnxh/tn2-b03-s6.mp3 | Đây là những việc làm giúp dùng đồ dùng trong nhà an toàn. | 4.0 | Đã gắn |
| Đ1509 | 7 | tnxh/tn2-b03-s6-1.mp3 | Cầm dao, kéo, dĩa đúng cách. | 2.8 | Đã gắn |
| Đ1510 | 7 | tnxh/tn2-b03-s6-2.mp3 | Lau nồi cơm trước khi nấu. | 2.0 | Đã gắn |
| Đ1511 | 7 | tnxh/tn2-b03-s6-3.mp3 | Không mở nắp khi nồi cơm, ấm điện đang sôi. | 3.7 | Đã gắn |
| Đ1512 | 7 | tnxh/tn2-b03-s6-4.mp3 | Không mở lò vi sóng khi đang hoạt động. | 2.6 | Đã gắn |
| Đ1513 | 7 | tnxh/tn2-b03-s6-5.mp3 | Ngắt các thiết bị điện khi ra khỏi nhà hoặc khi có mưa, bão. | 4.6 | Đã gắn |
| Đ1514 | 7 | tnxh/tn2-b03-s6-6.mp3 | Không cầm phích cắm vào ổ điện khi tay ướt. | 2.9 | Đã gắn |
| Đ1515 | 7 | tnxh/tn2-b03-s6-7.mp3 | Không nô đùa trong bếp khi đang nấu ăn. | 2.7 | Đã gắn |
| Đ1516 | 7 | tnxh/tn2-b03-q4.mp3 | Việc này nên làm hay không nên làm: “Tay ướt cầm phích cắm vào ổ điện” | 5.6 | Đã gắn |
| Đ1517 | 7 | tnxh/tn2-b03-q4-g.mp3 | Tay ướt cầm phích cắm vào ổ điện. Đây là việc không nên làm, vì có thể bị điện giật. | 6.2 | Đã gắn |
| Đ1518 | 7 | tnxh/tn2-b03-q5.mp3 | Việc này nên làm hay không nên làm: “Trẻ nô đùa trong bếp khi đang nấu ăn” | 5.6 | Đã gắn |
| Đ1519 | 7 | tnxh/tn2-b03-q5-g.mp3 | Trẻ nô đùa trong bếp khi đang nấu ăn. Đây là việc không nên làm, vì có thể bị bỏng. | 6.3 | Đã gắn |
| Đ1520 | 7 | tnxh/tn2-b03-q6.mp3 | Việc này nên làm hay không nên làm: “Cầm dao đúng cách” | 4.6 | Đã gắn |
| Đ1521 | 7 | tnxh/tn2-b03-q6-g.mp3 | Cầm dao đúng cách. Đây là việc nên làm, vì để không bị đứt tay. | 4.8 | Đã gắn |
| Đ1522 | 7 | tnxh/tn2-b03-q7.mp3 | Việc này nên làm hay không nên làm: “Ngắt các thiết bị điện khi ra khỏi nhà” | 5.6 | Đã gắn |
| Đ1523 | 7 | tnxh/tn2-b03-q7-g.mp3 | Ngắt các thiết bị điện khi ra khỏi nhà. Đây là việc nên làm, vì để đảm bảo an toàn. | 5.8 | Đã gắn |
| Đ1524 | 7 | tnxh/tn2-b03-s8.mp3 | Nghe tình huống, đoán điều có thể xảy ra. | 3.1 | Đã gắn |
| Đ1525 | 7 | tnxh/tn2-b03-q8.mp3 | Phích nước nóng bị đổ. Điều gì có thể xảy ra? | 3.9 | Đã gắn |
| Đ1526 | 8 | tnxh/tn2-b03-q8-g.mp3 | Phích nước nóng bị đổ có thể gây bỏng. | 3.0 | Đã gắn |
| Đ1527 | 8 | tnxh/tn2-b03-q9.mp3 | Chọc vật bằng kim loại vào ổ điện. Điều gì có thể xảy ra? | 4.3 | Đã gắn |
| Đ1528 | 8 | tnxh/tn2-b03-q9-g.mp3 | Chọc vật bằng kim loại vào ổ điện có thể bị điện giật. | 3.8 | Đã gắn |
| Đ1529 | 8 | tnxh/tn2-b03-q10.mp3 | Dùng điện thoại khi đang sạc pin có an toàn không? | 3.3 | Đã gắn |
| Đ1530 | 8 | tnxh/tn2-b03-q10-g.mp3 | Dùng điện thoại khi đang sạc pin là không an toàn. | 3.5 | Đã gắn |
| Đ1531 | 8 | tnxh/tn2-b03-q11.mp3 | Bình hoa để trên bàn có thể gây nguy hiểm gì? | 3.4 | Đã gắn |
| Đ1532 | 8 | tnxh/tn2-b03-q11-g.mp3 | Bình hoa để trên bàn có thể bị đổ, vỡ. | 3.7 | Đã gắn |
| Đ1533 | 8 | tnxh/tn2-b03-s9.mp3 | Cùng bạn nói cách xử lý từng tình huống nguy hiểm. | 3.2 | Đã gắn |
| Đ1534 | 8 | tnxh/tn2-b03-s9-1.mp3 | Với mỗi tình huống: điều gì có thể xảy ra? Em sẽ làm gì để phòng tránh? | 5.8 | Đã gắn |
| Đ1535 | 8 | tnxh/tn2-b03-s9-2.mp3 | Khi em hoặc người nhà bị thương, báo ngay cho người lớn để được giúp đỡ. | 5.0 | Đã gắn |
| Đ1536 | 8 | tnxh/tn2-b03-s10.mp3 | Nói về đồ dùng trong nhà em và cách dùng an toàn. | 3.6 | Đã gắn |
| Đ1537 | 8 | tnxh/tn2-b03-s10-1.mp3 | Kể tên ba đồ dùng, thiết bị trong nhà em và lưu ý khi dùng để đảm bảo an toàn. | 6.0 | Đã gắn |
| Đ1538 | 8 | tnxh/tn2-b03-s10-2.mp3 | Về nhà: tìm trong nhà những đồ dùng, thiết bị nếu dùng không cẩn thận có thể gây nguy hiểm. | 6.3 | Đã gắn |
| Đ1539 | 8 | tnxh/tn2-b03-s10-3.mp3 | Nhắc người thân sử dụng an toàn đồ dùng, thiết bị trong gia đình. | 3.8 | Đã gắn |
| Đ1540 | 8 | tnxh/tn2-b03-q12.mp3 | Nhà sàn trong bài có ở vùng nào? | 2.6 | Đã gắn |
| Đ1541 | 8 | tnxh/tn2-b03-q12-g.mp3 | Nhà sàn có ở miền núi phía Bắc và Tây Nguyên. | 3.3 | Đã gắn |
| Đ1542 | 8 | tnxh/tn2-b03-q13.mp3 | Nhà ở là nơi để làm gì? | 2.5 | Đã gắn |
| Đ1543 | 8 | tnxh/tn2-b03-q14.mp3 | Đồ dùng nào có thể gây đứt tay? | 2.2 | Đã gắn |
| Đ1544 | 8 | tnxh/tn2-b03-q14-g.mp3 | Dao, kéo dùng không cẩn thận có thể gây đứt tay. | 3.9 | Đã gắn |
| Đ1545 | 8 | tnxh/tn2-b03-q15.mp3 | Việc này nên làm hay không nên làm: “Mở nắp nồi cơm khi đang sôi” | 5.4 | Đã gắn |
| Đ1546 | 8 | tnxh/tn2-b03-q15-g.mp3 | Mở nắp nồi cơm khi đang sôi. Đây là việc không nên làm, vì có thể bị bỏng. | 5.0 | Đã gắn |
| Đ1547 | 8 | tnxh/tn2-b03-q16.mp3 | Việc này nên làm hay không nên làm: “Mở lò vi sóng khi đang hoạt động” | 5.5 | Đã gắn |
| Đ1548 | 9 | tnxh/tn2-b03-q16-g.mp3 | Mở lò vi sóng khi đang hoạt động. Đây là việc không nên làm, vì không an toàn. | 5.9 | Đã gắn |
| Đ1549 | 9 | tnxh/tn2-b03-q17.mp3 | Việc này nên làm hay không nên làm: “Ngắt các thiết bị điện khi có mưa, bão” | 6.7 | Đã gắn |
| Đ1550 | 9 | tnxh/tn2-b03-q17-g.mp3 | Ngắt các thiết bị điện khi có mưa, bão. Đây là việc nên làm, vì để đảm bảo an toàn. | 6.8 | Đã gắn |
| Đ1551 | 9 | tnxh/tn2-b03-q18.mp3 | Phích nước nóng bị đổ có thể gây gì? | 2.7 | Đã gắn |
| Đ1552 | 9 | tnxh/tn2-b03-q19.mp3 | Khi em hoặc người nhà bị thương, em nên làm gì? | 3.7 | Đã gắn |
| Đ1553 | 9 | tnxh/tn2-b03-q19-g.mp3 | Báo ngay cho người lớn để được giúp đỡ. | 2.7 | Đã gắn |
| Đ1554 | 9 | tnxh/tn2-b04-s1.mp3 | Nghe câu tục ngữ, rồi nói cảm nghĩ của em. | 3.3 | Đã gắn |
| Đ1555 | 9 | tnxh/tn2-b04-s1-1.mp3 | Câu tục ngữ: “Nhà sạch thì mát, bát sạch ngon cơm.” | 5.0 | Đã gắn |
| Đ1556 | 9 | tnxh/tn2-b04-s1-2.mp3 | Em hiểu câu tục ngữ này thế nào? Em có đồng ý không? | 3.9 | Đã gắn |
| Đ1557 | 9 | tnxh/tn2-b04-s2.mp3 | Đây là những việc nên làm thường xuyên để giữ vệ sinh nhà ở. | 4.0 | Đã gắn |
| Đ1558 | 9 | tnxh/tn2-b04-s2-1.mp3 | Sắp xếp quần áo, sách vở đúng chỗ. | 2.8 | Đã gắn |
| Đ1559 | 9 | tnxh/tn2-b04-s2-2.mp3 | Lau dọn, vệ sinh bàn ghế, nhà cửa. | 3.2 | Đã gắn |
| Đ1560 | 9 | tnxh/tn2-b04-s2-3.mp3 | Đi vệ sinh đúng nơi quy định. | 1.9 | Đã gắn |
| Đ1561 | 9 | tnxh/tn2-b04-s2-4.mp3 | Không khạc nhổ bừa bãi. | 1.9 | Đã gắn |
| Đ1562 | 9 | tnxh/tn2-b04-s2-5.mp3 | Hằng ngày, mỗi chúng ta cần sắp xếp đồ dùng cá nhân gọn gàng và giữ nhà ở ngăn nắp, sạch sẽ. | 6.7 | Đã gắn |
| Đ1563 | 9 | tnxh/tn2-b04-q1.mp3 | Việc này nên làm hay không nên làm: “Sắp xếp quần áo, sách vở đúng chỗ” | 6.3 | Đã gắn |
| Đ1564 | 9 | tnxh/tn2-b04-q1-g.mp3 | Sắp xếp quần áo, sách vở đúng chỗ. Đây là việc nên làm, vì nhà ở gọn gàng, ngăn nắp. | 6.5 | Đã gắn |
| Đ1565 | 9 | tnxh/tn2-b04-q2.mp3 | Việc này nên làm hay không nên làm: “Dùng giấy vệ sinh, giấy trắng lãng phí” | 6.1 | Đã gắn |
| Đ1566 | 9 | tnxh/tn2-b04-q2-g.mp3 | Dùng giấy vệ sinh, giấy trắng lãng phí. Đây là việc không nên làm, vì làm nhà ở bừa bãi, mất vệ sinh. | 7.4 | Đã gắn |
| Đ1567 | 9 | tnxh/tn2-b04-q3.mp3 | Việc này nên làm hay không nên làm: “Khạc nhổ bừa bãi” | 5.0 | Đã gắn |
| Đ1568 | 9 | tnxh/tn2-b04-q3-g.mp3 | Khạc nhổ bừa bãi. Đây là việc không nên làm, vì làm mất vệ sinh. | 4.7 | Đã gắn |
| Đ1569 | 9 | tnxh/tn2-b04-q4.mp3 | Phòng ngủ lộn xộn, mất vệ sinh. Em nên làm gì? | 3.7 | Đã gắn |
| Đ1570 | 10 | tnxh/tn2-b04-q4-g.mp3 | Em nên dọn dẹp, sắp xếp phòng gọn gàng, sạch sẽ. | 4.7 | Đã gắn |
| Đ1571 | 10 | tnxh/tn2-b04-s4.mp3 | Nghe cô đọc những nguyên nhân có thể gây ngộ độc. | 3.0 | Đã gắn |
| Đ1572 | 10 | tnxh/tn2-b04-s4-1.mp3 | Thức ăn, đồ uống. Ví dụ: thức ăn ôi thiu, hoa quả bị hỏng hoặc hoa quả độc, nước ngọt, sữa để lâu, thức ăn, đồ uống quá hạn sử dụng, nước chưa đun sôi. | 16.5 | Đã gắn |
| Đ1573 | 10 | tnxh/tn2-b04-s4-2.mp3 | Cất giữ, sử dụng chưa đúng. Ví dụ: thức ăn không đậy lồng bàn, thức ăn không bảo quản trong tủ lạnh, hóa chất dùng không đúng cách. | 11.9 | Đã gắn |
| Đ1574 | 10 | tnxh/tn2-b04-s5.mp3 | Chọn câu trả lời đúng. | 1.7 | Đã gắn |
| Đ1575 | 10 | tnxh/tn2-b04-q5.mp3 | Ăn thức ăn ôi thiu có thể bị gì? | 2.8 | Đã gắn |
| Đ1576 | 10 | tnxh/tn2-b04-q5-g.mp3 | Thức ăn ôi thiu là nguyên nhân dẫn đến ngộ độc. | 3.4 | Đã gắn |
| Đ1577 | 10 | tnxh/tn2-b04-q6.mp3 | Uống nước thế nào để phòng ngộ độc? | 2.4 | Đã gắn |
| Đ1578 | 10 | tnxh/tn2-b04-q6-g.mp3 | Nước chưa đun sôi có thể gây ngộ độc; cần uống nước đã đun sôi. | 4.5 | Đã gắn |
| Đ1579 | 10 | tnxh/tn2-b04-q7.mp3 | Trước khi uống sữa, nước ngọt, em cần xem gì trên vỏ hộp? | 4.3 | Đã gắn |
| Đ1580 | 10 | tnxh/tn2-b04-q7-g.mp3 | Đồ uống quá hạn sử dụng có thể gây ngộ độc. | 3.2 | Đã gắn |
| Đ1581 | 10 | tnxh/tn2-b04-q8.mp3 | Muốn biết nguyên nhân gây ngộ độc, em có thể hỏi ai? | 3.6 | Đã gắn |
| Đ1582 | 10 | tnxh/tn2-b04-q8-g.mp3 | Có thể hỏi người thân, bác sĩ, xem báo, ti vi hoặc tìm trên internet. | 6.6 | Đã gắn |
| Đ1583 | 10 | tnxh/tn2-b04-s6.mp3 | Đây là những việc làm giúp phòng tránh ngộ độc. | 2.9 | Đã gắn |
| Đ1584 | 10 | tnxh/tn2-b04-s6-1.mp3 | Ăn chín, uống sôi. | 2.0 | Đã gắn |
| Đ1585 | 10 | tnxh/tn2-b04-s6-2.mp3 | Cất giữ, bảo quản thức ăn, đồ uống, đồ dùng đảm bảo vệ sinh. | 5.1 | Đã gắn |
| Đ1586 | 10 | tnxh/tn2-b04-s6-3.mp3 | Rửa và gọt vỏ quả khi ăn. | 2.4 | Đã gắn |
| Đ1587 | 10 | tnxh/tn2-b04-s6-4.mp3 | Luộc kỹ măng trước khi chế biến. | 2.3 | Đã gắn |
| Đ1588 | 10 | tnxh/tn2-b04-s6-5.mp3 | Không ăn các loại quả khi không rõ nguồn gốc. | 3.0 | Đã gắn |
| Đ1589 | 10 | tnxh/tn2-b04-s6-6.mp3 | Sử dụng thuốc theo đúng hướng dẫn của bác sĩ. | 2.9 | Đã gắn |
| Đ1590 | 10 | tnxh/tn2-b04-q9.mp3 | Việc này nên làm hay không nên làm: “Ăn quả lạ không rõ nguồn gốc” | 6.0 | Đã gắn |
| Đ1591 | 10 | tnxh/tn2-b04-q9-g.mp3 | Ăn quả lạ không rõ nguồn gốc. Đây là việc không nên làm, vì có thể bị ngộ độc. | 6.3 | Đã gắn |
| Đ1592 | 11 | tnxh/tn2-b04-q10.mp3 | Việc này nên làm hay không nên làm: “Luộc kỹ măng trước khi chế biến” | 5.9 | Đã gắn |
| Đ1593 | 11 | tnxh/tn2-b04-q10-g.mp3 | Luộc kỹ măng trước khi chế biến. Đây là việc nên làm, vì để phòng tránh ngộ độc. | 6.0 | Đã gắn |
| Đ1594 | 11 | tnxh/tn2-b04-q11.mp3 | Việc này nên làm hay không nên làm: “Tự ý uống thuốc, không theo hướng dẫn của bác sĩ” | 6.4 | Đã gắn |
| Đ1595 | 11 | tnxh/tn2-b04-q11-g.mp3 | Tự ý uống thuốc, không theo hướng dẫn của bác sĩ. Đây là việc không nên làm, vì có thể bị ngộ độc. | 6.9 | Đã gắn |
| Đ1596 | 11 | tnxh/tn2-b04-q12.mp3 | Việc này nên làm hay không nên làm: “Đậy thức ăn bằng lồng bàn” | 4.9 | Đã gắn |
| Đ1597 | 11 | tnxh/tn2-b04-q12-g.mp3 | Đậy thức ăn bằng lồng bàn. Đây là việc nên làm, vì để giữ thức ăn sạch sẽ. | 5.7 | Đã gắn |
| Đ1598 | 11 | tnxh/tn2-b04-s8.mp3 | Cùng bạn thảo luận: nếu người thân bị ngộ độc thức ăn, em sẽ làm gì? | 4.6 | Đã gắn |
| Đ1599 | 11 | tnxh/tn2-b04-s8-1.mp3 | Nếu người thân bị ngộ độc thức ăn, em sẽ làm gì? Nói với bạn. | 4.5 | Đã gắn |
| Đ1600 | 11 | tnxh/tn2-b04-s8-2.mp3 | Báo ngay cho người lớn; khi cần, gọi cấp cứu một một năm hoặc đưa người bệnh đến cơ sở y tế gần nhất. | 7.1 | Đã gắn |
| Đ1601 | 11 | tnxh/tn2-b04-s8-3.mp3 | Xem các hình trong phần “Bạn có biết” của tài liệu học để biết cách xử lý ngay khi bị ngộ độc. | 5.8 | Đã gắn |
| Đ1602 | 11 | tnxh/tn2-b04-s9.mp3 | Nói với người thân những việc cần làm để phòng tránh ngộ độc. | 3.6 | Đã gắn |
| Đ1603 | 11 | tnxh/tn2-b04-s9-1.mp3 | Nói với người thân những việc cần làm để phòng tránh ngộ độc qua đường ăn uống. | 4.4 | Đã gắn |
| Đ1604 | 11 | tnxh/tn2-b04-s9-2.mp3 | Về nhà: giữ vệ sinh nhà ở; phòng tránh ngộ độc qua đường ăn uống và nhắc mọi người trong gia đình cùng thực hiện. | 6.6 | Đã gắn |
| Đ1605 | 11 | tnxh/tn2-b04-q13.mp3 | Vì sao cần giữ nhà ở gọn gàng, sạch sẽ? | 3.2 | Đã gắn |
| Đ1606 | 11 | tnxh/tn2-b04-q13-g.mp3 | Nhà sạch thì mát; giữ nhà gọn gàng, sạch sẽ giúp mọi người sống khỏe. | 5.3 | Đã gắn |
| Đ1607 | 11 | tnxh/tn2-b04-q14.mp3 | Việc này nên làm hay không nên làm: “Lau dọn, vệ sinh bàn ghế, nhà cửa” | 6.3 | Đã gắn |
| Đ1608 | 11 | tnxh/tn2-b04-q14-g.mp3 | Lau dọn, vệ sinh bàn ghế, nhà cửa. Đây là việc nên làm, vì giữ nhà ở sạch sẽ. | 6.2 | Đã gắn |
| Đ1609 | 11 | tnxh/tn2-b04-q15.mp3 | Việc này nên làm hay không nên làm: “Đi vệ sinh đúng nơi quy định” | 4.8 | Đã gắn |
| Đ1610 | 12 | tnxh/tn2-b04-q15-g.mp3 | Đi vệ sinh đúng nơi quy định. Đây là việc nên làm, vì giữ vệ sinh nhà ở. | 6.6 | Đã gắn |
| Đ1611 | 12 | tnxh/tn2-b04-q16.mp3 | Thức ăn nào có thể gây ngộ độc? | 2.6 | Đã gắn |
| Đ1612 | 12 | tnxh/tn2-b04-q16-g.mp3 | Thức ăn ôi thiu có thể gây ngộ độc. | 3.0 | Đã gắn |
| Đ1613 | 12 | tnxh/tn2-b04-q17.mp3 | Câu nào giúp phòng tránh ngộ độc? | 2.7 | Đã gắn |
| Đ1614 | 12 | tnxh/tn2-b04-q17-g.mp3 | Ăn chín, uống sôi để phòng tránh ngộ độc. | 3.5 | Đã gắn |
| Đ1615 | 12 | tnxh/tn2-b04-q18.mp3 | Trước khi chế biến măng, cần làm gì? | 2.6 | Đã gắn |
| Đ1616 | 12 | tnxh/tn2-b04-q18-g.mp3 | Luộc kỹ măng trước khi chế biến để phòng tránh ngộ độc. | 3.9 | Đã gắn |
| Đ1617 | 12 | tnxh/tn2-b04-q19.mp3 | Dùng thuốc thế nào cho đúng? | 2.4 | Đã gắn |
| Đ1618 | 12 | tnxh/tn2-b04-q20.mp3 | Người thân bị ngộ độc thức ăn, em làm gì trước tiên? | 3.6 | Đã gắn |
| Đ1619 | 12 | tnxh/tn2-b04-q20-g.mp3 | Báo ngay cho người lớn; khi cần, gọi cấp cứu một một năm hoặc đưa đến cơ sở y tế. | 6.5 | Đã gắn |
| Đ1620 | 12 | tnxh/tn2-b05-s1.mp3 | Giới thiệu một điều em đã học trong chủ đề Gia đình. | 3.6 | Đã gắn |
| Đ1621 | 12 | tnxh/tn2-b05-s1-1.mp3 | Giới thiệu một điều em đã học trong chủ đề Gia đình bằng cách nói, viết, vẽ hoặc cho xem ảnh. | 7.9 | Đã gắn |
| Đ1622 | 12 | tnxh/tn2-b05-s2.mp3 | Nhìn sơ đồ, nhớ lại những điều đã học. | 3.3 | Đã gắn |
| Đ1623 | 12 | tnxh/tn2-b05-s2-1.mp3 | Gia đình. Thành viên: bố, mẹ, các con, có gia đình có cả ông, bà. Yêu thương: chia sẻ việc nhà, quan tâm, chăm sóc nhau. | 14.1 | Đã gắn |
| Đ1624 | 12 | tnxh/tn2-b05-s2-2.mp3 | Nghề nghiệp. Có thu nhập: nghề nông, may mặc, nghề rèn, làm muối. Tình nguyện: khám chữa bệnh miễn phí, dạy học miễn phí. | 12.0 | Đã gắn |
| Đ1625 | 12 | tnxh/tn2-b05-s2-3.mp3 | Nhà ở. An toàn: dùng đồ dùng đúng cách. Vệ sinh: nhà gọn gàng, sạch sẽ, ăn chín, uống sôi. | 10.1 | Đã gắn |
| Đ1626 | 12 | tnxh/tn2-b05-s3.mp3 | Giới thiệu với bạn trong nhóm theo các câu gợi ý. | 3.4 | Đã gắn |
| Đ1627 | 12 | tnxh/tn2-b05-s3-1.mp3 | Giới thiệu các thành viên trong gia đình em. | 2.5 | Đã gắn |
| Đ1628 | 12 | tnxh/tn2-b05-s3-2.mp3 | Kể những việc làm thể hiện sự chia sẻ việc nhà, yêu thương nhau. | 4.1 | Đã gắn |
| Đ1629 | 12 | tnxh/tn2-b05-s3-3.mp3 | Kể công việc, nghề nghiệp của các thành viên trong gia đình. | 3.5 | Đã gắn |
| Đ1630 | 12 | tnxh/tn2-b05-s3-4.mp3 | Sau này em mong muốn làm công việc, nghề nghiệp gì? | 3.8 | Đã gắn |
| Đ1631 | 12 | tnxh/tn2-b05-s3-5.mp3 | Ghi nhớ: Gia đình có nhiều thành viên. Mỗi thành viên có các công việc, nghề nghiệp khác nhau. Công việc, nghề nghiệp nào tạo ra của cải vật chất cho gia đình và xã hội đều đáng trân trọng. | 13.4 | Đã gắn |
| Đ1632 | 13 | tnxh/tn2-b05-s4.mp3 | Thảo luận với bạn theo các câu gợi ý. | 3.6 | Đã gắn |
| Đ1633 | 13 | tnxh/tn2-b05-s4-1.mp3 | Tả ngôi nhà và cảnh quan xung quanh nơi em sống. | 4.2 | Đã gắn |
| Đ1634 | 13 | tnxh/tn2-b05-s4-2.mp3 | Nói những việc nên làm để sử dụng đồ dùng trong gia đình an toàn. | 5.2 | Đã gắn |
| Đ1635 | 13 | tnxh/tn2-b05-s4-3.mp3 | Nêu những việc nên làm để phòng tránh ngộ độc qua đường ăn uống. | 5.0 | Đã gắn |
| Đ1636 | 13 | tnxh/tn2-b05-q3.mp3 | Việc này nên làm hay không nên làm: “Không mở nắp nồi cơm khi đang sôi” | 6.3 | Đã gắn |
| Đ1637 | 13 | tnxh/tn2-b05-q3-g.mp3 | Không mở nắp nồi cơm khi đang sôi. Đây là việc nên làm, vì để không bị bỏng. | 5.8 | Đã gắn |
| Đ1638 | 13 | tnxh/tn2-b05-q4.mp3 | Việc này nên làm hay không nên làm: “Để thức ăn thừa không đậy” | 5.5 | Đã gắn |
| Đ1639 | 13 | tnxh/tn2-b05-q4-g.mp3 | Để thức ăn thừa không đậy. Đây là việc không nên làm, vì thức ăn dễ bị bẩn, ôi thiu. | 6.6 | Đã gắn |
| Đ1640 | 13 | tnxh/tn2-b05-q5.mp3 | Câu nào đúng về nhà ở? | 2.1 | Đã gắn |
| Đ1641 | 13 | tnxh/tn2-b05-q6.mp3 | Bà bị ốm. Em nên làm gì? | 2.8 | Đã gắn |
| Đ1642 | 13 | tnxh/tn2-b05-q6-g.mp3 | Khi người thân bị ốm, em hỏi thăm, chăm sóc và báo cho người lớn. | 5.3 | Đã gắn |
| Đ1643 | 13 | tnxh/tn2-b05-q7.mp3 | Em trai đau bụng sau khi ăn thức ăn ôi thiu. Em nên làm gì? | 4.7 | Đã gắn |
| Đ1644 | 13 | tnxh/tn2-b05-q7-g.mp3 | Báo ngay cho người lớn; khi cần, đưa em đến cơ sở y tế. | 4.6 | Đã gắn |
| Đ1645 | 13 | tnxh/tn2-b05-q8.mp3 | Thấy em nhỏ nghịch ổ điện. Em nên làm gì? | 3.5 | Đã gắn |
| Đ1646 | 13 | tnxh/tn2-b05-q8-g.mp3 | Nghịch ổ điện rất nguy hiểm: ngăn em lại và nói cho người lớn biết. | 5.2 | Đã gắn |
| Đ1647 | 13 | tnxh/tn2-b05-s7.mp3 | Cùng nhóm làm sản phẩm, rồi viết cam kết của em. | 3.7 | Đã gắn |
| Đ1648 | 13 | tnxh/tn2-b05-s7-1.mp3 | Cùng nhóm vẽ áp phích tuyên truyền giữ vệ sinh nhà ở và phòng tránh ngộ độc qua đường ăn uống. | 6.6 | Đã gắn |
| Đ1649 | 13 | tnxh/tn2-b05-s7-2.mp3 | Sắp xếp ảnh các công việc có thu nhập và công việc tình nguyện thành một bảng để giới thiệu với bạn. | 7.1 | Đã gắn |
| Đ1650 | 13 | tnxh/tn2-b05-s7-3.mp3 | Viết cam kết giữ nhà cửa gọn gàng, sạch sẽ. | 3.8 | Đã gắn |
| Đ1651 | 13 | tnxh/tn2-b05-s7-4.mp3 | Về nhà: ôn lại chủ đề; làm việc thể hiện yêu thương; giữ an toàn khi dùng đồ dùng; giữ vệ sinh để phòng tránh ngộ độc. | 9.5 | Đã gắn |
| Đ1652 | 13 | tnxh/tn2-b05-q10.mp3 | Việc này nên làm hay không nên làm: “Chia sẻ việc nhà với bố mẹ” | 5.5 | Đã gắn |
| Đ1653 | 14 | tnxh/tn2-b05-q10-g.mp3 | Chia sẻ việc nhà với bố mẹ. Đây là việc nên làm, vì đó là việc làm thể hiện yêu thương. | 9.0 | Đã gắn |
| Đ1654 | 14 | tnxh/tn2-b06-s1.mp3 | Kể với bạn về các thành viên trong lớp học của em. | 3.3 | Đã gắn |
| Đ1655 | 14 | tnxh/tn2-b06-s1-1.mp3 | Lớp học của em có những ai? | 2.3 | Đã gắn |
| Đ1656 | 14 | tnxh/tn2-b06-s1-2.mp3 | Em có thể nói, viết, vẽ hoặc cho bạn xem ảnh lớp học. | 6.6 | Đã gắn |
| Đ1657 | 14 | tnxh/tn2-b06-s2.mp3 | Lớp học có nhiều thành viên, mỗi người có nhiệm vụ riêng. | 4.2 | Đã gắn |
| Đ1658 | 14 | tnxh/tn2-b06-s2-1.mp3 | Lớp học thường có thầy, cô giáo và học viên. | 4.2 | Đã gắn |
| Đ1659 | 14 | tnxh/tn2-b06-s2-2.mp3 | Trong lớp có lớp trưởng, lớp phó, tổ trưởng… | 4.6 | Đã gắn |
| Đ1660 | 14 | tnxh/tn2-b06-s2-3.mp3 | Mỗi thành viên có nhiệm vụ riêng. | 2.2 | Đã gắn |
| Đ1661 | 14 | tnxh/tn2-b06-q1.mp3 | Lớp học thường có những ai? | 2.1 | Đã gắn |
| Đ1662 | 14 | tnxh/tn2-b06-q2.mp3 | Lớp trưởng, lớp phó, tổ trưởng là ai? | 3.5 | Đã gắn |
| Đ1663 | 14 | tnxh/tn2-b06-q2-g.mp3 | Lớp trưởng, lớp phó, tổ trưởng là học viên trong lớp. | 4.2 | Đã gắn |
| Đ1664 | 14 | tnxh/tn2-b06-q3.mp3 | Ở lớp học, trường học, ai có nhiệm vụ riêng? | 3.9 | Đã gắn |
| Đ1665 | 14 | tnxh/tn2-b06-q3-g.mp3 | Ở lớp học, trường học, mỗi người đều có nhiệm vụ riêng. | 4.4 | Đã gắn |
| Đ1666 | 14 | tnxh/tn2-b06-s4.mp3 | Giới thiệu với bạn trong nhóm về tổ em, lớp em. | 4.4 | Đã gắn |
| Đ1667 | 14 | tnxh/tn2-b06-s4-1.mp3 | Giới thiệu các thành viên trong tổ em, lớp em và nhiệm vụ của họ. | 5.1 | Đã gắn |
| Đ1668 | 14 | tnxh/tn2-b06-s4-2.mp3 | Kể tên các hoạt động trong lớp học của em. Khi tham gia, em cảm thấy thế nào? | 5.7 | Đã gắn |
| Đ1669 | 14 | tnxh/tn2-b06-s4-3.mp3 | Giờ ra chơi, mọi người có thể trao đổi về công việc, cuộc sống với nhau. | 5.2 | Đã gắn |
| Đ1670 | 14 | tnxh/tn2-b06-s5.mp3 | Nghe lời chốt của Mặt Trời. | 2.3 | Đã gắn |
| Đ1671 | 14 | tnxh/tn2-b06-s5-2.mp3 | Bạn cần kính trọng và biết ơn thầy, cô giáo, các cán bộ quản lý và nhân viên của nhà trường. | 7.6 | Đã gắn |
| Đ1672 | 14 | tnxh/tn2-b06-s5-3.mp3 | Ứng xử hòa nhã với bạn bè, hỗ trợ lẫn nhau trong học tập và cuộc sống. | 5.8 | Đã gắn |
| Đ1673 | 14 | tnxh/tn2-b06-q4.mp3 | Việc này nên làm hay không nên làm: “Chào hỏi lễ phép thầy, cô giáo” | 6.7 | Đã gắn |
| Đ1674 | 14 | tnxh/tn2-b06-q4-g.mp3 | Chào hỏi lễ phép thầy, cô giáo. Đây là việc nên làm, vì thể hiện sự kính trọng. | 6.3 | Đã gắn |
| Đ1675 | 15 | tnxh/tn2-b06-q5.mp3 | Việc này nên làm hay không nên làm: “Giúp bạn ôn lại bài khi bạn nghỉ học” | 6.2 | Đã gắn |
| Đ1676 | 15 | tnxh/tn2-b06-q5-g.mp3 | Giúp bạn ôn lại bài khi bạn nghỉ học. Đây là việc nên làm, vì đó là hỗ trợ nhau trong học tập. | 7.3 | Đã gắn |
| Đ1677 | 15 | tnxh/tn2-b06-q6.mp3 | Việc này nên làm hay không nên làm: “Cãi nhau to tiếng với bạn trong lớp” | 5.7 | Đã gắn |
| Đ1678 | 15 | tnxh/tn2-b06-q6-g.mp3 | Cãi nhau to tiếng với bạn trong lớp. Đây là việc không nên làm, vì cần ứng xử hòa nhã với bạn bè. | 7.5 | Đã gắn |
| Đ1679 | 15 | tnxh/tn2-b06-q7.mp3 | Việc này nên làm hay không nên làm: “Cảm ơn bác bảo vệ, cô lao công của trường” | 6.4 | Đã gắn |
| Đ1680 | 15 | tnxh/tn2-b06-q7-g.mp3 | Cảm ơn bác bảo vệ, cô lao công của trường. Đây là việc nên làm, vì thể hiện sự biết ơn nhân viên nhà trường. | 7.7 | Đã gắn |
| Đ1681 | 15 | tnxh/tn2-b06-s7.mp3 | Kể với bạn trong nhóm. | 1.8 | Đã gắn |
| Đ1682 | 15 | tnxh/tn2-b06-s7-1.mp3 | Kể những việc em đã làm thể hiện tình cảm với bạn bè, thầy cô và các thành viên khác trong trường. | 6.9 | Đã gắn |
| Đ1683 | 15 | tnxh/tn2-b06-s7-2.mp3 | Lúc ra chơi, các thành viên trong lớp em thường làm gì? | 3.6 | Đã gắn |
| Đ1684 | 15 | tnxh/tn2-b06-s8.mp3 | Chia sẻ với các bạn một việc làm đáng nhớ. | 2.9 | Đã gắn |
| Đ1685 | 15 | tnxh/tn2-b06-s8-1.mp3 | Chia sẻ một việc em đã làm trong lớp học thể hiện tình cảm với các thành viên, để lại cho em nhiều cảm xúc nhất. | 7.4 | Đã gắn |
| Đ1686 | 15 | tnxh/tn2-b06-s8-2.mp3 | Về nhà: hoàn thành các công việc thầy, cô giáo giao; học bù những bài bị thiếu khi không đến lớp được. | 7.6 | Đã gắn |
| Đ1687 | 15 | tnxh/tn2-b06-q9.mp3 | Người nào là thành viên của lớp học? | 2.4 | Đã gắn |
| Đ1688 | 15 | tnxh/tn2-b06-q9-g.mp3 | Lớp trưởng là thành viên của lớp học. | 2.8 | Đã gắn |
| Đ1689 | 15 | tnxh/tn2-b06-q10.mp3 | Với thầy, cô giáo, em cần làm gì? | 2.9 | Đã gắn |
| Đ1690 | 15 | tnxh/tn2-b06-q10-g.mp3 | Bạn cần kính trọng và biết ơn thầy, cô giáo. | 3.5 | Đã gắn |
| Đ1691 | 15 | tnxh/tn2-b06-q11.mp3 | Với bạn bè, em cần ứng xử thế nào? | 2.8 | Đã gắn |
| Đ1692 | 15 | tnxh/tn2-b06-q14.mp3 | Ai cần được em kính trọng, biết ơn trong trường? | 3.2 | Đã gắn |
| Đ1693 | 15 | tnxh/tn2-b06-q15.mp3 | Khi không đến lớp được, em nên làm gì? | 2.8 | Đã gắn |
| Đ1694 | 15 | tnxh/tn2-b06-q15-g.mp3 | Em nên học bù những bài bị thiếu khi không đến lớp được. | 3.9 | Đã gắn |
| Đ1695 | 15 | tnxh/tn2-b07-s1.mp3 | Kể với người thân, bạn bè về công việc của những người sống quanh em. | 4.6 | Đã gắn |
| Đ1696 | 16 | tnxh/tn2-b07-s1-1.mp3 | Bác hàng xóm nhà em làm công việc gì? Kể với người thân. | 4.9 | Đã gắn |
| Đ1697 | 16 | tnxh/tn2-b07-s1-2.mp3 | Giới thiệu công việc của người dân nơi em sống bằng cách nói, viết, vẽ hoặc cho xem ảnh. | 9.1 | Đã gắn |
| Đ1698 | 16 | tnxh/tn2-b07-s2.mp3 | Mỗi người trong cộng đồng đều có công việc của mình. | 3.5 | Đã gắn |
| Đ1699 | 16 | tnxh/tn2-b07-s2-1.mp3 | Mỗi người đều có công việc của mình. | 2.9 | Đã gắn |
| Đ1700 | 16 | tnxh/tn2-b07-s2-2.mp3 | Người dân trong cộng đồng làm các công việc khác nhau. | 3.5 | Đã gắn |
| Đ1701 | 16 | tnxh/tn2-b07-s2-3.mp3 | Các công việc đem lại lợi ích cho xã hội đều đáng quý. | 4.2 | Đã gắn |
| Đ1702 | 16 | tnxh/tn2-b07-s2-4.mp3 | Chúng ta cần biết ơn và trân trọng công việc của mọi người. | 3.9 | Đã gắn |
| Đ1703 | 16 | tnxh/tn2-b07-s3.mp3 | Nghe tên công việc, chọn đóng góp của công việc đó. | 4.1 | Đã gắn |
| Đ1704 | 16 | tnxh/tn2-b07-q1.mp3 | Người trồng lúa, trồng rau đóng góp gì cho cộng đồng? | 4.3 | Đã gắn |
| Đ1705 | 16 | tnxh/tn2-b07-q1-g.mp3 | Người trồng lúa, trồng rau làm ra lương thực, thực phẩm. | 4.5 | Đã gắn |
| Đ1706 | 16 | tnxh/tn2-b07-q2.mp3 | Người thu gom rác đóng góp gì cho cộng đồng? | 3.3 | Đã gắn |
| Đ1707 | 16 | tnxh/tn2-b07-q2-g.mp3 | Người thu gom rác giữ cho nơi ở sạch sẽ. | 3.7 | Đã gắn |
| Đ1708 | 16 | tnxh/tn2-b07-q3.mp3 | Thầy, cô giáo đóng góp gì cho cộng đồng? | 2.9 | Đã gắn |
| Đ1709 | 16 | tnxh/tn2-b07-q3-g.mp3 | Thầy, cô giáo dạy chữ, dạy kiến thức cho mọi người. | 3.8 | Đã gắn |
| Đ1710 | 16 | tnxh/tn2-b07-q4.mp3 | Bác sĩ đóng góp gì cho cộng đồng? | 2.4 | Đã gắn |
| Đ1711 | 16 | tnxh/tn2-b07-q4-g.mp3 | Bác sĩ khám, chữa bệnh cho mọi người. | 2.8 | Đã gắn |
| Đ1712 | 16 | tnxh/tn2-b07-s4.mp3 | Thảo luận với bạn trong nhóm. | 2.3 | Đã gắn |
| Đ1713 | 16 | tnxh/tn2-b07-s4-1.mp3 | Nêu các công việc của người dân nơi em sống và đóng góp của các công việc đó cho cộng đồng. | 6.3 | Đã gắn |
| Đ1714 | 16 | tnxh/tn2-b07-s4-2.mp3 | Kể một việc em đã làm để đóng góp cho nơi mình đang sống. | 4.6 | Đã gắn |
| Đ1715 | 16 | tnxh/tn2-b07-s4-3.mp3 | Mọi người nên tham gia các công việc phù hợp để đóng góp cho cộng đồng, xã hội. | 5.6 | Đã gắn |
| Đ1716 | 16 | tnxh/tn2-b07-q5.mp3 | Việc này nên làm hay không nên làm: “Cùng hàng xóm dọn vệ sinh đường làng” | 7.3 | Đã gắn |
| Đ1717 | 16 | tnxh/tn2-b07-q5-g.mp3 | Cùng hàng xóm dọn vệ sinh đường làng. Đây là việc nên làm, vì góp phần làm sạch nơi ở. | 7.7 | Đã gắn |
| Đ1718 | 17 | tnxh/tn2-b07-q6.mp3 | Việc này nên làm hay không nên làm: “Chê bai công việc của người khác” | 5.5 | Đã gắn |
| Đ1719 | 17 | tnxh/tn2-b07-q6-g.mp3 | Chê bai công việc của người khác. Đây là việc không nên làm, vì cần trân trọng công việc của mọi người. | 7.0 | Đã gắn |
| Đ1720 | 17 | tnxh/tn2-b07-q7.mp3 | Việc này nên làm hay không nên làm: “Cảm ơn người đã giúp đỡ mình” | 5.1 | Đã gắn |
| Đ1721 | 17 | tnxh/tn2-b07-q7-g.mp3 | Cảm ơn người đã giúp đỡ mình. Đây là việc nên làm, vì thể hiện sự biết ơn. | 6.2 | Đã gắn |
| Đ1722 | 17 | tnxh/tn2-b07-s6.mp3 | Chia sẻ với bạn, rồi lập kế hoạch đóng góp cho cộng đồng. | 4.0 | Đã gắn |
| Đ1723 | 17 | tnxh/tn2-b07-s6-1.mp3 | Chia sẻ một công việc em yêu thích. Công việc đó đóng góp gì cho cộng đồng? Vì sao em thích? | 6.7 | Đã gắn |
| Đ1724 | 17 | tnxh/tn2-b07-s6-2.mp3 | Lập kế hoạch và thực hiện một việc đóng góp cho cộng đồng địa phương. | 4.5 | Đã gắn |
| Đ1725 | 17 | tnxh/tn2-b07-s6-3.mp3 | Về nhà: làm những công việc phù hợp với bản thân tại nơi mình sinh sống. | 5.4 | Đã gắn |
| Đ1726 | 17 | tnxh/tn2-b07-q8.mp3 | Người dân trong cộng đồng làm công việc thế nào? | 2.9 | Đã gắn |
| Đ1727 | 17 | tnxh/tn2-b07-q9.mp3 | Công việc nào đáng quý? | 1.7 | Đã gắn |
| Đ1728 | 17 | tnxh/tn2-b07-q10.mp3 | Chúng ta cần làm gì với công việc của mọi người? | 2.8 | Đã gắn |
| Đ1729 | 17 | tnxh/tn2-b07-q15.mp3 | Em có thể đóng góp cho cộng đồng không? | 2.3 | Đã gắn |
| Đ1730 | 17 | tnxh/tn2-b07-q15-g.mp3 | Mọi người nên tham gia các công việc phù hợp để đóng góp cho cộng đồng. | 4.6 | Đã gắn |
| Đ1731 | 17 | tnxh/tn2-b08-s1.mp3 | Kể với bạn về việc chuẩn bị đi lễ hội của gia đình em. | 3.9 | Đã gắn |
| Đ1732 | 17 | tnxh/tn2-b08-s1-1.mp3 | Giới thiệu một bộ trang phục em đã mua để chuẩn bị cho một lễ hội ở địa phương. | 5.2 | Đã gắn |
| Đ1733 | 17 | tnxh/tn2-b08-s1-2.mp3 | Em đã mua trang phục đó ở đâu? | 2.5 | Đã gắn |
| Đ1734 | 17 | tnxh/tn2-b08-s2.mp3 | Lễ hội mừng năm mới là một lễ hội ở địa phương. | 3.8 | Đã gắn |
| Đ1735 | 17 | tnxh/tn2-b08-s2-2.mp3 | Để chuẩn bị cho lễ hội, các thành viên trong gia đình và người dân đều có công việc của mình. | 6.2 | Đã gắn |
| Đ1736 | 17 | tnxh/tn2-b08-s2-3.mp3 | Khi tham gia lễ hội, em cảm thấy thế nào? | 3.2 | Đã gắn |
| Đ1737 | 17 | tnxh/tn2-b08-s3.mp3 | Giới thiệu với bạn trong nhóm về một lễ hội ở địa phương em. | 4.2 | Đã gắn |
| Đ1738 | 17 | tnxh/tn2-b08-s3-1.mp3 | Tên lễ hội là gì? | 1.5 | Đã gắn |
| Đ1739 | 17 | tnxh/tn2-b08-s3-2.mp3 | Lễ hội diễn ra vào thời gian nào? | 2.5 | Đã gắn |
| Đ1740 | 18 | tnxh/tn2-b08-s3-3.mp3 | Lễ hội được tổ chức ở đâu? | 2.0 | Đã gắn |
| Đ1741 | 18 | tnxh/tn2-b08-s3-4.mp3 | Trong lễ hội có những hoạt động gì? | 2.5 | Đã gắn |
| Đ1742 | 18 | tnxh/tn2-b08-s3-5.mp3 | Gia đình em và người dân làm những công việc gì cho lễ hội? | 4.4 | Đã gắn |
| Đ1743 | 18 | tnxh/tn2-b08-s3-6.mp3 | Cảm xúc của em khi tham gia lễ hội? | 3.0 | Đã gắn |
| Đ1744 | 18 | tnxh/tn2-b08-s4.mp3 | Nghe cách lựa chọn và mua bán hàng hóa. | 3.2 | Đã gắn |
| Đ1745 | 18 | tnxh/tn2-b08-s4-1.mp3 | Có thể mua hàng ở chợ, cửa hàng, siêu thị hoặc trung tâm thương mại. | 5.5 | Đã gắn |
| Đ1746 | 18 | tnxh/tn2-b08-s4-2.mp3 | Khi lựa chọn hàng hóa cần lưu ý về giá, chất lượng và hạn sử dụng của món hàng. | 6.5 | Đã gắn |
| Đ1747 | 18 | tnxh/tn2-b08-s4-3.mp3 | Kiểm tra hàng hóa trước khi mua. | 2.5 | Đã gắn |
| Đ1748 | 18 | tnxh/tn2-b08-s4-4.mp3 | Chúng ta có thể trả tiền cho người bán hàng hoặc nhân viên thu ngân ở quầy thanh toán, tùy vào nơi mua bán hàng hóa. | 7.7 | Đã gắn |
| Đ1749 | 18 | tnxh/tn2-b08-q1.mp3 | Khi chọn hàng hóa, cần lưu ý điều gì? | 3.2 | Đã gắn |
| Đ1750 | 18 | tnxh/tn2-b08-q1-g.mp3 | Khi lựa chọn hàng hóa cần lưu ý về giá, chất lượng và hạn sử dụng. | 5.4 | Đã gắn |
| Đ1751 | 18 | tnxh/tn2-b08-q2.mp3 | Ở siêu thị, em trả tiền ở đâu? | 2.8 | Đã gắn |
| Đ1752 | 18 | tnxh/tn2-b08-q2-g.mp3 | Ở siêu thị, trả tiền cho nhân viên thu ngân ở quầy thanh toán. | 4.2 | Đã gắn |
| Đ1753 | 18 | tnxh/tn2-b08-q3.mp3 | Ở chợ, em thường trả tiền cho ai? | 2.8 | Đã gắn |
| Đ1754 | 18 | tnxh/tn2-b08-q3-g.mp3 | Ở chợ, trả tiền cho người bán hàng. | 2.8 | Đã gắn |
| Đ1755 | 18 | tnxh/tn2-b08-q4.mp3 | Vì sao cần kiểm tra hàng hóa trước khi mua? | 3.4 | Đã gắn |
| Đ1756 | 18 | tnxh/tn2-b08-q4-g.mp3 | Kiểm tra hàng hóa trước khi mua để chọn được hàng tốt, còn hạn sử dụng. | 4.9 | Đã gắn |
| Đ1757 | 18 | tnxh/tn2-b08-q5.mp3 | Việc này nên làm hay không nên làm: “Mua hộp sữa đã quá hạn sử dụng vì giá rẻ” | 7.1 | Đã gắn |
| Đ1758 | 18 | tnxh/tn2-b08-q5-g.mp3 | Mua hộp sữa đã quá hạn sử dụng vì giá rẻ. Đây là việc không nên làm, vì hàng quá hạn có thể gây ngộ độc. | 7.4 | Đã gắn |
| Đ1759 | 18 | tnxh/tn2-b08-s6-1.mp3 | Em đã mua hàng hóa ở những đâu? Em đã làm gì khi mua hàng? | 4.3 | Đã gắn |
| Đ1760 | 18 | tnxh/tn2-b08-s6-2.mp3 | Mua hàng ở chợ, cửa hàng, siêu thị, trung tâm thương mại có gì khác nhau? | 5.2 | Đã gắn |
| Đ1761 | 18 | tnxh/tn2-b08-s6-3.mp3 | Vì sao cần lựa chọn hàng hóa trước khi mua? | 3.2 | Đã gắn |
| Đ1762 | 19 | tnxh/tn2-b08-s7.mp3 | Kể với bạn về việc mua bán hàng hóa của em. | 3.9 | Đã gắn |
| Đ1763 | 19 | tnxh/tn2-b08-s7-1.mp3 | Kể về những lần em mua bán hàng hóa. | 3.2 | Đã gắn |
| Đ1764 | 19 | tnxh/tn2-b08-s7-2.mp3 | Chia sẻ với bạn bè, người thân cách mua, bán hàng trực tuyến qua điện thoại thông minh và máy tính. | 7.5 | Đã gắn |
| Đ1765 | 19 | tnxh/tn2-b08-s7-3.mp3 | Về nhà: cùng gia đình, người thân mua bán hàng hóa; chia sẻ cách mua bán với họ. | 7.4 | Đã gắn |
| Đ1766 | 19 | tnxh/tn2-b08-q6.mp3 | Lễ hội trong bài là lễ hội gì? | 3.0 | Đã gắn |
| Đ1767 | 19 | tnxh/tn2-b08-q6-g.mp3 | Lễ hội trong bài là lễ hội mừng năm mới. | 3.5 | Đã gắn |
| Đ1768 | 19 | tnxh/tn2-b08-q7.mp3 | Khi giới thiệu lễ hội, em nói những gì? | 3.3 | Đã gắn |
| Đ1769 | 19 | tnxh/tn2-b08-q7-g.mp3 | Giới thiệu tên lễ hội, thời gian, nơi tổ chức, các hoạt động và cảm xúc của em. | 7.1 | Đã gắn |
| Đ1770 | 19 | tnxh/tn2-b08-q8.mp3 | Có thể mua hàng ở đâu? | 2.2 | Đã gắn |
| Đ1771 | 19 | tnxh/tn2-b08-q11.mp3 | Việc này nên làm hay không nên làm: “Kiểm tra hàng hóa trước khi mua” | 5.8 | Đã gắn |
| Đ1772 | 19 | tnxh/tn2-b08-q11-g.mp3 | Kiểm tra hàng hóa trước khi mua. Đây là việc nên làm, vì để mua được hàng tốt. | 5.8 | Đã gắn |
| Đ1773 | 19 | tnxh/tn2-b08-q13.mp3 | Có thể mua bán hàng hóa bằng cách nào khác ngoài đến chợ, cửa hàng? | 5.2 | Đã gắn |
| Đ1774 | 19 | tnxh/tn2-b08-q13-g.mp3 | Có thể mua, bán hàng trực tuyến qua điện thoại thông minh và máy tính. | 5.1 | Đã gắn |
| Đ1775 | 19 | tnxh/tn2-b09-s1.mp3 | Kể với bạn về một tình huống giao thông nguy hiểm em đã gặp. | 4.0 | Đã gắn |
| Đ1776 | 19 | tnxh/tn2-b09-s1-1.mp3 | Kể về một tình huống giao thông nguy hiểm em đã gặp hoặc đã thấy. | 4.1 | Đã gắn |
| Đ1777 | 19 | tnxh/tn2-b09-s2.mp3 | Có các loại biển báo giao thông: biển báo cấm, biển báo nguy hiểm và biển chỉ dẫn. Nghe cô đọc hình dạng, màu sắc của từng loại. | 9.9 | Đã gắn |
| Đ1778 | 19 | tnxh/tn2-b09-s2-1.mp3 | Biển báo cấm. Hình dạng: hình tròn. Màu sắc: viền đỏ, nền trắng, hình vẽ màu đen. | 8.6 | Đã gắn |
| Đ1779 | 19 | tnxh/tn2-b09-s2-2.mp3 | Biển báo nguy hiểm. Hình dạng: hình tam giác. Màu sắc: viền đỏ, nền vàng, hình vẽ màu đen. | 8.6 | Đã gắn |
| Đ1780 | 19 | tnxh/tn2-b09-s2-3.mp3 | Biển chỉ dẫn. Hình dạng: hình vuông hoặc hình chữ nhật. Màu sắc: nền xanh, hình vẽ màu trắng. | 9.1 | Đã gắn |
| Đ1781 | 19 | tnxh/tn2-b09-s3.mp3 | Nhớ hình dạng và màu sắc của từng loại biển báo. | 3.6 | Đã gắn |
| Đ1782 | 19 | tnxh/tn2-b09-q1.mp3 | Biển báo hình tròn, viền đỏ là loại biển gì? | 3.9 | Đã gắn |
| Đ1783 | 19 | tnxh/tn2-b09-q1-g.mp3 | Biển báo cấm có hình tròn, viền đỏ. | 3.4 | Đã gắn |
| Đ1784 | 20 | tnxh/tn2-b09-q2.mp3 | Biển báo hình tam giác, nền vàng, viền đỏ là loại biển gì? | 4.9 | Đã gắn |
| Đ1785 | 20 | tnxh/tn2-b09-q2-g.mp3 | Biển báo nguy hiểm có hình tam giác, nền vàng, viền đỏ. | 4.3 | Đã gắn |
| Đ1786 | 20 | tnxh/tn2-b09-q3.mp3 | Biển báo hình vuông hoặc chữ nhật, nền xanh là loại biển gì? | 4.6 | Đã gắn |
| Đ1787 | 20 | tnxh/tn2-b09-q3-g.mp3 | Biển chỉ dẫn có hình vuông hoặc hình chữ nhật, nền xanh. | 4.2 | Đã gắn |
| Đ1788 | 20 | tnxh/tn2-b09-q4.mp3 | Bài học này nói đến mấy loại biển báo? | 2.6 | Đã gắn |
| Đ1789 | 20 | tnxh/tn2-b09-q4-g.mp3 | Bài học nói đến ba loại: biển báo cấm, biển báo nguy hiểm và biển chỉ dẫn. | 5.6 | Đã gắn |
| Đ1790 | 20 | tnxh/tn2-b09-s4.mp3 | Nghe ý nghĩa của các màu đèn tín hiệu giao thông. | 3.0 | Đã gắn |
| Đ1791 | 20 | tnxh/tn2-b09-s4-1.mp3 | Đèn đỏ: cấm đi. | 1.9 | Đã gắn |
| Đ1792 | 20 | tnxh/tn2-b09-s4-2.mp3 | Đèn vàng: phải dừng lại trước vạch dừng. | 2.8 | Đã gắn |
| Đ1793 | 20 | tnxh/tn2-b09-s4-3.mp3 | Đèn xanh: được đi. | 2.0 | Đã gắn |
| Đ1794 | 20 | tnxh/tn2-b09-s4-4.mp3 | Phải tuân thủ biển báo và đèn tín hiệu để giữ an toàn cho mình và mọi người. | 4.9 | Đã gắn |
| Đ1795 | 20 | tnxh/tn2-b09-q5.mp3 | Đèn đỏ bật, người đi đường phải làm gì? | 2.8 | Đã gắn |
| Đ1796 | 20 | tnxh/tn2-b09-q5-g.mp3 | Đèn đỏ là cấm đi, phải dừng lại. | 2.7 | Đã gắn |
| Đ1797 | 20 | tnxh/tn2-b09-q6.mp3 | Đèn xanh bật thì sao? | 1.7 | Đã gắn |
| Đ1798 | 20 | tnxh/tn2-b09-q6-g.mp3 | Đèn xanh là được đi. | 1.7 | Đã gắn |
| Đ1799 | 20 | tnxh/tn2-b09-q7.mp3 | Vì sao phải tuân thủ biển báo giao thông? | 2.4 | Đã gắn |
| Đ1800 | 20 | tnxh/tn2-b09-q7-g.mp3 | Tuân thủ biển báo giao thông để giữ an toàn cho mình và mọi người. | 4.1 | Đã gắn |
| Đ1801 | 20 | tnxh/tn2-b09-s6.mp3 | Mũ bảo hiểm giúp bảo vệ đầu khi đi xe máy. | 2.9 | Đã gắn |
| Đ1802 | 20 | tnxh/tn2-b09-s6-1.mp3 | Mũ bảo hiểm giúp bảo vệ đầu khi tham gia giao thông bằng xe máy. | 3.9 | Đã gắn |
| Đ1803 | 20 | tnxh/tn2-b09-s6-2.mp3 | Đội mũ ngay ngắn, phía trước mũ ở ngay trên lông mày. | 3.7 | Đã gắn |
| Đ1804 | 20 | tnxh/tn2-b09-s6-3.mp3 | Cài quai mũ, chỉnh quai vừa khít dưới cằm. | 3.1 | Đã gắn |
| Đ1805 | 20 | tnxh/tn2-b09-s6-4.mp3 | Bạn cần đội mũ bảo hiểm đúng cách để giữ an toàn khi tham gia giao thông bằng xe máy. | 4.9 | Đã gắn |
| Đ1806 | 21 | tnxh/tn2-b09-q8.mp3 | Việc này nên làm hay không nên làm: “Ngồi sau xe máy mà không đội mũ bảo hiểm” | 6.8 | Đã gắn |
| Đ1807 | 21 | tnxh/tn2-b09-q8-g.mp3 | Ngồi sau xe máy mà không đội mũ bảo hiểm. Đây là việc không nên làm, vì dễ bị chấn thương đầu khi có tai nạn. | 8.5 | Đã gắn |
| Đ1808 | 21 | tnxh/tn2-b09-q9.mp3 | Việc này nên làm hay không nên làm: “Đội mũ bảo hiểm và cài quai cẩn thận” | 6.7 | Đã gắn |
| Đ1809 | 21 | tnxh/tn2-b09-q9-g.mp3 | Đội mũ bảo hiểm và cài quai cẩn thận. Đây là việc nên làm, vì để bảo vệ đầu. | 6.1 | Đã gắn |
| Đ1810 | 21 | tnxh/tn2-b09-q10.mp3 | Việc này nên làm hay không nên làm: “Đứng lên, chạy nhảy trên đò, thuyền” | 7.3 | Đã gắn |
| Đ1811 | 21 | tnxh/tn2-b09-q10-g.mp3 | Đứng lên, chạy nhảy trên đò, thuyền. Đây là việc không nên làm, vì có thể bị ngã xuống nước. | 7.3 | Đã gắn |
| Đ1812 | 21 | tnxh/tn2-b09-q11.mp3 | Việc này nên làm hay không nên làm: “Đi xe máy vượt đèn đỏ” | 5.7 | Đã gắn |
| Đ1813 | 21 | tnxh/tn2-b09-q11-g.mp3 | Đi xe máy vượt đèn đỏ. Đây là việc không nên làm, vì đèn đỏ là cấm đi, dễ gây tai nạn. | 7.2 | Đã gắn |
| Đ1814 | 21 | tnxh/tn2-b09-s8-1.mp3 | Kể các tình huống nguy hiểm khi tham gia giao thông mà em biết. Điều gì có thể xảy ra? Vì sao? | 6.8 | Đã gắn |
| Đ1815 | 21 | tnxh/tn2-b09-s8-2.mp3 | Chia sẻ với bạn cách phòng tránh các tình huống đó. | 3.3 | Đã gắn |
| Đ1816 | 21 | tnxh/tn2-b09-s8-3.mp3 | Ở địa phương em, mọi người thường đi lại bằng phương tiện gì? Khi đi phương tiện đó cần theo quy định nào? | 6.5 | Đã gắn |
| Đ1817 | 21 | tnxh/tn2-b09-s8-4.mp3 | Em đã làm gì để giữ an toàn khi ngồi trên các phương tiện giao thông? | 4.5 | Đã gắn |
| Đ1818 | 21 | tnxh/tn2-b09-s9.mp3 | Thực hành và làm sản phẩm tuyên truyền. | 2.8 | Đã gắn |
| Đ1819 | 21 | tnxh/tn2-b09-s9-1.mp3 | Thực hành đội mũ bảo hiểm đúng cách. | 2.4 | Đã gắn |
| Đ1820 | 21 | tnxh/tn2-b09-s9-2.mp3 | Vẽ tranh tuyên truyền về an toàn giao thông. | 3.1 | Đã gắn |
| Đ1821 | 21 | tnxh/tn2-b09-s9-3.mp3 | Viết một thông điệp về quy định khi tham gia các phương tiện giao thông. | 4.5 | Đã gắn |
| Đ1822 | 21 | tnxh/tn2-b09-q12.mp3 | Có những loại biển báo giao thông nào trong bài? | 2.8 | Đã gắn |
| Đ1823 | 21 | tnxh/tn2-b09-q12-g.mp3 | Có các loại biển báo giao thông: biển báo cấm, biển báo nguy hiểm và biển chỉ dẫn. | 5.7 | Đã gắn |
| Đ1824 | 21 | tnxh/tn2-b09-q16.mp3 | Đèn vàng bật khi xe chưa đến vạch dừng thì phải làm gì? | 4.0 | Đã gắn |
| Đ1825 | 21 | tnxh/tn2-b09-q19.mp3 | Mũ bảo hiểm giúp gì khi đi xe máy? | 2.8 | Đã gắn |
| Đ1847 | 23 | tnxh/tn2-b10-s7.mp3 | Chia sẻ những điều đã học với người thân. | 4.0 | Đã gắn |
| Đ1848 | 23 | tnxh/tn2-b10-s7-1.mp3 | Về nhà: chia sẻ với người thân những điều em đã học về an toàn giao thông. | 7.9 | Đã gắn |
| Đ1849 | 23 | tnxh/tn2-b10-s7-2.mp3 | Cùng người thân thực hiện đúng quy định khi tham gia giao thông. | 5.0 | Đã gắn |
| Đ1826 | 22 | tnxh/tn2-b10-s1.mp3 | Kể những điều em đã học trong chủ đề Cộng đồng địa phương. | 4.8 | Đã gắn |
| Đ1827 | 22 | tnxh/tn2-b10-s2.mp3 | Nhìn sơ đồ, nhớ lại bốn nội dung đã học. | 3.6 | Đã gắn |
| Đ1828 | 22 | tnxh/tn2-b10-s2-1.mp3 | Mua bán hàng hóa, lễ hội. Mua ở: chợ, cửa hàng, siêu thị, trung tâm thương mại. Lưu ý: giá, chất lượng, hạn sử dụng. | 12.6 | Đã gắn |
| Đ1829 | 22 | tnxh/tn2-b10-s2-2.mp3 | Lớp học. Thành viên: thầy, cô giáo, học viên: lớp trưởng, lớp phó, tổ trưởng…. Ứng xử: kính trọng thầy cô, hòa nhã, hỗ trợ bạn bè. | 13.5 | Đã gắn |
| Đ1830 | 22 | tnxh/tn2-b10-s2-3.mp3 | An toàn giao thông. Biển báo: biển báo cấm, biển báo nguy hiểm, biển chỉ dẫn. Đi xe máy: đội mũ bảo hiểm đúng cách. | 10.8 | Đã gắn |
| Đ1831 | 22 | tnxh/tn2-b10-s2-4.mp3 | Công việc của người dân. Ghi nhớ: mỗi người có công việc của mình, trân trọng công việc của mọi người. | 7.8 | Đã gắn |
| Đ1832 | 22 | tnxh/tn2-b10-s3.mp3 | Chọn một nội dung và tự vẽ sơ đồ của em. | 3.5 | Đã gắn |
| Đ1833 | 22 | tnxh/tn2-b10-s3-1.mp3 | Chọn một nội dung để vẽ sơ đồ: mua bán hàng hóa, lễ hội; thành viên lớp học; an toàn giao thông; công việc của người dân. | 9.6 | Đã gắn |
| Đ1834 | 22 | tnxh/tn2-b10-s3-2.mp3 | Góp ý cho sơ đồ của bạn và hoàn thiện sơ đồ của mình. | 4.0 | Đã gắn |
| Đ1835 | 22 | tnxh/tn2-b10-s5.mp3 | Sưu tầm tranh, ảnh phiên chợ vùng cao và thảo luận với nhóm. | 5.1 | Đã gắn |
| Đ1836 | 22 | tnxh/tn2-b10-s5-1.mp3 | Sưu tầm tranh, ảnh về các phiên chợ vùng cao. | 4.0 | Đã gắn |
| Đ1837 | 22 | tnxh/tn2-b10-s5-2.mp3 | Trong tranh, ảnh, mọi người mua bán hàng hóa thế nào? | 3.9 | Đã gắn |
| Đ1838 | 22 | tnxh/tn2-b10-s5-3.mp3 | Giới thiệu với bạn bức tranh, ảnh đặc sắc nhất về phiên chợ vùng cao. | 5.1 | Đã gắn |
| Đ1839 | 22 | tnxh/tn2-b10-s6.mp3 | Nghe tình huống, chọn cách xử lý an toàn. | 3.2 | Đã gắn |
| Đ1840 | 22 | tnxh/tn2-b10-q5.mp3 | Bạn rủ em đi xe máy không đội mũ bảo hiểm vì đi gần. Em làm gì? | 5.8 | Đã gắn |
| Đ1841 | 22 | tnxh/tn2-b10-q5-g.mp3 | Đi gần cũng phải đội mũ bảo hiểm đúng cách. | 3.0 | Đã gắn |
| Đ1842 | 22 | tnxh/tn2-b10-q6.mp3 | Đèn vàng bật khi xe chưa đến vạch dừng. Người lái xe phải làm gì? | 5.0 | Đã gắn |
| Đ1843 | 22 | tnxh/tn2-b10-q7.mp3 | Đi đò qua sông, em nên làm gì? | 2.9 | Đã gắn |
| Đ1844 | 22 | tnxh/tn2-b10-q7-g.mp3 | Ngồi yên trên đò để không bị ngã xuống nước. | 3.2 | Đã gắn |
| Đ1845 | 22 | tnxh/tn2-b10-q8.mp3 | Đèn đỏ bật nhưng đường vắng. Người lái xe phải làm gì? | 4.3 | Đã gắn |
| Đ1846 | 22 | tnxh/tn2-b10-q8-g.mp3 | Đèn đỏ là cấm đi, kể cả khi đường vắng. | 3.6 | Đã gắn |