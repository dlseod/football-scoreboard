@echo off
chcp 65001 >nul
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 goto NO_NODE
node server.mjs --open
pause
exit /b 0

:NO_NODE
echo [오류] Node.js가 설치되어 있지 않습니다.
echo Node.js 설치 후 다시 실행해 주세요: https://nodejs.org
pause
exit /b 1
