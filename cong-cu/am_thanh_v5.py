# -*- coding: utf-8 -*-
"""Danh mục lời đọc mới của V5 (dùng bởi cong-cu/tao-du-lieu.py).

Lưu ý chuyên môn: cách đọc âm/chữ/dấu dưới đây là ĐỀ XUẤT theo cách đọc âm phổ biến
khi dạy học vần; GV phải đối chiếu Hướng dẫn GV Tiếng Việt kỳ 1 (tệp 01-27-~1(2).PDF)
và sửa nếu khác, trước khi thu âm. Ưu tiên GV ghi âm các mục âm, chữ, dấu.
"""

GV = 'Đề xuất, GV xác nhận cách đọc theo HD GV tr.{p}. Ưu tiên GV ghi âm'

# (mã, thư mục, lời đọc, dùng ở, ghi chú)
MOI_GIAO_DIEN = [
    ('hd-lo-trinh', 'huong-dan',
     'Đây là lộ trình học. Chọn môn học, rồi chọn kỳ học. Mỗi vòng tròn là một bài. Bài ghi Đang phát triển là bài chưa có học liệu, giáo viên sẽ bổ sung sau. Bấm Học tiếp để quay lại bài đang xem.',
     'Lộ trình – nút Nghe hướng dẫn', ''),
    ('bai-dang-phat-trien', 'chung',
     'Bài này đang được chuẩn bị học liệu. Giáo viên sẽ bổ sung sau. Bạn có thể nghe tên bài, hoặc chọn bài khác.',
     'Lộ trình – hộp thông tin bài Đang phát triển', ''),
]

# Âm, dấu cho 10 bài đầu Học vần. (mã, thư mục, lời đọc, dùng ở, ghi chú)
_A = [
    # B02 a b c \ /   (HD GV tr.21)
    ('am-b', 'am', 'bờ', 'TV-K1-HV-B02 – âm b', 21),
    ('dau-huyen', 'dau', 'dấu huyền', 'TV-K1-HV-B02 – dấu huyền', 21),
    ('dau-sac', 'dau', 'dấu sắc', 'TV-K1-HV-B02 – dấu sắc', 21),
    # B03 o ô ơ ? ~   (tr.23)
    ('am-o-moc', 'am', 'ơ', 'TV-K1-HV-B03 – âm ơ', 23),
    ('dau-hoi', 'dau', 'dấu hỏi', 'TV-K1-HV-B03 – dấu hỏi', 23),
    ('dau-nga', 'dau', 'dấu ngã', 'TV-K1-HV-B03 – dấu ngã', 23),
    # B04 d đ ·   (tr.26)
    ('am-d', 'am', 'dờ', 'TV-K1-HV-B04 – âm d', 26),
    ('am-dd', 'am', 'đờ', 'TV-K1-HV-B04 – âm đ', 26),
    ('dau-nang', 'dau', 'dấu nặng', 'TV-K1-HV-B04 – dấu nặng', 26),
    # B05 e ê i   (tr.28)
    ('am-e', 'am', 'e', 'TV-K1-HV-B05 – âm e', 28),
    ('am-ee', 'am', 'ê', 'TV-K1-HV-B05 – âm ê', 28),
    ('am-i', 'am', 'i', 'TV-K1-HV-B05 – âm i', 28),
    # B06 h g gh   (tr.30)
    ('am-h', 'am', 'hờ', 'TV-K1-HV-B06 – âm h', 30),
    ('am-g', 'am', 'gờ', 'TV-K1-HV-B06 – âm g', 30),
    ('am-gh', 'am', 'gờ', 'TV-K1-HV-B06 – âm gh (đọc như g; tên gọi chữ gh do GV quyết định)', 30),
    # B08 k kh l   (tr.34)
    ('am-k', 'am', 'cờ', 'TV-K1-HV-B08 – âm k (đọc như c; tên gọi chữ k do GV quyết định)', 34),
    ('am-kh', 'am', 'khờ', 'TV-K1-HV-B08 – âm kh', 34),
    ('am-l', 'am', 'lờ', 'TV-K1-HV-B08 – âm l', 34),
    # B09 m n nh   (tr.36)
    ('am-m', 'am', 'mờ', 'TV-K1-HV-B09 – âm m', 36),
    ('am-nh', 'am', 'nhờ', 'TV-K1-HV-B09 – âm nh', 36),
    # B10 ng ngh gi   (tr.38)
    ('am-ng', 'am', 'ngờ', 'TV-K1-HV-B10 – âm ng', 38),
    ('am-ngh', 'am', 'ngờ', 'TV-K1-HV-B10 – âm ngh (đọc như ng; tên gọi chữ ngh do GV quyết định)', 38),
    ('am-gi', 'am', 'giờ', 'TV-K1-HV-B10 – âm gi', 38),
]
NOI_DUNG_B01_B10 = [(m, d, l, u, GV.format(p=p)) for (m, d, l, u, p) in _A]

