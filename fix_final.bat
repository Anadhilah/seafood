@echo off
echo Running fix...
if exist "src\assets\dummy.txt" del /f /q "src\assets\dummy.txt"
if exist "src\assets\logo.jpg" del /f /q "src\assets\logo.jpg"

:: Try to remove empty assets folder if it exists
if exist "src\assets" rmdir "src\assets"

:: If assets folder gone/renamed, try to rename Images to assets
if not exist "src\assets" (
    if exist "src\Images" (
        ren "src\Images" "assets"
        echo Renamed Images to assets
    )
)

:: If rename failed or assets folder still missing, create it
if not exist "src\assets" mkdir "src\assets"

:: Ensure logo.jpg exists inside
if exist "src\assets\logo.png" ren "src\assets\logo.png" "logo.jpg"
if not exist "src\assets\logo.jpg" (
    if exist "src\Images\logo.png" copy "src\Images\logo.png" "src\assets\logo.jpg"
    if exist "src\Images\logo.jpg" copy "src\Images\logo.jpg" "src\assets\logo.jpg"
)

echo DONE
