# Urban Explorer - Complete Testing Checklist

Use this checklist to ensure your app is working perfectly before submission.

## 🔧 Pre-Testing Setup

### Environment Setup
- [ ] Node.js is installed (v16+)
- [ ] All dependencies installed: `npm install`
- [ ] No TypeScript errors: `npx tsc --noEmit`
- [ ] Expo CLI is up to date
- [ ] Google Maps API key is configured in `app.json` (2 places)
- [ ] Google Maps API key is configured in `src/utils/constants.ts`

### Google Cloud Console Verification
- [ ] Google Cloud project created
- [ ] Billing is enabled
- [ ] Maps SDK for Android is enabled
- [ ] Maps SDK for iOS is enabled
- [ ] Places API is enabled
- [ ] API key is created and copied
- [ ] API key has sufficient quota

### Device Setup
- [ ] iOS Simulator installed (Mac) OR Android Emulator installed
- [ ] OR Physical device with Expo Go app installed
- [ ] Device has good internet connection
- [ ] Location services are enabled on device

## 🚀 Build & Launch Tests

### App Startup
- [ ] App builds without errors: `npm start`
- [ ] App launches on iOS simulator/device
- [ ] App launches on Android emulator/device
- [ ] No console errors during startup
- [ ] Splash screen displays (if configured)
- [ ] Main screen loads successfully

### Permissions
- [ ] Location permission prompt appears on first launch
- [ ] iOS permission dialog has proper text
- [ ] Android permission dialog has proper text
- [ ] Granting permission works correctly
- [ ] Denying permission shows appropriate message

## 🗺️ Map Functionality Tests

### Map Display
- [ ] Map loads and displays correctly
- [ ] Map shows current location (blue dot)
- [ ] Map is interactive (can pan, zoom)
- [ ] Initial region is reasonable
- [ ] No "Google" watermark errors
- [ ] Map markers appear

### Map Interactions
- [ ] Can tap and drag to pan map
- [ ] Can pinch to zoom in/out
- [ ] Double-tap to zoom works
- [ ] Map animations are smooth
- [ ] Recenter button appears
- [ ] Recenter button works (returns to user location)

### Markers
- [ ] Markers appear for nearby places
- [ ] Markers are colored by category
- [ ] Can tap markers
- [ ] Tapping marker shows place details
- [ ] Favorite markers show star badge
- [ ] Markers update when filters change

## 🔍 Search & Filter Tests

### Category Filters
- [ ] Category filter bar displays at top
- [ ] All 10 categories are visible
- [ ] Can scroll horizontally through categories
- [ ] Tapping "All" shows all places
- [ ] Tapping "Restaurants" shows only restaurants
- [ ] Tapping "Cafes" shows only cafes
- [ ] Tapping "Bars" shows only bars
- [ ] Tapping "Museums" shows only museums
- [ ] Tapping "Parks" shows only parks
- [ ] Tapping "Shopping" shows only shopping places
- [ ] Tapping "Attractions" shows only tourist attractions
- [ ] Tapping "Nightlife" shows only nightclubs
- [ ] Tapping "Fitness" shows only gyms
- [ ] Selected category is highlighted
- [ ] Categories have correct icons and colors
- [ ] Each category tap triggers a new API fetch
- [ ] Loading indicator shows during fetch

### Search Functionality
- [ ] Search bar is visible at top
- [ ] Can tap search bar to focus
- [ ] Keyboard appears when focused
- [ ] Can type in search bar
- [ ] Search icon is visible
- [ ] Placeholder text is appropriate
- [ ] Pressing "Search" on keyboard triggers search
- [ ] Search triggers new API fetch
- [ ] Search results display correctly
- [ ] Clear button (X) appears when text is entered
- [ ] Tapping X clears search
- [ ] Clearing search reloads original places
- [ ] Search bar shows loading indicator during fetch

### Advanced Filters
- [ ] Filter button (tune icon) is visible in header
- [ ] Tapping filter button opens modal
- [ ] Filter modal slides up smoothly
- [ ] Modal has semi-transparent backdrop
- [ ] Can close modal by tapping backdrop
- [ ] Can close modal with X button

#### Radius Filter
- [ ] Radius slider is visible
- [ ] Slider shows current value in km
- [ ] Can drag slider left/right
- [ ] Minimum value is 0.5 km (500m)
- [ ] Maximum value is 5 km (5000m)
- [ ] Value updates as slider moves
- [ ] Slider is visually styled correctly

#### Rating Filter
- [ ] Rating slider is visible
- [ ] Slider shows current rating value
- [ ] Can drag slider left/right
- [ ] Minimum value is 0 (Any)
- [ ] Maximum value is 5.0
- [ ] Shows star emoji for ratings
- [ ] Shows "Any" when set to 0
- [ ] Half-star increments (0, 0.5, 1.0, etc.)

