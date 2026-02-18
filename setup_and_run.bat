@echo off
echo Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo npm install failed
    pause
    exit /b %errorlevel%
)
echo Dependencies installed successfully.
echo Starting development server...
npm run dev
