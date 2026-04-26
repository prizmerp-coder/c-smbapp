# 📱 DEMO APK & MOBILE TESTING QUICK START

## ⚡ 30-Second Start

### **Option A: Test on Phone INSTANTLY (Recommended)**
```powershell
cd "c:\SMB APP\mobile-app"
npm install --legacy-peer-deps
npm start
```
Then install **Expo Go** app, scan QR code → app runs on your phone!

### **Option B: Create Standalone APK (15 min)**
```powershell
cd "c:\SMB APP"
.\demo-apk-builder.bat
# Choose option 2 (EAS Cloud Build)
```
Requires free Expo account.

---

## 🎯 Choose Your Path

| Need | Command | Time | Learn More |
|------|---------|------|-----------|
| **Test NOW** | `.\quick-test-expo-go.bat` | <1 min | [Guide](#quick-expo-go) |
| **APK File** | `.\build-apk-cloud.bat` | 15 min | [Guide](#eas-cloud-build) |
| **Full Control** | Android Studio | 30 min | [Guide](#local-android-build) |

---

## 🚀 Quick Expo Go (FASTEST)

```powershell
cd "c:\SMB APP\mobile-app"
npm install --legacy-peer-deps
npm start
```

**What happens:**
1. Expo development server starts
2. See QR code in terminal
3. Install [Expo Go](https://expo.dev/expo-go) app
4. Scan QR with phone camera or Expo Go
5. App loads in 10-20 seconds! 🎉

**Pros:** No APK, instant updates, easiest
**Cons:** Requires Expo Go app (free)

---

## 📦 EAS Cloud Build (RECOMMENDED)

### Step 1: Setup
```powershell
cd "c:\SMB APP"
.\build-apk-cloud.bat
```

### Step 2: Follow prompts
- Opens signup page if needed
- Login with Expo account
- Cloud builds APK (~15 min)

### Step 3: Download & Install
- Get download link from terminal
- Download `.apk` file
- Transfer to phone via USB or USB drive
- Install on Android device

**Pros:** Standalone APK, professional, shareable
**Cons:** Requires account, takes 15 min

---

## 📑 Features to Test

✅ **Authentication**
- Mobile number login
- OTP verification
- User profile creation

✅ **Browse Listings**
- Search by category
- View business details
- See contact info

✅ **View Ads**
- Display ads before results
- Click tracking working

✅ **Navigation**
- App flow smooth
- All screens working

---

## 📁 Important Files Created

- `quick-test-expo-go.bat` - Fast testing
- `build-apk-cloud.bat` - Cloud APK builder
- `demo-apk-builder.bat` - Interactive menu (recommended)
- `demo-apk-builder.ps1` - PowerShell version
- `APK_BUILD_GUIDE.md` - Detailed documentation

---

## 🎮 Try It Now!

### For instant phone testing:
```
cd "c:\SMB APP\mobile-app"
npm install --legacy-peer-deps
npm start
```

### For standalone APK:
```
cd "c:\SMB APP"
.\demo-apk-builder.bat
```

Select option 2, create Expo account (free), and get APK in 15 minutes!

---

## ❓ FAQ

**Q: Do I need Android Studio?**  
A: No! Use Expo Go (instant test) or EAS Cloud Build (no local setup)

**Q: Can I share the APK with non-technical users?**  
A: Yes! EAS Build creates shareable APK files

**Q: How do I update the app?**  
A: With Expo Go - hot reload is automatic  
With APK - rebuild and reinstall

**Q: What if build fails?**  
See full guide: `APK_BUILD_GUIDE.md`

---

## 🔗 Next Steps

1. **Run Quick Expo Go Test** ← Do this first!
   ```
   .\quick-test-expo-go.bat
   ```

2. **Need standalone APK?**
   ```
   .\build-apk-cloud.bat
   ```

3. **Detailed help?**
   ```
   View: APK_BUILD_GUIDE.md
   ```

---

Created: 2026-04-15  
Last Updated: 2026-04-15