#### Open Now Filter
- [ ] "Open Now" checkbox is visible
- [ ] Can tap to toggle checkbox
- [ ] Checkbox shows checked/unchecked state
- [ ] Label text is clear
- [ ] Visual feedback when checked

#### Apply Filters
- [ ] "Apply Filters" button is visible
- [ ] Button is styled prominently
- [ ] Tapping button closes modal
- [ ] Changing radius triggers new API fetch
- [ ] Changing rating filters results
- [ ] Toggling "Open Now" filters results
- [ ] Multiple filters work together correctly
- [ ] Results update after applying filters

## 📱 Places List Tests

### List Display
- [ ] Places list is visible below map
- [ ] List shows multiple places
- [ ] List is scrollable
- [ ] Scroll is smooth
- [ ] Place cards are well-designed
- [ ] Results count is shown

### Place Cards
- [ ] Each card shows place name
- [ ] Each card shows address/vicinity
- [ ] Each card shows rating (if available)
- [ ] Each card shows number of reviews
- [ ] Each card shows distance from user
- [ ] Each card shows photo (if available)
- [ ] Each card shows "Open now" or "Closed" status
- [ ] Cards have shadows/elevation
- [ ] Cards are interactive (press effect)

### Card Interactions
- [ ] Tapping card opens detail modal
- [ ] Card has press animation
- [ ] Heart/favorite icon is visible
- [ ] Can tap heart to favorite/unfavorite
- [ ] Favorited places show filled heart
- [ ] Unfavorited places show outline heart

## 🏷️ Place Details Tests

### Detail Modal
- [ ] Modal opens when place is tapped
- [ ] Modal slides up smoothly
- [ ] Close button (X) is visible
- [ ] Can close modal with X button
- [ ] Modal is scrollable
- [ ] Modal shows all information

### Photos
- [ ] Primary photo displays at top
- [ ] Photo is high quality
- [ ] Multiple photos are scrollable
- [ ] Can swipe between photos
- [ ] Photo indicator dots appear
- [ ] Current photo is highlighted in indicator
- [ ] Photos load properly
- [ ] If no photos, shows placeholder

### Information Display
- [ ] Place name is displayed prominently
- [ ] Rating stars and number are shown
- [ ] Number of reviews is shown
- [ ] Full address is displayed
- [ ] Distance from user is shown
- [ ] Open/closed status is shown (color-coded)
- [ ] Icons are used appropriately

### Additional Details (if available)
- [ ] Opening hours are displayed
- [ ] All 7 days are shown
- [ ] Hours are formatted correctly
- [ ] Phone number is shown (if available)
- [ ] Website URL is shown (if available)
- [ ] Price level is shown (if available)

### Reviews
- [ ] Reviews section appears
- [ ] Shows author name
- [ ] Shows author rating
- [ ] Shows time ("2 weeks ago" etc.)
- [ ] Shows review text
- [ ] Can read first 3 reviews
- [ ] Reviews are well-formatted

### Action Buttons
- [ ] "Directions" button is visible
- [ ] "Call" button is visible (if phone number available)
- [ ] "Website" button is visible (if website available)
- [ ] Buttons have appropriate icons
- [ ] Buttons are styled consistently

### Button Actions
- [ ] Tapping "Directions" opens Google Maps
- [ ] Google Maps opens with correct location
- [ ] Tapping "Call" opens phone app
- [ ] Phone app opens with correct number
- [ ] Tapping "Website" opens browser
- [ ] Browser opens correct website

## 🎨 UI/UX Tests

