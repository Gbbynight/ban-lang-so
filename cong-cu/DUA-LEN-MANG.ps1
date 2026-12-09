# Bản Làng Số – đưa app lên mạng từ máy tính Windows (miễn phí, qua Cloudflare Tunnel).
# Bấm đúp tệp "DUA-LEN-MANG.bat" để chạy. Không cần cài gì trước: lần đầu tệp này tự tải Node.js và cloudflared.
$ErrorActionPreference = 'Stop'
try { [Console]::OutputEncoding = [Text.Encoding]::UTF8 } catch {}
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$ProgressPreference = 'SilentlyContinue'

$goc = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
Set-Location $goc
$cc = Join-Path $goc '.chay-tren-mang'
New-Item -ItemType Directory -Force -Path $cc | Out-Null

function Bao($s, $mau = 'White') { Write-Host $s -ForegroundColor $mau }

Bao ''
Bao '=== BẢN LÀNG SỐ – ĐƯA LÊN MẠNG ===' 'Cyan'
Bao 'Giữ cửa sổ này MỞ trong suốt thời gian muốn mọi người dùng app.' 'Yellow'
Bao ''

# 1. Node.js (cần bản 22.13 trở lên, có sẵn SQLite)
$node = $null
$nodeMay = Get-Command node -ErrorAction SilentlyContinue
if ($nodeMay) {
  & $nodeMay.Source -e "require('node:sqlite')" 2>$null
  if ($LASTEXITCODE -eq 0) { $node = $nodeMay.Source }
}
if (-not $node) {
  $nodeCo = Get-ChildItem -Path $cc -Filter node.exe -Recurse -ErrorAction SilentlyContinue | Select-Object -First 1
  if ($nodeCo) { $node = $nodeCo.FullName }
}
if (-not $node) {
  Bao 'Lần đầu: đang tải Node.js (khoảng 30 MB, chờ 1–3 phút)...' 'Yellow'
  $ds = Invoke-RestMethod 'https://nodejs.org/dist/index.json'
  $ban = ($ds | Where-Object { $_.version -like 'v22.*' -and $_.lts } | Select-Object -First 1).version
  $kien = if ([Environment]::Is64BitOperatingSystem) { 'win-x64' } else { 'win-x86' }
  $zip = Join-Path $cc 'node.zip'
  Invoke-WebRequest "https://nodejs.org/dist/$ban/node-$ban-$kien.zip" -OutFile $zip -UseBasicParsing
  Expand-Archive -Path $zip -DestinationPath $cc -Force
  Remove-Item $zip
  $node = (Get-ChildItem -Path $cc -Filter node.exe -Recurse | Select-Object -First 1).FullName
}
Bao "Node.js: $(& $node -v)" 'Green'

# 2. cloudflared (tạo đường link https miễn phí)
$cf = Join-Path $cc 'cloudflared.exe'
if (-not (Test-Path $cf)) {
  Bao 'Lần đầu: đang tải cloudflared (khoảng 60 MB)...' 'Yellow'
  $kien = if ([Environment]::Is64BitOperatingSystem) { 'amd64' } else { '386' }
  Invoke-WebRequest "https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-windows-$kien.exe" -OutFile $cf -UseBasicParsing
}

# 3. Lần chạy đầu: tạo mật khẩu ngẫu nhiên cho 3 tài khoản (không dùng mật khẩu thử nghiệm công khai)
$db = Join-Path $goc 'may-chu\du-lieu\ban-lang-so.db'
$tepMk = Join-Path $goc 'MAT-KHAU-BAN-DAU.txt'
if (-not (Test-Path $db)) {
  function MkMoi { $c = 'abcdefghjkmnpqrstuvwxyz'; $s = 'Bls-'; 1..5 | ForEach-Object { $s += $c[(Get-Random -Maximum $c.Length)] }; $s + '-' + (Get-Random -Minimum 1000 -Maximum 9999) }
  $env:MK_ADMIN = MkMoi; $env:MK_GIAOVIEN = MkMoi; $env:MK_HOCVIEN = MkMoi
  @(
    'BẢN LÀNG SỐ – MẬT KHẨU BAN ĐẦU (giữ kín, đừng gửi cho người khác)',
    '',
    "Quản trị viên : admin     / $($env:MK_ADMIN)",
    "Giáo viên     : giaovien  / $($env:MK_GIAOVIEN)",
    "Học viên      : user      / $($env:MK_HOCVIEN)",
    '',
    'Mật khẩu thử nghiệm cũ (Admin@2026...) KHÔNG dùng được trên bản này.',
    'Đăng nhập xong nên bấm "Đổi mật khẩu" để đặt mật khẩu dễ nhớ của mình.'
  ) | Set-Content -Path $tepMk -Encoding UTF8
}

