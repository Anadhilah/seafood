@echo off
echo Starting forceful move... > move_log.txt
taskkill /F /IM node.exe >> move_log.txt 2>&1
timeout /t 2 /nobreak >> move_log.txt

if exist "src\assets" (
    echo Deleting existing assets folder... >> move_log.txt
    rmdir /S /Q "src\assets" >> move_log.txt 2>&1
)

if not exist "src\assets" (
    echo Creating assets folder... >> move_log.txt
    mkdir "src\assets" >> move_log.txt 2>&1
)

echo Copying files... >> move_log.txt
xcopy "src\Images\*.*" "src\assets\" /E /H /C /I /Y >> move_log.txt 2>&1

if exist "src\assets\image 1.jpg" (
    echo Renaming hero image... >> move_log.txt
    ren "src\assets\image 1.jpg" "hero-bg.jpg" >> move_log.txt 2>&1
)

echo Verifying logo... >> move_log.txt
if exist "src\assets\logo.png" (
    echo SUCCESS: Logo found >> move_log.txt
) else (
    echo ERROR: Logo NOT found >> move_log.txt
)

echo Done. >> move_log.txt
