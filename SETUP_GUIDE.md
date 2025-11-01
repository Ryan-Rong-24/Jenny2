# Urban Explorer - Complete Setup Guide

This guide will walk you through setting up the Urban Explorer app from scratch.

## 📋 Prerequisites Checklist

Before you begin, make sure you have:

- [ ] Node.js installed (v16 or higher) - [Download](https://nodejs.org/)
- [ ] npm or yarn package manager
- [ ] Expo CLI installed globally: `npm install -g expo-cli`
- [ ] A Google Cloud Platform account - [Sign up](https://console.cloud.google.com/)
- [ ] iOS Simulator (Mac only) or Android Emulator installed
- [ ] Expo Go app on your physical device (optional)

## 🔑 Step 1: Google Cloud Platform Setup

### 1.1 Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click on the project dropdown at the top
3. Click "New Project"
4. Enter project name: `urban-explorer-app`
5. Click "Create"

### 1.2 Enable Billing (Required for Places API)

1. In the Cloud Console, go to "Billing"
2. Link a billing account (Google provides free credits for new users)
3. Note: Places API requires billing, but includes free quota ($200/month)

### 1.3 Enable Required APIs

Go to "APIs & Services" > "Library" and enable each of these:

1. **Maps SDK for Android**
   - Search for "Maps SDK for Android"
   - Click on it and press "Enable"

2. **Maps SDK for iOS**
   - Search for "Maps SDK for iOS"
   - Click on it and press "Enable"

3. **Places API**
   - Search for "Places API"
   - Click on it and press "Enable"

4. **Geocoding API** (optional but recommended)
   - Search for "Geocoding API"
   - Click on it and press "Enable"

### 1.4 Create API Key

1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "API Key"
3. Your API key will be generated and displayed
4. **IMPORTANT**: Copy this key immediately - you'll need it soon!

### 1.5 Restrict API Key (Recommended for Production)

For development, you can skip this. For production:

1. Click on your API key in the Credentials page
2. Under "Application restrictions":
   - For iOS: Select "iOS apps" and add bundle identifier
   - For Android: Select "Android apps" and add package name and SHA-1
3. Under "API restrictions":
   - Select "Restrict key"
   - Check: Maps SDK for Android, Maps SDK for iOS, Places API, Geocoding API
4. Click "Save"

## 📦 Step 2: Project Installation

### 2.1 Navigate to Project Directory

```bash
cd /Users/ryanrong/Documents/Jenny2/UrbanExplorer
```

### 2.2 Install Dependencies

```bash
npm install
```

This will install:
- React Native and Expo
- react-native-maps
- axios
- expo-location
- @expo/vector-icons
- @react-native-community/slider
- And all other dependencies

## 🔧 Step 3: Configure API Keys

You need to add your Google Maps API key in TWO places:

### 3.1 Update app.json

Open `app.json` and replace `YOUR_GOOGLE_MAPS_API_KEY_HERE` with your actual API key:

**Line 19 (iOS config):**
```json
"config": {
  "googleMapsApiKey": "AIzaSyYourActualKeyHere123456789"
}
```

**Line 35 (Android config):**
```json
"config": {
  "googleMaps": {
    "apiKey": "AIzaSyYourActualKeyHere123456789"
  }
}
```

### 3.2 Update constants.ts

Open `src/utils/constants.ts` and update line 6:

```typescript
export const GOOGLE_MAPS_API_KEY = 'AIzaSyYourActualKeyHere123456789';
```

## 🚀 Step 4: Run the App

### 4.1 Start the Development Server

```bash
npm start
```

or

```bash
expo start
```

This will:
- Start the Metro bundler
- Open Expo DevTools in your browser
- Display a QR code in the terminal

### 4.2 Run on iOS (Mac only)

**Option 1: iOS Simulator**
```bash
# In the terminal, press 'i' or run:
npm run ios
```

**Option 2: Physical iPhone**
1. Install "Expo Go" from the App Store
2. Scan the QR code with your iPhone camera
3. The app will open in Expo Go

### 4.3 Run on Android

**Option 1: Android Emulator**
```bash
# In the terminal, press 'a' or run:
npm run android
```

Make sure you have Android Studio and an emulator set up.

**Option 2: Physical Android Device**
1. Install "Expo Go" from Google Play Store
2. Scan the QR code in the Expo Go app
3. The app will load

## ✅ Step 5: Test the App

### 5.1 Grant Location Permission

When the app starts:
1. You'll see a permission prompt
2. Tap "Allow" or "Allow While Using App"
3. The map should center on your current location

### 5.2 Test Core Features

Try these features to make sure everything works:

- [ ] Map displays correctly
- [ ] Your current location is shown
- [ ] Category filters work (tap each category)
- [ ] Search functionality works
- [ ] Place cards appear
- [ ] Tapping a place shows details
- [ ] Photos load in detail view
- [ ] Filters modal opens (tap tune icon)
- [ ] Radius slider works
- [ ] Rating filter works
- [ ] Favorite places can be saved

## 🐛 Common Issues and Solutions

### Issue: "Map is blank or not showing"

**Solutions:**
1. Check that your API key is correct in both `app.json` and `constants.ts`
2. Verify Maps SDK is enabled in Google Cloud Console
3. Check that billing is enabled (required for Maps API)
4. Restart the Expo server: `expo start -c` (clear cache)

### Issue: "No places showing up"

**Solutions:**
1. Ensure Places API is enabled in Google Cloud Console
2. Check your internet connection
3. Verify location permission was granted
4. Check the terminal for any error messages
5. Try adjusting the radius filter

### Issue: "Location permission denied"

**Solutions:**
1. Reinstall the app
2. On iOS: Settings > Privacy > Location Services > Expo Go > "While Using"
3. On Android: Settings > Apps > Expo Go > Permissions > Location > Allow

### Issue: "API key errors or quota exceeded"

**Solutions:**
1. Check your Google Cloud Console for any API key issues
2. Verify billing is enabled
3. Check API quotas and limits
4. Make sure all required APIs are enabled

### Issue: "TypeScript errors"

**Solutions:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install

# Clear Expo cache
expo start -c
```

### Issue: "App crashes on startup"

**Solutions:**
1. Check terminal for error messages
2. Verify all dependencies installed: `npm install`
3. Clear cache: `expo start -c`
4. Reset iOS simulator or Android emulator

## 📱 Step 6: Testing Checklist

Before submitting, test all features:

### Core Features
- [ ] App starts without errors
- [ ] Location permission is requested and works
- [ ] Map displays with your current location
- [ ] Places are fetched and displayed

### Interactive Features (Must trigger new API calls)
- [ ] Category filter buttons work
- [ ] Search bar searches places
- [ ] Radius filter triggers new fetch
- [ ] Rating filter works
- [ ] "Open Now" filter works

### UI/UX Features
- [ ] All animations work smoothly
- [ ] Place cards are styled beautifully
- [ ] Detail modal shows all information
- [ ] Photos load and can be swiped
- [ ] Favorites can be toggled
- [ ] Loading states show during API calls
- [ ] Error messages display appropriately

### Cross-Platform
- [ ] Works on iOS
- [ ] Works on Android
- [ ] UI looks good on different screen sizes

## 🎥 Step 7: Recording Demo Video

1. **Prepare**: Make sure the app is working perfectly
2. **Screen Recording**:
   - iOS: Use built-in screen recording or QuickTime
   - Android: Use built-in screen recording or ADB
3. **Demo Script**:
   - Start app and show location permission
   - Show map with places
   - Use category filters (show they trigger new fetches)
   - Use search functionality
   - Open filters and adjust radius/rating
   - Tap on a place to show details
   - Show photos, reviews, and other details
   - Demonstrate favorites feature
   - Show directions functionality
4. **Length**: 1-3 minutes
5. **Export**: Save as MP4 or MOV

## 📤 Step 8: Submission

### 8.1 Push to GitHub

```bash
git add .
git commit -m "Complete Urban Explorer app for C2"
git push origin main
```

### 8.2 Canvas Submission

1. Upload your demo video to Canvas
2. Submit the assignment

### 8.3 Feedback Survey

1. Fill out the feedback survey
2. Explain your A+ features:
   - Multiple interactive filters (category, radius, rating, open now)
   - Favorites system
   - Beautiful UI with smooth animations
   - Comprehensive place details with photos and reviews
   - Distance calculations
   - Advanced error handling and loading states

## 🎉 You're Done!

Congratulations! You've successfully set up and tested the Urban Explorer app.

## 📚 Additional Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Maps](https://github.com/react-native-maps/react-native-maps)
- [Google Maps Platform](https://developers.google.com/maps)
- [Google Places API](https://developers.google.com/maps/documentation/places/web-service)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 💡 Tips for A+

Your app already includes these A+ features:

1. **Multiple API Interactions**: Category filters, search, radius filter, rating filter
2. **Advanced UI**: Smooth animations, modern design, great UX
3. **Extra Features**: Favorites, distance calculation, photo galleries
4. **Code Quality**: Fully typed TypeScript, clean architecture, no errors
5. **Polish**: Loading states, error handling, empty states

In your feedback survey, make sure to highlight:
- The variety of interactive filters that all trigger new API fetches
- The favorites system for personalized experience
- The comprehensive place details with photos, reviews, and hours
- The beautiful, modern UI with smooth animations
- The thoughtful UX decisions (loading states, error handling, etc.)

Good luck! 🚀

