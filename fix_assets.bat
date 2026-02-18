@echo off
if not exist "src\assets" mkdir "src\assets"
copy "src\Images\logo.jpg" "src\assets\logo.jpg"
if exist "src\assets\logo.jpg" (
    echo Logo copied successfully.
) else (
    echo Failed to copy logo.
)
