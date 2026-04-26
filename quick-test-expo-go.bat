@echo off
REM Quick Expo Go Testing - No APK needed, instant testing
cd /d "c:\SMB APP\mobile-app"

echo.
echo ╔════════════════════════════════════════════════════════════════╗
echo ║   SMB Listing App - Expo Go Quick Test                         ║
echo ║   No APK file needed - Test directly on your phone!           ║
echo ╚════════════════════════════════════════════════════════════════╝
echo.
echo Installing dependencies...
call npm install --legacy-peer-deps

if errorlevel 1 (
    echo.
    echo ❌ ERROR: Failed to install dependencies
    echo Run: npm cache clean --force
    pause
    exit /b 1
)

echo.
echo ✅ Dependencies installed!
echo.
echo ======================================
echo Starting Expo Development Server...
echo ======================================
echo.
echo 📱 Next Steps:
echo    1. Install 'Expo Go' app from Play Store or App Store
echo    2. Open Expo Go on your phone
echo    3. Scan the QR code below with camera/Expo Go
echo    4. App will load directly on your phone!
echo.
echo 💡 Tip: Press 'w' to open in web browser
echo         Press 'i' for iOS simulator (Mac only)
echo         Press 'a' for Android Emulator
echo.

call npm start --legacy-peer-deps

pause
