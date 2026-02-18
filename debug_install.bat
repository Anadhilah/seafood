@echo off
echo Debugging installation... > install_debug.log
echo [1/4] Checking npm version... >> install_debug.log
call npm --version >> install_debug.log 2>&1

echo [2/4] Cleaning cache and removing node_modules... >> install_debug.log
call npm cache clean --force >> install_debug.log 2>&1
if exist node_modules rmdir /s /q node_modules >> install_debug.log 2>&1
if exist package-lock.json del package-lock.json >> install_debug.log 2>&1

echo [3/4] Installing dependencies... >> install_debug.log
call npm install --no-audit --verbose >> install_debug.log 2>&1

echo [4/4] Installation complete (Success or Failure). >> install_debug.log
if %errorlevel% equ 0 (
    echo SUCCESS >> install_debug.log
) else (
    echo FAILURE code %errorlevel% >> install_debug.log
)
