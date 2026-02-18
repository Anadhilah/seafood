@echo off
setlocal
echo ==========================================
echo       Queensons Foods Setup Script
echo ==========================================

echo [1/5] Checking Node.js installation...
node --version
if %errorlevel% neq 0 (
    echo Error: Node.js is not installed or not in PATH.
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo [2/5] Cleaning npm cache...
call npm cache clean --force

echo [3/5] Installing dependencies (this may take a few minutes)...
:: Using --no-audit to speed up and reduce output noise
call npm install --no-audit --loglevel verbose
if %errorlevel% neq 0 (
    echo.
    echo [ERROR] npm install failed!
    echo Please check your internet connection or proxy settings.
    pause
    exit /b %errorlevel%
)

echo [4/5] Verifying installation...
if not exist "node_modules\.bin\vite.cmd" (
    echo.
    echo [ERROR] vite binary not found in node_modules!
    echo Installation appeared to succeed but files are missing.
    pause
    exit /b 1
)

echo [5/5] Starting development server...
echo.
echo The application should open in your browser shortly...
echo Press Ctrl+C to stop the server.
echo.
call npm run dev

endlocal
