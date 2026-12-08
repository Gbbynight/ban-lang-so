# -*- coding: utf-8 -*-
"""Tạo bộ hồ sơ duyệt V6 từ cong-cu/hoc_lieu_v6.py:
   MA-TRAN-10-BAI.md / .docx, DANH-MUC-AM-THANH-V6.csv, DANH-MUC-HINH-ANH-V6.csv, du-lieu/v6/*.json
Chạy:  python3 -I cong-cu/tao_v6_duyet.py <thư mục xuất>
"""
import csv, json, os, sys, unicodedata, io, re
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
import hoc_lieu_v6 as H

OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'du-lieu', 'v6')
os.makedirs(OUT, exist_ok=True)
NGAY = '06/12/2026'

# ------------------------------------------------------------------ tiện ích chữ Việt
TONE = {'\u0300': 'huyền', '\u0301': 'sắc', '\u0309': 'hỏi', '\u0303': 'ngã', '\u0323': 'nặng'}
TELEX_TONE = {'huyền': 'f', 'sắc': 's', 'hỏi': 'r', 'ngã': 'x', 'nặng': 'j', '': ''}
TELEX_CH = {'ă': 'aw', 'â': 'aa', 'ê': 'ee', 'ô': 'oo', 'ơ': 'ow', 'ư': 'uw', 'đ': 'dd'}


def tach_thanh(sy):
    """'cỗ' -> ('cô', 'ngã')"""
    d = unicodedata.normalize('NFD', sy)
    t = ''
    for k, v in TONE.items():
        if k in d:
            t = v
            d = d.replace(k, '')
    return unicodedata.normalize('NFC', d), t


def slug(text):
    out = []
    for sy in re.findall(r'[^\s.,!?;:"“”()–-]+', text.lower()):
        base, t = tach_thanh(sy)
        out.append(''.join(TELEX_CH.get(c, c) for c in base) + TELEX_TONE[t])
    return '-'.join(out)


DAU_AM = ['ngh', 'ng', 'nh', 'gh', 'gi', 'kh', 'b', 'c', 'd', 'đ', 'h', 'g', 'k', 'l', 'm', 'n']


def phan_tich(sy):
    base, t = tach_thanh(sy.lower())
    for d in DAU_AM:
        if base.startswith(d) and len(base) > len(d):
            return d, base[len(d):], t
    return '', base, t


def tap_da_hoc(so):
    dau, van, thanh = set(), set(), {''}
    for n in range(2, so + 1):
        h = H.HOC_THEO_BAI.get(n)
        if h:
            dau |= h['dau']; van |= h['vần']; thanh |= h['thanh']
    return dau, van, thanh


def kiem_tra_chu(text, so):
    """Trả về danh sách lỗi: chữ/vần/thanh chưa học hoặc sai luật chính tả c-k, g-gh, ng-ngh."""
    loi = []
    dau, van, thanh = tap_da_hoc(so)
    for sy in re.findall(r'[^\s.,!?;:"“”()–\-_]+', text):
        if sy.isdigit():
            continue
        if sy.lower() in DAU_AM or sy.lower() in ('a', 'o', 'ô', 'ơ', 'e', 'ê', 'i'):   # chữ/âm đứng riêng
            if sy.lower() not in dau and sy.lower() not in van:
                loi.append('%s: chữ chưa học' % sy)
            continue
        d, v, t = phan_tich(sy)
        if d and d not in dau:
            loi.append('%s: âm đầu "%s" chưa học' % (sy, d))
        if v not in van:
            loi.append('%s: vần "%s" chưa học' % (sy, v))
        if t not in thanh:
            loi.append('%s: thanh %s chưa học' % (sy, t))
        if v[:1] in ('e', 'ê', 'i') and d in ('c', 'g', 'ng'):
            loi.append('%s: sai chính tả (%s trước %s)' % (sy, d, v))
        if v[:1] not in ('e', 'ê', 'i') and d in ('k', 'gh', 'ngh'):
            loi.append('%s: sai chính tả (%s trước %s)' % (sy, d, v))
    return loi


# ------------------------------------------------------------------ danh mục cũ V4, V5
def doc_csv(p):
    with open(p, encoding='utf-8-sig') as f:
        return list(csv.reader(f, delimiter=';'))

V4 = doc_csv(os.path.join(ROOT, 'tai-lieu', 'DANH-MUC-AM-THANH.csv'))
V5 = doc_csv(os.path.join(ROOT, 'tai-lieu', 'LOI-DOC-V5-GOOGLE-AI-STUDIO.csv'))
HEAD_CU = V4[0]
assert HEAD_CU == V5[0], 'Tiêu đề cột V4 và V5 khác nhau'
assert len(V4) - 1 == 42 and len(V5) - 1 == 366, (len(V4), len(V5))

# ------------------------------------------------------------------ sổ âm thanh
AI = 'A – Lời dẫn, phản hồi'
GVA = 'B – Âm, tiếng, từ, câu, đánh vần'
PT_AI = 'Google AI Studio (giọng nữ miền Bắc, đọc chậm, rõ); GV nghe duyệt từng tệp'
PT_GV = 'GV ghi âm thật (ưu tiên). Nếu dùng AI: GV phải nghe kiểm tra đúng âm, dấu thanh từng tệp'
FOLDER = {'am': 'assets/audio/am/', 'dau': 'assets/audio/dau/', 'ghep': 'assets/audio/ghep/', 'tieng': 'assets/audio/tieng/',
          'cau': 'assets/audio/cau/', 'chu': 'assets/audio/chu/', 'hd': 'assets/audio/huong-dan/', 'chung': 'assets/audio/chung/',
          'bai': 'assets/audio/bai/'}
AUD = {}          # id -> dict
TEXT_B = {}       # lời đọc nhóm B đã xác nhận -> id (để dùng chung, không trùng)


def nap_cu():
    for r in V4[1:]:
        AUD[r[2]] = dict(id=r[2], nhom_cu=r[1], text=r[5], folder=r[4], dung_cu=r[6], nguon='V4', dung=[], bai=set(),
                         loai=AI if r[1].startswith('Lời') or r[2].startswith('hd-') else GVA, ghi_chu='', trang_thai='')
    for r in V5[1:]:
        assert r[2] not in AUD, 'Trùng mã V4/V5: ' + r[2]
        loai = AI if (r[1].startswith('Lời giao diện') or r[1].startswith('Tên bài')) else GVA
        AUD[r[2]] = dict(id=r[2], nhom_cu=r[1], text=r[5], folder=r[4], dung_cu=r[6], nguon='V5', dung=[], bai=set(),
                         loai=loai, ghi_chu=r[9], trang_thai='')
nap_cu()

KHONG_GOP = set()   # 06/12/2026: GV đã thống nhất cách đọc k, kh, l, gi


def dang_ky_text_b():
    for i, a in AUD.items():
        if a['loai'] == GVA and i not in KHONG_GOP and a['text'] not in TEXT_B:
            TEXT_B[a['text']] = i
dang_ky_text_b()


def au(aid, text, loai, folder, ma, dung, ghi_chu=''):
    if aid in AUD:
        a = AUD[aid]
        assert a['text'] == text, 'Mã %s đã có với lời đọc khác: %r / %r' % (aid, a['text'], text)
    else:
        a = AUD[aid] = dict(id=aid, nhom_cu='', text=text, folder=FOLDER[folder], dung_cu='', nguon='V6', dung=[], bai=set(),
                            loai=loai, ghi_chu=ghi_chu, trang_thai='')
        if loai == GVA and aid not in KHONG_GOP and not aid.startswith(('so-', 'net-')):
            TEXT_B.setdefault(text, aid)
    if ma:
        a['bai'].add(ma)
    if dung and dung not in a['dung']:
        a['dung'].append(dung)
    if ghi_chu and ghi_chu not in a['ghi_chu']:
        a['ghi_chu'] = (a['ghi_chu'] + '; ' if a['ghi_chu'] else '') + ghi_chu
    return aid


def tu_am(text, ma, dung, tien_to=None):
    """Âm thanh cho 1 tiếng/từ (nhóm B). Dùng lại tệp có lời đọc giống hệt."""
    if text in TEXT_B:
        return au(TEXT_B[text], text, GVA, 'tieng', ma, dung)
    pre = tien_to or ('tg-' if len(text.split()) == 1 else 'tu-')
    return au(pre + slug(text), text, GVA, 'tieng', ma, dung)


def tu_cung_co(L):
    """Từ gợi ý củng cố của GV mà học viên đã đọc được (chỉ chữ đã học)."""
    txt = L.get('cung_co', '').split('(')[0]
    out = []
    for w in re.split(r'[,;]', txt):
        w = w.strip()
        if w and not kiem_tra_chu(w, L['so']) and w not in out:
            out.append(w)
    return out


def cau_am(text, aid, ma, dung):
    if text in TEXT_B:
        return au(TEXT_B[text], text, GVA, 'cau', ma, dung)
    return au(aid, text, GVA, 'cau', ma, dung)


