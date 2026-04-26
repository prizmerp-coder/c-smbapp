#!/usr/bin/env powershell
# SMB Listing App - Interactive Live Demo
# Run without Node.js installation

Clear-Host

# Color codes
$cyan = "`e[36m"
$green = "`e[32m"
$yellow = "`e[33m"
$red = "`e[31m"
$blue = "`e[34m"
$bright = "`e[1m"
$reset = "`e[0m"

$screens = @(
    @{
        title = "SCREEN 1: SPLASH SCREEN"
        image = @"
    ┌─────────────────────────────────────┐
    │                                     │
    │          📱 SMB LISTING 📱          │
    │                                     │
    │      🏢 Small Business App 🏢      │
    │                                     │
    │        Loading your app...          │
    │        ⏳ ⏳ ⏳ [########    ]       │
    │                                     │
    │       Welcome! Starting up...       │
    │                                     │
    └─────────────────────────────────────┘
"@
        description = "Shows app logo and loading animation (2 seconds)`nAuto-redirects based on login status"
    },
    @{
        title = "SCREEN 2: LOGIN PAGE"
        image = @"
    ┌─────────────────────────────────────────┐
    │                                         │
    │      🏢 SMB LISTING - LOGIN 🏢        │
    │                                         │
    │    📱 Welcome Back!                     │
    │                                         │
    │    Enter your mobile number:            │
    │                                         │
    │    ┌─────────────────────────────────┐ │
    │    │ +91  [ 9876543210           ]   │ │
    │    └─────────────────────────────────┘ │
    │                                         │
    │         [SEND OTP]                      │
    │                                         │
    │    New to SMB? [CREATE ACCOUNT]         │
    │                                         │
    └─────────────────────────────────────────┘
"@
        description = "User enters phone number`nTest phone: 9876543210"
    },
    @{
        title = "SCREEN 3: OTP VERIFICATION"
        image = @"
    ┌─────────────────────────────────────────┐
    │                                         │
    │    📩 VERIFY OTP 📩                    │
    │                                         │
    │    We sent a 6-digit code to:          │
    │    9876543210                          │
    │                                         │
    │    Enter code:                          │
    │    ┌─────────────────────────────────┐ │
    │    │ [ 1 ][ 2 ][ 3 ][ 4 ][ 5 ][ 6 ]│ │
    │    └─────────────────────────────────┘ │
    │                                         │
    │    ⏱️  Expires in: 4:32                │
    │                                         │
    │    [VERIFY CODE]  [RESEND CODE]         │
    │                                         │
    └─────────────────────────────────────────┘
"@
        description = "User enters 6-digit OTP code`nTest OTP: 123456"
    },
    @{
        title = "SCREEN 4: CHOOSE YOUR ROLE"
        image = @"
    ┌─────────────────────────────────────────┐
    │                                         │
    │      👤 COMPLETE YOUR PROFILE 👤      │
    │                                         │
    │    Who are you?                         │
    │                                         │
    │    [🔴] LISTING USER                   │
    │        Browse & search businesses      │
    │        Contact via WhatsApp            │
    │                                         │
    │    [⚪] BUSINESS CUSTOMER               │
    │        Create & manage listings        │
    │        View analytics charts           │
    │        Track inquiries                 │
    │                                         │
    │    [⚪] ADMIN USER                      │
    │        System administration           │
    │        View all statistics             │
    │        Manage users & ads              │
    │                                         │
    │         [COMPLETE REGISTRATION]         │
    │                                         │
    └─────────────────────────────────────────┘
"@
        description = "User selects their role`nEach role has different features and dashboards"
    },
    @{
        title = "SCREEN 5A: LISTING USER - BROWSE (AD PHASE)"
        image = @"
    ┌──────────────────────────────────────────┐
    │                                          │
    │  📢 FEATURED ADVERTISEMENT 📢           │
    │                                          │
    │  ┌────────────────────────────────────┐ │
    │  │                                    │ │
    │  │     🔥 GET 50% OFF ON ALL 🔥      │ │
    │  │     ✨ PREMIUM ELECTRONICS ✨     │ │
    │  │                                    │ │
    │  │        Visit ABC Electronics       │ │
    │  │      📞 Call: 9999999999          │ │
    │  │                                    │ │
    │  └────────────────────────────────────┘ │
    │                                          │
    │  ⏱️  Ad displaying for:  [█████████ ]  │
    │     Time left: 0:08 seconds             │
    │                                          │
    │  [SKIP AD]  [CLOSE]                     │
    │                                          │
    └──────────────────────────────────────────┘
"@
        description = "Ads play for 10-15 seconds before listings appear`nAdmin controls when ads show`nEvery ad view is tracked"
    },
    @{
        title = "SCREEN 5B: LISTING USER - BUSINESS LISTINGS"
        image = @"
    ┌──────────────────────────────────────────┐
    │ 🔍 Search | 📁 Categories | ⚙️  Menu    │
    ├──────────────────────────────────────────┤
    │                                          │
    │ Business Listings - Showing 5 of 342    │
    │                                          │
    │  ┌────────────────────────────────────┐ │
    │  │  🏪 ABC Electronics Store          │ │
    │  │  ⭐⭐⭐⭐⭐                         │ │
    │  │                                    │ │
    │  │  📍 Category: Electronics          │ │
    │  │  📝 Best prices on gadgets!        │ │
    │  │  👤 Owner: Raj Kumar               │ │
    │  │  📍 Lokhandwala, Mumbai            │ │
    │  │                                    │ │
    │  │  [💬 WHATSAPP]  [📞 CALL]  [📧]   │ │
    │  └────────────────────────────────────┘ │
    │                    ↓ Swipe for more...   │
    │  ┌────────────────────────────────────┐ │
    │  │  🧥 Fashion House Store            │ │
    │  │  ⭐⭐⭐⭐                           │ │
    │  │  📍 Category: Clothing             │ │
    │  │  📝 Latest collection available    │ │
    │  │  [💬 WHATSAPP]  [📞 CALL]  [📧]   │ │
    │  └────────────────────────────────────┘ │
    │                                          │
    └──────────────────────────────────────────┘
"@
        description = "Listings appear after ads`nEach click tracked for business owner analytics`nWhatsApp opens chat with pre-filled message"
    },
    @{
        title = "SCREEN 5C: LISTING USER - SEARCH BY CATEGORY"
        image = @"
    ┌──────────────────────────────────────────┐
    │                                          │
    │   🔎 SEARCH BY CATEGORY 🔎             │
    │                                          │
    │  Select one or more:                     │
    │                                          │
    │  [🔴] Electronics    [🔴] Clothing      │
    │  [⚪] Restaurants     [⚪] Healthcare    │
    │  [🔴] Real Estate     [⚪] Education    │
    │  [⚪] Services        [🔴] Automotive   │
    │  [⚪] Home Decor      [⚪] Travel       │
    │                                          │
    │  [JEWELRY]  [AUTOMOTIVE]  [BEAUTY]      │
    │                                          │
    │         [SEARCH]  [CLEAR ALL]           │
    │                                          │
    │  📊 Results: 156 businesses found       │
    │                                          │
    └──────────────────────────────────────────┘
"@
        description = "Filter 1000+ businesses by category`nInstant search and filtering`nMultiple categories supported"
    },
    @{
        title = "SCREEN 6A: BUSINESS CUSTOMER - MY LISTINGS"
        image = @"
    ┌──────────────────────────────────────────┐
    │ My Listings          [➕ NEW LISTING]   │
    ├──────────────────────────────────────────┤
    │                                          │
    │  ┌────────────────────────────────────┐ │
    │  │  📦 ABC Electronics Store          │ │
    │  │  Status: [🟢 ACTIVE]               │ │
    │  │  Premium: [⭐ YES]                 │ │
    │  │                                    │ │
    │  │  📊 STATS TODAY:                   │ │
    │  │  • Views: 342                      │ │
    │  │  • WhatsApp Messages: 12           │ │
    │  │  • Calls: 5                        │ │
    │  │  • Emails: 3                       │ │
    │  │                                    │ │
    │  │  ⏰ Expires: 45 days (✅ Good)     │ │
    │  │                                    │ │
    │  │  [✏️ EDIT] [📊 ANALYTICS] [❌ ]   │ │
    │  └────────────────────────────────────┘ │
    │                                          │
    │  ┌────────────────────────────────────┐ │
    │  │  🧥 Fashion House Store            │ │
    │  │  Status: [🟡 EXPIRED SOON]         │ │
    │  │  ⏰ Expires: 7 days (⚠️  RENEW!)   │ │
    │  │  [✏️ EDIT] [📊 ANALYTICS] [❌ ]   │ │
    │  └────────────────────────────────────┘ │
    │                                          │
    └──────────────────────────────────────────┘
"@
        description = "Business owner sees all their listings`nDaily stats visible (views, messages, calls)`nExpiry alerts show which need renewal"
    },
    @{
        title = "SCREEN 6B: BUSINESS CUSTOMER - ANALYTICS DASHBOARD"
        image = @"
    ┌──────────────────────────────────────────┐
    │              ANALYTICS                   │
    │     [📅 WEEKLY SELECTED] / 📅 MONTHLY   │
    ├──────────────────────────────────────────┤
    │                                          │
    │  ▬▬▬ THIS WEEK PERFORMANCE ▬▬▬         │
    │                                          │
    │  👁️ VIEWS    💬 WHATSAPP  📞 CALLS     │
    │  342        128            45            │
    │                                          │
    │  📈 CLICK TREND CHART:                   │
    │                                          │
    │  Clicks                                  │
    │   100│                                  │
    │    80│        ╱╲      ╱╲                │
    │    60│       ╱  ╲    ╱  ╲               │
    │    40│      ╱    ╲──╱    ╲──╱          │
    │    20│     ╱                 ╲          │
    │     0├────────────────────────────     │
    │       Mon Tue Wed Thu Fri Sat Sun       │
    │                                          │
    │  Weekly Stats:  Mon-Sun, Last 12 Weeks │
    │  Monthly Stats: Last 12 Months         │
    │                                          │
    └──────────────────────────────────────────┘
"@
        description = "Real-time analytics with charts`nWeekly and monthly views available`nVisual trending data for insights"
    },
    @{
        title = "SCREEN 8: ADMIN DASHBOARD - SYSTEM OVERVIEW"
        image = @"
    ┌──────────────────────────────────────────┐
    │    📊 ADMIN DASHBOARD 📊                │
    │    System Overview & Controls            │
    ├──────────────────────────────────────────┤
    │                                          │
    │  ▬▬▬ SYSTEM STATISTICS ▬▬▬              │
    │                                          │
    │  👥 USERS         🏢 BUSINESSES         │
    │  4,235            1,342                 │
    │                                          │
    │  📋 LISTINGS      👁️ TOTAL CLICKS       │
    │  5,678            234,567               │
    │                                          │
    │  ▬▬▬ TOP 5 BUSINESSES (by clicks) ▬▬▬ │
    │                                          │
    │  ▓▓▓▓▓▓▓▓▓▓  ABC Electronics (5000)     │
    │  ▓▓▓▓▓▓▓▓    Fashion House (4200)      │
    │  ▓▓▓▓▓▓      Restaurant XYZ (3500)     │
    │  ▓▓▓▓        Tech Solutions (2800)     │
    │  ▓▓          Real Estate Pro (1900)    │
    │                                          │
    │  ⚠️  EXPIRING SOON (Next 10 Days):      │
    │  📌 Fashion House - 7 days left         │
    │  📌 Restaurant XYZ - 5 days left        │
    │  📌 Tech Solutions - 3 days left        │
    │                                          │
    │  ✅ SYSTEM HEALTH: ALL GOOD             │
    │                                          │
    └──────────────────────────────────────────┘
"@
        description = "Admin sees complete system overview`nTop 5 businesses chart by clicks`nExpiry alerts for renewals`nSystem health status"
    }
)

$currentScreen = 0

function Show-Screen {
    param([int]$screenIndex)
    
    if ($screenIndex -lt 0 -or $screenIndex -ge $screens.Count) {
        return
    }
    
    Clear-Host
    $screen = $screens[$screenIndex]
    
    Write-Host "╔════════════════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
    Write-Host "║ SCREEN $($screenIndex + 1)/$($screens.Count): $($screen.title)`t" -ForegroundColor Blue -NoNewline
    Write-Host "║" -ForegroundColor Cyan
    Write-Host "╚════════════════════════════════════════════════════════════════════╝" -ForegroundColor Cyan
    Write-Host ""
    
    Write-Host $screen.image
    
    Write-Host ""
    Write-Host "📝 Details:" -ForegroundColor Yellow
    Write-Host $screen.description
    Write-Host ""
}

function Show-Menu {
    param([int]$screenIndex)
    
    Write-Host "Navigation:" -ForegroundColor Green
    Write-Host "  [N] Next screen" -ForegroundColor Green
    
    if ($screenIndex -gt 0) {
        Write-Host "  [P] Previous screen" -ForegroundColor Green
    }
    
    Write-Host "  [Q] Quit demo" -ForegroundColor Green
    Write-Host ""
}

# Main loop
do {
    Show-Screen $currentScreen
    Show-Menu $currentScreen
    
    $choice = Read-Host "Choose (N/P/Q)"
    $choice = $choice.ToUpper()
    
    if ($choice -eq "N") {
        if ($currentScreen -lt $screens.Count - 1) {
            $currentScreen++
        } else {
            Clear-Host
            Write-Host "`n========================================" -ForegroundColor Cyan
            Write-Host "DEMO COMPLETE!" -ForegroundColor Green
            Write-Host "========================================`n" -ForegroundColor Cyan
            Write-Host "Your Small Business Listing App includes:" -ForegroundColor Yellow
            Write-Host "  `e[32m✅`e[0m 11 complete mobile screens"
            Write-Host "  `e[32m✅`e[0m 3 user types with different dashboards"
            Write-Host "  `e[32m✅`e[0m Real-time analytics and click tracking"
            Write-Host "  `e[32m✅`e[0m WhatsApp integration ready"
            Write-Host "  `e[32m✅`e[0m Admin management system"
            Write-Host "  `e[32m✅`e[0m Business expiry alerts (10 days before)"
            Write-Host "  `e[32m✅`e[0m Advertisement system (10-15 seconds)"
            Write-Host "  `e[32m✅`e[0m Complete backend API (56+ endpoints)"
            Write-Host "  `e[32m✅`e[0m PostgreSQL database (10 tables)`n" -ForegroundColor Green
            Write-Host "NEXT STEPS:" -ForegroundColor Cyan
            Write-Host "  1. Install Node.js: https://nodejs.org/ (LTS)"
            Write-Host "  2. Install PostgreSQL: https://postgresql.org/"
            Write-Host "  3. Run: .\setup.ps1"
            Write-Host "  4. See app LIVE: http://localhost:19006`n"
            Write-Host "For details, open: INSTALL_GUIDE.md" -ForegroundColor Yellow
            Write-Host ""
            exit
        }
    } elseif ($choice -eq "P") {
        if ($currentScreen -gt 0) {
            $currentScreen--
        }
    } elseif ($choice -eq "Q") {
        Write-Host ""
        Write-Host "Thanks for exploring the SMB Listing App! `e[1m`e[33m🚀`e[0m" -ForegroundColor Yellow
        Write-Host ""
        exit
    } else {
        Write-Host "Invalid choice. Please try again." -ForegroundColor Red
    }
} while ($true)
