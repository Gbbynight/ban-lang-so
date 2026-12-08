"""BẢN LÀNG SỐ V7.1 – lập danh mục trạng thái học liệu (ảnh, âm thanh) theo tệp THẬT đang có trong assets/.

Chạy trong thư mục gốc website:  python3 cong-cu/tao_danh_muc_v7.py
Đọc:   tai-lieu/v6/DANH-MUC-HINH-ANH-V6.csv, tai-lieu/v6/DANH-MUC-AM-THANH-V6.csv, js/hoc-lieu-v7.js (ảnh chờ GV xác nhận)
Ghi:   tai-lieu/v7/DANH-MUC-HINH-ANH-V7.csv, tai-lieu/v7/HINH-ANH-CON-THIEU-V7.csv,
       tai-lieu/v7/DANH-MUC-AM-THANH-V7.csv, tai-lieu/v7/AM-THANH-CON-THIEU-V7.csv
Trạng thái dùng: "Đã tích hợp" | "Chờ giáo viên duyệt" | "Chưa có học liệu" | "Có lỗi cần khắc phục".
Giữ nguyên mã, tên tệp, thư mục đã thống nhất ở V6. Không ghi "GV đã duyệt".
"""
import csv, os, re, subprocess, json
from PIL import Image

ROOT = os.getcwd()
V6 = os.path.join(ROOT, 'tai-lieu', 'v6')
OUT = os.path.join(ROOT, 'tai-lieu', 'v7')
os.makedirs(OUT, exist_ok=True)

def doc_csv(p):
    with open(p, encoding='utf-8-sig') as f:
        r = list(csv.reader(f, delimiter=';'))
    return r[0], r[1:]

def ghi_csv(p, head, rows):
    with open(p, 'w', encoding='utf-8-sig', newline='') as f:
        w = csv.writer(f, delimiter=';')
        w.writerow(head)
        w.writerows(rows)

txt = open(os.path.join(ROOT, 'js', 'hoc-lieu-v7.js'), encoding='utf-8').read()
CHO = dict(re.findall(r"'([a-z0-9-]+)':\s*'([^']+)'", txt.split('ANH_CHO_XAC_NHAN')[1]))
GHI_ANH = {
    'cay-da': 'Ảnh dự thảo do người dùng gửi (thư mục CHO_GV_XAC_NHAN). Đã đặt vào bài, hiện nhãn "Ảnh chờ GV xác nhận" cho đến khi GV xác nhận tranh HV tr.10 là cây đa.',
    'ca-co': 'Con cá trong ảnh giống cá chọi (cá xiêm). Hiện nhãn "Ảnh chờ GV xác nhận"; GV xác nhận có dùng cho từ "cá cờ" hay cần ảnh khác.',
    'cau-b03-co-ca': 'Đề nghị GV xem: con chim trong ảnh có cánh đen, mỏ và chân đỏ (giống cò châu Âu), khác con cò trắng ở ảnh con-co.',
    'cai-ca': 'Đường dẫn giữ như V4: assets/images/cai-ca.webp (không đặt trong hoc-lieu/).',
}

def kt_anh(path, kt):
    """Kiểm tra kỹ thuật: định dạng WebP, kích thước điểm ảnh, dung lượng so với yêu cầu."""
    im = Image.open(path)
    w, h = im.size
    kb = os.path.getsize(path) / 1024
    m = re.match(r'(\d+)×(\d+) px, WebP, ≤ (\d+) KB', kt)
    loi = []
    if im.format != 'WEBP':
        loi.append('không phải WebP')
    if m:
        if (w, h) != (int(m.group(1)), int(m.group(2))):
            loi.append('kích thước %dx%d khác yêu cầu' % (w, h))
        if kb > int(m.group(3)) * 1.05:
            loi.append('dung lượng %d KB vượt yêu cầu' % kb)
    return '%dx%d px, %d KB' % (w, h, round(kb)), loi

# ------------------------------------------------------------------ ảnh
head, rows = doc_csv(os.path.join(V6, 'DANH-MUC-HINH-ANH-V6.csv'))
H = {k: i for i, k in enumerate(head)}
out, thieu = [], []
tk_anh = {}
for r in rows:
    iid, ten, thu_muc, kt = r[H['Mã ảnh']], r[H['Tên tệp']], r[H['Thư mục']], r[H['Kích thước, định dạng']]
    p = os.path.join(ROOT, thu_muc, ten)
    ghi = GHI_ANH.get(iid, '')
    if os.path.exists(p):
        ky, loi = kt_anh(p, kt)
        if loi:
            tt = 'Có lỗi cần khắc phục'; ghi = '; '.join(loi) + ('. ' + ghi if ghi else '')
        elif iid in CHO:
            tt = 'Chờ giáo viên duyệt'
        else:
            tt = 'Đã tích hợp'
            ghi = (ghi + ' ' if ghi else '') + 'Ảnh AI: GV kiểm duyệt văn hóa trước khi dùng chính thức.'
    else:
        ky, tt = '', 'Chưa có học liệu'
    tk_anh[tt] = tk_anh.get(tt, 0) + 1
    r2 = r[:]
    r2[H['Trạng thái']] = tt
    out.append(r2 + [ky, ghi])
    if tt == 'Chưa có học liệu':
        thieu.append(r[:])