HD_MOI = {
    'hd-nghe-noi': 'Nhìn tranh và nghe câu hỏi. Hãy nói to câu trả lời. Ứng dụng không chấm giọng nói.',
    'hd-danh-van': 'Nghe cô đánh vần, rồi đánh vần và đọc trơn theo cô.',
    'hd-tao-tieng': 'Ghép âm đầu, vần và thanh để tạo tiếng. Chọn tiếng đúng, rồi nghe lại.',
    'hd-doc-tu': 'Bấm vào từng hình để nghe, rồi đọc to theo cô.',
    'hd-viet': 'Tập viết theo mẫu. Dùng ngón tay tô theo chữ mờ. Ứng dụng không chấm chữ viết, bạn tự so với chữ mẫu.',
    'hd-doc-cau': 'Nghe cô đọc câu. Chữ nào chưa đọc được thì đánh vần, rồi đọc trơn cả câu.',
    'hd-van-dung': 'Hãy nói tên đồ vật, con vật quanh nhà bạn có tiếng chứa âm vừa học.',
    'hd-cau-tao-tieng': 'Ghép âm đầu, vần và thanh. Tiếng nào đúng?',
    'hd-ghep-cau-tranh': 'Đọc câu, rồi chọn tranh đúng với câu.',
    'hd-cau-dau': 'Nghe, rồi chọn dấu thanh đúng.',
    'hd-cau-so': 'Nghe tên số, rồi chọn chữ số đúng.',
    'hd-cau-net': 'Nghe tên nét, rồi chọn nét đúng.',
    'hd-b01-bang-chu': 'Đây là bảng chữ cái tiếng Việt. Bạn hãy đếm xem có bao nhiêu chữ cái.',
    'hd-b01-29': 'Bảng chữ cái tiếng Việt có 29 chữ cái.',
    'hd-b01-net': 'Đây là các nét chữ. Bấm vào từng nét để nghe tên nét.',
    'hd-b01-dau': 'Nhìn tranh, nghe tên đồ vật, con vật. Rồi chọn dấu thanh đúng.',
    'hd-b01-ten': 'Tên của bạn có dấu gì? Hãy bấm vào cột đúng. Ứng dụng không lưu tên của bạn.',
    'hd-to-net': 'Dùng ngón tay tô theo nét mờ. Tô xong, bấm Bước tiếp.',
    'hd-so': 'Bấm vào từng chữ số để nghe tên số, rồi nói theo.',
    'hd-to-so': 'Dùng ngón tay tô theo chữ số mờ.',
    'hd-b02-noi-tieng': 'Bấm vào từng tranh để nghe tên. Tiếng nào có âm a? Tiếng nào có âm b?',
    'hd-b07-mo-dau': 'Hôm nay chúng ta ôn tập các âm đã học. Bấm vào từng chữ để nghe lại.',
    'hd-b07-the-tu': 'Bấm vào tranh để nghe, rồi chọn thẻ từ đặt dưới tranh cho đúng.',
    'hd-b07-viet-hoa': 'Trong câu, tên người được viết hoa.',
}
HOI = {
    'hoi-b02': 'Nhìn tranh. Tranh vẽ cảnh gì? Trong ao có những con gì? Trên bờ, bà đang làm gì?',
    'hoi-b03': 'Nhìn tranh. Tranh vẽ cảnh gì? Bạn thấy những ai, họ đang làm gì?',
    'hoi-b04': 'Nhìn tranh. Tranh vẽ cảnh gì? Bạn thấy những cây gì, con gì?',
    'hoi-b05': 'Nhìn tranh. Tranh vẽ cảnh gì? Mẹ đang làm gì?',
    'hoi-b06': 'Nhìn tranh. Tranh vẽ cảnh gì? Bên bờ hồ có những gì?',
    'hoi-b08': 'Nhìn tranh. Tranh vẽ cây gì? Mọi người đang làm gì?',
    'hoi-b09': 'Nhìn tranh. Trong vườn có những cây gì, quả gì?',
    'hoi-b10': 'Nhìn tranh. Tranh vẽ cảnh gì? Trên đê có những con gì? Bên đê trồng cây gì?',
}
HD_CAU = {'nghe-chon': 'hd-cau-nghe', 'hinh-chon': 'hd-cau-hinh', 'tao-tieng': 'hd-cau-tao-tieng', 'cau-tranh': 'hd-ghep-cau-tranh',
          'chu-thieu': 'hd-cau-thieu', 'chon-dau': 'hd-cau-dau', 'nghe-so': 'hd-cau-so', 'nghe-net': 'hd-cau-net'}

# ------------------------------------------------------------------ sổ hình ảnh
ANH_CO = {  # ảnh V4 đã có tệp
    'banner-lang-son', 'co-giao-ban-lang', 'chang-01', 'chang-02', 'chang-03', 'chang-04', 'chang-05', 'chang-06'}
ANH_V4_CHUA_TEP = {'cai-ca': 'Đã có tên trong danh mục V4 (MẪU-B), chưa có tệp', 'qua-na': 'Đã có tên trong danh mục V4 (MẪU-A), chưa có tệp',
                   'mon-tnxh': 'Đã có tên trong danh mục V5, chưa có tệp'}
# ảnh đã có tên trong danh mục V4/V5 giữ nguyên đường dẫn cũ (assets/images/), ảnh mới V6 ở assets/images/hoc-lieu/
THU_MUC_ANH = lambda iid: 'assets/images/' if iid in ANH_V4_CHUA_TEP else 'assets/images/hoc-lieu/'
TU = ('1:1', '600×600 px, WebP, ≤ 80 KB')
CANH = ('4:3', '1200×900 px, WebP, ≤ 180 KB')
CAU = ('4:3', '800×600 px, WebP, ≤ 120 KB')
MO_TA = {
 # Bài 1
 'cai-ca': (TU, 'Cái ca (cốc có quai) bằng nhôm hoặc men, đặt trên bàn gỗ.'),
 'qua-ca-tim': (TU, 'Một quả cà tím còn cuống xanh, nền sáng.'),
 'con-ca': (TU, 'Một con cá chép hoặc cá trôi nhìn ngang, nền sáng đơn giản.'),
 'con-ho': (TU, 'Con hổ đang bước đi, nhìn ngang, nền rừng đơn giản (không dữ tợn).'),
 'con-ngong': (TU, 'Một con ngỗng trắng đứng trên bãi cỏ.'),
 'con-ngua': (TU, 'Con ngựa nâu đứng trên đồng cỏ vùng núi.'),
 # Bài 2
 'tranh-b02-nghe-noi': (CANH, 'Ao cá ở bản vùng núi: mặt ao có đàn cá, vài con ba ba; trên bờ, một bà cụ đang tưới luống cà tím. Đồi núi xa phía sau.'),
 'con-ba-ba': (TU, 'Con ba ba (rùa mai mềm) nhìn từ trên xuống, nền sáng.'),
 'con-ga': (TU, 'Con gà trống đứng trên sân đất.'),
 'cay-da': (TU, 'Cây đa cổ thụ đầu bản. CHỈ TẠO SAU KHI GV XÁC NHẬN tranh HV tr.10 là "cây đa".'),
 'la-cay': (TU, 'Một chiếc lá xanh, nền trắng.'),
 'con-co': (TU, 'Con cò trắng đứng trên ruộng nước.'),
 'con-bo': (TU, 'Bò mẹ và bê con đứng trên bãi cỏ.'),
 'qua-bi-do': (TU, 'Một quả bí đỏ (bí ngô) chín vàng cam, có cuống.'),
 # Bài 3
 'tranh-b03-nghe-noi': (CANH, 'Sân lớp học xóa mù chữ ở bản: cột cờ treo lá cờ đỏ sao vàng, cô giáo và các học viên người lớn; một nhóm đang tập võ. Lá cờ phải đúng hình mẫu (nền đỏ, sao vàng năm cánh).'),
 'bo-co': (TU, 'Một bó cỏ tươi buộc dây, đặt trên lối đi.'),
 'ca-co': (TU, 'Con cá cờ (cá săn sắt) nhiều màu, vây dài, trong bể nhỏ.'),
 'mam-co': (TU, 'Mâm cỗ gia đình ngày lễ: xôi, gà luộc, bánh chưng, bát canh.'),
 'cau-b03-co-ca': (CAU, 'Con cò trắng ngậm con cá trên ruộng nước.'),
 'cau-b03-bo-co': (CAU, 'Con bò đang ăn cỏ trên sườn đồi.'),
 'cau-b03-co-ba': (CAU, 'Một phụ nữ trẻ (cô Ba) cầm quả bơ xanh, đứng trong vườn.'),
 # Bài 4
 'tranh-b04-nghe-noi': (CANH, 'Bến sông ở bản: cây đa lớn, con đò đậu bến, con dê trên bờ, cây cọ, mấy thanh niên đá bóng trên bãi.'),
 'cay-co': (TU, 'Cây cọ có tán lá xòe hình quạt.'),
 'do-be': (TU, 'Người mẹ đang dỗ em bé đang khóc.'),
 'do-do': (TU, 'Một nắm hạt đỗ đỏ đựng trong bát.'),
 'cau-b04-do-do': (CAU, 'Người bố đang dỡ thùng đồ từ thùng xe tải nhỏ xuống.'),
 'cau-b04-bo-do': (CAU, 'Một phụ nữ (cô Ba) mặc bộ quần áo màu đỏ.'),
 # Bài 5
 'tranh-b05-nghe-noi': (CANH, 'Trước ngôi nhà ở bản (nhà sàn hoặc nhà đất), người mẹ bế em bé đi chơi.'),
 'be-be': (TU, 'Người mẹ bế em bé, nhìn gần.'),
 'bo-de': (TU, 'Bờ đê cỏ xanh bên sông, có lối đi nhỏ.'),
 'di-do': (TU, 'Mấy người ngồi trên con đò qua sông.'),
 'cau-b05-be-ca': (CAU, 'Người bố ngồi bên bể cá cảnh trong nhà. (Dùng lại cho Bài 7: "Bố có bể cá.")'),
 'cau-b05-bi-do': (CAU, 'Bà cụ ôm quả bí đỏ lớn trước hiên nhà.'),
 'cau-b05-bi': (CAU, 'Em bé chơi bi (viên bi thủy tinh) trên sân.'),
 # Bài 6
 'tranh-b06-nghe-noi': (CANH, 'Bờ hồ ở thị trấn/thành phố vùng núi, có ghế gỗ ven hồ; người bố bế con đi dạo. Không vẽ biển tên, không vẽ danh thắng có chữ. (Dùng chung cho đoạn đọc "Bố bế bé đi bộ ở bờ hồ. Bờ hồ có ghế gỗ.")'),
 'con-ghe': (TU, 'Con ghẹ (cua biển vỏ có hoa văn) nhìn từ trên xuống.'),
 # Bài 7
 'ghe-go': (TU, 'Một chiếc ghế gỗ có tựa lưng.'),
 'be-ca': (TU, 'Bể cá cảnh nhỏ có vài con cá vàng.'),
 'do-da': (TU, 'Túi xách và ví bằng da màu nâu.'),
 'da-bo': (TU, 'Tấm da bò thuộc (màu nâu) trải trên sàn. GV xem nghĩa "da bò" trong sách trước khi tạo.'),
 'nha-ga': (TU, 'Nhà ga xe lửa vùng biên (gợi ý cảnh ga Đồng Đăng), đường ray phía trước. Không có biển tên chữ.'),
 'di-ghe': (TU, 'Một người chèo chiếc ghe nhỏ trên sông.'),
 'cau-b07-ba-be-be': (CAU, 'Bà cụ bế cháu nhỏ.'),
 'cau-b07-ghe-go': (CAU, 'Người bố đứng cạnh chiếc ghế gỗ.'),
 'cau-b07-doc-bai': (CAU, 'Bà bế bé gái (bé Hà); bé cầm túi nước có con cá cờ.'),
 # Bài 8
 'tranh-b08-nghe-noi': (CANH, 'Cây khế sai quả trong vườn nhà; mọi người đang hái khế bỏ vào rổ.'),
 'ke-go': (TU, 'Kệ gỗ nhiều ngăn đựng đồ trong nhà.'),
 'kho-ca': (TU, 'Nồi cá kho trên bếp.'),
 'la-he': (TU, 'Một bó lá hẹ xanh.'),
 'cau-b08-ho-ca': (CAU, 'Người bố và con trai ngồi bên hồ cá ngoài vườn.'),
 'cau-b08-be-ca': (CAU, 'Cô gái trẻ (Hà) ngồi ngắm bể cá cảnh.'),
 'cau-b08-la-he': (CAU, 'Bà cụ cầm bó lá hẹ trong vườn.'),
 # Bài 9
 'tranh-b09-nghe-noi': (CANH, 'Vườn nhà vùng núi: cây na sai quả, giàn nho, cây me; mẹ và con đang hái quả.'),
 'la-me': (TU, 'Một đĩa lá me non xanh.'),
 'ca-no': (TU, 'Chiếc ca nô chạy trên sông.'),
 'nha-go': (TU, 'Ngôi nhà gỗ (nhà sàn gỗ vùng núi).'),
 'cau-b09-ca-me': (CAU, 'Hồ cá của gia đình, có cá mè bơi.'),
 'cau-b09-ca-no': (CAU, 'Cả nhà (bố, mẹ, con) ngồi trên ca nô.'),
 # Bài 10
 'tranh-b10-nghe-noi': (CANH, 'Đê làng lộng gió: bò, bê, trâu, nghé gặm cỏ; bãi ngô bên đê, cây ngô nghiêng trong gió.'),
 'cu-nghe': (TU, 'Mấy củ nghệ vàng, một củ cắt đôi.'),
 'gio-ca': (TU, 'Giỏ tre đựng cá.'),
 'con-nghe': (TU, 'Con nghé (trâu con) đứng trên bãi cỏ.'),
 'cau-b10-gia-gio': (CAU, 'Một phụ nữ (cô Nghị) đang giã giò bằng cối và chày.'),
 'cau-b10-nga': (CAU, 'Bé gái (Nga) bị ngã xe đạp, ngồi ôm đầu gối.'),
}
DUNG_CHUNG = {'cau-b07-be-ca': 'cau-b05-be-ca', 'cau-b06-bo-ho': 'tranh-b06-nghe-noi', 'qua-bi-ngo': 'qua-bi-do', 'qua-bi': 'qua-bi-do'}
ANH = {}   # id -> dict


