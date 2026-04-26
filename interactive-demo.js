#!/usr/bin/env node

/**
 * SMALL BUSINESS LISTING APP - LIVE INTERACTIVE DEMO
 * Simulates all screens and features
 */

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Color codes for terminal
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  cyan: '\x1b[36m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m'
};

// Screen data
const screens = [
  {
    name: 'SPLASH SCREEN',
    content: `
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
    `,
    description: 'Shows app logo and loading animation (2 seconds)\nAuto-redirects based on login status',
    options: ['→ Continue to Login']
  },
  {
    name: 'LOGIN SCREEN',
    content: `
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
    `,
    description: 'User enters phone number\nTest: 9876543210',
    options: ['→ Send OTP', '→ Create Account']
  },
  {
    name: 'OTP VERIFICATION',
    content: `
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
    `,
    description: 'User enters 6-digit OTP code\nTest: 123456 (any 6 digits)',
    options: ['→ Verify Code', '→ Resend Code']
  },
  {
    name: 'REGISTRATION FORM',
    content: `
    ┌─────────────────────────────────────────┐
    │                                         │
    │      👤 COMPLETE YOUR PROFILE 👤      │
    │                                         │
    │    Who are you?                         │
    │                                         │
    │    🔴 [SELECTED] Listing User          │
    │       Browse and contact businesses    │
    │                                         │
    │    ⚪ Business Customer                 │
    │       Manage your own listings         │
    │                                         │
    │    ⚪ Admin                             │
    │       System administration            │
    │                                         │
    │    First Name: ┌──────────────────┐   │
    │               │ Raj Kumar       │   │
    │               └──────────────────┘   │
    │                                         │
    │    Email:      ┌──────────────────┐   │
    │               │ raj@email.com    │   │
    │               └──────────────────┘   │
    │                                         │
    │         [COMPLETE REGISTRATION]         │
    │                                         │
    └─────────────────────────────────────────┘
    `,
    description: 'User selects role and fills profile\nChoose: Listing User, Business Customer, or Admin',
    options: ['→ As Listing User', '→ As Business Customer', '→ As Admin']
  },
  {
    name: 'LISTING USER - BROWSE BUSINESSES',
    content: `
    ┌──────────────────────────────────────────┐
    │ 🔍 Search | 📁 Categories | ⚙️  Menu    │
    ├──────────────────────────────────────────┤
    │                                          │
    │ 📢 ADVERTISEMENT PLAYING (8 sec left)   │
    │                                          │
    │  ┌────────────────────────────────────┐ │
    │  │   🔥 GET 50% OFF ALL ELECTRONICS  │ │
    │  │     [████████░░░░░░░░░░░░]         │ │
    │  │   Visit ABC Electronics Store      │ │
    │  └────────────────────────────────────┘ │
    │                                          │
    │  BUSINESS LISTINGS (After ads):         │
    │                                          │
    │  ┌────────────────────────────────────┐ │
    │  │  🏪 ABC Electronics Store          │ │
    │  │  ⭐⭐⭐⭐⭐                         │
    │  │  Category: Electronics              │ │
    │  │  📝 Best prices on gadgets!         │ │
    │  │  Owner: Raj Kumar                   │ │
    │  │  📍 Lokhandwala, Mumbai             │ │
    │  │                                     │ │
    │  │  [💬 WHATSAPP]  [📞 CALL]           │ │
    │  └────────────────────────────────────┘ │
    │                                          │
    │  [Swipe up for more listings...]        │
    │                                          │
    └──────────────────────────────────────────┘
    `,
    description: 'Ads play for 10-15 seconds\nThen business listings appear\nEach click is tracked',
    options: ['→ Skip Ad', '→ Contact Business', '→ View Details']
  },
  {
    name: 'SEARCH BY CATEGORY',
    content: `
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
    │         [SEARCH]  [CLEAR ALL]           │
    │                                          │
    │  📊 Results: 156 businesses found       │
    │                                          │
    └──────────────────────────────────────────┘
    `,
    description: 'Filter businesses by category\nInstant search of 1000+ listings',
    options: ['→ Start Search', '→ View Results']
  },
  {
    name: 'BUSINESS CUSTOMER - MY LISTINGS',
    content: `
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
    │  │  • WhatsApp: 12                    │ │
    │  │  • Calls: 5                        │ │
    │  │                                    │ │
    │  │  ⏰ Expires in: 45 days ✅          │ │
    │  │                                    │ │
    │  │  [✏️  EDIT] [📊 ANALYTICS]  [❌]   │ │
    │  └────────────────────────────────────┘ │
    │                                          │
    │  ┌────────────────────────────────────┐ │
    │  │  🧥 Fashion House Store            │ │
    │  │  Status: [🟡 EXPIRES SOON]         │ │
    │  │  ⏰ Expires in: 7 days ⚠️           │ │
    │  │  [✏️  EDIT] [📊 ANALYTICS]  [❌]   │ │
    │  └────────────────────────────────────┘ │
    │                                          │
    └──────────────────────────────────────────┘
    `,
    description: 'Business owner sees their listings\nDaily statistics visible\nExpiry alerts shown',
    options: ['→ View Analytics', '→ Edit Listing', '→ Create New']
  },
  {
    name: 'BUSINESS CUSTOMER - ANALYTICS',
    content: `
    ┌──────────────────────────────────────────┐
    │         ANALYTICS DASHBOARD              │
    │     [📅 WEEKLY] / 📅 MONTHLY            │
    ├──────────────────────────────────────────┤
    │                                          │
    │  ▬▬▬ THIS WEEK PERFORMANCE ▬▬▬         │
    │                                          │
    │  👁️ VIEWS    💬 WHATSAPP  📞 CALLS     │
    │  342 CLICKS  128 MESSAGES  45 CALLS     │
    │                                          │
    │  📈 CLICK TREND (7 days):               │
    │                                          │
    │   100│                                  │
    │    80│        ╱╲      ╱╲                │
    │    60│       ╱  ╲    ╱  ╲               │
    │    40│      ╱    ╲──╱    ╲              │
    │    20│     ╱                 ╲          │
    │     0│────────────────────────────     │
    │       Mon Tue Wed Thu Fri Sat Sun       │
    │                                          │
    │  📊 DETAILED BREAKDOWN:                  │
    │  • Monday:   45 views, 12 WhatsApp     │
    │  • Tuesday:  67 views, 18 WhatsApp     │
    │  • Wednesday: 89 views, 22 WhatsApp    │
    │  • Thursday: 78 views, 20 WhatsApp     │
    │  • Friday:   56 views, 15 WhatsApp     │
    │  • Saturday: 34 views, 8 WhatsApp      │
    │  • Sunday:   22 views, 4 WhatsApp      │
    │                                          │
    └──────────────────────────────────────────┘
    `,
    description: 'Real-time analytics dashboard\nVisual charts and trends\nWeekly and monthly views',
    options: ['→ View Monthly', '→ Export Report', '→ Back']
  },
  {
    name: 'ADMIN DASHBOARD',
    content: `
    ┌──────────────────────────────────────────┐
    │    📊 ADMIN DASHBOARD 📊                │
    │    System Overview & Controls            │
    ├──────────────────────────────────────────┤
    │                                          │
    │  ▬▬▬ SYSTEM STATISTICS ▬▬▬              │
    │                                          │
    │  👥 USERS: 4,235  |  🏢 BUSINESSES: 1,342 │
    │  📋 LISTINGS: 5,678  |  👁️ CLICKS: 234,567 │
    │                                          │
    │  📊 TOP 5 BUSINESSES (by clicks):        │
    │                                          │
    │     Top Businesses                       │
    │  Y  │                                    │
    │  A  │  ▓▓▓▓▓▓▓▓▓▓  ABC Electronics       │
    │  X  │  ▓▓▓▓▓▓▓▓    Fashion House       │
    │  i  │  ▓▓▓▓▓▓      Restaurant XYZ      │
    │  s  │  ▓▓▓▓        Tech Solutions      │
    │     │  ▓▓          Real Estate Pro      │
    │     └──────────────────────────────    │
    │        Clicks (0 to 5000)               │
    │                                          │
    │  ⚠️  EXPIRING SOON (Next 10 Days):      │
    │  📌 Fashion House       - 7 days left   │
    │  📌 Restaurant XYZ      - 5 days left   │
    │  📌 Tech Solutions      - 3 days left   │
    │                                          │
    │  ✅ SYSTEM HEALTH: All Good             │
    │                                          │
    └──────────────────────────────────────────┘
    `,
    description: 'Admin sees system statistics\nTop businesses chart\nExpiry alerts for renewal',
    options: ['→ Manage Users', '→ Manage Ads', '→ Send Alerts']
  }
];

