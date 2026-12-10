@echo off
chcp 65001 >nul
title gxzsb-zbzz-2027
cd /d "%~dp0"

set "NODE="
for /f "delims=" %%i in ('where node 2^>nul') do if not defined NODE set "NODE=%%i"
if not defined NODE if exist "%USERPROFILE%\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin\node.exe" set "NODE=%USERPROFILE%\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin\node.exe"
if not defined NODE (
  echo [ERROR] Node.js not found.
  echo Install Node.js, or open index.html directly.
  pause
  exit /b 1
)

start "" http://127.0.0.1:8123/
"%NODE%" "%~dp0serve.js"
pause