def anh(iid, ma, vi_tri):
    iid = DUNG_CHUNG.get(iid, iid)
    assert iid in MO_TA or iid in ANH_CO, 'Thiếu mô tả ảnh: ' + iid
    a = ANH.setdefault(iid, dict(id=iid, bai=[], vi_tri=[]))
    if ma not in a['bai']:
        a['bai'].append(ma)
    vi_tri = ma[-3:] + ': ' + vi_tri
    if vi_tri not in a['vi_tri']:
        a['vi_tri'].append(vi_tri)
    return iid


# ------------------------------------------------------------------ dựng từng bài
LOI_KT = []        # lỗi kiểm tra chữ trong nội dung ĐỀ XUẤT (phải = 0)
SACH_KT = []       # chữ chưa học trong nội dung SÁCH (báo cáo)
KET = []           # dữ liệu bài đã dựng


def dung_bai(L):
    ma, so = L['ma'], L['so']
    sb = ma.split('-')[-1].lower()  # b02
    hd = []
    am_ma = lambda c: H.AM[c][2]

    def kt_sach(text, cho):
        if so >= 2:
            for e in kiem_tra_chu(text, so):
                SACH_KT.append((ma, cho, text, e))

    def kt_de_xuat(text, cho):
        if so >= 2:
            for e in kiem_tra_chu(text, so):
                LOI_KT.append((ma, cho, text, e))

    if L['loai'] == 'am-moi':
        # 1. Nghe – nói
        nn = L['nghe_noi']
        au(nn['hoi'], HOI[nn['hoi']], AI, 'hd', ma, 'Bước Nghe – nói: câu hỏi về tranh')
        au('hd-nghe-noi', HD_MOI['hd-nghe-noi'], AI, 'hd', ma, 'Bước Nghe – nói')
        goi_y = [tu_am(t[0], ma, 'Nghe – nói: gợi ý tiếng mới') for t in L['tieng_mau']]
        hd.append(dict(ten='1. Nghe – nói', phut=1, nguon='GV: mục 1 Nói và nghe',
                       mo_ta='Xem tranh, nghe câu hỏi, nói to câu trả lời (không chấm giọng nói). Bấm "Nghe gợi ý" để nghe các tiếng mới: ' + ', '.join(t[0] for t in L['tieng_mau']) + '. Gợi ý của GV: ' + nn['goi_y_gv'],
                       am=['hd-nghe-noi', nn['hoi']] + goi_y, hinh=[anh(nn['tranh'], ma, 'Bước 1 Nghe – nói (tranh lớn)')]))
        # 2. Làm quen chữ, âm, dấu mới
        ids = ['hd-lam-quen']; AUD['hd-lam-quen']['bai'].add(ma)
        for c in L['chu_moi']:
            ch, doc, aid, ng, ok = H.AM[c]
            au(aid, doc, GVA, 'am', ma, 'Bước Làm quen chữ: âm %s' % c, '' if ok else 'CHỜ GV XÁC NHẬN cách đọc')
            if aid not in ids:
                ids.append(aid)
        for t in L['thanh_moi']:
            k, ten, aid = H.DAU[t]
            ids.append(au(aid, ten, GVA, 'dau', ma, 'Bước Làm quen chữ: %s' % ten))
        hd.append(dict(ten='2. Làm quen chữ và âm mới', phut=1, nguon='GV: bài tập a (quan sát chữ in thường, in hoa)',
                       mo_ta='Chữ mới in thường và in hoa: %s. Bấm chữ để nghe âm.%s' % (
                           L['chu_in'], (' Dấu thanh mới: ' + ', '.join(L['thanh_moi']) + '.') if L['thanh_moi'] else ''),
                       am=ids, hinh=[]))
        # 3. Đánh vần tiếng mẫu (bài tập a)
        ids = [au('hd-danh-van', HD_MOI['hd-danh-van'], AI, 'hd', ma, 'Bước Đánh vần')]
        for (tg, d, v, t, dv, ng) in L['tieng_mau']:
            kt_sach(tg, 'tiếng mẫu')
            aid = au('dv-' + slug(tg), dv, GVA, 'ghep', ma, 'Bước Đánh vần: tiếng %s' % tg,
                     'Nguyên văn ' + ng + ('' if all(H.AM[x][4] for x in [d] if x in H.AM) else '. CHỜ GV XÁC NHẬN cách phát âm chữ ở đầu (%s)' % d))
            ids += [aid, tu_am(tg, ma, 'Bước Đánh vần: đọc trơn %s' % tg)]
        hd.append(dict(ten='3. Đánh vần, đọc trơn tiếng mẫu (bài tập a)', phut=2, nguon='GV: bài tập a',
                       mo_ta='Mỗi tiếng hiện 3 ô: âm đầu | vần | thanh, rồi ghép thành tiếng. Nghe đánh vần, đánh vần và đọc trơn theo.',
                       am=ids, hinh=[]))
        # 4. Tạo tiếng (bài tập b)
        ids = [au('hd-tao-tieng', HD_MOI['hd-tao-tieng'], AI, 'hd', ma, 'Bước Tạo tiếng')]
        for (d, v, t, tg) in L['bang_b']:
            kt_sach(tg, 'bảng b')
            x = tu_am(tg, ma, 'Bước Tạo tiếng: %s' % tg)
            if x not in ids:
                ids.append(x)
        hd.append(dict(ten='4. Tạo tiếng mới (bài tập b)', phut=2, nguon='GV: bài tập b',
                       mo_ta='Bảng âm đầu – vần – thanh như sách; với mỗi dòng, học viên chọn tiếng đúng trong 3 tiếng, rồi nghe lại. Cuối bước hiện dòng chữ in hoa: ' + L['chu_in'] + '.',
                       am=ids, hinh=[]))
        # 5. Đọc từ ngữ (bài tập c)
        ids = [au('hd-doc-tu', HD_MOI['hd-doc-tu'], AI, 'hd', ma, 'Bước Đọc từ ngữ')]
        hinh = []
        for (tu, img) in L['tu_c']:
            kt_sach(tu, 'từ ngữ c')
            ids.append(tu_am(tu, ma, 'Bước Đọc từ ngữ: %s' % tu))
            hinh.append(anh(img, ma, 'Bước 5 Đọc từ ngữ: "%s"' % tu))
        hd.append(dict(ten='5. Đọc từ ngữ (bài tập c)', phut=1, nguon='GV: bài tập c',
                       mo_ta='3 tranh có từ ngữ bên dưới: ' + ', '.join(t for t, _ in L['tu_c']) + '. Bấm tranh để nghe, đọc to theo.' + ((' ' + L['tu_c_ghi_chu']) if L.get('tu_c_ghi_chu') else ''),
                       am=ids, hinh=hinh))
        # 6. Viết
        for w in L['viet']:
            kt_sach(w, 'viết')
        hd.append(dict(ten='6. Tập viết', phut=3, nguon='GV: Tiết 2 mục Viết; HV mục Viết',
                       mo_ta='Tô theo mẫu trên khung ô li: ' + ', '.join(L['viet']) + '. Không chấm tự động; học viên tự so với mẫu và tự đánh giá. Nguồn danh sách: ' + L['viet_nguon'],
                       am=[au('hd-viet', HD_MOI['hd-viet'], AI, 'hd', ma, 'Bước Tập viết')], hinh=[]))
        # 7. Đọc câu / Đọc
        if L.get('doc_rieng'):
            dr = L['doc_rieng']
            ids = [au('hd-b02-noi-tieng', HD_MOI['hd-b02-noi-tieng'], AI, 'hd', ma, 'Bước Đọc (nói tiếng chứa a, b)')]
            hinh = []
            for (ten, img, _) in dr['hinh']:
                t = ten.replace(' (?)', '')
                ids.append(tu_am(t, ma, 'Bước Đọc: tên tranh "%s" (chỉ nghe)' % t))
                hinh.append(anh(img, ma, 'Bước 7 Đọc: tranh "%s"' % t))
            hd.append(dict(ten='7. Đọc: nói tiếng chứa a, tiếng chứa b', phut=2, nguon='HV tr.10 mục Đọc',
                           mo_ta='6 tranh (không hiện chữ). Bấm tranh để nghe tên, học viên nói tiếng đó có âm a hay âm b. ' + dr['ghi_chu'],
                           am=ids, hinh=hinh))
        else:
            ids = [au('hd-doc-cau', HD_MOI['hd-doc-cau'], AI, 'hd', ma, 'Bước Đọc câu')]
            hinh = []
            for i, (c, img) in enumerate(L['cau'], 1):
                kt_sach(c, 'câu')
                ids.append(cau_am(c, 'cau-%s-%d' % (sb, i), ma, 'Bước Đọc câu'))
                hinh.append(anh(img, ma, 'Bước 7 Đọc câu: "%s"' % c))
            hd.append(dict(ten='7. Đọc câu', phut=2, nguon='GV: Tiết 2 mục Đọc; HV mục Đọc',
                           mo_ta='Câu kèm tranh: ' + ' / '.join(c for c, _ in L['cau']) + ' Bấm loa để nghe cả câu; chữ nào chưa đọc trơn được thì đánh vần.',
                           am=ids, hinh=hinh))
        # 8. Vận dụng
        ids = [au('hd-van-dung', HD_MOI['hd-van-dung'], AI, 'hd', ma, 'Bước Vận dụng')]
        for (vd, ly_do) in L['vi_du_moi']:
            kt_de_xuat(vd, 'ví dụ mới')      # kiểm tra nhưng KHÔNG tích hợp (không có trong sách)
        for t in tu_cung_co(L):
            ids.append(tu_am(t, ma, 'Bước Vận dụng: từ gợi ý của GV'))
        hd.append(dict(ten='8. Vận dụng', phut=1, nguon='GV: Củng cố, dặn dò + ví dụ mới',
                       mo_ta='Nói tên đồ vật, con vật quanh nhà có tiếng chứa âm vừa học (nói miệng). Gợi ý của GV: ' + L['cung_co'] + '. ' +
                       (('Hiện chữ và cho nghe các từ đã học được: ' + ', '.join(tu_cung_co(L)) + '; các từ còn lại chỉ nói miệng.') if tu_cung_co(L) else 'Các từ gợi ý có chữ chưa học nên chỉ nói miệng, không hiện chữ.'),
                       am=ids, hinh=[]))
        hd.append(dict(ten='9. Tự kiểm tra', phut=2, nguon='Đề xuất', mo_ta='5 câu (xem bảng câu hỏi). Báo đúng/chưa đúng ngay; được làm lại.',
                       am=[au('hd-kiem-tra', AUD['hd-kiem-tra']['text'], AI, 'hd', ma, '')], hinh=[]))
        tieu_chi = ['Đi hết 9 bước (được bỏ qua và quay lại từng bước).',
                    'Đã nghe và đọc theo các tiếng mẫu; đã tô các chữ, từ trong mục Viết (tự đánh giá, không chấm tự động).',
                    'Làm phần tự kiểm tra; đúng từ 4/5 câu là đạt. Dưới 4/5: ứng dụng gợi ý học lại bước liên quan, không khóa bài.']
    else:
        hd = []
        for b in L['hoat_dong']:
            b = dict(b)
            ids = []
            for x in b['am']:
                if x in AUD and AUD[x]['nguon'] in ('V4', 'V5'):
                    AUD[x]['bai'].add(ma); ids.append(x)
                elif x in HD_MOI:
                    ids.append(au(x, HD_MOI[x], AI, 'hd', ma, 'Bài %d – %s' % (so, b['ten'])))
                elif x.startswith('net-'):
                    ids.append(au(x, dict(H.NET)[x], GVA, 'chu', ma, 'Bài 1 – các nét chữ'))
                elif x.startswith('so-'):
                    ids.append(au(x, dict(H.SO)[x], GVA, 'chu', ma, 'Bài 1 – chữ số'))
                elif x == 'dong-la':
                    ids.append(au(x, 'la, là, lá, lả, lã, lạ', GVA, 'tieng', ma, 'Bài 1 – bảng dấu thanh', 'Đọc chậm, ngắt rõ từng tiếng (GV tr.21)'))
                elif x == 'dong-be':
                    ids.append(au(x, 'be, bè, bé, bẻ, bẽ, bẹ', GVA, 'tieng', ma, 'Bài 1 – bảng dấu thanh', 'Đọc chậm, ngắt rõ từng tiếng (GV tr.21)'))
                elif x.startswith('dau-'):
                    ten = [v[1] for v in H.DAU.values() if v[2] == x][0]
                    ids.append(au(x, ten, GVA, 'dau', ma, 'Bài 1 – tên dấu thanh'))
                elif x.startswith(('tg-', 'tieng-', 'tu-')):
                    t = {'tieng-ca': 'ca', 'tg-caf': 'cà', 'tg-cas': 'cá', 'tg-hoor': 'hổ', 'tg-ngoongx': 'ngỗng', 'tg-nguwaj': 'ngựa'}[x]
                    ids.append(tu_am(t, ma, 'Bài 1 – tên vật, con vật (chỉ nghe)'))
                else:
                    raise SystemExit('Không rõ âm thanh: ' + x)
            if so == 7 and b['ten'].startswith('2.'):
                for (tu, img) in L['tu_doc']:
                    kt_sach(tu, 'đọc từ ngữ'); ids.append(tu_am(tu, ma, 'Bài 7 – Đọc từ ngữ: %s' % tu))
            if so == 7 and b['ten'].startswith('3.'):
                for i, (c, img) in enumerate(L['ghep_cau'], 1):
                    kt_sach(c, 'ghép câu'); ids.append(cau_am(c, 'cau-b07-%d' % i, ma, 'Bài 7 – Ghép câu với tranh'))
            if so == 7 and b['ten'].startswith('5.'):
                c = L['cau'][0][0]; kt_sach(c, 'đọc bài')
                ids.append(au('cau-b07-4', c, GVA, 'cau', ma, 'Bài 7 – Đọc bài'))
            if so == 7 and b['ten'].startswith('6.'):
                for (vd, _) in L['vi_du_moi']:
                    kt_de_xuat(vd, 'ví dụ mới')
                for t in tu_cung_co(L):
                    ids.append(tu_am(t, ma, 'Bài 7 – Vận dụng: từ gợi ý của GV'))
            if so == 7 and b['ten'].startswith('4.'):
                for w in L['viet']:
                    kt_sach(w, 'viết')
            b['am'] = ids
            b['hinh'] = [anh(i, ma, 'Bước %s' % b['ten']) for i in b['hinh']]
            hd.append(b)
        tieu_chi = L['tieu_chi']
    # câu tự kiểm tra
    cau_hoi = []
    for k, q in enumerate(L['tu_kiem_tra'], 1):
        q = dict(q)
        hdq = HD_CAU[q['kieu']]
        if hdq in HD_MOI:
            au(hdq, HD_MOI[hdq], AI, 'hd', ma, 'Tự kiểm tra – lời hỏi')
        else:
            AUD[hdq]['bai'].add(ma)
        q['am_hoi'] = hdq
        if q['am']:
            if q['am'] in AUD:
                AUD[q['am']]['bai'].add(ma)
            else:
                # âm của từ/tiếng cần nghe
                txt = {'tu-ddoof-da': 'đồ da', 'tu-beer-cas': 'bể cá'}.get(q['am'])
                assert txt, 'Thiếu âm thanh câu hỏi: ' + q['am']
                q['am'] = tu_am(txt, ma, 'Tự kiểm tra')
            if q['am'] not in AUD:
                raise SystemExit('Âm thanh câu hỏi chưa có: ' + q['am'])
        if q['hinh']:
            q['hinh'] = anh(q['hinh'], ma, 'Tự kiểm tra câu %d' % k)
        if q['kieu'] == 'cau-tranh':
            q['lua_chon'] = [anh(x, ma, 'Tự kiểm tra câu %d (lựa chọn)' % k) for x in q['lua_chon']]
            q['dap_an'] = DUNG_CHUNG.get(q['dap_an'], q['dap_an'])
        elif q['kieu'] not in ('chon-dau', 'nghe-so', 'nghe-net'):
            for t in q['lua_chon'] + [q['hoi'].split('"')[1] if '"' in q['hoi'] else '']:
                kt_de_xuat(t, 'tự kiểm tra câu %d' % k)
        assert q['dap_an'] in q['lua_chon'], (ma, k)
        cau_hoi.append(q)
    phut = sum(b['phut'] for b in hd)
    assert 5 <= phut <= 15, (ma, phut)
    KET.append(dict(L, hoat_dong=hd, tu_kiem_tra=cau_hoi, tieu_chi=tieu_chi, tong_phut=phut, trang_thai=H.TRANG_THAI))