_P = {m: d for (m, d, l, u, p) in _A}
def _moi(m, vai):
    return (m, f'assets/audio/{_P[m]}/{m}.mp3', vai, 'Mới V5')
def _v4(m, d, vai):
    return (m, f'assets/audio/{d}/{m}.mp3', vai, 'V4 (tận dụng nếu GV duyệt đúng lời)')

# mã bài → [(mã âm thanh, tệp, vai trò, nguồn)]
LIEN_KET_B01_B10 = {
    'TV-K1-HV-B01': [],
    'TV-K1-HV-B02': [_v4('am-a', 'am', 'Âm a'), _v4('gt-chu-a', 'chu', 'Giới thiệu chữ a'), _moi('am-b', 'Âm b'),
                     _v4('am-c', 'am', 'Âm c'), _v4('gt-chu-c', 'chu', 'Giới thiệu chữ c'),
                     _moi('dau-huyen', 'Dấu huyền'), _moi('dau-sac', 'Dấu sắc')],
    'TV-K1-HV-B03': [_v4('am-o-tron', 'am', 'Âm o'), _v4('am-o', 'am', 'Âm ô'), _v4('gt-chu-o', 'chu', 'Giới thiệu chữ ô'),
                     _moi('am-o-moc', 'Âm ơ'), _moi('dau-hoi', 'Dấu hỏi'), _moi('dau-nga', 'Dấu ngã')],
    'TV-K1-HV-B04': [_moi('am-d', 'Âm d'), _moi('am-dd', 'Âm đ'), _moi('dau-nang', 'Dấu nặng')],
    'TV-K1-HV-B05': [_moi('am-e', 'Âm e'), _moi('am-ee', 'Âm ê'), _moi('am-i', 'Âm i')],
    'TV-K1-HV-B06': [_moi('am-h', 'Âm h'), _moi('am-g', 'Âm g'), _moi('am-gh', 'Âm gh')],
    'TV-K1-HV-B07': [],
    'TV-K1-HV-B08': [_moi('am-k', 'Âm k'), _moi('am-kh', 'Âm kh'), _moi('am-l', 'Âm l')],
    'TV-K1-HV-B09': [_moi('am-m', 'Âm m'), _v4('am-n', 'am', 'Âm n'), _v4('gt-chu-n', 'chu', 'Giới thiệu chữ n'), _moi('am-nh', 'Âm nh')],
    'TV-K1-HV-B10': [_moi('am-ng', 'Âm ng'), _moi('am-ngh', 'Âm ngh'), _moi('am-gi', 'Âm gi')],
}

ANH_B01_B10 = {
    'TV-K1-HV-B01': 'Chờ đối chiếu HD GV tr.20 và sách HV tr.7 (chưa lập)',
    'TV-K1-HV-B02': 'Ảnh cho tiếng/từ khóa trong sách HV tr.9: chờ đối chiếu (chưa lập tên tệp)',
    'TV-K1-HV-B03': 'Ảnh cho tiếng/từ khóa trong sách HV tr.11: chờ đối chiếu (chưa lập tên tệp)',
    'TV-K1-HV-B04': 'Ảnh cho tiếng/từ khóa trong sách HV tr.13: chờ đối chiếu (chưa lập tên tệp)',
    'TV-K1-HV-B05': 'Ảnh cho tiếng/từ khóa trong sách HV tr.15: chờ đối chiếu (chưa lập tên tệp)',
    'TV-K1-HV-B06': 'Ảnh cho tiếng/từ khóa trong sách HV tr.17: chờ đối chiếu (chưa lập tên tệp)',
    'TV-K1-HV-B07': 'Chờ đối chiếu HD GV tr.32 và sách HV tr.19 (chưa lập)',
    'TV-K1-HV-B08': 'Ảnh cho tiếng/từ khóa trong sách HV tr.21: chờ đối chiếu (chưa lập tên tệp)',
    'TV-K1-HV-B09': 'Ảnh cho tiếng/từ khóa trong sách HV tr.23: chờ đối chiếu (chưa lập tên tệp)',
    'TV-K1-HV-B10': 'Ảnh cho tiếng/từ khóa trong sách HV tr.25: chờ đối chiếu (chưa lập tên tệp)',
}
