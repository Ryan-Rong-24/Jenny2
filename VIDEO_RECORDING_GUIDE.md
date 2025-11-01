# Video Recording Guide for Urban Explorer

This guide will help you create a compelling demo video that showcases all the features of your Urban Explorer app.

## 🎥 Video Requirements

- **Length**: 1-3 minutes
- **Format**: MP4 or MOV
- **Quality**: 1080p recommended
- **Orientation**: Portrait (vertical) to match mobile app
- **Audio**: Optional but can add narration

## 🛠️ Recording Setup

### iOS Recording Options

**Option 1: Built-in Screen Recording (Recommended)**
1. Add Screen Recording to Control Center:
   - Settings > Control Center
   - Add "Screen Recording"
2. Swipe down from top-right to open Control Center
3. Tap the record button (circle icon)
4. Wait 3 seconds countdown
5. Open the app and record
6. Stop recording from Control Center
7. Video saves to Photos app

**Option 2: QuickTime (Mac required)**
1. Connect iPhone to Mac via cable
2. Open QuickTime Player
3. File > New Movie Recording
4. Click dropdown next to record button, select iPhone
5. Click record button
6. Launch app on iPhone
7. Stop recording when done
8. File > Export As > 1080p

### Android Recording Options

**Option 1: Built-in Screen Recording**
1. Swipe down notification panel twice
2. Look for "Screen Record" tile
3. If not there, tap pencil icon and add it
4. Tap "Screen Record"
5. Choose settings (audio, touches, etc.)
6. Tap "Start"
7. Open the app and record
8. Stop from notification
9. Video saves to Gallery

**Option 2: ADB (Android Debug Bridge)**
```bash
adb shell screenrecord /sdcard/urban-explorer-demo.mp4
# Do your demo
# Press Ctrl+C to stop
adb pull /sdcard/urban-explorer-demo.mp4 .
```

## 📝 Demo Script

Follow this script to showcase all features effectively:

### Part 1: Introduction (15 seconds)
1. **Show app launch**
   - App opens with splash screen (if any)
   - Location permission prompt appears
   - Tap "Allow" or "Allow While Using"

2. **Show main screen**
   - Map loads with your current location
   - Places appear on the map as markers
   - Show the beautiful UI and layout

**Narration example**: "Urban Explorer helps you discover amazing places around you using Google Maps and Places APIs."

### Part 2: Category Filtering (20 seconds)
1. **Demonstrate category filters**
   - Show the horizontal category filter bar
   - Tap "Restaurants" - watch places update
   - Tap "Cafes" - places change again
   - Tap "Parks" - different places appear
   - Scroll through a few more categories

**Narration example**: "Filter places by category - each tap triggers a new API fetch to show relevant results."

### Part 3: Search Functionality (15 seconds)
1. **Show search feature**
   - Tap on the search bar
   - Type "coffee" or "pizza"
   - Show search results updating
   - Tap X to clear search

**Narration example**: "Search for specific places with intelligent text search."

### Part 4: Advanced Filters (20 seconds)
1. **Open filters modal**
   - Tap the filter icon (tune icon) in header
   - Show the beautiful filter modal sliding up

2. **Adjust filters**
   - Drag the radius slider (show value changing)
   - Adjust minimum rating slider
   - Toggle "Open Now" checkbox
   - Tap "Apply Filters"
   - Show that results update

**Narration example**: "Customize your search with radius, rating, and open now filters."

### Part 5: Place Details (25 seconds)
1. **Select a place from list**
   - Tap on a place card
   - Detail modal slides up smoothly

2. **Show all details**
   - Scroll through photos (swipe between multiple photos)
   - Show rating and reviews
   - Scroll to see:
     - Address
     - Distance
     - Open/closed status
     - Opening hours
     - Reviews with ratings

3. **Show actions**
   - Point to "Directions" button
   - Point to "Call" button (if available)
   - Point to "Website" button (if available)

**Narration example**: "View comprehensive details including photos, ratings, reviews, hours, and get directions."

### Part 6: Favorites & Map Interaction (15 seconds)
1. **Favorites feature**
   - Close detail modal
   - Tap heart icon on a place card
   - Show it gets marked as favorite
   - Tap another marker on the map
   - Show detail modal opens

2. **Map interaction**
   - Close modal
   - Tap a marker on the map
   - Show it zooms and shows details
   - Use the recenter button

**Narration example**: "Save your favorite places and interact directly with the map."

### Part 7: Conclusion (10 seconds)
1. **Show overview**
   - Scroll through the places list
   - Show multiple categories working
   - Show the polished UI

**Narration example**: "Urban Explorer - your guide to discovering the best places around you."

## 🎬 Recording Tips

### Before Recording

1. **Prepare the environment**
   - Clean up your device home screen if needed
   - Turn on Do Not Disturb mode
   - Disable notifications
   - Charge your device (or plug in)
   - Close other apps

2. **Test your API setup**
   - Make sure API keys are configured
   - Test all features work correctly
   - Ensure good internet connection
   - Choose a location with many places nearby

3. **Practice the demo**
   - Run through the script 2-3 times
   - Time yourself (aim for 1-3 minutes)
   - Ensure smooth transitions

### During Recording

