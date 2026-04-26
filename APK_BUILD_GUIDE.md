# 🚀 Demo APK Building Guide for SMB Listing App

## 📱 Three Ways to Create a Demo APK

### **Option 1: Quickest - Use Expo Go (No APK, Direct Testing)**
Best for: Immediate testing on your phone

**Steps:**
1. Install [Expo Go app](https://expo.dev/expo-go) on your Android/iOS phone
2. In terminal:
   ```
   cd "c:\SMB APP\mobile-app"
   npm install --legacy-peer-deps
   npm start
   ```
3. Scan the QR code with Expo Go app
4. App runs instantly on your phone!

**Pros:** No APK file needed, instant updates, easiest
**Cons:** Only works with Expo Go installed (not a standalone app)

---

### **Option 2: Recommended - EAS Cloud Build (Account Required)**
Best for: Production-like APK, easy distribution

**Steps:**
1. Create free Expo account at https://expo.dev/signup
2. Login to EAS:
   ```
   npx eas-cli@latest login
   ```
3. Create eas.json config:
   ```
   npx eas-cli@latest build --platform android
   ```
4. Follow the prompts - builds in cloud (~15 min)
5. Download APK when ready
6. Share `.apk` file for testing

**Pros:** Production-level APK, works on any Android device, easy to share
**Cons:** Requires account, internet-dependent

---

### **Option 3: Local Build (No Account, Offline)**
Best for: Local development, complete control

**Requirements:**
- Android Studio installed (https://developer.android.com/studio)
- Java JDK installed
- Android SDK (15+ GB)

**Setup:**
1. Install Android Studio with SDK
2. Run:
   ```
   cd "c:\SMB APP\mobile-app"
   npm install --legacy-peer-deps
   npx expo prebuild --clean
   npx react-native build-android
   ```
3. APK in: `android/app/build/outputs/apk/`

**Pros:** Complete offline, no account needed, full control
**Cons:** Requires large Android Studio installation, longer build time (20-30 min)

---

## 🎯 Recommended Quick Steps

### For Testing on Your Phone RIGHT NOW:
```powershell
cd "c:\SMB APP\mobile-app"
npm install --legacy-peer-deps
npm start
```
Install Expo Go, scan QR code → you have the app running!

### For Standalone APK (Easiest):
1. Sign up: https://expo.dev/signup (free)
2. Run:
   ```
   npx eas-cli@latest login
   npx eas-cli@latest build --platform android
   ```
3. Wait ~15 minutes
4. Download APK link from terminal

---

## 📊 Comparison Table

| Method | APK File | Account | Install Time | Complexity |
|--------|----------|---------|--------------|-----------|
| Expo Go | ❌ | ❌ | < 1 min | ⭐ Easy |
| EAS Cloud | ✅ | ✅ | ~15 min | ⭐⭐ Medium |
| Local Build | ✅ | ❌ | 30+ min | ⭐⭐⭐ Hard |

---

## ✅ Testing Checklist

After building, test:
- [ ] App launches successfully
- [ ] Login/OTP verification works
- [ ] Can search business listings
- [ ] Display shows ads properly
- [ ] Can navigate between screens
- [ ] Navigation works correctly

---

## 🆘 Troubleshooting

**"Module not found" error:**
```
npm install --legacy-peer-deps
npm install
```

**Port already in use:**
```
npm start -- --clear
```

**Build fails on Step 1:**
- Try: `npm cache clean --force`
- Then: `npm install --legacy-peer-deps`

**Out of storage for Android Studio:**
- Android Studio requires ~15-20 GB
- Delete node_modules: `rm -r node_modules` (frees ~1 GB)

---

## 📥 File Locations

- **Expo Go APK**: Download from Play Store/App Store
- **EAS Built APK**: Check terminal output for download link
- **Local Built APK**: `mobile-app/android/app/build/outputs/apk/release/`

---

## 🔗 Useful Links
- Expo Docs: https://docs.expo.dev/
- EAS Build: https://docs.expo.dev/build/introduction/
- React Native: https://reactnative.dev/
- Android Studio: https://developer.android.com/studio
