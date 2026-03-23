@echo off
chcp 65001 >nul 2>nul
title TypeScript Learning App

cd /d "%~dp0"

if not exist "node_modules" (
    echo First time setup - running setup.bat...
    call setup.bat
    if %errorlevel% neq 0 exit /b 1
)

if not exist "client\dist" (
    echo Building frontend...
    cd client
    call npm run build
    cd ..
)

echo.
echo ========================================
echo   TypeScript Learning App
echo ========================================
echo.
echo   Open in browser:
echo   http://localhost:3000
echo.
echo   Press Ctrl+C to stop.
echo ========================================
echo.

start "" http://localhost:3000
node server.js
