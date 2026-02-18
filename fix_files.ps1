$ErrorActionPreference = "Stop"

# Kill any node processes to free file locks
Stop-Process -Name "node" -Force -ErrorAction SilentlyContinue

# Ensure destination exists
if (-not (Test-Path "src\assets")) {
    New-Item -ItemType Directory -Path "src\assets" | Out-Null
    Write-Host "Created src\assets"
}

# Move files from Images to assets
if (Test-Path "src\Images\*") {
    Move-Item -Path "src\Images\*" -Destination "src\assets" -Force
    Write-Host "Moved files from src\Images to src\assets"
} else {
    Write-Host "No files in src\Images to move"
}

# Rename image 1.jpg if it exists
if (Test-Path "src\assets\image 1.jpg") {
    Rename-Item -Path "src\assets\image 1.jpg" -NewName "hero-bg.jpg" -Force
    Write-Host "Renamed image 1.jpg to hero-bg.jpg"
}

# Remove Images folder if empty
if ((Get-ChildItem "src\Images" -Recurse | Measure-Object).Count -eq 0) {
    Remove-Item "src\Images" -Force -Recurse -ErrorAction SilentlyContinue
    Write-Host "Removed empty src\Images folder"
}

# Verify hero-bg.jpg exists
if (Test-Path "src\assets\hero-bg.jpg") {
    Write-Host "SUCCESS: hero-bg.jpg exists"
} else {
    Write-Host "WARNING: hero-bg.jpg does not exist"
}

# Verify logo.png exists
if (Test-Path "src\assets\logo.png") {
    Write-Host "SUCCESS: logo.png exists"
} else {
    Write-Host "WARNING: logo.png does not exist"
}
