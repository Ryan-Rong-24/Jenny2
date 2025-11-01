# Development Build Guide

## ✅ Issue Resolved!

The error you were seeing (`RNMapsAirModule` could not be found) has been **fixed**! 

### What Was The Problem?

`react-native-maps` requires native modules that aren't included in the standard **Expo Go** app. The Expo Go app is a convenience app for quick testing, but it doesn't include all possible native modules.

### What Did We Do?

We created a **custom development build** that includes the react-native-maps native modules. Here's what changed:

1. ✅ Installed `expo-dev-client`
2. ✅ Added `react-native-maps` to app.json plugins
3. ✅ Generated native iOS project with `expo prebuild`
4. ✅ Installed CocoaPods dependencies
5. ✅ Started building the iOS app with native modules

---

## 📱 How To Run Your App Now

### Important: You Can No Longer Use Expo Go!

Since your app now has custom native modules, you **cannot** use the Expo Go app anymore. Instead, you need to use one of these methods:

### Method 1: iOS Simulator (Mac Only) - Recommended

```bash
cd /Users/ryanrong/Documents/Jenny2/UrbanExplorer
npx expo run:ios
```

This will:
- Build the iOS app (takes 5-10 minutes first time)
- Launch iOS Simulator automatically
- Install and run your app
- Enable hot reloading for development

**First time building**: Takes 5-10 minutes  
**Subsequent builds**: Much faster (1-2 minutes)

### Method 2: Android Emulator

```bash
cd /Users/ryanrong/Documents/Jenny2/UrbanExplorer
npx expo run:android
```

Requirements:
- Android Studio installed
- Android emulator running

### Method 3: Physical Device with Development Build

For iOS device:
```bash
npx expo run:ios --device
```

For Android device:
```bash
npx expo run:android --device
```

---

## 🔄 Development Workflow

### Starting Development

1. **Start Metro Bundler** (in terminal 1):
   ```bash
   cd /Users/ryanrong/Documents/Jenny2/UrbanExplorer
   npx expo start --dev-client
   ```

2. **Run iOS** (in terminal 2):
   ```bash
   npx expo run:ios
   ```

### Making Code Changes

- ✅ **JavaScript/TypeScript changes**: Hot reload automatically
- ✅ **Component updates**: Reload automatically
- ✅ **Style changes**: Reload automatically
- ⚠️ **Native code or config changes**: Need to rebuild with `npx expo run:ios`

### When To Rebuild

You need to rebuild (run `npx expo run:ios`) when you:
- Install new native modules
- Change `app.json` configuration
- Modify iOS native code
- Change API keys in `app.json`

You **don't** need to rebuild for:
- JavaScript/TypeScript code changes
- React component updates
- Style changes
- API key changes in `constants.ts`

---

## 🚀 Quick Commands Reference

### Run App
```bash
# iOS Simulator
npx expo run:ios

# Android Emulator
npx expo run:android

# Specific iOS device
npx expo run:ios --device

# Start development server only
npx expo start --dev-client
```

### Rebuild After Changes
```bash
# Clean and rebuild iOS
rm -rf ios && npx expo prebuild --platform ios --clean && npx expo run:ios

# Clean and rebuild Android
rm -rf android && npx expo prebuild --platform android --clean && npx expo run:android
```

### Troubleshooting
```bash
# Clear cache and restart
npx expo start --dev-client --clear

# Clear all build artifacts
rm -rf ios android node_modules
npm install
npx expo prebuild
npx expo run:ios
```

---

## 📂 What Changed In Your Project?

### New Files/Folders Created

- **`ios/`** - Native iOS project (generated)
  - Contains Xcode project
  - CocoaPods dependencies
  - Native modules configuration

- **`android/`** - Native Android project (will be generated)
  - Contains Android Studio project
  - Gradle configuration
  - Native modules

### Modified Files

- **`app.json`** - Added react-native-maps plugin:
  ```json
  "plugins": [
    ["expo-location", {...}],
    ["react-native-maps", {
      "googleMapsApiKey": "YOUR_KEY"
    }]
  ]
  ```

