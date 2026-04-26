# 📋 SMB Listing App - Demo APK Testing Checklist

## 🎯 Pre-Testing Setup

- [ ] APK downloaded and installed on Android device
- [ ] Device has internet connection (WiFi or Mobile Data)
- [ ] Backend server is running (`npm run dev` in backend folder)
- [ ] Database is running (PostgreSQL started)
- [ ] Minimum Android version: 8.0

---

## 🔐 **Section 1: Authentication & Onboarding**

### Login Flow
- [ ] App launches with splash screen
- [ ] Login screen displays correctly
- [ ] Can enter phone number (Indian format: 10 digits)
- [ ] "Send OTP" button is clickable and active

### OTP Verification
- [ ] OTP received on registered number (test with 123456)
- [ ] OTP entry field accepts 6 digits
- [ ] "Verify OTP" button validates input
- [ ] Can't proceed with wrong OTP
- [ ] Successfully logs in with correct OTP

### First-Time Setup
- [ ] After login, shows appropriate screen (based on user type)
- [ ] Registration form appears if first time user
- [ ] All required fields marked clearly
- [ ] Can fill and submit registration
- [ ] Profile screen shows after registration

---

## 🏢 **Section 2: Browse Business Listings**

### Listings Screen
- [ ] Main listings page loads with data
- [ ] Shows list of businesses/ads
- [ ] Each listing shows:
  - [ ] Business name
  - [ ] Category/type
  - [ ] Rating/reviews (if available)
  - [ ] Contact info
  - [ ] Distance (if location enabled)
  - [ ] Click/view count

### Search & Filter
- [ ] Category dropdown/filter works
- [ ] Can search by business name
- [ ] Results update after filtering
- [ ] Shows "No results" if no matches
- [ ] Search clears properly

### Ad Display
- [ ] Ad displays for 10-15 seconds before listings
- [ ] Ad shows proper content/image
- [ ] Can skip ad (if skip button available)
- [ ] Ad timer countdown visible
- [ ] Listings appear after ad timer ends

---

## 📄 **Section 3: Business Details & Inquiries**

### Listing Details Screen
- [ ] Click on listing opens detail screen
- [ ] Shows full business information:
  - [ ] Business name
  - [ ] Description/about
  - [ ] Address/location
  - [ ] Phone number
  - [ ] Email
  - [ ] Website (if available)
  - [ ] Ratings/reviews
  - [ ] Business hours

### WhatsApp Integration
- [ ] "Inquire via WhatsApp" button visible
- [ ] Click opens WhatsApp contact
- [ ] Default message is pre-filled
- [ ] Can edit message before sending
- [ ] Message sends successfully
- [ ] Opens WhatsApp chat with business

### Call Direct
- [ ] "Call" button opens phone dialer
- [ ] Pre-fills business phone number
- [ ] Can proceed with call

---

## 👤 **Section 4: User Profile**

### Profile Screen
- [ ] Profile tab visible and clickable
- [ ] Shows user information:
  - [ ] Name
  - [ ] Phone number
  - [ ] Email
  - [ ] User type (Business/Listing user)
- [ ] Edit profile button (if available)
- [ ] Can update profile details

### My Listings (Business Users)
- [ ] My Listings tab shows for business users
- [ ] Lists all business listings created by user
- [ ] Shows:
  - [ ] Business name
  - [ ] Status (active/inactive)
  - [ ] Click count
  - [ ] Edit/Delete options
- [ ] Can edit listing details
- [ ] Can delete listings

---

## 📊 **Section 5: Analytics & Tracking**

### Analytics Dashboard
- [ ] Analytics tab/menu visible
- [ ] Shows:
  - [ ] Total clicks this week
  - [ ] Total clicks this month
  - [ ] Graph/chart of clicks over time
  - [ ] Top performing listings
  - [ ] Traffic by category

### Admin Dashboard (Admin Users)
- [ ] Admin dashboard accessible
- [ ] Shows system-wide analytics:
  - [ ] Total users
  - [ ] Total businesses
  - [ ] Total listings
  - [ ] Ad performance
  - [ ] Revenue stats

### Expiry Alerts
- [ ] Alerts shown for expiring listings (< 10 days)
- [ ] Alert message clear and actionable
- [ ] Can renew/extend listing from alert

