# -*- coding: utf-8 -*-
"""Tạo ma trận 10 bài đầu Học vần – Tiếng Việt kỳ 1 (đợt 1, chờ GV duyệt).
Chỉ điền những gì lấy được từ danh mục mục lục (mã, tên, trang, số tiết) và tên chữ/dấu
có trong tên bài. Nội dung cần đọc sách (yêu cầu cần đạt, tiếng/từ/câu, bài tập) để trống
kèm số trang cần đối chiếu. Không suy diễn."""
import json, csv, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'cong-cu'))
from am_thanh_v5 import LIEN_KET_B01_B10, ANH_B01_B10
L = {x['ma_bai']: x for x in json.load(open(os.path.join(ROOT, 'du-lieu', 'lo-trinh-v5.json'), encoding='utf-8'))['lessons']}
NOI = {  # chữ / dấu thanh đọc được từ TÊN BÀI trong mục lục
 'TV-K1-HV-B01': '— (bài làm quen, không có chữ trong tên bài)',
 'TV-K1-HV-B02': 'Chữ a, b, c; dấu huyền, dấu sắc (ký hiệu "\\ /" trong mục lục)',
 'TV-K1-HV-B03': 'Chữ o, ô, ơ; dấu hỏi, dấu ngã (ký hiệu "? ~" trong mục lục)',
 'TV-K1-HV-B04': 'Chữ d, đ; dấu nặng (ký hiệu "·" trong mục lục)',
 'TV-K1-HV-B05': 'Chữ e, ê, i',
 'TV-K1-HV-B06': 'Chữ h, g, gh',
 'TV-K1-HV-B07': 'Ôn tập (nội dung ôn cụ thể: đối chiếu sách)',
 'TV-K1-HV-B08': 'Chữ k, kh, l',
 'TV-K1-HV-B09': 'Chữ m, n, nh',
 'TV-K1-HV-B10': 'Chữ ng, ngh, gi',
}
HD = {  # hoạt động số ĐỀ XUẤT (thiết kế ứng dụng, không phải tên hoạt động trong sách)
 'TV-K1-HV-B01': 'Đề xuất: chờ đọc HD GV tr.20 rồi mới chọn hoạt động (chưa đề xuất)',
 'TV-K1-HV-B07': 'Đề xuất: nghe chọn, đọc lại các chữ/dấu đã học; chọn đúng theo nội dung ôn trong sách',
}
HD_CHUNG = 'Đề xuất: (1) làm quen chữ: nhìn chữ, nghe âm; (2) nghe và chọn chữ; (3) ghép tiếng theo tiếng mẫu trong sách; (4) tập viết chữ trên bảng; (5) đọc tiếng/từ trong sách. Mỗi lượt 10–15 phút, không thay tiết học'
F = ['Mã bài', 'Tên bài (mục lục HD GV)', 'Nhãn hiển thị', 'Trang HD GV', 'Trang HV', 'Số tiết theo mục lục',
     'Chữ, âm, dấu thanh (theo tên bài)', 'Yêu cầu cần đạt', 'Tiếng, từ, câu mẫu', 'Hoạt động số', 'Bài tập và đáp án',
     'Âm thanh cần (mã tệp)', 'Hình ảnh cần', 'Mẫu chữ viết', 'Tiêu chí hoàn thành', 'Trạng thái', 'GV duyệt (họ tên, ngày)']
rows = []
for i in range(1, 11):
    ma = f'TV-K1-HV-B{i:02d}'; x = L[ma]; g = x['trang_hd_gv']; h = x['trang_hoc_vien']
    am = ', '.join([x['audio_ten_bai']] + [a + (' (V4)' if n.startswith('V4') else '') for (a, t, v, n) in LIEN_KET_B01_B10[ma]])
    rows.append([ma, x['ten_bai'], x['ten_hien_thi'], g, h, x['so_tiet_theo_muc_luc'], NOI[ma],
        f'CẦN ĐỐI CHIẾU HD GV tr.{g} (chưa điền)',
        f'CẦN ĐỐI CHIẾU sách HV tr.{h} (chưa điền)',
        HD.get(ma, HD_CHUNG),
        f'CẦN ĐỐI CHIẾU sách HV tr.{h}; đáp án do GV xác nhận (chưa điền)',
        am, ANH_B01_B10[ma],
        'Mẫu chữ viết, thứ tự nét theo sách: cần đối chiếu (ứng dụng hiện dùng chữ mờ theo phông)' if ma not in ('TV-K1-HV-B01', 'TV-K1-HV-B07') else 'Cần đối chiếu',
        'Đề xuất: làm hết các hoạt động; GV hoặc người hỗ trợ xem bảng viết. Không tự công nhận đạt chuẩn',
        'Chờ GV duyệt', ''])
