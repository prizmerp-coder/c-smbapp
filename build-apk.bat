@echo off
cd "c:\SMBAPP\mobile-app"
echo.
echo ======================================
echo SMB Listing App - APK Builder
echo ======================================
echo.
echo Step 1: Installing dependencies...
echo.
call npm install --legacy-peer-deps

if errorlevel 1 (
    echo.
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo Successfully installed dependencies!
echo.
echo ======================================
echo Step 2: Building Android APK (Local)
echo ======================================
echo.
echo This will build the APK on your local machine.
echo Make sure you have Android SDK installed.
echo.
call npx eas build --platform android --local

echo.
echo ======================================
echo Build process completed!
echo ======================================
echo.
echo Your APK should be ready in the dist folder.
pause
