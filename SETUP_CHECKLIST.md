# Cozy Notes - Setup Checklist

## Pre-Installation ✅

- [ ] Node.js v18+ installed (`node --version`)
- [ ] npm or yarn available (`npm --version`)
- [ ] Terminal/Command prompt ready
- [ ] Project folder extracted/cloned
- [ ] 200MB+ free disk space available

## Installation Phase ✅

- [ ] Navigate to project directory
- [ ] Run `npm install` (takes 2-5 minutes)
- [ ] Wait for all dependencies to install
- [ ] No error messages in console
- [ ] node_modules folder created

## Configuration Phase ✅

- [ ] Verify app.json exists
- [ ] Check package.json has all dependencies
- [ ] Confirm all screen files exist in src/screens/
- [ ] Check utils folder has storage.js and theme.js
- [ ] Verify constants/index.js exists

## First Run - Development Server ✅

- [ ] Run `npm start`
- [ ] Wait for "Expo DevTools" message
- [ ] See QR code in terminal
- [ ] Connection status shows "Local"
- [ ] No errors in console

## Choose Your Run Method ✅

### Option A: iOS Simulator
- [ ] XCode installed (if on Mac)
- [ ] Run `npm run ios`
- [ ] Simulator launches
- [ ] App loads successfully
- [ ] Can create and save notes

### Option B: Android Emulator
- [ ] Android Studio installed
- [ ] Emulator running
- [ ] Run `npm run android`
- [ ] App launches on emulator
- [ ] Can create and save notes

### Option C: Expo Go (Phone)
- [ ] Download Expo Go from App Store/Play Store
- [ ] Open Expo Go app
- [ ] Scan QR code from terminal
- [ ] App loads on your phone
- [ ] Can create and save notes

### Option D: Web Browser
- [ ] Run `npm run web`
- [ ] Browser opens automatically
- [ ] App renders in browser
- [ ] Can create and save notes

## Basic Functionality Test ✅

After successfully launching, test these features:

### Creating Notes
- [ ] Tap "+" button to create new note
- [ ] Enter note title
- [ ] Enter note content
- [ ] Tap "Save"
- [ ] Note appears in list

### Searching Notes
- [ ] Tap search icon
- [ ] Type keyword
- [ ] Results filter in real-time
- [ ] Clear search button works

### Viewing Notes
- [ ] Tap a note in list
- [ ] See note details page
- [ ] View created/modified dates
- [ ] See full note content

### Editing Notes
- [ ] Tap pencil icon
- [ ] Modify content
- [ ] Tap "Save"
- [ ] Changes persist

### Deleting Notes
- [ ] Tap trash icon
- [ ] Confirm deletion
- [ ] Note removed from list

### Settings
- [ ] Tap Settings tab
- [ ] View app information
- [ ] See note count
- [ ] See feature list

## Development Setup ✅

### Code Editor
- [ ] VS Code (or preferred editor) installed
- [ ] Project folder opened in editor
- [ ] File explorer shows project structure

### Debugging
- [ ] Console shows app logs
- [ ] React Native Debugger installed (optional)
- [ ] Can use browser dev tools (web version)

### Hot Reload
- [ ] Edit a file in src/
- [ ] Save the file
- [ ] App reloads automatically
- [ ] Changes appear without full restart

## Optional Enhancements ✅

- [ ] Install prettier for code formatting
- [ ] Set up ESLint for linting
- [ ] Create .env file for configuration (future)
- [ ] Set up Git version control

## Troubleshooting Notes ✅

**If npm install fails:**
- [ ] Clear cache: `npm cache clean --force`
- [ ] Delete node_modules folder
- [ ] Run npm install again

**If app won't start:**
- [ ] Check Node.js version
- [ ] Close other Expo instances
- [ ] Try different port: `npm start -- --port 8082`

**If AsyncStorage error:**
- [ ] Run: `npm install @react-native-async-storage/async-storage`
- [ ] Restart the dev server

**If icons not showing:**
- [ ] Run: `npx react-native-vector-icons link`
- [ ] Restart the app

## Build and Deploy ✅ (Future)

- [ ] Install EAS CLI: `npm install -g eas-cli`
- [ ] Create Expo account
- [ ] Login: `eas login`
- [ ] Build Android: `eas build --platform android`
- [ ] Build iOS: `eas build --platform ios`

## Documentation Reviewed ✅

- [ ] README.md - Project overview
- [ ] GETTING_STARTED.md - Installation guide
- [ ] ARCHITECTURE.md - Technical details
- [ ] This checklist - Setup verification

## Project Ready! 🎉

- [ ] All tests passed
- [ ] App running smoothly
- [ ] Can create and manage notes
- [ ] Ready for customization/development
- [ ] Ready to start building features

---

## Next Steps

1. **Explore the Code** - Check out src/ folder structure
2. **Customize Colors** - Edit COLORS in src/utils/theme.js
3. **Add Features** - Reference ARCHITECTURE.md
4. **Deploy** - When ready, follow build instructions
5. **Share** - Submit to app stores

## Support Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Docs](https://reactnative.dev/docs/getting-started)
- [React Navigation Guide](https://reactnavigation.org/docs/getting-started/)
- [AsyncStorage Guide](https://react-native-async-storage.github.io/async-storage/docs/getting_started)

---

**Happy Coding! 💻✨**

Keep this checklist for reference during setup. Check off items as you complete them!
