@echo off
echo.
echo ===========================================
echo  FIXING DEPENDENCY: react-router-dom
echo ===========================================
echo.
echo 1. Stopping any running servers... (optional)
taskkill /IM node.exe /F 2>nul
echo.
echo 2. Installing react-router-dom...
call npm install react-router-dom
echo.
echo 3. Starting development server...
echo.
npm run dev