os.makedirs(os.path.join(ROOT, 'du-lieu'), exist_ok=True)
with open(os.path.join(ROOT, 'du-lieu', 'ma-tran-tv-k1-hv-b01-b10.csv'), 'w', encoding='utf-8-sig', newline='') as f:
    w = csv.writer(f, delimiter=';'); w.writerow(F); w.writerows(rows)
md = ['# Ma trận 10 bài đầu Học vần – Tiếng Việt kỳ 1 (đợt 1)', '',
      '**Trạng thái: CHỜ GIÁO VIÊN DUYỆT.** Chưa tích hợp vào ứng dụng; cả 10 bài vẫn hiện "Đang phát triển".', '',
      '## Căn cứ và giới hạn',
      '- Mã, tên bài, trang HD GV, trang HV, số tiết: lấy từ danh mục 341 mục bài (mục lục tài liệu hướng dẫn GV Tiếng Việt kỳ 1, tệp nguồn `01-27-~1(2).PDF`; tài liệu học viên `09-TIE~1(2).PDF`).',
      '- **Claude chưa có hai tệp PDF này** trong gói gửi lần này, nên chưa đọc được nội dung từng bài. Các ô ghi "CẦN ĐỐI CHIẾU" phải điền từ sách, không tự suy diễn.',
      '- Cột "Chữ, âm, dấu thanh" chỉ ghi những gì có trong **tên bài** của mục lục. Ký hiệu dấu thanh (\\ / ? ~ ·) cần đối chiếu bản in.',
      '- Cột "Hoạt động số" là **đề xuất thiết kế ứng dụng**, không phải tên hoạt động trong sách; GV chỉnh theo hướng dẫn từng bài.',
      '- Cách đọc âm trong danh mục âm thanh (ví dụ b: "bờ", k: "cờ", gh: "gờ") là đề xuất, GV xác nhận trước khi thu.', '',
      '## Tóm tắt', '', '| Mã bài | Tên bài (mục lục) | Trang GV | Trang HV | Số tiết | Chữ, dấu (theo tên bài) | Âm thanh cần |', '|---|---|---:|---:|---:|---|---|']
for r in rows:
    md.append(f'| {r[0]} | {r[1].replace("|", "/")} | {r[3]} | {r[4]} | {r[5]} | {r[6]} | {r[11]} |')
md += ['', '## Chi tiết từng bài', '']
for r in rows:
    md.append(f'### {r[0]} · {r[2]}'); md.append('')
    md += [f'- **{F[k]}:** {r[k]}' for k in range(1, len(F))]
    md.append('')
md += ['## Việc cần làm để duyệt', '1. Gửi PDF hướng dẫn GV và tài liệu học viên Tiếng Việt kỳ 1 (hoặc ảnh chụp các trang GV tr.20–39, HV tr.7–26).',
       '2. Claude điền các ô "CẦN ĐỐI CHIẾU" theo đúng sách, ghi số trang cho từng nội dung.',
       '3. GV đọc, sửa, ghi họ tên và ngày duyệt vào cột cuối (tệp CSV mở được bằng Excel).',
       '4. Sau khi duyệt: thu âm/tạo âm thanh, chuẩn bị ảnh, rồi mới tích hợp bài vào `js/data.js` với `trangThai: "cho-gv-duyet"` để GV xem thử, cuối cùng đổi sang `"da-duyet"`.']
open(os.path.join(ROOT, 'du-lieu', 'ma-tran-tv-k1-hv-b01-b10.md'), 'w', encoding='utf-8').write('\n'.join(md) + '\n')
print('OK', len(rows))