for L in H.LESSONS:
    dung_bai(L)
for (aid, t) in HD_MOI.items():
    assert aid in AUD, 'Lời hướng dẫn không dùng: ' + aid

# Tên bài (V5) và feedback chung dùng trong 10 bài
for L in KET:
    AUD['bai-' + L['ma'].lower()]['bai'].add(L['ma'])
for x in ('dung-roi', 'chua-dung', 'gioi-lam', 'nghe-lai-nhe', 'xong-bai'):
    for L in KET:
        AUD[x]['bai'].add(L['ma'])

# ------------------------------------------------------------------ dữ liệu cho trình học (js/hoc-lieu-v6.js)
WEB = sys.argv[2] if len(sys.argv) > 2 else ROOT
KY_DAU = {'': '', 'huyền': '◌̀', 'sắc': '◌́', 'hỏi': '◌̉', 'ngã': '◌̃', 'nặng': '◌̣'}
TEN_DAU = {'': 'không dấu (thanh ngang)', 'huyền': 'dấu huyền', 'sắc': 'dấu sắc', 'hỏi': 'dấu hỏi', 'ngã': 'dấu ngã', 'nặng': 'dấu nặng'}
DAU_AUD = {'huyền': 'dau-huyen', 'sắc': 'dau-sac', 'hỏi': 'dau-hoi', 'ngã': 'dau-nga', 'nặng': 'dau-nang'}
IMGID = lambda i: DUNG_CHUNG.get(i, i)


