@echo off
cd /d "%~dp0"
echo Kutubxonalar ornatilmoqda...
call npm install
echo.
echo Sayt ishga tushirilmoqda...
call npm run dev -- --open
pause
