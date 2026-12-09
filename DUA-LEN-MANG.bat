@echo off
title Ban Lang So - dua len mang
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0cong-cu\DUA-LEN-MANG.ps1"
if errorlevel 1 pause