def buoc_js(L):
    ma, so = L['ma'], L['so']
    sb = ma.split('-')[-1].lower()
    B = []
    hds = {b['ten'][:2]: b for b in L['hoat_dong']}
    if L['loai'] == 'am-moi':
        nn = L['nghe_noi']
        B.append(dict(k='tranh', ten='Nghe – nói', hd='hd-nghe-noi', hoi=nn['hoi'], hinh=IMGID(nn['tranh']),
                      goi_y=[[t[0], tu_am(t[0], ma, '')] for t in L['tieng_mau']], gv=nn['goi_y_gv']))
        B.append(dict(k='chu', ten='Làm quen chữ và âm mới', hd='hd-lam-quen',
                      chu=[[c, (c[0].upper() + c[1:]), H.AM[c][2], H.AM[c][1]] for c in L['chu_moi']],
                      dau=[[KY_DAU[t], TEN_DAU[t], DAU_AUD[t]] for t in L['thanh_moi']], inhoa=L['chu_in']))
        B.append(dict(k='danhvan', ten='Đánh vần, đọc trơn', hd='hd-danh-van',
                      items=[dict(t=t, d=d, v=v, th=TEN_DAU[th], ky=KY_DAU[th], dv='dv-' + slug(t), a=tu_am(t, ma, ''), dvt=dv)
                             for (t, d, v, th, dv, ng) in L['tieng_mau']]))
        all_t = [r[3] for r in L['bang_b']]
        rows = []
        for k, (d, v, th, t) in enumerate(L['bang_b']):
            others = [x for x in dict.fromkeys(all_t) if x != t]
            near = sorted(others, key=lambda x: (phan_tich(x)[0] != d and phan_tich(x)[1] != v, all_t.index(x)))
            rows.append(dict(d=d, v=v, th=TEN_DAU[th], ky=KY_DAU[th], t=t, a=tu_am(t, ma, ''), opts=[t] + near[:2]))
        B.append(dict(k='taotieng', ten='Tạo tiếng mới', hd='hd-tao-tieng', rows=rows, inhoa=L['chu_in']))
        B.append(dict(k='tu', ten='Đọc từ ngữ', hd='hd-doc-tu', items=[dict(t=t, h=IMGID(h), a=tu_am(t, ma, '')) for t, h in L['tu_c']],
                      ghi=L.get('tu_c_ghi_chu', '')))
        B.append(dict(k='viet', ten='Tập viết', hd='hd-viet', items=L['viet']))
        if L.get('doc_rieng'):
            dr = L['doc_rieng']
            B.append(dict(k='nghetranh', ten='Đọc: nói tiếng chứa a, tiếng chứa b', hd='hd-b02-noi-tieng',
                          items=[dict(h=IMGID(h), a=tu_am(t.replace(' (?)', ''), ma, ''), gv=t) for (t, h, _) in dr['hinh']],
                          ghi='Đáp án phân loại và tên tranh thứ hai đang chờ giáo viên duyệt, nên bước này không chấm.'))
        else:
            B.append(dict(k='cau', ten='Đọc câu', hd='hd-doc-cau',
                          items=[dict(t=c, a=TEXT_B.get(c), h=IMGID(h)) for c, h in L['cau']]))
        B.append(dict(k='vandung', ten='Vận dụng', hd='hd-van-dung', words=[[w, tu_am(w, ma, '')] for w in tu_cung_co(L)]))
    elif L['loai'] == 'lam-quen':
        B.append(dict(k='bangchu', ten='Bảng chữ cái', hd='hd-b01-bang-chu', dem='hd-b01-29', chu=H.BANG_CHU_CAI))
        B.append(dict(k='net', ten='Các nét chữ', hd='hd-b01-net', items=[[i, t] for i, t in H.NET]))
        vat = [('ca', 'cai-ca', ''), ('cà', 'qua-ca-tim', 'huyền'), ('cá', 'con-ca', 'sắc'),
               ('hổ', 'con-ho', 'hỏi'), ('ngỗng', 'con-ngong', 'ngã'), ('ngựa', 'con-ngua', 'nặng')]
        B.append(dict(k='dau', ten='Tên vật, con vật và dấu thanh', hd='hd-b01-dau',
                      items=[dict(gv=t, h=h, a=tu_am(t, ma, ''), dap=TEN_DAU[th]) for t, h, th in vat],
                      dau=[[KY_DAU[t], TEN_DAU[t], DAU_AUD.get(t, '')] for t in ['', 'huyền', 'sắc', 'hỏi', 'ngã', 'nặng']]))
        B.append(dict(k='bangdau', ten='Bảng dấu thanh', hd='hd-b01-ten',
                      cot=[TEN_DAU[t] for t in ['', 'huyền', 'sắc', 'hỏi', 'ngã', 'nặng']],
                      dong=[['dong-la', 'la là lá lả lã lạ'.split()], ['dong-be', 'be bè bé bẻ bẽ bẹ'.split()]]))
        B.append(dict(k='tonet', ten='Tập tô nét chữ', hd='hd-to-net', items=[i for i, _ in H.NET]))
        B.append(dict(k='so', ten='Chữ số 0 – 9', hd='hd-so', hd2='hd-to-so', items=[[str(n), i] for n, (i, _) in enumerate(H.SO)]))
    else:  # ôn tập
        B.append(dict(k='onam', ten='Các âm cần ôn', hd='hd-b07-mo-dau',
                      nhom=[[[c, H.AM[c][2]] for c in g.split()] for g in L['nhom_on']]))
        B.append(dict(k='ghep', ten='Đọc từ ngữ: gắn thẻ từ dưới tranh', hd='hd-b07-the-tu',
                      items=[dict(t=t, h=IMGID(h), a=tu_am(t, ma, '')) for t, h in L['tu_doc']]))
        B.append(dict(k='ghep', ten='Đọc câu: ghép câu với tranh', hd='hd-ghep-cau-tranh',
                      items=[dict(t=c, h=IMGID(h), a=TEXT_B.get(c)) for c, h in L['ghep_cau']]))
        B.append(dict(k='viet', ten='Tập viết', hd='hd-viet', items=L['viet']))
        B.append(dict(k='cau', ten='Đọc bài', hd='hd-doc-cau', them='hd-b07-viet-hoa',
                      items=[dict(t=c, a=TEXT_B.get(c), h=IMGID(h)) for c, h in L['cau']]))
        B.append(dict(k='vandung', ten='Vận dụng', hd='hd-van-dung', words=[[w, tu_am(w, ma, '')] for w in tu_cung_co(L)]))
    B.append(dict(k='kiemtra', ten='Luyện tập và tự kiểm tra'))
    for b in B:
        for x in [b.get('hd'), b.get('hoi'), b.get('dem'), b.get('hd2'), b.get('them')]:
            if x:
                assert x in AUD, (ma, x)
    qs = []
    for q in L['tu_kiem_tra']:
        qs.append(dict(kieu=q['kieu'], cau=q['hoi'], hd=q['am_hoi'], am=q['am'], hinh=q['hinh'], opts=q['lua_chon'], dap=q['dap_an'],
                       a_dap=(TEXT_B.get(q['dap_an']) if q['kieu'] in ('hinh-chon', 'tao-tieng') else None)))
    return dict(ma=ma, so=so, ten=L['ten_v5'], loai=L['loai'], gv=L['gv'], hv=L['hv'], phut=L['tong_phut'],
                muc_tieu=L['muc_tieu'], buoc=B, cau_hoi=qs, ghi_chu=L.get('ghi_chu', []))


JSL = [buoc_js(L) for L in KET]
for L in JSL:     # mọi mã âm thanh, mã ảnh dùng trong trình học phải có trong danh mục
    def walk(o):
        if isinstance(o, dict):
            for k, v in o.items():
                if k in ('a', 'dv', 'hd', 'hoi', 'am', 'a_dap', 'dem', 'hd2', 'them') and isinstance(v, str):
                    assert v in AUD, (L['ma'], k, v)
                if k in ('h', 'hinh') and isinstance(v, str):
                    assert v in ANH or v in MO_TA, (L['ma'], k, v)
                walk(v)
        elif isinstance(o, list):
            for v in o:
                walk(v)
    walk(L)

# ------------------------------------------------------------------ trạng thái từng dòng âm thanh
GOP = {'am-gh': 'am-g', 'am-ngh': 'am-ng', 'am-k': 'am-c'}
for i, a in AUD.items():
    if i in GOP:
        a['trang_thai'] = 'KHÔNG THU RIÊNG – dùng chung tệp %s (%s)' % (GOP[i], {'am-gh': 'GV tr.31: g và gh đọc giống nhau', 'am-ngh': 'GV tr.39: ng và ngh đọc giống nhau', 'am-k': 'ý kiến duyệt 06/12/2026: k đọc là cờ'}[i])
        a['bai'].clear()
    elif i in KHONG_GOP:
        a['trang_thai'] = 'Chờ GV xác nhận cách đọc, rồi mới thu'
    elif a['nguon'] == 'V6':
        a['trang_thai'] = 'Chờ GV duyệt lời đọc (mới V6)'
    elif a['bai']:
        a['trang_thai'] = 'Giữ nguyên từ %s – dùng lại trong V6 (lời đọc trùng khớp)' % a['nguon']
    else:
        a['trang_thai'] = 'Giữ nguyên từ %s – chưa thu' % a['nguon']
    if a['nguon'] == 'V6' and a['id'].startswith(('dv-', 'am-')) and 'CHỜ GV' in a['ghi_chu']:
        a['trang_thai'] = 'Chờ GV xác nhận cách đọc, rồi mới thu'

# kiểm tra trùng lời đọc nhóm B (mỗi tệp một lời đọc riêng)
seen = {}
TRUNG = []
TRUNG_CHO = []
for i, a in AUD.items():
    if a['loai'] != GVA or i in GOP or i.startswith(('so-', 'net-')):
        continue
    if a['text'] in seen:
        (TRUNG_CHO if (i in KHONG_GOP or seen[a['text']] in KHONG_GOP) else TRUNG).append((seen[a['text']], i, a['text']))
    seen.setdefault(a['text'], i)

# ------------------------------------------------------------------ xuất CSV âm thanh
COT_THEM = ['Mã bài dùng (V6)', 'Loại lời đọc', 'Phương thức tạo', 'Trạng thái duyệt', 'Nguồn mã (V4/V5/V6)']
thu_tu = []
def nhom(a):
    if a['nguon'] == 'V6':
        return {'am': 'Âm (đọc riêng từng âm)', 'dau': 'Dấu thanh', 'ghep': 'Đánh vần, ghép tiếng', 'tieng': 'Tiếng, từ',
                'cau': 'Câu', 'chu': 'Nét chữ, chữ số', 'huong-dan': 'Lời hướng dẫn của Cô giáo'}[a['folder'].split('/')[-2]]
    return a['nhom_cu']
