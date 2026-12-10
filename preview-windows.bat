@echo off
setlocal
cd /d "%~dp0"
title thegoated.ara-portfolio - Local Preview

set "LOCAL_HOST=thegoated.ara-portfolio"
set "HOSTS_FILE=%SystemRoot%\System32\drivers\etc\hosts"

echo ========================================================
echo   Althea Tiara Cleofas (Ara) - Portfolio Local Preview
echo   Project: %LOCAL_HOST%
echo ========================================================
echo.

where node >nul 2>nul
if %errorlevel% neq 0 (
  echo [ERROR] Node.js was not found on this computer.
  echo.
  echo Please install Node.js LTS for Windows from:
  echo   https://nodejs.org
  echo.
  echo After installing Node.js, close this window and run preview-windows.bat again.
  pause
  exit /b 1
)

where npm >nul 2>nul
if %errorlevel% neq 0 (
  echo [ERROR] npm was not found on this computer.
  echo.
  echo Please reinstall Node.js LTS from https://nodejs.org so npm is included,
  echo then run preview-windows.bat again.
  pause
  exit /b 1
)

for /f "delims=" %%v in ('node -v') do set "NODE_VER=%%v"
for /f "delims=" %%v in ('call npm -v') do set "NPM_VER=%%v"
echo Detected Node.js %NODE_VER% and npm v%NPM_VER%.
echo.

if not exist "node_modules" (
  echo Installing required packages for first-time setup...
  echo This may take a minute on the first run.
  echo.
  call npm install
  if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Failed to install project dependencies.
    echo Please check your internet connection and try running "npm install" manually.
    pause
    exit /b 1
  )
  echo.
)

:check_hosts
set "HOSTS_OK=0"
findstr /i /c:"%LOCAL_HOST%" "%HOSTS_FILE%" >nul 2>nul
if %errorlevel% equ 0 set "HOSTS_OK=1"

if "%HOSTS_OK%"=="1" goto check_port80

echo [SETUP NEEDED] Local hostname "%LOCAL_HOST%" is not in your Windows hosts file yet.
net session >nul 2>nul
if %errorlevel% neq 0 goto hosts_not_admin

echo Running as Administrator. Adding "127.0.0.1 %LOCAL_HOST%" to Windows hosts file...
powershell -NoProfile -Command "$h='%HOSTS_FILE%'; $c=Get-Content -Raw $h; if ($c -and -not $c.EndsWith([Environment]::NewLine)) { Add-Content -Path $h -Value '' }; Add-Content -Path $h -Value '127.0.0.1 %LOCAL_HOST%'" >nul 2>nul
findstr /i /c:"%LOCAL_HOST%" "%HOSTS_FILE%" >nul 2>nul
if %errorlevel% equ 0 (
  ipconfig /flushdns >nul 2>nul
  echo [OK] Added "127.0.0.1 %LOCAL_HOST%" to %HOSTS_FILE%.
  echo.
  set "HOSTS_OK=1"
  goto check_port80
)

echo [WARNING] Could not update %HOSTS_FILE% automatically.
echo.

:hosts_not_admin
echo To use http://%LOCAL_HOST% without a port number:
echo   Option A: Right-click preview-windows.bat and select "Run as administrator"
echo             so this script can add the hosts entry automatically.
echo   Option B: Open Notepad as Administrator, open:
echo               %HOSTS_FILE%
echo             and add this line at the bottom:
echo               127.0.0.1 %LOCAL_HOST%
echo.

:check_port80
set "PORT80_IN_USE=0"
set "PORT80_PID="
for /f "tokens=5" %%p in ('netstat -ano -p tcp ^| findstr /r /c:":80 .*LISTENING"') do (
  set "PORT80_IN_USE=1"
  set "PORT80_PID=%%p"
)

if "%PORT80_IN_USE%"=="0" goto decide_launch

echo [WARNING] Port 80 is currently in use by another application (PID: %PORT80_PID%).
echo Port 80 must be free so http://%LOCAL_HOST% works without a port number.
echo.
echo Process using port 80:
tasklist /FI "PID eq %PORT80_PID%" 2>nul
echo.
echo Common causes on Windows 11:
echo   - IIS / World Wide Web Publishing Service (run "net stop w3svc" in Admin CMD)
echo   - XAMPP, WAMP, Laragon, Apache, or Nginx
echo   - Another local web server or Docker container
echo.
echo See WEBSITE-SETUP.md for full troubleshooting steps.
echo.

:decide_launch
if "%HOSTS_OK%"=="1" if "%PORT80_IN_USE%"=="0" goto start_custom_host

echo Cannot launch on http://%LOCAL_HOST% yet because hosts/port 80 setup is incomplete.
choice /C YN /M "Start temporary fallback preview on http://localhost:3000 instead"
if %errorlevel% equ 1 goto start_fallback
echo.
echo Exiting. Fix the hosts entry / free port 80, then run preview-windows.bat again.
pause
exit /b 0

:start_custom_host
echo Starting local preview server on port 80...
echo Local preview URL: http://%LOCAL_HOST%
echo.
echo Tip: Keep this window open while previewing. Press Ctrl+C to stop the server.
echo.
start "" /b cmd /c "timeout /t 2 /nobreak >nul && start http://%LOCAL_HOST%"
call npm run dev:local-domain
if %errorlevel% equ 0 exit /b 0

echo.
echo [ERROR] Could not start the server on port 80 (Windows may require Administrator rights
echo         or another service reserved port 80).
echo.
choice /C YN /M "Start temporary fallback preview on http://localhost:3000 instead"
if %errorlevel% equ 1 goto start_fallback
pause
exit /b 1

:start_fallback
echo.
echo Starting fallback preview server on port 3000...
echo Local preview URL: http://localhost:3000
echo.
echo Tip: Keep this window open while previewing. Press Ctrl+C to stop the server.
echo.
start "" /b cmd /c "timeout /t 2 /nobreak >nul && start http://localhost:3000"
call npm run dev
if %errorlevel% neq 0 (
  echo.
  echo [ERROR] The local development server stopped unexpectedly.
  echo Check if port 3000 is already in use or run "npx vite --port 3001".
  pause
  exit /b 1
)
