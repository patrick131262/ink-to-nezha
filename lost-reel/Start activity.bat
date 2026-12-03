@echo off
cd /d "%~dp0"
echo Starting Restore the Lost Reel at http://localhost:8777 ... (close this window to stop)
start "" http://localhost:8777/
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\serve.ps1" -Root "%~dp0." -Port 8777
