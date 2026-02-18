@echo off
if exist node_modules rmdir /s /q node_modules
if exist package-lock.json del package-lock.json
call npm install --no-audit --ignore-scripts --no-bin-links
call npm rebuild