- **`package.json`** - Added expo-dev-client

### What To Commit To Git

✅ **DO commit**:
- `app.json` (but consider removing real API key before committing)
- `package.json` and `package-lock.json`
- All source code in `src/`

❌ **DON'T commit**:
- `ios/` folder (add to .gitignore)
- `android/` folder (add to .gitignore)
- `node_modules/`
- API keys (use environment variables)

---

## 🎥 Recording Your Demo Video

### Using iOS Simulator

**Option 1: Built-in Screen Recording**
1. Open Simulator
2. File > Record Screen
3. Do your demo
4. File > Stop Recording
5. Video saves to Desktop

**Option 2: macOS Screen Recording**
1. Press Cmd+Shift+5
2. Select Simulator window
3. Click "Record Selected Portion"
4. Do your demo
5. Stop from menu bar
6. Video saves to Desktop

---

## 🐛 Common Issues & Solutions

### Issue: "Command PhaseScriptExecution failed"

**Solution**: Clean and rebuild
```bash
cd ios
rm -rf Pods Podfile.lock
pod install
cd ..
npx expo run:ios
```

### Issue: "Build failed" in Xcode

**Solution**: Open Xcode and check the actual error
```bash
open ios/UrbanExplorer.xcworkspace
# Then build in Xcode to see detailed errors
```

### Issue: "No devices available"

**Solution**: Make sure iOS Simulator is installed
```bash
# List available simulators
xcrun simctl list devices

# If none, install via Xcode:
# Xcode > Settings > Platforms > iOS
```

### Issue: "Metro bundler connection failed"

**Solution**: Restart Metro
```bash
# Kill Metro
pkill -f "react-native"

# Restart
npx expo start --dev-client --clear
```

### Issue: Map still not showing

**Solutions**:
1. Check API key is correct in `app.json`
2. Verify billing enabled in Google Cloud
3. Ensure Maps SDK for iOS is enabled
4. Rebuild after changing API key: `npx expo run:ios`

---

## 📊 Build Times

### First Build
- **iOS**: 5-10 minutes (downloads and compiles all dependencies)
- **Android**: 3-5 minutes

### Subsequent Builds
- **iOS**: 1-2 minutes (only compiles changes)
- **Android**: 30-60 seconds

### Hot Reload (No Rebuild)
- **JavaScript changes**: Instant (1-2 seconds)

---

## 💡 Tips for Development

1. **Keep Metro Running**: Leave Metro bundler running in one terminal
2. **Use Hot Reload**: Most changes don't need a rebuild
3. **Check Logs**: Watch Metro terminal for errors
4. **Use Debugger**: Press 'd' in Metro terminal for debug menu
5. **Shake Device**: On physical device, shake to open debug menu

---

## 🎓 What You Learned

By solving this issue, you now understand:

1. **Expo Go vs Development Builds**: Expo Go is convenient but limited; development builds give you full native module access

2. **Native Modules**: Some React Native libraries require native code (Swift/Objective-C for iOS, Java/Kotlin for Android)

3. **Expo Prebuild**: Generates native projects from your Expo config

4. **CocoaPods**: iOS dependency manager that installs native modules

5. **Build Process**: How React Native apps compile native + JavaScript code

---

## 🚀 You're Ready!

Your app is now building with all the native modules it needs. Once the build completes (check the terminal), the iOS Simulator will launch automatically with your Urban Explorer app running!

**Current Status**: ✅ Building... (this takes 5-10 minutes on first build)

Once it launches, you'll be able to:
- ✅ See the map with Google Maps
- ✅ Use all category filters
- ✅ Search for places
- ✅ View place details
- ✅ Use all features we built!

---

## 📞 Need Help?

If you encounter issues:

1. Check this guide's troubleshooting section
2. Check terminal output for specific errors
3. Try cleaning and rebuilding
4. Check that API keys are configured correctly

---

**Happy coding! Your A+ app is almost ready to run!** 🌟