let currentScreen = 0;

function clearScreen() {
  console.clear();
}

function displayScreen() {
  clearScreen();
  
  const screen = screens[currentScreen];
  
  console.log(`\n${colors.cyan}${colors.bright}═══════════════════════════════════════════════════════════${colors.reset}`);
  console.log(`${colors.blue}${colors.bright}SCREEN ${currentScreen + 1}/${screens.length}: ${screen.name}${colors.reset}`);
  console.log(`${colors.cyan}${colors.bright}═══════════════════════════════════════════════════════════${colors.reset}\n`);
  
  console.log(screen.content);
  
  console.log(`\n${colors.yellow}${colors.bright}📝 Details:${colors.reset}`);
  console.log(screen.description);
  
  console.log(`\n${colors.green}Options:${colors.reset}`);
  screen.options.forEach((option, index) => {
    console.log(`  ${colors.green}${index + 1}${colors.reset}) ${option}`);
  });
  
  if (currentScreen > 0) {
    console.log(`  ${colors.green}B${colors.reset}) Back to previous screen`);
  }
  
  console.log(`  ${colors.green}Q${colors.reset}) Quit demo`);
  console.log();
}

function askQuestion() {
  rl.question(`${colors.bright}${colors.cyan}Choose an option (1-${screens[currentScreen].options.length}, B, or Q): ${colors.reset}`, (answer) => {
    answer = answer.toUpperCase().trim();
    
    if (answer === 'Q') {
      console.log(`\n${colors.yellow}Thanks for exploring the SMB Listing App! 🚀${colors.reset}\n`);
      rl.close();
      process.exit(0);
    } else if (answer === 'B' && currentScreen > 0) {
      currentScreen--;
      displayScreen();
      askQuestion();
    } else if (!isNaN(answer) && answer >= 1 && answer <= screens[currentScreen].options.length) {
      if (currentScreen < screens.length - 1) {
        currentScreen++;
        displayScreen();
        askQuestion();
      } else {
        console.log(`\n${colors.green}✅ Demo Complete!${colors.reset}\n`);
        console.log(`${colors.bright}🎉 Your Small Business Listing App has:${colors.reset}`);
        console.log(`  ✅ 11 complete screens`);
        console.log(`  ✅ 3 user types with different dashboards`);
        console.log(`  ✅ Real-time analytics and click tracking`);
        console.log(`  ✅ WhatsApp integration`);
        console.log(`  ✅ Admin management system`);
        console.log(`  ✅ Business expiry alerts`);
        console.log(`  ✅ Advertisement system`);
        console.log(`  ✅ Complete backend API\n`);
        
        console.log(`${colors.cyan}NEXT STEPS:${colors.reset}`);
        console.log(`1. Install Node.js from https://nodejs.org/`);
        console.log(`2. Install PostgreSQL from https://postgresql.org/`);
        console.log(`3. Run: .\\setup.ps1`);
        console.log(`4. See the app LIVE at: http://localhost:19006\n`);
        
        console.log(`${colors.yellow}For more info, see: INSTALL_GUIDE.md${colors.reset}\n`);
        
        rl.close();
        process.exit(0);
      }
    } else {
      console.log(`${colors.red}Invalid option. Please try again.${colors.reset}`);
      askQuestion();
    }
  });
}

// Start demo
displayScreen();
askQuestion();
