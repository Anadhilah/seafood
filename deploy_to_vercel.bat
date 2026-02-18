@echo off
echo ==========================================
echo Starting Deployment Process for Seafood App
echo ==========================================

echo.
echo 1. Running production build...
call npm run build
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [ERROR] Build failed! Please check the errors above.
    pause
    exit /b %ERRORLEVEL%
)

echo.
echo [SUCCESS] Build completed successfully!
echo.

echo 2. Initiating Vercel deployment...
echo You may be asked to log in to Vercel in your browser.
echo Follow the prompts:
echo - Set up and deploy: [Y]
echo - Which scope: [Your Name]
echo - Link to existing project: [N] (unless you have one)
echo - Project Name: [queensons-foods or similar]
echo - Directory: [./] (default is fine)
echo - Build Command: [npm run build] (default is fine)
echo - Output Directory: [dist] (default is fine)
echo.

call npx vercel

echo.
echo ==========================================
echo Deployment process finished.
echo If successful, you should see a Production URL above.
echo ==========================================
pause
