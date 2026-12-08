# -*- coding: utf-8 -*-
"""BẢN LÀNG SỐ V5 – Tạo dữ liệu lộ trình từ danh mục gốc 341 mục bài.

Chạy:  python3 cong-cu/tao-du-lieu.py   (trong thư mục gốc của website)

Đầu vào : du-lieu/goc/Danh_muc_341_bai_V5.json   (KHÔNG sửa tệp này)
Đầu ra  : du-lieu/lo-trinh-v5.json                (dữ liệu lộ trình, UTF-8)
          js/lo-trinh.js                          (cùng dữ liệu, để mở được cả khi nhấp đúp index.html)
          tai-lieu/LOI-DOC-V5-GOOGLE-AI-STUDIO.csv
          tai-lieu/LIEN-KET-BAI-AM-THANH.csv
          tai-lieu/DANH-MUC-TAI-NGUYEN-THEO-BAI.csv

Nguyên tắc: giữ nguyên mã bài, thứ tự, tên bài, chủ điểm/chủ đề, trang của tệp gốc.
Chỉ THÊM trường phục vụ giao diện (nhóm hiển thị, loại mục, mã âm thanh tên bài, lời đọc tên bài).
"""
import json, csv, os, re, sys, unicodedata

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'du-lieu', 'goc', 'Danh_muc_341_bai_V5.json')
OUT_JSON = os.path.join(ROOT, 'du-lieu', 'lo-trinh-v5.json')
OUT_JS = os.path.join(ROOT, 'js', 'lo-trinh.js')
TL = os.path.join(ROOT, 'tai-lieu')

goc = json.load(open(SRC, encoding='utf-8'))
L = goc['lessons']
assert len(L) == 341, len(L)
assert len({x['ma_bai'] for x in L}) == 341

MON_ID = {'Tiếng Việt': 'tv', 'Toán': 'toan', 'Tự nhiên và Xã hội': 'tnxh'}

# ---------- loại mục (để chọn biểu tượng nút bài) ----------
def loai_muc(t):
    u = t.upper()
    if 'KIỂM TRA' in u or 'TỰ ĐÁNH GIÁ' in u or 'ĐÁNH GIÁ' in u and 'ÔN TẬP' not in u:
        return 'kiem-tra'
    if 'ÔN TẬP' in u or 'LUYỆN TẬP CHUNG' in u:
        return 'on-tap'
    return 'bai'

# ---------- lời đọc tên bài (chỉ phục vụ âm thanh; KHÔNG thay tên bài) ----------
RIENG = ['Tây Nguyên', 'Việt Nam', 'Leng Gung', 'Mông', 'Hon', 'Phù Ủng', 'Hà Nội', 'La Mã', 'Thoa']
def cau(t):
    """Chữ in hoa → chữ thường đầu câu viết hoa, giữ tên riêng."""
    up = sum(c.isupper() for c in t); lo = sum(c.islower() for c in t)
    if up <= lo:
        return t
    s = t.lower()
    s = s[:1].upper() + s[1:]
    s = re.sub(r'([.?!]\s+)(\w)', lambda m: m.group(1) + m.group(2).upper(), s)
    for r in RIENG:
        s = re.sub(re.escape(r.lower()) + r'\b', r, s)
    return s