def khoa(a):
    v6 = 0 if a['bai'] else 1
    b = min(a['bai']) if a['bai'] else 'ZZ'
    return (v6, b, ['V4', 'V5', 'V6'].index(a['nguon']))
rows = sorted(AUD.values(), key=khoa)
with open(os.path.join(OUT, 'DANH-MUC-AM-THANH-V6.csv'), 'w', encoding='utf-8-sig', newline='') as f:
    w = csv.writer(f, delimiter=';', quoting=csv.QUOTE_MINIMAL)
    w.writerow(HEAD_CU + COT_THEM)
    for n, a in enumerate(rows, 1):
        dung = a['dung_cu'] or ''
        if a['dung']:
            dung = (dung + ' | ' if dung else '') + ' | '.join(a['dung'][:4]) + (' …' if len(a['dung']) > 4 else '')
        w.writerow([n, nhom(a), a['id'], a['id'] + '.mp3', a['folder'], a['text'], dung, '', '', a['ghi_chu'],
                    ', '.join(sorted(a['bai'])), a['loai'], PT_AI if a['loai'] == AI else PT_GV, a['trang_thai'], a['nguon']])
TK_AM = dict(tong=len(rows), v4=sum(a['nguon'] == 'V4' for a in rows), v5=sum(a['nguon'] == 'V5' for a in rows),
             v6=sum(a['nguon'] == 'V6' for a in rows), dung_10_bai=sum(bool(a['bai']) for a in rows),
             v6_A=sum(a['nguon'] == 'V6' and a['loai'] == AI for a in rows), v6_B=sum(a['nguon'] == 'V6' and a['loai'] == GVA for a in rows),
             tai_dung=sum(a['nguon'] != 'V6' and bool(a['bai']) for a in rows),
             cho_xac_nhan=sum('xác nhận' in a['trang_thai'] for a in rows))

# ------------------------------------------------------------------ xuất CSV hình ảnh (chỉ ảnh còn thiếu)
with open(os.path.join(OUT, 'DANH-MUC-HINH-ANH-V6.csv'), 'w', encoding='utf-8-sig', newline='') as f:
    w = csv.writer(f, delimiter=';')
    w.writerow(['STT', 'Mã bài', 'Mã ảnh', 'Tên tệp', 'Thư mục', 'Mô tả để tạo ảnh (ChatGPT)', 'Vị trí dùng', 'Tỷ lệ', 'Kích thước, định dạng',
                'Ưu tiên', 'Trạng thái', 'Ghi chú'])
    n = 0
    for L in KET:
        for iid, a in ANH.items():
            if a['bai'][0] != L['ma'] or iid in ANH_CO:
                continue
            n += 1
            (ty, kt), mo = MO_TA[iid]
            uu = 'P1 – cần cho tự kiểm tra' if any('Tự kiểm tra' in v for v in a['vi_tri']) else ('P2 – tranh bước học' if ty == '1:1' or iid.startswith('cau-') else 'P2 – tranh Nghe – nói')
            ghi = ANH_V4_CHUA_TEP.get(iid, 'Mới V6')
            if len(a['bai']) > 1:
                ghi += '; dùng chung cho ' + ', '.join(a['bai'])
            w.writerow([n, ', '.join(a['bai']), iid, iid + '.webp', THU_MUC_ANH(iid), mo + ' Yêu cầu chung: ảnh không có chữ, số, tiền; nếu có người thì là người lớn hoặc gia đình, trang phục và nhà cửa vùng núi phía Bắc; không chép tranh trong sách.',
                        ' | '.join(a['vi_tri']), ty, kt, uu, 'Chưa có – chờ tạo, GV duyệt văn hóa', ghi])
    TK_ANH = n

# ------------------------------------------------------------------ ghi js/hoc-lieu-v6.js
V6AUD = {i: [a['folder'].split('/')[-2], a['text'], ' | '.join(a['dung'][:3]) or 'Bài học V6', 'B' if a['loai'] == GVA else 'A']
         for i, a in AUD.items() if a['nguon'] == 'V6' or (a['bai'] and i not in GOP)}   # kể cả mã V4/V5 được 10 bài dùng lại
V6AUD_LOAI = {i: ('B' if a['loai'] == GVA else 'A') for i, a in AUD.items() if a['bai'] and i not in GOP}
V6IMG = {}
for iid in ANH:
    if iid in ANH_CO:
        continue
    (ty, kt), mo = MO_TA[iid]
    V6IMG[iid] = [THU_MUC_ANH(iid) + '%s.webp' % iid, kt, 'Học liệu V6 – ' + ', '.join(a[-3:] for a in ANH[iid]['bai']), mo]
with open(os.path.join(WEB, 'js', 'hoc-lieu-v6.js'), 'w', encoding='utf-8') as f:
    f.write('/* BẢN LÀNG SỐ V6 – HỌC LIỆU 10 BÀI ĐẦU HỌC VẦN, TIẾNG VIỆT KỲ 1\n'
            '   TỆP SINH TỰ ĐỘNG từ cong-cu/hoc_lieu_v6.py bằng cong-cu/tao_v6_duyet.py – không sửa tay.\n'
            '   Trạng thái: BẢN DÙNG THỬ – học liệu số CHỜ GIÁO VIÊN DUYỆT (không ghi là "GV đã duyệt").\n'
            '   Căn cứ: Hướng dẫn GV Tiếng Việt kỳ 1 tr.20–40; Tài liệu HV Tiếng Việt kỳ 1 tr.7–26 (Bộ GDĐT).\n'
            '   Âm thanh nhóm "B" (âm, tiếng, từ, câu, đánh vần): chỉ phát tệp MP3 do GV ghi âm/duyệt,\n'
            '   KHÔNG đọc bằng giọng máy. Nhóm "A" (lời dẫn): thiếu tệp thì dùng tạm giọng tiếng Việt của máy. */\n')
    f.write('window.BLS_V6 = ' + json.dumps(dict(phien_ban='6.0', ngay_duyet_ma_tran=NGAY, trang_thai='dung-thu',
            nhan_trang_thai='Dùng thử – chờ GV duyệt', AUDIO=V6AUD, LOAI=V6AUD_LOAI, IMAGES=V6IMG,
            BAI={L['ma']: L for L in JSL}), ensure_ascii=False, separators=(',', ':')) + ';\n')

# ------------------------------------------------------------------ JSON (dự thảo, KHÔNG nạp vào ứng dụng)
with open(os.path.join(OUT, 'hoc-lieu-tv-k1-b01-b10.du-thao.json'), 'w', encoding='utf-8') as f:
    json.dump(dict(phien_ban='V6-du-thao', ngay=NGAY, trang_thai=H.TRANG_THAI,
                   ghi_chu='Dự thảo chờ GV duyệt. Ứng dụng KHÔNG đọc tệp này cho học viên.',
                   bai=[{k: v for k, v in L.items()} for L in KET]), f, ensure_ascii=False, indent=1, default=list)

# ------------------------------------------------------------------ khối nội dung ma trận (dùng cho MD và DOCX)
B = []
def h(n, t): B.append(('h%d' % n, t))
def p(t, b=False): B.append(('p', t, b))
def ul(xs): B.append(('ul', list(xs)))
def tb(head, rows): B.append(('tb', head, rows))
DIEM = []   # điểm cần duyệt


def ten_am(aid):
    a = AUD[aid]
    return '%s "%s"' % (aid, a['text'] if len(a['text']) <= 40 else a['text'][:37] + '…')


h(1, 'MA TRẬN 10 BÀI ĐẦU HỌC VẦN – TIẾNG VIỆT KỲ 1 (V6)')
p('Bản Làng Số – Học chữ mỗi ngày · Lập ngày %s, cập nhật theo ý kiến duyệt ngày %s · TRẠNG THÁI: ĐÃ TÍCH HỢP BẢN DÙNG THỬ – HỌC LIỆU SỐ CHỜ GIÁO VIÊN DUYỆT' % (NGAY, NGAY), True)
p('Căn cứ: Hướng dẫn giáo viên Tiếng Việt kỳ 1 (tr.20–40) và Tài liệu học viên Tiếng Việt kỳ 1 (tr.7–26) do Bộ GDĐT ban hành. Dấu thanh ở tên bài, bảng b, từ ngữ và câu đã được đối chiếu bằng ảnh trang phóng to (200–250 dpi).')
ul(['Phần "Nội dung theo sách" chép đúng chữ, tiếng, từ, câu, cách đánh vần của sách (có ghi trang). Chỉ trích ngắn, phục vụ đối chiếu.',
    'Phần "Hoạt động số", "Tự kiểm tra", "Ví dụ mới" là ĐỀ XUẤT của người lập, bám theo hoạt động trong hướng dẫn GV; giáo viên sửa, bỏ hoặc duyệt.',
    'Mỗi bài học số chỉ là phần hỗ trợ ôn luyện 12–15 phút, không thay thế 2 tiết học trên lớp.',
    'Ứng dụng không chấm tự động chữ viết tay và giọng nói. Không khóa bài, không tính giờ.',
    'Mọi chữ hiển thị cho học viên trong nội dung đề xuất đã được kiểm tra bằng máy: chỉ dùng chữ, âm, dấu thanh đã học đến bài đó, đúng luật c/k, g/gh, ng/ngh.',
    'Ý kiến duyệt ngày 06/12/2026: cơ bản đồng ý; k đọc "cờ", kh đọc "khờ", l đọc "lờ", gi đọc "giờ"; mẫu chữ tập viết dùng "Mẫu tạm – Chờ giáo viên duyệt" đến khi có mẫu chuẩn; chỉ tích hợp nội dung có căn cứ từ tài liệu Bộ GDĐT.',
    '10 bài đã tích hợp vào website V6 ở trạng thái "Dùng thử – chờ GV duyệt". Không bài nào được ghi là "GV đã duyệt". Ví dụ mới (không có trong sách) KHÔNG được tích hợp.'])

