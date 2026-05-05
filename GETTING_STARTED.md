# Getting Started with Cozy Notes

## Prerequisites

Before you begin, make sure you have the following installed:

- **Node.js** (v18.0.0 or higher) - [Download here](https://nodejs.org/)
- **npm** or **yarn** (comes with Node.js)
- **Expo CLI** - Install globally:
  ```bash
  npm install -g expo-cli
  ```

## Installation Steps

### 1. Install Dependencies

Navigate to the project directory and install all required packages:

```bash
npm install
```

Or if you use yarn:

```bash
yarn install
```

This will install:
- React Native framework
- Expo for development
- React Navigation for app navigation
- AsyncStorage for local data persistence
- Material Community Icons

### 2. Start Development Server

Start the Expo development server:

```bash
npm start
```

Or:

```bash
yarn start
```

You'll see a QR code in the terminal. You can now:

### 3. Choose Your Platform

#### Option A: Run on iOS

If you have XCode installed:

```bash
npm run ios
```

Or press `i` in the terminal after running `npm start`

#### Option B: Run on Android

If you have Android Studio/Android emulator set up:

```bash
npm run android
```

Or press `a` in the terminal after running `npm start`

#### Option C: Run on Web

```bash
npm run web
```

Or press `w` in the terminal after running `npm start`

#### Option D: Use Expo Go App

1. Download the **Expo Go** app from App Store or Google Play
2. Scan the QR code shown in your terminal
3. Wait for the app to load on your device

## Troubleshooting

### Issue: Dependencies won't install

**Solution:** Clear npm cache and reinstall:
```bash
npm cache clean --force
rm -rf node_modules
npm install
```

### Issue: Port 8081 already in use

**Solution:** Stop any existing Expo server or use a different port:
```bash
npm start -- --port 8082
```

### Issue: AsyncStorage module error

**Solution:** Ensure AsyncStorage is properly installed:
```bash
npm install @react-native-async-storage/async-storage
```

### Issue: Icons not showing

**Solution:** Link the icon font:
```bash
npx react-native-vector-icons link
```

## Project Structure Overview

```
cozy-notes/
├── src/
│   ├── screens/          # App screens/pages
│   ├── utils/            # Utility functions
│   └── constants/        # App constants
├── App.js               # Main app file
├── index.js             # Entry point
├── app.json            # Expo configuration
└── package.json        # Dependencies
```

## First Run

When you first run the app:

1. The app will initialize storage
2. You should see an empty notes list
3. Tap the `+` button to create your first note
4. Type a title and content
5. Tap "Save" to store your note

## Development Commands

```bash
# Start development server
npm start

# Run on iOS simulator
npm run ios

# Run on Android emulator
npm run android

# Run in web browser
npm run web

# Eject from Expo (not reversible)
npm run eject
```

## Hot Reloading

The app supports Fast Refresh:
- **Save a file** → App reloads automatically
- Works for most changes without losing state

## Next Steps

1. **Create some notes** - Test the basic functionality
2. **Explore the code** - Check out `src/screens/` for UI
3. **Customize colors** - Edit `src/utils/theme.js`
4. **Add features** - See the Future Enhancements in README.md

## Documentation

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [React Navigation Guide](https://reactnavigation.org/)
- [AsyncStorage API](https://react-native-async-storage.github.io/async-storage/)

## Support

If you encounter any issues:

1. Check the troubleshooting section above
2. Clear cache: `npm cache clean --force`
3. Delete node_modules and reinstall
4. Check Node.js version: `node --version`

Happy note-taking! 📝✨
