@echo off
setlocal
cd /d "%~dp0"
echo.
echo  CS2 Offline - rebuilding game files (about 6 GB, one time)...
echo.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0Rebuild.ps1"
if errorlevel 1 (
  echo.
  echo  Rebuild failed. The message above says which file is missing or corrupt.
  echo.
  pause
)
endlocal