def loi_doc(x):
    t = x['ten_hien_thi'] if x['ten_hien_thi'] != x['ten_bai'] else x['ten_bai']
    ghi = ''
    t = re.sub(r'\(\s*\d+\s*tiết\s*\)', '', t).strip()
    if x['ma_bai'] == 'TOAN-K2-B41':
        t = 'ÔN TẬP CUỐI KỲ'
        ghi = 'Mục lục ghi "ÔN TẬP CỐI KỲ" (nghi lỗi đánh máy); lời đọc dùng "cuối kỳ", cần GV đối chiếu.'
    am_chu = False
    if x['phan'] == 'HV':
        # bài học vần có danh sách chữ/vần: đọc ngắt bằng dấu phẩy
        m = re.match(r'^(ÔN TẬP|VẦN ÍT DÙNG)\s+(.+)$', t)
        if m and not any(w.isupper() and len(w) > 1 for w in m.group(2).split()):
            t = cau(m.group(1)) + ': ' + ', '.join(re.split(r'[\s,]+', m.group(2).replace(' - ', '-')))
            am_chu = True
        elif not any(w.isupper() and len(w) > 1 for w in t.split()):
            if x['ten_hien_thi'] == x['ten_bai']:
                t = ', '.join(t.replace(' - ', '-').split())
            am_chu = True
        else:
            t = cau(t)
    else:
        t = cau(t)
    t = t.replace('Tháng-năm', 'Tháng – năm')
    t = re.sub(r'\s+', ' ', t).strip().rstrip('.')
    pre = {'HV': 'Học vần, bài', 'LTTH': 'Luyện tập tổng hợp, bài'}.get(x['phan'], 'Bài')
    return f'{pre} {x["so_bai"]}. {t}.', am_chu, ghi

# ---------- nhóm hiển thị (chỉ chia cụm giao diện, KHÔNG đổi thứ tự) ----------
def nhom_cho(ds, key):
    out = []
    if key[0] == 'tv' and key[2] == 'HV':
        # Học vần: mỗi cụm kết thúc ở một mục ÔN TẬP hoặc KIỂM TRA
        cum = []
        for x in ds:
            cum.append(x)
            u = x['ten_bai'].upper()
            nxt = ds[ds.index(x) + 1] if ds.index(x) + 1 < len(ds) else None
            # gộp ÔN TẬP GIỮA HỌC KỲ vào cụm trước; gộp KIỂM TRA cuối vào cụm cuối
            if (u.startswith('ÔN TẬP') or u.startswith('KIỂM TRA')) and not (nxt and (nxt['ten_bai'].upper().startswith('ÔN TẬP') or nxt['ten_bai'].upper().startswith('KIỂM TRA'))):
                out.append(cum); cum = []
        if cum: out.append(cum)
        return [(f'Bài {c[0]["so_bai"]}–{c[-1]["so_bai"]}', 'Cụm bài đến mốc ôn tập', c) for c in out]
    if key[0] == 'toan':
        return [((f'Bài {ds[i]["so_bai"]}–{ds[min(i+9, len(ds)-1)]["so_bai"]}' if i+1 < len(ds) else f'Bài {ds[i]["so_bai"]}'), 'Nhóm 10 bài theo thứ tự mục lục', ds[i:i+10]) for i in range(0, len(ds), 10)]
    # Tiếng Việt kỳ 1 LTTH, kỳ 2, kỳ 3, TN&XH: theo chủ điểm/chủ đề liền nhau
    cum = []
    for x in ds:
        if cum and cum[-1]['chu_de'] != x['chu_de']:
            out.append(cum); cum = []
        cum.append(x)
    if cum: out.append(cum)
    return [(c[0]['chu_de'], f'Bài {c[0]["so_bai"]}–{c[-1]["so_bai"]}', c) for c in out]

ra = []
nhoms = {}
for x in L:
    k = (MON_ID[x['mon']], x['ky'], x['phan'] or '')
    nhoms.setdefault(k, []).append(x)
for k, ds in nhoms.items():
    for gi, (ten, phu, c) in enumerate(nhom_cho(ds, k)):
        for x in c:
            x['_nhom'] = gi; x['_nhom_ten'] = ten; x['_nhom_phu'] = phu