# 4. Chạy máy chủ (cửa sổ riêng)
$env:CHE_DO = 'chinh-thuc'
$env:TIN_PROXY = '1'
$env:BLS_HOST = '127.0.0.1'   # chỉ nhận kết nối từ cloudflared trên chính máy này, máy khác trong mạng LAN không vào thẳng được
$env:PORT = '8080'
$may = Start-Process -FilePath $node -ArgumentList '--no-warnings', 'may-chu\server.js' -WorkingDirectory $goc -PassThru -WindowStyle Minimized
Remove-Item Env:MK_ADMIN, Env:MK_GIAOVIEN, Env:MK_HOCVIEN -ErrorAction SilentlyContinue
Start-Sleep -Seconds 3
if ($may.HasExited) { Bao 'Máy chủ không chạy được (có thể cổng 8080 đang bị chương trình khác dùng). Hãy tắt hết cửa sổ Bản Làng Số rồi thử lại.' 'Red'; Read-Host 'Bấm Enter để đóng'; exit 1 }

# 5. Mở đường link công khai
$log = Join-Path $cc 'cloudflared.log'
if (Test-Path $log) { Remove-Item $log -Force }
$ham = Start-Process -FilePath $cf -ArgumentList 'tunnel', '--no-autoupdate', '--url', 'http://127.0.0.1:8080', '--logfile', "`"$log`"" -PassThru -WindowStyle Hidden
$link = $null
for ($i = 0; $i -lt 60 -and -not $link; $i++) {
  Start-Sleep -Seconds 1
  if (Test-Path $log) {
    $m = Select-String -Path $log -Pattern 'https://[a-z0-9-]+\.trycloudflare\.com' -AllMatches | ForEach-Object { $_.Matches } | Where-Object { $_.Value -ne 'https://api.trycloudflare.com' } | Select-Object -First 1
    if ($m) { $link = $m.Value }
  }
}

Bao ''
if ($link) {
  Bao '===============================================' 'Green'
  Bao ' APP ĐÃ LÊN MẠNG. Gửi đường link này cho mọi người:' 'Green'
  Bao "   $link" 'Cyan'
  Bao '===============================================' 'Green'
  Set-Content -Path (Join-Path $goc 'DUONG-LINK-HIEN-TAI.txt') -Value $link -Encoding UTF8
  Start-Process $link
} else {
  Bao 'Chưa lấy được đường link (mạng chậm hoặc bị chặn). App vẫn chạy trong máy này tại http://localhost:8080' 'Red'
}
if (Test-Path $tepMk) { Bao ''; Bao 'Mật khẩu ban đầu của 3 tài khoản nằm trong tệp MAT-KHAU-BAN-DAU.txt (cùng thư mục).' 'Yellow'; Start-Process notepad.exe $tepMk }
Bao ''
Bao 'Lưu ý: mỗi lần chạy lại, đường link sẽ ĐỔI. Dữ liệu (tài khoản, bài nộp) vẫn giữ nguyên trong máy.' 'Yellow'
Bao 'Muốn TẮT app: bấm Enter trong cửa sổ này.' 'Yellow'
Read-Host | Out-Null
try { Stop-Process -Id $ham.Id -Force } catch {}
try { Stop-Process -Id $may.Id -Force } catch {}
