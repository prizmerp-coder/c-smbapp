@echo off
REM SMB Listing App - Demo APK Builder Menu
cd /d "c:\SMB APP"

:MENU
cls
echo.
echo ╔════════════════════════════════════════════════════════════════╗
echo ║                                                                ║
echo ║      SMB Listing App - Demo APK Builder                        ║
echo ║      Choose how to build and test your app                    ║
echo ║                                                                ║
echo ╚════════════════════════════════════════════════════════════════╝
echo.
echo.
echo   [1] 🚀 QUICKEST - Expo Go (Test on phone instantly)
echo       ✨ Easiest, no APK file, instant testing
echo       ⏱️  Time: < 1 minute
echo       📋 Info: Tests directly on your phone
echo.
echo.
echo   [2] 📦 RECOMMENDED - EAS Cloud Build (Standalone APK)
echo       ✨ Professional APK, easy to share
echo       ⏱️  Time: 15-20 minutes
echo       📋 Info: Requires free Expo account
echo.
echo.
echo   [3] 🔧 LOCAL BUILD (For developers)
echo       ✨ Full control, offline development
echo       ⏱️  Time: 30+ minutes
echo       📋 Info: Requires Android Studio (15+ GB)
echo.
echo.
echo   [4] 📖 VIEW DETAILED GUIDE
echo       ✨ Full documentation and troubleshooting
echo.
echo.
echo   [0] EXIT
echo.
echo.
set /p CHOICE="Enter your choice (0-4): "

if "%CHOICE%"=="1" (
    call .\quick-test-expo-go.bat
    goto MENU
)

if "%CHOICE%"=="2" (
    call .\build-apk-cloud.bat
    goto MENU
)

if "%CHOICE%"=="3" (
    echo.
    echo Opening Android Studio setup guide...
    echo Please install Android Studio from: https://developer.android.com/studio
    echo Once installed, run: npx expo prebuild --clean
    echo Then: npx react-native build-android
    echo.
    pause
    goto MENU
)

if "%CHOICE%"=="4" (
    if exist .\APK_BUILD_GUIDE.md (
        start .\APK_BUILD_GUIDE.md
    ) else (
        echo.
        echo ❌ Guide not found
    )
    goto MENU
)

if "%CHOICE%"=="0" (
    exit /b 0
)

echo.
echo ❌ Invalid choice. Please enter 0-4.
echo.
pause
goto MENU