### Visual Design
- [ ] App follows consistent color scheme
- [ ] Primary color (Indigo #6366F1) is used appropriately
- [ ] Fonts are readable and consistent
- [ ] Icons are clear and meaningful
- [ ] Spacing and padding are appropriate
- [ ] Shadows and elevation create depth
- [ ] Rounded corners are used consistently

### Animations
- [ ] Category button press animates
- [ ] Search bar focus has animation
- [ ] Place cards have press animation
- [ ] Filter modal slides up smoothly
- [ ] Detail modal slides up smoothly
- [ ] List appearance is animated
- [ ] Map animations are smooth
- [ ] Loading states are animated

### Loading States
- [ ] Loading indicator shows when fetching places
- [ ] Loading indicator is centered
- [ ] Loading text is displayed
- [ ] Loading is styled nicely
- [ ] Search bar shows loading state
- [ ] Map shows loading appropriately

### Empty States
- [ ] "No places found" message appears when appropriate
- [ ] Empty state has icon
- [ ] Empty state has helpful text
- [ ] Empty state is centered and styled
- [ ] Suggestions to adjust filters are provided

### Error States
- [ ] Location permission denial is handled
- [ ] API errors show user-friendly messages
- [ ] Network errors are handled gracefully
- [ ] No crashes occur on errors
- [ ] Error alerts are styled appropriately

## 📏 Responsive Design Tests

### iOS Devices
- [ ] iPhone SE (small screen) - layouts correctly
- [ ] iPhone 13/14 (standard) - layouts correctly
- [ ] iPhone 13/14 Pro Max (large) - layouts correctly
- [ ] iPad (if supported) - layouts correctly
- [ ] Status bar is handled correctly
- [ ] Safe areas are respected
- [ ] Notch/Dynamic Island is handled

### Android Devices
- [ ] Small screen Android - layouts correctly
- [ ] Standard Android - layouts correctly
- [ ] Large screen Android - layouts correctly
- [ ] Different aspect ratios work
- [ ] Status bar is handled correctly
- [ ] Navigation bar is handled correctly

### Orientation (if supported)
- [ ] Portrait orientation works
- [ ] Landscape orientation works (if supported)
- [ ] Orientation changes are handled gracefully

## 🔐 Security & Privacy Tests

### API Keys
- [ ] API key is not hardcoded in plain text in commits
- [ ] API key is configured in constants file
- [ ] API key is documented in README
- [ ] Instructions for getting API key are clear

### Permissions
- [ ] Location permission is requested appropriately
- [ ] Permission request has clear explanation
- [ ] App handles permission denial gracefully
- [ ] No unnecessary permissions are requested

## ⚡ Performance Tests

### App Performance
- [ ] App launches quickly (< 5 seconds)
- [ ] Map loads quickly
- [ ] Place list scrolls smoothly (60 fps)
- [ ] No lag when typing in search
- [ ] No lag when changing filters
- [ ] Animations are smooth (60 fps)
- [ ] Images load efficiently
- [ ] No memory leaks or crashes

### API Performance
- [ ] API calls complete in reasonable time (< 3 seconds)
- [ ] Multiple rapid filter changes don't cause issues
- [ ] Handles no results gracefully
- [ ] Handles many results (50+) gracefully
- [ ] Proper error handling for slow/failed requests

## 📝 Code Quality Tests

### TypeScript
- [ ] No TypeScript errors: `npx tsc --noEmit`
- [ ] No explicit `any` types used
- [ ] All props are properly typed
- [ ] All function parameters are typed
- [ ] All function returns are typed (or inferred correctly)
- [ ] Interfaces are used for complex types

### Code Organization
- [ ] Components are in `src/components/`
- [ ] Screens are in `src/screens/`
- [ ] Services are in `src/services/`
- [ ] Types are in `src/types/`
- [ ] Utils are in `src/utils/`
- [ ] No duplicate code
- [ ] Functions have single responsibility

### Code Style
- [ ] Consistent indentation
- [ ] Consistent naming conventions
- [ ] Comments where needed
- [ ] No console.logs in production code (or only for errors)
- [ ] No debugging code left in

## 📚 Documentation Tests

### README.md
- [ ] README exists and is comprehensive
- [ ] Installation instructions are clear
- [ ] API setup instructions are detailed
- [ ] Screenshots/descriptions of features
- [ ] Lists all technologies used
- [ ] Explains A+ features
- [ ] Has troubleshooting section

### Code Comments
- [ ] Complex logic is commented
- [ ] Component props are documented
- [ ] API functions are documented
- [ ] Type definitions are clear

## 🎬 Video Recording Tests

### Before Recording
- [ ] All features work perfectly
- [ ] No errors in console
- [ ] API keys are configured
- [ ] Good internet connection
- [ ] Test area has many places nearby
- [ ] Device is charged
- [ ] Notifications are disabled

### During Recording
- [ ] Show app launch
- [ ] Show location permission
- [ ] Show map with places
- [ ] Demonstrate all category filters
- [ ] Demonstrate search
- [ ] Demonstrate advanced filters
- [ ] Show place details with photos
- [ ] Show favorites feature
- [ ] Show map interactions
- [ ] Demonstrate smooth UX

## ✅ Final Pre-Submission Checklist

### Code
- [ ] All TypeScript errors resolved
- [ ] All features implemented
- [ ] All animations working
- [ ] No crashes or bugs
- [ ] Code is clean and organized
- [ ] Comments are added where needed

### Testing
- [ ] Tested on iOS
- [ ] Tested on Android
- [ ] Tested on multiple screen sizes
- [ ] All features work correctly
- [ ] Performance is good

### Documentation
- [ ] README is complete
- [ ] Setup guide is clear
- [ ] API key instructions are detailed
- [ ] Video recording guide is provided

### Submission
- [ ] Code pushed to GitHub
- [ ] Video recorded and reviewed
- [ ] Video uploaded to Canvas
- [ ] Feedback survey completed
- [ ] A+ features are highlighted

## 🎉 Completion

If all items are checked, you're ready to submit! Your Urban Explorer app is A+ quality! 🌟

---

**Testing Date**: _______________

**Tested By**: _______________

**Platform(s)**: [ ] iOS [ ] Android

**Overall Status**: [ ] Ready to Submit [ ] Needs Fixes

**Notes**:
_______________________________________________
_______________________________________________
_______________________________________________

