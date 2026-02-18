@echo off
echo Installing react-router-dom...
call npm install react-router-dom --save
echo Verifying installation...
if exist node_modules\react-router-dom (
    echo react-router-dom installed successfully.
    echo Starting development server...
    npm run dev
) else (
    echo Installation failed.
    pause
)
