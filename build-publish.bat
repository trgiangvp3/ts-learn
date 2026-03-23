@echo off
chcp 65001 >nul 2>nul
title Build and Publish

cd /d "%~dp0"

echo.
echo [BUILD] Building frontend...
cd client
call npm run build
if %errorlevel% neq 0 (
    echo [ERROR] Build failed!
    pause
    exit /b 1
)
cd ..
echo [OK] Frontend built.
echo.

set "PUBLISH_DIR=%~dp0publish"
if exist "%PUBLISH_DIR%" rmdir /s /q "%PUBLISH_DIR%"
mkdir "%PUBLISH_DIR%"

echo [COPY] Copying files...

copy "server.js" "%PUBLISH_DIR%\" >nul
copy "package.json" "%PUBLISH_DIR%\" >nul
copy "setup.bat" "%PUBLISH_DIR%\" >nul
copy "start.bat" "%PUBLISH_DIR%\" >nul
copy ".gitignore" "%PUBLISH_DIR%\" >nul

xcopy "lessons" "%PUBLISH_DIR%\lessons\" /e /i /q >nul

mkdir "%PUBLISH_DIR%\client"
xcopy "client\dist" "%PUBLISH_DIR%\client\dist\" /e /i /q >nul
copy "client\package.json" "%PUBLISH_DIR%\client\" >nul

if exist "docs" xcopy "docs" "%PUBLISH_DIR%\docs\" /e /i /q >nul

echo [OK] Done.
echo.
echo Output: %PUBLISH_DIR%
echo.
echo Next steps:
echo   1. Zip the "publish" folder
echo   2. Send to users
echo   3. Users run "setup.bat" then "start.bat"
echo.
pause
