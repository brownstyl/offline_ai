@echo off
setlocal
title NexusSMS Frontend
set "PATH=C:\Program Files\nodejs;%PATH%"
cd /d "%~dp0"

if not exist "C:\Program Files\nodejs\npm.cmd" (
  echo.
  echo Node.js was not found at C:\Program Files\nodejs
  echo Install Node.js LTS, then run this file again.
  echo.
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo Installing dependencies for the first time...
  call npm.cmd install
  if errorlevel 1 (
    echo.
    echo npm install failed. Press any key to close.
    pause >nul
    exit /b 1
  )
)

echo.
echo Starting NexusSMS frontend...
echo The browser should open at http://localhost:5173
echo Keep this window open. Press Ctrl+C or close it to stop the server.
echo.

call npm.cmd run dev -- --open

if errorlevel 1 (
  echo.
  echo The dev server stopped with an error. Press any key to close.
  pause >nul
)

endlocal
