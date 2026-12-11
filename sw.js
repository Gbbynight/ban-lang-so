/* Bản Làng Số V8 – service worker
   V8 đăng nhập: không bao giờ lưu đệm /api/ (thông tin tài khoản, bài nộp) và các trang quản trị, giáo viên, đăng nhập.
   - Lưu sẵn phần giao diện (app shell) khi mở lần đầu.
   - Âm thanh, hình ảnh: lưu khi đã phát/hiển thị, hoặc khi bấm "Tải bài về máy" (cache banlangso-media-v4).
   - Chỉ xóa cache cũ của Bản Làng Số. Không trả index.html cho tệp MP3/ảnh/CSS/JS bị thiếu. */
const SHELL = 'banlangso-shell-v8-dn-19';
const MEDIA = 'banlangso-media-v4';
const KEEP = [SHELL, MEDIA];
const FILES = ['./index.html', './css/style.css', './css/tai-khoan.css', './js/api.js', './js/tai-khoan.js', './js/data.js', './js/media.js', './js/am-thanh-da-duyet.js', './js/lo-trinh.js', './js/hoc-lieu-v6.js', './js/hoc-lieu-v7.js', './js/hoc-lieu-toan.js', './js/hoc-lieu-tnxh-k2.js', './js/hoc-lieu-tnxh.js', './js/bai-dang.js', './css/toan.css', './js/mau-chu.js', './js/bai-hoc-v6.js', './js/phat-am-v8.js', './js/app.js', './manifest.webmanifest', './assets/logo.svg', './assets/icon-192.png', './assets/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('banlangso-') && !KEEP.includes(k)).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

/* Safari cần phản hồi 206 cho yêu cầu Range của âm thanh */
async function rangeFrom(res, range) {
  const buf = await res.arrayBuffer();
  const m = /bytes=(\d*)-(\d*)/.exec(range || '');
  const total = buf.byteLength;
  let start = m && m[1] ? +m[1] : 0, end = m && m[2] ? +m[2] : total - 1;
  if (m && !m[1] && m[2]) { start = total - +m[2]; end = total - 1; }
  end = Math.min(end, total - 1);
  return new Response(buf.slice(start, end + 1), { status: 206, headers: {
    'Content-Type': res.headers.get('Content-Type') || 'audio/mpeg',
    'Content-Range': `bytes ${start}-${end}/${total}`, 'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes' } });
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const same = url.origin === location.origin;
  const isFont = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!same && !isFont) return;
  if (same && (/\/api\//.test(url.pathname) || /\/(dang-nhap|quan-tri|giao-vien|bao-cao)\.html$/.test(url.pathname) || /\/js\/(quan-tri|giao-vien|dang-nhap|soan-bai|soan-ai|bao-cao|bieu-do|hoc-lieu-qt)\.js$/.test(url.pathname))) return;

  /* Trang: mạng trước, mất mạng thì dùng index.html đã lưu */
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).catch(() => caches.match('./index.html')));
    return;
  }
  const isMedia = /\/assets\/(audio|images)\//.test(url.pathname);
  e.respondWith((async () => {
    const hit = await caches.match(req.url, { ignoreSearch: true });
    const range = req.headers.get('range');
    if (hit) return range && isMedia ? rangeFrom(hit, range) : hit;
    try {
      const fresh = await fetch(isMedia ? new Request(req.url) : req);
      if (fresh.ok && fresh.status === 200) {
        const copy = fresh.clone();
        caches.open(isMedia ? MEDIA : SHELL).then(c => c.put(req.url, copy));
        if (range && isMedia) return rangeFrom(fresh, range);
      }
      return fresh;              /* 404 vẫn trả 404, không trả HTML thay thế */
    } catch (err) {
      return Response.error();   /* mất mạng và chưa lưu: báo lỗi đúng loại tệp */
    }
  })());
});
