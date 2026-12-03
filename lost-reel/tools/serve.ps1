param([string]$Root, [int]$Port = 8777)
# Small static file server for the activity.
# Serves this laptop (http://localhost:8777) AND phones on the same Wi-Fi (http://<laptop Wi-Fi address>:8777),
# so phones can join before the join page is published online.
# The first time it runs, Windows may ask whether PowerShell may use the network: tick "Private networks" and Allow.
# GET /lan.json tells the page this laptop's Wi-Fi address, for the lobby's QR code.
$types = @{ '.html'='text/html; charset=utf-8'; '.js'='text/javascript; charset=utf-8'; '.css'='text/css; charset=utf-8'; '.json'='application/json';
  '.jpg'='image/jpeg'; '.jpeg'='image/jpeg'; '.png'='image/png'; '.svg'='image/svg+xml'; '.mp4'='video/mp4'; '.webm'='video/webm'; '.txt'='text/plain; charset=utf-8'; '.ico'='image/x-icon'; '.pdf'='application/pdf' }
$Root = [IO.Path]::GetFullPath($Root.TrimEnd('\', '.') + '\')

function Get-LanAddresses {
  # IPv4 addresses of connected adapters that have a default gateway (the Wi-Fi or Ethernet in use).
  try {
    @(Get-NetIPConfiguration -ErrorAction Stop | Where-Object { $_.IPv4DefaultGateway -and $_.NetAdapter.Status -eq 'Up' } |
      ForEach-Object { $_.IPv4Address.IPAddress } | Where-Object { $_ -and $_ -notlike '169.254.*' })
  } catch { @() }
}
$lan = Get-LanAddresses; $lanAt = [DateTime]::UtcNow

function Send-Response($stream, [int]$code, [string]$type, [byte[]]$body, [int64]$from, [int64]$count, [string]$extra, [bool]$headOnly) {
  $reason = @{ 200 = 'OK'; 206 = 'Partial Content'; 404 = 'Not Found'; 416 = 'Range Not Satisfiable'; 400 = 'Bad Request' }[$code]
  $h = "HTTP/1.1 $code $reason`r`nContent-Type: $type`r`nContent-Length: $count`r`nCache-Control: no-store`r`nAccept-Ranges: bytes`r`nAccess-Control-Allow-Origin: *`r`nConnection: close`r`n$extra`r`n"
  $hb = [Text.Encoding]::ASCII.GetBytes($h)
  $stream.Write($hb, 0, $hb.Length)
  if (-not $headOnly -and $count -gt 0) { $stream.Write($body, [int]$from, [int]$count) }
  $stream.Flush()
}

function Invoke-Request($client) {
  $client.ReceiveTimeout = 3000; $client.SendTimeout = 60000
  $stream = $client.GetStream()
  $buf = New-Object byte[] 16384; $sb = New-Object Text.StringBuilder
  while ($sb.ToString().IndexOf("`r`n`r`n") -lt 0 -and $sb.Length -lt 65536) {
    $n = $stream.Read($buf, 0, $buf.Length); if ($n -le 0) { break }
    [void]$sb.Append([Text.Encoding]::ASCII.GetString($buf, 0, $n))
  }
  $lines = $sb.ToString() -split "`r`n"
  $first = $lines[0] -split ' '
  if ($first.Count -lt 2) { return }
  $method = $first[0]; $target = $first[1]; $headOnly = ($method -eq 'HEAD')
  $rangeHdr = ''; foreach ($ln in $lines) { if ($ln -match '^Range:\s*(.+)$') { $rangeHdr = $Matches[1].Trim() } }
  $rel = [Uri]::UnescapeDataString((($target -split '\?')[0]).TrimStart('/'))
  if ($rel -eq 'lan.json') {
    if (([DateTime]::UtcNow - $script:lanAt).TotalSeconds -gt 30) { $script:lan = Get-LanAddresses; $script:lanAt = [DateTime]::UtcNow }
    $json = '{"port":' + $Port + ',"ips":[' + ((@($script:lan) | ForEach-Object { '"' + $_ + '"' }) -join ',') + ']}'
    $b = [Text.Encoding]::UTF8.GetBytes($json)
    Send-Response $stream 200 'application/json' $b 0 $b.Length '' $headOnly; return
  }
  if (-not $rel) { $rel = 'index.html' }
  $full = [IO.Path]::GetFullPath((Join-Path $Root $rel))
  if (Test-Path -LiteralPath $full -PathType Container) { $full = Join-Path $full 'index.html' }
  if (-not $full.StartsWith($Root, [StringComparison]::OrdinalIgnoreCase) -or -not (Test-Path -LiteralPath $full -PathType Leaf)) {
    $b = [Text.Encoding]::UTF8.GetBytes('Not found'); Send-Response $stream 404 'text/plain' $b 0 $b.Length '' $headOnly; return
  }
  $ext = [IO.Path]::GetExtension($full).ToLower()
  $type = if ($types.ContainsKey($ext)) { $types[$ext] } else { 'application/octet-stream' }
  $bytes = [IO.File]::ReadAllBytes($full); $len = [int64]$bytes.Length
  if ($rangeHdr -match '^bytes=(\d*)-(\d*)$') {
    if ($Matches[1]) { $s = [int64]$Matches[1]; $e = if ($Matches[2]) { [int64]$Matches[2] } else { $len - 1 } }
    else { $s = [math]::Max(0, $len - [int64]$Matches[2]); $e = $len - 1 }
    if ($e -ge $len) { $e = $len - 1 }
    if ($s -gt $e) { Send-Response $stream 416 $type $bytes 0 0 "Content-Range: bytes */$len`r`n" $headOnly; return }
    Send-Response $stream 206 $type $bytes $s ($e - $s + 1) "Content-Range: bytes $s-$e/$len`r`n" $headOnly
  } else {
    Send-Response $stream 200 $type $bytes 0 $len '' $headOnly
  }
}

$listener = [Net.Sockets.TcpListener]::new([Net.IPAddress]::Any, $Port)
$listener.Start()
Write-Host "Serving $Root"
Write-Host "  this laptop:  http://localhost:$Port/"
foreach ($ip in $lan) { Write-Host "  phones on the same Wi-Fi:  http://${ip}:$Port/join/" }

# Browsers sometimes open a connection and send nothing yet; wait for data so one idle socket never blocks the rest.
$waiting = New-Object System.Collections.ArrayList
while ($true) {
  while ($listener.Pending()) { [void]$waiting.Add([pscustomobject]@{ c = $listener.AcceptTcpClient(); t = [DateTime]::UtcNow }) }
  foreach ($w in @($waiting)) {
    $ready = $false
    try { $ready = $w.c.Available -gt 0 } catch {}
    if ($ready) {
      $waiting.Remove($w)
      try { Invoke-Request $w.c } catch {} finally { try { $w.c.Close() } catch {} }
    } elseif (([DateTime]::UtcNow - $w.t).TotalSeconds -gt 15) {
      $waiting.Remove($w); try { $w.c.Close() } catch {}
    }
  }
  if ($waiting.Count -eq 0 -and -not $listener.Pending()) { Start-Sleep -Milliseconds 4 } else { Start-Sleep -Milliseconds 1 }
}
