@echo off
chcp 65001 >nul 2>nul
title Setup - TypeScript Learning

echo.
echo ========================================
echo   Setup - TypeScript Learning App
echo ========================================
echo.

where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed!
    echo Download at: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node -v') do set "NODE_VER=%%i"
echo [OK] Node.js %NODE_VER%
echo.

cd /d "%~dp0"

echo [1/3] Installing server packages...
call npm install
if %errorlevel% neq 0 (
    echo [ERROR] Failed to install server packages!
    pause
    exit /b 1
)
echo.

echo [2/3] Installing client packages...
cd client
call npm install
if %errorlevel% neq 0 (
    echo [ERROR] Failed to install client packages!
    pause
    exit /b 1
)
echo.

echo [3/3] Building frontend...
call npm run build
if %errorlevel% neq 0 (
    echo [ERROR] Failed to build frontend!
    pause
    exit /b 1
)
cd ..

echo.
echo ========================================
echo   Setup complete!
echo   Run "start.bat" to start learning.
echo ========================================
echo.
pause