h(2, 'Tóm tắt 10 bài')
tb(['Mã bài', 'Tên bài (V5)', 'Trang GV', 'Trang HV', 'Chữ, âm, dấu mới', 'Viết', 'Thời lượng số', 'Trạng thái'],
   [[L['ma'], L['ten_v5'], L['gv'], L['hv'],
     ('Làm quen: bảng chữ cái, 14 nét, 5 dấu thanh, chữ số 0–9' if L['so'] == 1 else
      'Ôn: ' + ' / '.join(L['nhom_on']) if L['so'] == 7 else
      ', '.join(L['chu_moi']) + ((' + dấu ' + ', '.join(L['thanh_moi'])) if L['thanh_moi'] else '')),
     ('nét cơ bản, chữ số' if L['so'] == 1 else ', '.join(L['viet'])), '%d phút' % L['tong_phut'], L['trang_thai']] for L in KET])

# ---- điểm cần duyệt
DIEM = [
 ('Mẫu chữ cho bước Tập viết', 'Sách dùng chữ viết thường kiểu viết tay (bảng chữ cái HV tr.7, nét mẫu HV tr.8), còn dòng "Viết" trong từng bài in bằng chữ in. Ứng dụng chưa có bộ mẫu chữ viết tay được duyệt.', 'Đề xuất: GV gửi ảnh chụp/scan mẫu chữ viết thường (chữ, từ của 10 bài) để làm nét mờ; trong lúc chờ, bước Tập viết hiện chữ in và ghi rõ "Mẫu tạm, chờ GV duyệt".'),
 ('Cách đọc âm k, kh, l (Bài 8)', 'GV tr.35 chỉ ghi "k – ê – kê", "kh – ê – khê – sắc – khế", "l – ê – lê", không ghi lời đọc âm.', 'Đề xuất: k đọc "cờ" (dùng chung tệp với c), kh "khờ", l "lờ". GV xác nhận trước khi ghi âm.'),
 ('Cách đọc âm gi (Bài 10)', 'GV tr.39 ghi "gi – o – gio – sắc – gió"; V5 đề xuất "giờ".', 'GV chọn: đọc "giờ" hay đọc "gi". Ghi âm theo lựa chọn đó cho cả âm gi và đánh vần gió.'),
 ('Thứ tự dấu ở tên Bài 2', 'GV (mục lục, đầu bài tr.21) ghi "a b c \\ /" (huyền, sắc); HV tr.9 ghi "a b c ´ `" (sắc, huyền).', 'Đề xuất giữ tên bài V5 theo GV: "a, b, c – dấu huyền, dấu sắc" (khớp thứ tự dạy bà → cá trong GV).'),
 ('Lỗi in Bài 8: "là hẹ"', 'HV tr.22 dòng Viết in "là hẹ" (dấu huyền); mục c cùng trang và GV tr.34–35 đều ghi "lá hẹ".', 'Đề xuất dùng "lá hẹ".'),
 ('Lỗi in Bài 8: "vần có âm ô"', 'GV tr.35: "Tiếng kê có âm đầu là k, vần có âm ô" – đúng phải là ê.', 'Đề xuất ghi "vần có âm ê".'),
 ('Lỗi in Bài 9: bảng b và chữ in hoa', 'HV tr.23: ô âm đầu dòng 3 in "nha" (đúng: "nh", tiếng "nhà"); dòng chữ in hoa in "M n" (đúng: "M m").', 'Đề xuất sửa theo đúng: nh; M m.'),
 ('Danh sách Viết Bài 10', 'GV tr.38 (mục tiêu) ghi "ngô, nghé, gió"; GV tr.39 (Tiết 2) và HV tr.26 ghi "ngô, nghệ, giỏ".', 'Đề xuất theo HV + Tiết 2: ng, ngh, gi, ngô, nghệ, giỏ.'),
 ('Từ "củ nghệ" (Bài 10)', 'Có chữ u – chữ u học ở Bài 11.', 'Giữ như sách ở bước Đọc từ ngữ (nghe, nhìn tranh); không dùng làm đáp án tự kiểm tra.'),
 ('Tranh thứ hai Bài 2 (HV tr.10)', 'Tranh cây cổ thụ trong vầng trăng – có thể là "cây đa" (chú Cuội) hoặc "trăng".', 'GV xác nhận tên tranh. Ảnh cay-da chỉ tạo sau khi xác nhận. Đáp án đề xuất cho hoạt động: gà, lá, đa → có a; bò, bí → có b; cò → không có a, b.'),
 ('Bài 1: đọc tên chữ cái', 'GV tr.20: "giới thiệu/đọc tên một số chữ cái". Đọc tên chữ (a, bê, xê…) dễ lẫn với âm (a, bờ, cờ) ở các bài sau.', 'Đề xuất: ứng dụng KHÔNG phát âm tên 29 chữ cái; chỉ cho đếm và nghe "Bảng chữ cái tiếng Việt có 29 chữ cái". GV quyết định.'),
 ('Bài 1: "xếp tên mình vào ô"', 'GV tr.21 yêu cầu HV xếp tên mình vào cột dấu thanh.', 'Ứng dụng chỉ hỏi "Tên của bạn có dấu gì?" để bấm chọn cột; không nhập, không lưu tên (bảo vệ dữ liệu cá nhân).'),
 ('Hình nét chữ Bài 1', '14 nét chữ sẽ được vẽ lại bằng mã (không chép ảnh sách).', 'GV kiểm tra hình 14 nét khi duyệt bản dùng thử.'),
 ('Ví dụ mới (không có trong sách)', 'Mỗi bài 0–1 câu ví dụ gần gũi: ' + '; '.join('Bài %d "%s"' % (L['so'], L['vi_du_moi'][0][0]) for L in KET if L.get('vi_du_moi')) + '.', 'GV duyệt từng câu; câu nào không phù hợp sẽ bỏ.'),
 ('Câu tự kiểm tra', '5 câu mỗi bài, đáp án ghi trong bảng từng bài.', 'GV duyệt câu hỏi và đáp án.'),
 ('GV tr.32 Bài 7', 'Mục chuẩn bị ghi "Tranh minh hoạ và thẻ từ của bài 2".', 'Có thể là lỗi in (bài 7). Không ảnh hưởng ứng dụng; báo để GV biết.'),
 ('Bài mẫu V4 MẪU-A, MẪU-B', 'Dạy chữ n ("na") trước Bài 9.', 'Giữ ở Khu thử nghiệm "Chờ GV duyệt", không coi là bài chính thức, không gắn vào lộ trình.'),
]
YK = {1: 'Dùng mẫu chữ chuẩn của Bộ GDĐT (ô li, điểm đặt bút, hướng nét, điểm dừng bút). Chưa có mẫu: làm sẵn chức năng, ghi "Mẫu tạm – Chờ giáo viên duyệt". → Đã làm như vậy.',
      2: 'k đọc "cờ", kh đọc "khờ", l đọc "lờ"; phân biệt tên chữ cái với cách đọc âm. → Đã áp dụng (am-k dùng chung tệp am-c).',
      3: 'gi đọc "giờ" khi phát âm, đánh vần; giao diện vẫn hiện chữ gi. Tệp phát âm phải được GV nghe duyệt. → Đã áp dụng.'}
h(2, 'Các điểm cần giáo viên duyệt (%d điểm) và ý kiến duyệt ngày 06/12/2026' % len(DIEM))
tb(['STT', 'Nội dung', 'Hiện trạng trong tài liệu', 'Đề xuất của người lập', 'Ý kiến duyệt, cách xử lý ở V6'],
   [[str(i), a, b, c, YK.get(i, 'Cơ bản đồng ý định hướng. Chỉ tích hợp phần có căn cứ trong tài liệu Bộ GDĐT; phần chưa chắc giữ "Chờ giáo viên duyệt".' + (' → Ví dụ mới KHÔNG tích hợp.' if i == 14 else ' → Câu hỏi đã tích hợp, ghi "chờ GV duyệt".' if i == 15 else ' → Tranh và đáp án phân loại chưa dùng để chấm.' if i == 10 else ''))] for i, (a, b, c) in enumerate(DIEM, 1)])

KIEU_TEN = {'nghe-chon': 'Nghe, chọn', 'hinh-chon': 'Nhìn hình, chọn', 'tao-tieng': 'Tạo tiếng', 'cau-tranh': 'Câu – tranh',
            'chu-thieu': 'Chữ còn thiếu', 'chon-dau': 'Chọn dấu', 'nghe-so': 'Nghe số', 'nghe-net': 'Nghe tên nét'}
