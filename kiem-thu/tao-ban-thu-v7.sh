#!/bin/sh
# Bản sao thử nghiệm V7.1 tại /tmp/v7fix: thêm MP3 THỬ (tiếng bíp) cho MỌI mã âm thanh và ảnh THỬ cho mọi ảnh còn thiếu,
# chỉ để kiểm tra cơ chế phát/hiển thị. KHÔNG đưa vào gói bàn giao. Cần ffmpeg, node, python3 + Pillow.
set -e
SRC=${1:-$(dirname "$0")/..}
rm -rf /tmp/v7fix && mkdir -p /tmp/v7fix && cp -r "$SRC"/. /tmp/v7fix/
cd /tmp/v7fix
ffmpeg -loglevel error -y -f lavfi -i "sine=frequency=660:duration=0.4" -ar 22050 -ac 1 -b:a 32k /tmp/bip.mp3
node -e '
global.window={};require("./js/media.js");require("./js/lo-trinh.js");require("./js/hoc-lieu-v6.js");
const A=Object.assign({},window.BLS_MEDIA.AUDIO);Object.entries(window.BLS_V6.AUDIO).forEach(([k,v])=>{if(!A[k])A[k]=v});
const out=Object.entries(A).map(([k,v])=>`assets/audio/${v[0]}/${k}.mp3`);
window.BLS_LO_TRINH.lessons.forEach(x=>out.push(`assets/audio/bai/${x.audio_ten_bai}.mp3`));
const I=Object.assign({},window.BLS_MEDIA.IMAGES,window.BLS_V6.IMAGES);
require("fs").writeFileSync("/tmp/v7fix-am.txt",out.join("\n"));
require("fs").writeFileSync("/tmp/v7fix-anh.txt",Object.values(I).map(v=>v[0]).join("\n"));'
while read f; do [ -f "$f" ] || { mkdir -p "$(dirname "$f")"; cp /tmp/bip.mp3 "$f"; }; done < /tmp/v7fix-am.txt
python3 - <<'P'
from PIL import Image, ImageDraw
import os
for f in open('/tmp/v7fix-anh.txt').read().split():
    if os.path.exists(f): continue
    os.makedirs(os.path.dirname(f), exist_ok=True)
    im = Image.new('RGB', (600, 600), (220, 235, 225)); d = ImageDraw.Draw(im)
    d.rectangle([20, 20, 580, 580], outline=(22, 92, 67), width=8); d.text((40, 280), 'ANH THU: ' + os.path.basename(f), fill=(0, 0, 0))
    im.save(f, 'WEBP' if f.endswith('.webp') else 'PNG')
P
echo "Âm thanh thử: $(wc -l < /tmp/v7fix-am.txt) mã; ảnh: $(wc -l < /tmp/v7fix-anh.txt)"