1. **Move slowly and deliberately**
   - Don't rush through interactions
   - Pause briefly after each action
   - Give time for animations to complete

2. **Show, don't tell**
   - Let the features speak for themselves
   - Make sure each interaction is visible
   - Wait for loading states to complete

3. **Highlight key features**
   - Emphasize the API fetch triggers
   - Show the beautiful animations
   - Demonstrate all interactive elements

### After Recording

1. **Review the video**
   - Watch it completely
   - Check that all features are shown
   - Ensure good quality and no glitches

2. **Edit if needed**
   - Trim beginning/end if necessary
   - Add title card (optional)
   - Add annotations (optional)

3. **Export properly**
   - Use highest quality available
   - Check file size (Canvas limits)
   - Test playback

## ✅ Features Checklist

Make sure your video shows ALL of these:

### Must Show (Core Requirements)
- [ ] App launches and requests location permission
- [ ] Map displays with user location
- [ ] Places load from Google Places API
- [ ] Category filters work (triggers new API fetch)
- [ ] Search functionality works (triggers new API fetch)
- [ ] Place details modal with full information
- [ ] Beautiful, modern UI

### Should Show (A+ Features)
- [ ] Radius filter slider (triggers new fetch)
- [ ] Rating filter (triggers new fetch)
- [ ] "Open Now" filter (triggers new fetch)
- [ ] Favorites system (heart icon)
- [ ] Smooth animations and transitions
- [ ] Photo gallery with swipe
- [ ] Reviews and ratings
- [ ] Distance from location
- [ ] Map marker interactions
- [ ] Recenter button
- [ ] Loading states
- [ ] Multiple categories

## 🎨 Editing (Optional)

### Free Video Editing Tools

**Mac:**
- iMovie (built-in)
- DaVinci Resolve

**Windows:**
- Windows Video Editor (built-in)
- DaVinci Resolve

**Cross-platform:**
- Shotcut
- OpenShot

### Editing Ideas

1. **Add a title slide**
   - "Urban Explorer"
   - "By [Your Name]"
   - "CS147L Creative Project 2"

2. **Add text annotations**
   - Label features as they appear
   - "Category Filter"
   - "Search Functionality"
   - "Advanced Filters"

3. **Speed up slow parts**
   - Loading screens (if they take too long)
   - Scrolling through long lists

4. **Add background music** (optional)
   - Use royalty-free music
   - Keep it subtle
   - Make sure it doesn't overpower

## 📤 Exporting

### Export Settings

- **Resolution**: 1080p (1920x1080) or device native
- **Frame Rate**: 30 fps or 60 fps
- **Format**: MP4 (H.264 codec) - most compatible
- **Audio**: AAC if you have narration
- **Bitrate**: 5-10 Mbps

### File Size

- Target: Under 100 MB
- If too large:
  - Reduce bitrate
  - Shorten video
  - Use lower resolution (720p)

### Upload to Canvas

1. Go to Canvas assignment
2. Click "Submit Assignment"
3. Upload video file
4. Add comment explaining A+ features
5. Submit

## 💡 Pro Tips

1. **Show real data**: Record when there are actually interesting places nearby
2. **Good lighting**: Record in a well-lit environment if showing device
3. **Stable camera**: Use a stand or steady hand if recording device externally
4. **Clean UI**: Make sure no error messages or debug info shows
5. **Demonstrate interactions**: Actually tap and interact, don't just show
6. **Smooth pace**: Not too fast, not too slow
7. **Show uniqueness**: Emphasize what makes your app special

## 🚫 Common Mistakes to Avoid

1. ❌ Video too long (over 5 minutes)
2. ❌ Too fast, viewers can't see features
3. ❌ Not showing category/filter changes trigger new fetches
4. ❌ Forgetting to show search functionality
5. ❌ Not demonstrating place details
6. ❌ Poor video quality (too compressed)
7. ❌ Showing error messages or bugs
8. ❌ Not showing key A+ features

## 📋 Video Submission Checklist

Before submitting, verify:

- [ ] Video is 1-3 minutes long
- [ ] All core features are demonstrated
- [ ] Category filters shown (API fetch trigger)
- [ ] Search functionality shown (API fetch trigger)
- [ ] Advanced filters shown (API fetch triggers)
- [ ] Place details with photos shown
- [ ] Favorites feature shown
- [ ] Map interactions shown
- [ ] UI looks polished and beautiful
- [ ] No errors or crashes visible
- [ ] Video quality is good
- [ ] File format is MP4 or MOV
- [ ] File size is reasonable
- [ ] Video has been reviewed

## 🎓 Canvas Submission

When submitting on Canvas:

1. **Upload the video**
2. **In the comment box, mention**:
   - "This app exceeds requirements for A+ by including:"
   - Multiple interactive filters (category, radius, rating, open now)
   - Favorites system for saving places
   - Advanced animations and smooth transitions
   - Comprehensive place details with photo galleries
   - Distance calculations and navigation
   - Beautiful, modern UI with excellent UX
   - Robust error handling and loading states
   - Fully typed TypeScript with no errors

3. **In the feedback survey**:
   - Explain how you went beyond requirements
   - Mention the variety of API interactions
   - Highlight the extra features implemented
   - Discuss the design and UX decisions

Good luck! Your video will showcase an amazing app! 🌟

