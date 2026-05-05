# Cozy Notes 📝

A beautifully designed React Native note-taking app that helps you capture ideas, organize thoughts, and keep important information in one safe and cozy place.

## 🌟 Features

### 📝 Quick Note Creation
Write notes instantly whenever inspiration strikes. Capture ideas, thoughts, and tasks without delays.

### 📂 Organized Notes
Keep your notes structured and easy to find. Manage multiple notes efficiently so you never lose important information.

### ✏️ Easy Editing
Update, modify, or expand your notes anytime with a smooth editing experience.

### 🔎 Simple Navigation
A clean and intuitive layout makes it easy to browse and access your notes whenever you need them.

### 📱 Lightweight & Fast
Cozy Notes is designed to be fast, responsive, and efficient, ensuring smooth performance on your device.

### 🌙 Minimal & Comfortable Design
The app's cozy design creates a calm writing environment that helps you focus and stay productive.

## 🎯 Perfect For

- Daily journaling
- Personal reminders
- To-do lists
- Meeting notes
- Study notes
- Idea capturing
- Project planning

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Expo CLI

### Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd cozy-notes
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server:**
   ```bash
   npm start
   # or
   yarn start
   ```

### Running on Different Platforms

**iOS:**
```bash
npm run ios
```

**Android:**
```bash
npm run android
```

**Web:**
```bash
npm run web
```

## 📁 Project Structure

```
cozy-notes/
├── src/
│   ├── screens/
│   │   ├── NotesListScreen.js      # Main notes list view
│   │   ├── CreateNoteScreen.js     # Create new note screen
│   │   ├── NoteDetailScreen.js     # View and edit note details
│   │   └── SettingsScreen.js       # Settings and app info
│   ├── utils/
│   │   ├── storage.js              # AsyncStorage operations
│   │   └── theme.js                # Theme colors and styling
│   └── components/                 # Reusable components (for future)
├── App.js                          # Main app navigation
├── app.json                        # Expo configuration
├── package.json                    # Dependencies
└── README.md                       # This file
```

## 🎨 Design System

### Color Palette
- **Primary**: Warm brown (#8B7355)
- **Background**: Off-white cream (#F5F5F0)
- **Surface**: Pure white (#FFFFFF)
- **Text Primary**: Dark gray (#3D3D3D)

### Features
- Minimal and distraction-free interface
- Consistent spacing and typography
- Smooth transitions and interactions
- Shadow effects for depth

## 💾 Data Storage

Cozy Notes uses **AsyncStorage** for local data persistence. All notes are automatically saved to your device.

### Data Structure
```javascript
{
  id: "timestamp",
  title: "Note Title",
  content: "Note content...",
  createdAt: "ISO timestamp",
  updatedAt: "ISO timestamp"
}
```

## 🔧 Available Scripts

- `npm start` - Start development server
- `npm run ios` - Run on iOS simulator
- `npm run android` - Run on Android emulator
- `npm run web` - Run in web browser
- `npm run eject` - Eject from Expo (not recommended)

## 📦 Dependencies

- **React Native** - Mobile app framework
- **Expo** - Development platform
- **React Navigation** - Navigation framework
- **AsyncStorage** - Local data storage
- **React Native Vector Icons** - Icon library

## 🌐 Navigation Structure

```
App
├── Tab Navigator
│   ├── Home (Notes Stack)
│   │   ├── NotesList Screen
│   │   ├── NoteDetail Screen (Edit/View)
│   │   └── CreateNote Screen
│   └── Settings Screen
```

## 🛠️ Future Enhancements

- [ ] Rich text formatting (bold, italic, colors)
- [ ] Note categories and tags
- [ ] Cloud backup and sync
- [ ] Voice notes
- [ ] Image attachments
- [ ] Dark mode theme
- [ ] Export to PDF
- [ ] Share notes
- [ ] Favorites/pinned notes
- [ ] Notes reminders

## 🤝 Contributing

Feel free to fork this project and submit your improvements!

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 💬 Support

For issues or feature requests, please create an issue in the repository.

---

**Start writing, organizing, and thinking more clearly with Cozy Notes** ✨

*Your thoughts deserve a cozy home.*
