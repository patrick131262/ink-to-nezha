param([string]$Src, [string]$Out)
# Cuts the five 15-second Foley clips (no spoken words, with their real sound) into the activity's media folder.
# Src = the scratchpad folder holding yt_dl\ and vid_dl\ downloads; Out = 04_Activity\media
$ff = Join-Path $env:LOCALAPPDATA 'Microsoft\WinGet\Links\ffmpeg.exe'
$clips = @(
  # name, source file, start (s), crop, poster offset
  # Every clip: no talking, and every sound can be made with voices and classroom objects.
  # The fx_*.mp4 files are 25-26 s sections (yt-dlp --download-sections "*from-to" --force-keyframes-at-cuts, 720p).
  @('foley1_calabash',   'yt_dl\fx_calabash.mp4',      6.2, 'crop=iw:ih:0:0',      0.5),  # Calabash Brothers (XUhUIoqW2-A, section *2030-2056 = 33:56.3-34:11.3): Third Brother's copper body, the halberd clangs off, the general topples (subtitles: no lines 33:54-34:16)
  @('foley2_bigfish',    'yt_dl\fx_bigfish.mp4',       5.3, 'crop=1280:532:0:94', 10.5),  # Big Fish & Begonia (PfdB7CBqLtA, section *875-900 = 14:40.3-14:55.3): Chun as a red dolphin, caught in the fishing net in a storm (subtitles: no lines 14:38-15:11)
  @('foley3_threemonks', 'yt_dl\fx_monks.mp4',         6.2, 'crop=746:694:264:16', 7.5),  # Three Monks (leNm3iL23BY, section *480-505 = 8:06.2-8:21.2; 7:46-8:01 in 2--2Q3FKG0g): the wooden-fish knocking duel (wordless film)
  @('foley4_blackcat',   'yt_dl\fx_blackcat.mp4',      5.5, 'crop=1202:720:38:0',   12),  # Black Cat Detective ep. 1 (6DG6asCL1Dc, section *1070-1096 = 17:55.5-18:10.5): handcuffs snap shut, chained mice dragged off
  @('foley5_goat',       'yt_dl\pg_ep01.mp4',          484, 'crop=480:272:0:44',   5)   # Pleasant Goat and Big Big Wolf ep. 1 (2005), 8:04-8:19: the wolf sneaks in disguise (burned-in subtitles show no dialogue until 8:21)
)
foreach ($c in $clips) {
  $file = Join-Path $Src $c[1]
  $vf = "$($c[3]),scale=-2:'max(480,min(720,ih))':flags=lanczos,fps=25,fade=t=in:st=0:d=0.3,fade=t=out:st=14.6:d=0.4,format=yuv420p"
  $af = "loudnorm=I=-18:TP=-2:LRA=11,afade=t=in:st=0:d=0.2,afade=t=out:st=14.4:d=0.6"
  & $ff -hide_banner -loglevel error -ss $c[2] -t 15 -i $file -vf $vf -af $af -c:v libx264 -preset slow -crf 23 -maxrate 2500k -bufsize 5000k -c:a aac -b:a 128k -ac 2 -ar 44100 -movflags +faststart -y "$Out\$($c[0]).mp4"
  & $ff -hide_banner -loglevel error -ss ($c[2] + $c[4]) -i $file -frames:v 1 -vf "$($c[3]),scale=640:-2,format=yuvj420p" -q:v 4 -y "$Out\$($c[0]).jpg"
  "{0}: {1:N0} bytes" -f $c[0], (Get-Item "$Out\$($c[0]).mp4").Length
}
