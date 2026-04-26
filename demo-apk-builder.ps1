# SMB Listing App - Demo APK Builder (PowerShell)
# Run: Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope Process; .\demo-apk-builder.ps1

param(
    [Parameter(ValueFromRemainingArguments=$true)]
    [string[]]$args
)

function Show-Menu {
    Clear-Host
    Write-Host "`n" -ForegroundColor White
    Write-Host "╔════════════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
    Write-Host "║                                                                ║" -ForegroundColor Cyan
    Write-Host "║      SMB Listing App - Demo APK Builder                        ║" -ForegroundColor Cyan
    Write-Host "║      Choose how to build and test your app                    ║" -ForegroundColor Cyan
    Write-Host "║                                                                ║" -ForegroundColor Cyan
    Write-Host "╚════════════════════════════════════════════════════════════════╝" -ForegroundColor Cyan
    Write-Host ""
    Write-Host ""
    Write-Host "   [1] 🚀 QUICKEST - Expo Go (Test on phone instantly)" -ForegroundColor Green
    Write-Host "       ✨ Easiest, no APK file, instant testing" -ForegroundColor DarkGray
    Write-Host "       ⏱️  Time: < 1 minute" -ForegroundColor DarkGray
    Write-Host ""
    Write-Host ""
    Write-Host "   [2] 📦 RECOMMENDED - EAS Cloud Build (Standalone APK)" -ForegroundColor Green
    Write-Host "       ✨ Professional APK, easy to share" -ForegroundColor DarkGray
    Write-Host "       ⏱️  Time: 15-20 minutes" -ForegroundColor DarkGray
    Write-Host ""
    Write-Host ""
    Write-Host "   [3] 🔧 LOCAL BUILD (For developers)" -ForegroundColor Green
    Write-Host "       ✨ Full control, offline development" -ForegroundColor DarkGray
    Write-Host "       ⏱️  Time: 30+ minutes" -ForegroundColor DarkGray
    Write-Host ""
    Write-Host ""
    Write-Host "   [4] 📖 VIEW DETAILED GUIDE" -ForegroundColor Green
    Write-Host ""
    Write-Host ""
    Write-Host "   [0] EXIT" -ForegroundColor Red
    Write-Host ""
    Write-Host ""
}

function Start-ExpoGo {
    Write-Host "Installing dependencies..." -ForegroundColor Yellow
    Set-Location "c:\SMB APP\mobile-app"
    npm install --legacy-peer-deps
    
    Write-Host "`n✅ Dependencies installed!`n" -ForegroundColor Green
    Write-Host "📱 Starting Expo Development Server..." -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Next Steps:" -ForegroundColor Yellow
    Write-Host "  1. Install 'Expo Go' app from Play Store or App Store" -ForegroundColor White
    Write-Host "  2. Open Expo Go on your phone" -ForegroundColor White
    Write-Host "  3. Scan the QR code below with camera/Expo Go" -ForegroundColor White
    Write-Host "  4. App will load directly on your phone!" -ForegroundColor White
    Write-Host ""
    Write-Host "Tip: Press 'w' for web, 'i' for iOS, 'a' for Android Emulator" -ForegroundColor Gray
    Write-Host ""
    Write-Host "════════════════════════════════════════════" -ForegroundColor Cyan
    Write-Host ""
    
    npm start
}

function Start-CloudBuild {
    Set-Location "c:\SMB APP\mobile-app"
    
    Write-Host "Installing dependencies..." -ForegroundColor Yellow
    npm install --legacy-peer-deps -q
    
    Write-Host "`n✅ Dependencies installed!`n" -ForegroundColor Green
    Write-Host "Do you have an Expo account?" -ForegroundColor Yellow
    Write-Host "  [Y] Yes - I'll log in" -ForegroundColor Green
    Write-Host "  [N] No - Open signup page now" -ForegroundColor Green
    
    $choice = Read-Host "`nChoice (Y/N)"
    
    if ($choice -eq "N" -or $choice -eq "n") {
        Write-Host "Opening Expo signup..." -ForegroundColor Cyan
        Start-Process "https://expo.dev/signup"
        Write-Host "Create your account, then run this script again and choose [Y]" -ForegroundColor Yellow
        return
    }
    
    Write-Host "`nLogging in to Expo..." -ForegroundColor Cyan
    npx eas-cli@latest login
    
    Write-Host "`nBuilding Android APK in cloud..." -ForegroundColor Cyan
    Write-Host "This will take 10-15 minutes..." -ForegroundColor Gray
    npx eas-cli@latest build --platform android --wait
    
    Write-Host "`n✅ APK Build Successful!" -ForegroundColor Green
}

function Main {
    while ($true) {
        Show-Menu
        $choice = Read-Host "Enter your choice (0-4)"
        
        switch ($choice) {
            "1" {
                Start-ExpoGo
                break
            }
            "2" {
                Start-CloudBuild
                break
            }
            "3" {
                Write-Host "Setup Android Studio Build:" -ForegroundColor Cyan
                Write-Host "1. Install: https://developer.android.com/studio" -ForegroundColor White
                Write-Host "2. Run: npx expo prebuild --clean" -ForegroundColor White
                Write-Host "3. Run: npx react-native build-android" -ForegroundColor White
                Read-Host "`nPress Enter to continue"
                break
            }
            "4" {
                if (Test-Path "c:\SMB APP\APK_BUILD_GUIDE.md") {
                    Invoke-Item "c:\SMB APP\APK_BUILD_GUIDE.md"
                }
                break
            }
            "0" {
                exit
            }
            default {
                Write-Host "`n❌ Invalid choice" -ForegroundColor Red
                Read-Host "Press Enter to continue"
            }
        }
    }
}

Main
