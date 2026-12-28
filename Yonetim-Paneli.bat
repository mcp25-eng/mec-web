@echo off
chcp 65001 >nul
cd /d "%~dp0"
title MEC Yonetim Paneli
node admin\server.mjs --open
pause