for L in KET:
    h(2, '%s · Bài %d: %s' % (L['ma'], L['so'], L['ten_v5']))
    tb(['Mục', 'Nội dung'], [
        ['Mã bài (V5, giữ nguyên)', L['ma']],
        ['Tên bài', 'V5: %s · GV: %s · HV: %s' % (L['ten_v5'], L['ten_gv'], L['ten_hv'])],
        ['Trang', 'Hướng dẫn GV tr.%s · Tài liệu HV tr.%s · 2 tiết trên lớp' % (L['gv'], L['hv'])],
        ['Loại bài', {'lam-quen': 'Làm quen (không theo mẫu âm mới)', 'am-moi': 'Âm mới', 'on-tap': 'Ôn tập (không theo mẫu âm mới)'}[L['loai']]],
        ['Thời lượng bài học số', '%d phút (mỗi bước có thể bỏ qua, quay lại)' % L['tong_phut']],
        ['Trạng thái kiểm duyệt', L['trang_thai']]])
    h(3, 'Mục tiêu (theo hướng dẫn GV)')
    ul(['Đọc: ' + ' '.join(L['muc_tieu']['doc']), 'Viết: ' + ' '.join(L['muc_tieu']['viet']), 'Nói và nghe: ' + ' '.join(L['muc_tieu']['noi_nghe'])])
    h(3, 'Nội dung theo sách')
    if L['loai'] == 'lam-quen':
        ul(L['noi_dung_sach'])
    elif L['loai'] == 'on-tap':
        ul(['Âm cần ôn: ' + ' / '.join(L['nhom_on']) + ' (HV tr.19).',
            'Đọc từ ngữ (6 tranh): ' + ', '.join(t for t, _ in L['tu_doc']) + ' (HV tr.19).',
            'Ghép câu với hình: ' + ' / '.join(c for c, _ in L['ghep_cau']) + ' ' + L['ghep_cau_ghi_chu'],
            'Viết: ' + ', '.join(L['viet']) + ' (' + L['viet_nguon'] + ').',
            'Đọc bài: ' + L['cau'][0][0] + ' (HV tr.20).', 'Củng cố: ' + L['cung_co'] + '.'])
    else:
        rows = []
        for c in L['chu_moi']:
            ch, doc, aid, ng, ok = H.AM[c]
            rows.append([c, '"%s"%s' % (doc, '' if ok else ' (ĐỀ XUẤT – chờ GV xác nhận)'), aid, ng])
        for t in L['thanh_moi']:
            k, ten, aid = H.DAU[t]
            rows.append([k.strip() or t, ten, aid, 'Tên bài GV/HV'])
        tb(['Chữ / dấu', 'Lời đọc âm', 'Mã âm thanh', 'Căn cứ'], rows)
        p('Bài tập a – tiếng mẫu và cách đánh vần (nguyên văn GV):', True)
        tb(['Tiếng', 'Âm đầu', 'Vần', 'Thanh', 'Đánh vần', 'Nguồn'],
           [[t, d, v, th or 'ngang', dv, ng] for (t, d, v, th, dv, ng) in L['tieng_mau']])
        p('Bài tập b – tạo tiếng (HV):', True)
        tb(['Âm đầu', 'Vần', 'Thanh', 'Tiếng'], [[d, v, t or 'ngang', tg] for (d, v, t, tg) in L['bang_b']])
        if L.get('bang_b_ghi_chu'):
            p('Ghi chú: ' + L['bang_b_ghi_chu'])
        ul(['Chữ in hoa – in thường: ' + L['chu_in'],
            'Bài tập c – từ ngữ: ' + ', '.join(t for t, _ in L['tu_c']) + ((' (' + L['tu_c_ghi_chu'] + ')') if L.get('tu_c_ghi_chu') else ''),
            'Viết: ' + ', '.join(L['viet']) + ' – ' + L['viet_nguon'],
            ('Đọc: ' + L['doc_rieng']['yeu_cau']) if L.get('doc_rieng') else ('Đọc câu: ' + ' / '.join(c for c, _ in L['cau'])),
            'Củng cố (GV gợi ý, nói miệng): ' + L['cung_co']])
    h(3, 'Hoạt động trong bài học số (đề xuất)')
    tb(['Bước', 'Phút', 'Hoạt động', 'Lời đọc (mã âm thanh)', 'Hình ảnh', 'Căn cứ'],
       [[b['ten'], str(b['phut']), b['mo_ta'], '; '.join(ten_am(x) for x in b['am']) or '—',
         ', '.join(b['hinh']) or '— (vẽ bằng mã / chữ hiển thị)', b['nguon']] for b in L['hoat_dong']])
    h(3, 'Câu hỏi tự kiểm tra và đáp án (đề xuất)')
    tb(['Câu', 'Dạng', 'Câu hỏi (đọc bằng âm thanh)', 'Lựa chọn', 'Đáp án', 'Âm thanh / hình', 'Ghi chú'],
       [[str(k), KIEU_TEN[q['kieu']], q['hoi'], ' | '.join(q['lua_chon']), q['dap_an'],
         ', '.join(x for x in [q['am_hoi'], q['am'], q['hinh']] if x), (q['goi_y'] or '') + ('' if q['nguon'] == 'Đề xuất' else ' · ' + q['nguon'])]
        for k, q in enumerate(L['tu_kiem_tra'], 1)])
    h(3, 'Tiêu chí hoàn thành')
    ul(L['tieu_chi'])
    if L.get('vi_du_moi'):
        h(3, 'Ví dụ mới (không có trong sách – KHÔNG tích hợp ở V6, chờ GV duyệt)')
        ul(['"%s" – %s' % (v, l) for v, l in L['vi_du_moi']])
    if L.get('ghi_chu'):
        h(3, 'Ghi chú đối chiếu')
        ul(L['ghi_chu'])

h(2, 'Phụ lục A – Kết quả rà soát tự động')
ul(['Nội dung ĐỀ XUẤT (ví dụ mới, câu tự kiểm tra) có chữ/âm/dấu chưa học hoặc sai luật c-k, g-gh, ng-ngh: %d lỗi.' % len(LOI_KT)] +
   ['Nội dung SÁCH có chữ chưa học tại thời điểm bài: %d trường hợp%s' % (len(SACH_KT), (': ' + '; '.join('%s %s "%s" (%s)' % (m, c, t, e) for m, c, t, e in SACH_KT)) if SACH_KT else '.')] +
   ['Lời đọc nhóm B trùng nhau giữa hai mã: %d%s' % (len(TRUNG), (': ' + '; '.join('%s = %s "%s"' % x for x in TRUNG)) if TRUNG else '.'),
    'Lời đọc giống nhau nhưng để riêng vì cách đọc âm chưa được GV xác nhận: ' + '; '.join('%s và %s "%s"' % x for x in TRUNG_CHO) + '. Nếu GV xác nhận, sẽ dùng chung một tệp.',
    'Thời lượng mỗi bài: ' + ', '.join('Bài %d: %d phút' % (L['so'], L['tong_phut']) for L in KET) + '.'])
h(2, 'Phụ lục B – Danh mục âm thanh và hình ảnh')
ul(['DANH-MUC-AM-THANH-V6.csv: %d dòng = %d dòng V4 + %d dòng V5 (giữ nguyên mã, lời đọc) + %d dòng mới V6. Dùng trong 10 bài: %d tệp (tái dùng %d tệp V4/V5; mới %d tệp: %d lời dẫn có thể tạo bằng AI, %d âm/tiếng/từ/câu/đánh vần cần GV ghi âm hoặc kiểm kỹ).' % (
        TK_AM['tong'], TK_AM['v4'], TK_AM['v5'], TK_AM['v6'], TK_AM['dung_10_bai'], TK_AM['tai_dung'], TK_AM['v6'], TK_AM['v6_A'], TK_AM['v6_B']),
    'Không tạo hàng loạt MP3 trước khi GV duyệt lời đọc. Cột "Trạng thái duyệt" cho biết dòng nào phải chờ xác nhận cách đọc (%d dòng).' % TK_AM['cho_xac_nhan'],
    'Tên số "ba" (so-3, Bài 1) và tiếng "ba" (tg-ba) để hai tệp riêng vì đọc số và đọc tiếng trong bài có ngữ cảnh khác nhau.',
    'am-gh và am-ngh (V5) không thu riêng: dùng chung tệp am-g, am-ng vì GV ghi "đọc giống nhau". Tiếng "cờ" (lá cờ) dùng chung tệp am-c vì lời đọc giống hệt "cờ".',
    'DANH-MUC-HINH-ANH-V6.csv: %d ảnh còn thiếu (chỉ liệt kê ảnh chưa có tệp). 8 ảnh V4 đã có chỉ dùng trang trí, không dùng làm căn cứ bài tập.' % TK_ANH])

# ------------------------------------------------------------------ ghi Markdown
def md_cell(s):
    return str(s).replace('|', '\\|').replace('\n', ' ')
md = []
for blk in B:
    k = blk[0]
    if k.startswith('h'):
        md.append('\n' + '#' * int(k[1]) + ' ' + blk[1] + '\n')
    elif k == 'p':
        md.append(('**%s**' % blk[1] if blk[2] else blk[1]) + '\n')
    elif k == 'ul':
        md.append('\n'.join('- ' + x for x in blk[1]) + '\n')
    elif k == 'tb':
        md.append('| ' + ' | '.join(md_cell(x) for x in blk[1]) + ' |')
        md.append('|' + '---|' * len(blk[1]))
        md += ['| ' + ' | '.join(md_cell(x) for x in r) + ' |' for r in blk[2]]
        md.append('')
with open(os.path.join(OUT, 'MA-TRAN-10-BAI.md'), 'w', encoding='utf-8') as f:
    f.write('\n'.join(md).lstrip() + '\n')

# ------------------------------------------------------------------ ghi Word
from docx import Document
from docx.shared import Pt, Cm, RGBColor
from docx.enum.section import WD_ORIENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement
doc = Document()
sec = doc.sections[0]
sec.orientation = WD_ORIENT.LANDSCAPE
sec.page_width, sec.page_height = Cm(29.7), Cm(21.0)
for m in ('left_margin', 'right_margin', 'top_margin', 'bottom_margin'):
    setattr(sec, m, Cm(1.5))
st = doc.styles['Normal']
st.font.name = 'Times New Roman'; st.font.size = Pt(12)
st.element.rPr.rFonts.set(qn('w:eastAsia'), 'Times New Roman')
for hs in ('Heading 1', 'Heading 2', 'Heading 3'):
    doc.styles[hs].font.name = 'Times New Roman'
    doc.styles[hs].font.color.rgb = RGBColor(0x1B, 0x5E, 0x3B)


def shade(cell, fill):
    tcPr = cell._tc.get_or_add_tcPr()
    s = OxmlElement('w:shd'); s.set(qn('w:val'), 'clear'); s.set(qn('w:color'), 'auto'); s.set(qn('w:fill'), fill)
    tcPr.append(s)


for blk in B:
    k = blk[0]
    if k.startswith('h'):
        doc.add_heading(blk[1], level=int(k[1]))
    elif k == 'p':
        r = doc.add_paragraph().add_run(blk[1]); r.bold = blk[2]
    elif k == 'ul':
        for x in blk[1]:
            doc.add_paragraph(x, style='List Bullet')
    elif k == 'tb':
        t = doc.add_table(rows=1, cols=len(blk[1]))
        t.style = 'Table Grid'
        for i, x in enumerate(blk[1]):
            c = t.rows[0].cells[i]; c.text = ''
            rr = c.paragraphs[0].add_run(x); rr.bold = True; rr.font.size = Pt(10)
            shade(c, 'E3F1E8')
        for row in blk[2]:
            cells = t.add_row().cells
            for i, x in enumerate(row):
                cells[i].text = ''
                rr = cells[i].paragraphs[0].add_run(str(x)); rr.font.size = Pt(10)
        doc.add_paragraph()
doc.save(os.path.join(OUT, 'MA-TRAN-10-BAI.docx'))

# ------------------------------------------------------------------ báo cáo
print('Âm thanh:', TK_AM)
print('Ảnh còn thiếu:', TK_ANH)
print('Lỗi chữ trong nội dung đề xuất:', len(LOI_KT))
for x in LOI_KT:
    print('  ', x)
print('Chữ chưa học trong nội dung sách:', len(SACH_KT))
for x in SACH_KT:
    print('  ', x)
print('Trùng lời đọc nhóm B:', TRUNG, '| chờ xác nhận:', TRUNG_CHO)
print('Thời lượng:', [(L['so'], L['tong_phut']) for L in KET])