---

## 🧭 **Section 6: Navigation & UI**

### Bottom Tab Navigation
- [ ] All tabs visible at bottom
- [ ] Tab labels: Home, Search, My Listings, Chat/Analytics, Profile
- [ ] Tab icons change on selection
- [ ] Selected tab highlighted correctly
- [ ] Quick navigation between tabs

### Header/Top Navigation
- [ ] App logo/name visible
- [ ] Back button works properly
- [ ] Menu button (if exists) functional
- [ ] Search bar visible where needed

### Overall UI
- [ ] No visual glitches or overlaps
- [ ] Text readable on all screens
- [ ] Images/icons load properly
- [ ] Color scheme consistent
- [ ] Buttons have proper touch feedback

---

## ⚡ **Section 7: Performance & Stability**

### App Performance
- [ ] App starts without crashes
- [ ] Screens load quickly (< 2 seconds)
- [ ] Scrolling is smooth
- [ ] No lag during navigation
- [ ] Images load properly

### Responsiveness
- [ ] App responds to all touches
- [ ] Buttons click immediately
- [ ] Text input works smoothly
- [ ] No frozen screens
- [ ] Can go back/cancel operations

### Crash Testing
- [ ] Close app abruptly - restarts cleanly
- [ ] Low storage - shows appropriate message
- [ ] No internet - shows offline message
- [ ] Switch WiFi/Mobile data - reconnects
- [ ] Rapid navigation repeated - no crash

---

## 🌐 **Section 8: Connectivity & Sync**

### Online Connectivity
- [ ] Works with active internet
- [ ] Data loads from server
- [ ] Can perform all operations online

### Offline Mode
- [ ] Shows offline indicator (if supported)
- [ ] Can view cached content
- [ ] Shows appropriate messages for actions needing internet
- [ ] Syncs when back online

### Data Sync
- [ ] Changes sync to server
- [ ] Profile updates reflect across sessions
- [ ] New listings appear for other users
- [ ] Analytics update in real-time

---

## 🔔 **Section 9: Additional Features**

### Notifications
- [ ] Receive notifications for inquiries (if applicable)
- [ ] Notifications display correctly
- [ ] Can open from notification
- [ ] Notification settings accessible

### Settings
- [ ] Settings screen accessible
- [ ] Can change notification preferences
- [ ] Can change app language (if multi-language)
- [ ] Can manage privacy settings
- [ ] Logout button present and functional

### Session Management
- [ ] Logout clears all user data
- [ ] Login again works properly
- [ ] Session doesn't expire abruptly
- [ ] Can switch user accounts

---

## 📱 **Section 10: Device-Specific Testing**

- [ ] App works on different screen sizes
- [ ] Orientation changes (portrait/landscape):
  - [ ] Layout adjusts properly
  - [ ] Data persists
  - [ ] Navigation works
- [ ] Text size readable on small/large screens
- [ ] Touch targets appropriately sized for mobile
- [ ] Safe area (notch, navigation bar) respected

---

## 🐛 **Section 11: Known Issues & Workarounds**

| Issue | Status | Notes | Fix |
|-------|--------|-------|-----|
| | | | |
| | | | |
| | | | |

---

## ✅ **Section 12: Test Summary**

### Overall Assessment
- **Total Tests**: ___
- **Tests Passed**: ___
- **Tests Failed**: ___
- **Success Rate**: ___%

### Critical Issues Found
1. ___
2. ___
3. ___

### Minor Issues/Enhancements
1. ___
2. ___
3. ___

### Recommendations
- [ ] Ready for production
- [ ] Needs bug fixes before production
- [ ] Needs feature development
- [ ] Needs performance optimization

---

## 📝 **Test Date & Tester Info**

- **Test Date**: _________________
- **Tester Name**: _________________
- **Device Model**: _________________
- **Android Version**: _________________
- **App Version**: _________________
- **Backend Version**: _________________

---

## 🔗 **Quick Links**

- Bugs/Issues Report: [Create Issue]
- Feature Requests: [Create Issue]
- Documentation: [APK_BUILD_GUIDE.md]
- Setup Help: [QUICK_START.md]

---

**Last Updated**: 2026-04-15  
**Version**: 1.0  
**For Support**: Check documentation or contact development team