head2 = head + ['Kiểm tra kỹ thuật V7.1', 'Ghi chú V7.1']
ghi_csv(os.path.join(OUT, 'DANH-MUC-HINH-ANH-V7.csv'), head2, out)
for n, r in enumerate(thieu, 1):
    r[0] = n
ghi_csv(os.path.join(OUT, 'HINH-ANH-CON-THIEU-V7.csv'), head, thieu)

# ------------------------------------------------------------------ âm thanh
head, rows = doc_csv(os.path.join(V6, 'DANH-MUC-AM-THANH-V6.csv'))
H = {k: i for i, k in enumerate(head)}

def kt_am(p):
    try:
        j = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-print_format', 'json', '-show_format', '-show_streams', p],
                                      capture_output=True, text=True, timeout=30).stdout)
        s = j['streams'][0]; f = j['format']
        return dict(codec=s.get('codec_name'), hz=int(s.get('sample_rate', 0)), kenh=s.get('channels'),
                    giay=float(f.get('duration', 0)), kbps=int(f.get('bit_rate', 0)) // 1000)
    except Exception as e:  # noqa
        return None

out, thieu = [], []
tk_am = {}
for r in rows:
    ma, ten, thu_muc, loi_doc, bai = r[H['Mã']], r[H['Tên tệp']], r[H['Thư mục']], r[H['Lời đọc (đọc đúng nguyên văn)']], r[H['Mã bài dùng (V6)']]
    trang = r[H['Trạng thái duyệt']]
    p = os.path.join(ROOT, thu_muc, ten)
    ky = ghi = ''
    if trang.startswith('KHÔNG THU RIÊNG'):
        tt = 'Không thu riêng (dùng chung tệp khác)'
    elif os.path.exists(p):
        k = kt_am(p)
        if not k or k['codec'] != 'mp3':
            tt, ghi = 'Có lỗi cần khắc phục', 'Không đọc được hoặc không phải MP3'
        else:
            ky = '%s, %d Hz, %s kênh, %.1f giây, %d kbps' % (k['codec'].upper(), k['hz'], k['kenh'], k['giay'], k['kbps'])
            so_tieng = len(loi_doc.split())
            if k['giay'] < 0.4 or k['giay'] > so_tieng * 1.2 + 3:
                tt, ghi = 'Có lỗi cần khắc phục', 'Thời lượng không khớp độ dài lời đọc, cần nghe lại'
            else:
                tt, ghi = 'Đã tích hợp', 'Đã gắn vào nút nghe; GV nghe duyệt nội dung trước khi dùng chính thức (máy chưa tự nghe được lời).'
                if trang.startswith('Chờ GV duyệt'):
                    tt, ghi = 'Chờ giáo viên duyệt', 'Đã gắn tệp vào nút nghe; lời đọc mới (V6) chờ GV nghe và duyệt trước khi dùng chính thức.'
    else:
        tt = 'Chưa có học liệu'
    tk_am[tt] = tk_am.get(tt, 0) + 1
    bs = [b for b in bai.split(', ') if b]
    uu = 'P1 – Bài 1–3' if any(b in ('TV-K1-HV-B01', 'TV-K1-HV-B02', 'TV-K1-HV-B03') for b in bs) else ('P2 – Bài 4–10' if bs else 'P3 – ngoài 10 bài (tên bài, bài minh họa)')
    out.append(r + [tt, uu, ky, ghi])
    if tt == 'Chưa có học liệu':
        thieu.append(r + [uu])
head2 = head + ['Trạng thái V7.1', 'Ưu tiên', 'Kiểm tra kỹ thuật V7.1', 'Ghi chú V7.1']
ghi_csv(os.path.join(OUT, 'DANH-MUC-AM-THANH-V7.csv'), head2, out)
thieu.sort(key=lambda r: (r[-1], int(r[0])))
for n, r in enumerate(thieu, 1):
    r[0] = n
ghi_csv(os.path.join(OUT, 'AM-THANH-CON-THIEU-V7.csv'), head + ['Ưu tiên'], thieu)

dung = [r for r in out if r[H['Mã bài dùng (V6)']]]
print('Ảnh:', tk_anh)
print('Âm thanh (600 dòng):', tk_am)
print('Âm thanh 10 bài dùng:', len(dung), {k: sum(r[-4] == k for r in dung) for k in set(r[-4] for r in dung)})
print('Âm thanh Bài 1–3 còn thiếu:', sum(r[-1] == 'P1 – Bài 1–3' for r in thieu))