for x in L:
    ld, am_chu, ghi = loi_doc(x)
    y = dict(x)
    y.pop('_nhom'); y.pop('_nhom_ten'); y.pop('_nhom_phu')
    y.update({
        'mon_id': MON_ID[x['mon']],
        'nhom': x['_nhom'], 'nhom_ten': x['_nhom_ten'], 'nhom_phu': x['_nhom_phu'],
        'loai_muc': loai_muc(x['ten_bai']),
        'audio_ten_bai': 'bai-' + x['ma_bai'].lower(),
        'loi_doc_ten_bai': ld,
        'loi_doc_nen_gv_thu': am_chu,
        'ghi_chu_doi_chieu': ghi,
        'hoc_lieu': None,            # mã học liệu trong js/data.js khi đã biên soạn; null = chưa xây dựng
    })
    ra.append(y)

data = {
    'version': 'V5',
    'nguon': goc['source'],
    'pham_vi': goc['scope'],
    'ghi_chu': 'Sinh tự động từ du-lieu/goc/Danh_muc_341_bai_V5.json bằng cong-cu/tao-du-lieu.py. Không sửa tay; sửa tệp gốc rồi chạy lại.',
    'cau_truc': [
        {'mon_id': 'tv', 'mon': 'Tiếng Việt', 'ky': [1, 2, 3], 'phan_ky1': [['HV', 'Học vần'], ['LTTH', 'Luyện tập tổng hợp']]},
        {'mon_id': 'toan', 'mon': 'Toán', 'ky': [1, 2, 3]},
        {'mon_id': 'tnxh', 'mon': 'Tự nhiên và Xã hội', 'ky': [2, 3]},
    ],
    'lessons': ra,
}
json.dump(data, open(OUT_JSON, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
with open(OUT_JS, 'w', encoding='utf-8') as f:
    f.write('/* BẢN LÀNG SỐ V5 – LỘ TRÌNH 341 MỤC BÀI (sinh tự động từ du-lieu/lo-trinh-v5.json).\n'
            '   KHÔNG SỬA TAY. Sửa du-lieu/goc/Danh_muc_341_bai_V5.json rồi chạy: python3 cong-cu/tao-du-lieu.py */\n')
    f.write('window.BLS_LO_TRINH=')
    json.dump(data, f, ensure_ascii=False, separators=(',', ':'))
    f.write(';\n')

# ---------- CSV lời đọc (đúng cấu trúc cột danh mục V4) ----------
HEAD = ['STT', 'Nhóm', 'Mã', 'Tên tệp', 'Thư mục', 'Lời đọc (đọc đúng nguyên văn)', 'Dùng ở màn hình / nút', 'Đã thu', 'GV đã duyệt', 'Ghi chú']
v4h = open(os.path.join(TL, 'DANH-MUC-AM-THANH.csv'), encoding='utf-8-sig').readline().strip().split(';')
assert v4h == HEAD, ('Header CSV V4 khác dự kiến', v4h)

sys.path.insert(0, os.path.join(ROOT, 'cong-cu'))
from am_thanh_v5 import MOI_GIAO_DIEN, NOI_DUNG_B01_B10  # danh mục lời đọc mới (giao diện, 10 bài đầu)

rows = []
for (ma, thu_muc, loi, dung, ghi) in MOI_GIAO_DIEN:
    rows.append(['Lời giao diện V5', ma, ma + '.mp3', f'assets/audio/{thu_muc}/', loi, dung, ghi or 'Có thể tạo bằng Google AI Studio; GV nghe duyệt'])
for (ma, thu_muc, loi, dung, ghi) in NOI_DUNG_B01_B10:
    rows.append(['Âm, chữ, dấu – 10 bài đầu Học vần', ma, ma + '.mp3', f'assets/audio/{thu_muc}/', loi, dung, ghi])
for y in ra:
    ghi = 'Có thể tạo bằng Google AI Studio; GV nghe duyệt'
    if y['loi_doc_nen_gv_thu']:
        ghi = 'Tên bài là chữ/vần: máy dễ đọc sai (ví dụ đọc tên chữ thay cho âm). Nên GV ghi âm hoặc nghe duyệt kỹ'
    if y['ghi_chu_doi_chieu']:
        ghi += '. ' + y['ghi_chu_doi_chieu']
    rows.append([f'Tên bài – {y["mon"]} kỳ {y["ky"]}' + (' ' + {'HV': 'Học vần', 'LTTH': 'Luyện tập tổng hợp'}[y['phan']] if y['phan'] else ''),
                 y['audio_ten_bai'], y['audio_ten_bai'] + '.mp3', 'assets/audio/bai/', y['loi_doc_ten_bai'],
                 f'Lộ trình – nút "Nghe tên bài" của {y["ma_bai"]}', ghi])
with open(os.path.join(TL, 'LOI-DOC-V5-GOOGLE-AI-STUDIO.csv'), 'w', encoding='utf-8-sig', newline='') as f:
    w = csv.writer(f, delimiter=';', quoting=csv.QUOTE_MINIMAL)
    w.writerow(HEAD)
    for i, r in enumerate(rows, 1):
        w.writerow([i, r[0], r[1], r[2], r[3], r[4], r[5], '', '', r[6]])

# ---------- liên kết mã bài – tệp âm thanh ----------
from am_thanh_v5 import LIEN_KET_B01_B10, ANH_B01_B10
with open(os.path.join(TL, 'LIEN-KET-BAI-AM-THANH.csv'), 'w', encoding='utf-8-sig', newline='') as f:
    w = csv.writer(f, delimiter=';')
    w.writerow(['Mã bài', 'Tên bài (mục lục)', 'Mã âm thanh', 'Tệp', 'Vai trò', 'Nguồn', 'Trạng thái'])
    for y in ra:
        w.writerow([y['ma_bai'], y['ten_bai'], y['audio_ten_bai'], f'assets/audio/bai/{y["audio_ten_bai"]}.mp3', 'Đọc tên bài', 'Mới V5', 'Chưa có tệp'])
        for (ma_am, tep, vai, nguon) in LIEN_KET_B01_B10.get(y['ma_bai'], []):
            w.writerow([y['ma_bai'], y['ten_bai'], ma_am, tep, vai, nguon, 'Chưa có tệp'])

# ---------- tài nguyên cần bổ sung theo từng bài ----------
with open(os.path.join(TL, 'DANH-MUC-TAI-NGUYEN-THEO-BAI.csv'), 'w', encoding='utf-8-sig', newline='') as f:
    w = csv.writer(f, delimiter=';')
    w.writerow(['Mã bài', 'Môn', 'Kỳ', 'Phần/Chủ điểm', 'Tên bài (mục lục)', 'Trang HD GV', 'Trang HV',
                'Âm thanh tên bài', 'Âm thanh nội dung', 'Hình ảnh', 'Tài nguyên V4 tận dụng', 'Trạng thái học liệu'])
    for y in ra:
        lk = LIEN_KET_B01_B10.get(y['ma_bai'])
        if lk is not None:
            am = '; '.join(f'{a}' for (a, t, v, n) in lk) or '—'
            anh = ANH_B01_B10.get(y['ma_bai'], '')
            reuse = '; '.join(a for (a, t, v, n) in lk if n.startswith('V4')) or 'Không'
        else:
            am = 'Lập sau khi đối chiếu nội dung bài trong sách (chưa lập)'
            anh = 'Lập sau khi đối chiếu nội dung bài trong sách (chưa lập)'
            reuse = 'Chưa xét'
        w.writerow([y['ma_bai'], y['mon'], y['ky'], ({'HV': 'Học vần', 'LTTH': 'Luyện tập tổng hợp – '}.get(y['phan'], '') + (y['chu_de'] if y['phan'] != 'HV' else '')),
                    y['ten_bai'], y['trang_hd_gv'], y['trang_hoc_vien'] if y['trang_hoc_vien'] is not None else 'Chưa đối chiếu',
                    y['audio_ten_bai'] + '.mp3', am, anh, reuse, 'Chưa xây dựng học liệu'])

print('Đã tạo:', len(ra), 'mục bài;', len(rows), 'dòng lời đọc')
