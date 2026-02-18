@echo off
if not exist "src\assets" mkdir "src\assets"
if exist "src\Images\logo.png" (
    copy "src\Images\logo.png" "src\assets\logo.jpg"
) else if exist "src\Images\logo.jpg" (
    copy "src\Images\logo.jpg" "src\assets\logo.jpg"
)
rmdir /s /q "src\Images"
echo Operations completed.
