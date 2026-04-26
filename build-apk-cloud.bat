@echo off
REM EAS Cloud Build - Create standalone APK (Requires Expo Account)
cd /d "c:\SMB APP\mobile-app"

echo.
echo ╔════════════════════════════════════════════════════════════════╗
echo ║   SMB Listing App - EAS Cloud Build                            ║
echo ║   Creates standalone Android APK via Expo's cloud service      ║
echo ║   (Requires free Expo account at https://expo.dev)             ║
echo ╚════════════════════════════════════════════════════════════════╝
echo.

echo Step 1: Checking dependencies...
call npm install --legacy-peer-deps

if errorlevel 1 (
    echo.
    echo ❌ ERROR: Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo ✅ Dependencies ready!
echo.
echo Step 2: EAS Setup
echo.
echo Do you have an Expo account?
echo.
echo   Option 1: YES - I'll log in
echo   Option 2: NO - Open signup page now
echo.
set /p CHOICE="Enter your choice (1 or 2): "

if "%CHOICE%"=="2" (
    echo.
    echo Opening Expo signup...
    start https://expo.dev/signup
    echo.
    echo Once you create an account, come back and run this script again.
    echo Then choose Option 1.
    pause
    exit /b 0
)

echo.
echo ======================================
echo Logging in to Expo...
echo ======================================
echo.
call npx eas-cli@latest login

if errorlevel 1 (
    echo.
    echo ❌ ERROR: Login failed
    echo Make sure your email/password is correct
    pause
    exit /b 1
)

echo.
echo ✅ Login successful!
echo.
echo ======================================
echo Building Android APK in cloud...
echo ======================================
echo.
echo This will take 10-15 minutes...
echo The APK will be built on Expo's servers.
echo.

call npx eas-cli@latest build --platform android --wait

if errorlevel 1 (
    echo.
    echo ❌ ERROR: Build failed
    echo Check the error message above
    pause
    exit /b 1
)

echo.
echo ╔════════════════════════════════════════════════════════════════╗
echo ║   ✅ APK BUILD SUCCESSFUL!                                     ║
echo ╚════════════════════════════════════════════════════════════════╝
echo.
echo Download your APK from the link above and install on your Android phone.
echo.
echo To see all your builds:
echo   npx eas-cli@latest build:list
echo.
pause
