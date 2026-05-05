# Cozy Notes - Architecture & Development Guide

## App Architecture

Cozy Notes follows a modular, navigation-based architecture with clear separation of concerns.

### High-Level Structure

```
┌─────────────────────────────────────────┐
│           App.js (Entry Point)          │
└─────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────┐
│     Navigation Container                 │
│  ┌──────────────────────────────────┐   │
│  │   Bottom Tab Navigator            │   │
│  ├──────────────────────────────────┤   │
│  │ Home (Stack)    │   Settings      │   │
│  ├────────────────┤                  │   │
│  │• Notes List    │                  │   │
│  │• Note Detail   │                  │   │
│  │• Create Note   │                  │   │
│  └──────────────────────────────────┘   │
└─────────────────────────────────────────┘
```

## Core Components

### Navigation System

**File:** `App.js`

- **Bottom Tab Navigator**: Main app navigation with two tabs
  - **Home Tab**: Stack of note-related screens
  - **Settings Tab**: App settings and information
- Uses React Navigation v6
- Custom styling with theme colors

### Screens

#### 1. **NotesListScreen.js**
- Displays all notes in a scrollable list
- Features:
  - Search functionality (filters notes in real-time)
  - Floating Action Button (FAB) for creating new notes
  - Swipe-to-delete (via long press)
  - Tap to view/edit note details
  - Shows note preview and last modified date

#### 2. **CreateNoteScreen.js**
- Form for creating new notes
- Features:
  - Title input field
  - Content text area
  - Save/Cancel buttons
  - Confirmation for discarding unsaved notes

#### 3. **NoteDetailScreen.js**
- View and edit existing notes
- Features:
  - View-only mode by default
  - Edit mode toggle
  - Delete note option
  - Display creation and modification dates
  - Smooth transitions between view/edit modes

#### 4. **SettingsScreen.js**
- App information and settings
- Features:
  - About section
  - Statistics (total note count)
  - Feature list
  - Data management options
  - Developer information

## Data Management

### Storage System

**File:** `src/utils/storage.js`

Uses AsyncStorage for persistent local data storage:

```javascript
// Data Structure
{
  id: "1234567890",              // Timestamp-based ID
  title: "Note Title",
  content: "Note content...",
  createdAt: "2024-03-13T...",   // ISO timestamp
  updatedAt: "2024-03-13T..."    // ISO timestamp
}
```

### Storage Functions

| Function | Purpose |
|----------|---------|
| `initializeStorage()` | Initialize app storage |
| `getAllNotes()` | Fetch all notes |
| `getNoteById(id)` | Fetch specific note |
| `createNote(title, content)` | Create new note |
| `updateNote(id, title, content)` | Update existing note |
| `deleteNote(id)` | Delete note |
| `searchNotes(query)` | Search notes |
| `getAppConfig()` | Get app settings |
| `updateAppConfig(config)` | Update settings |

## Styling System

### Theme Configuration

**File:** `src/utils/theme.js`

Centralized theme with:
- **COLORS**: Carefully chosen cozy palette
- **FONT_SIZES**: 8 size levels (xs to 3xl)
- **SPACING**: Consistent spacing values
- **BORDER_RADIUS**: Rounded corner sizes

### Design Philosophy

1. **Minimal & Clean**: Distraction-free interface
2. **Consistent**: All components use the same color/spacing values
3. **Readable**: Proper contrast and font sizes
4. **Comfortable**: Soft colors and ample spacing
5. **Touch-Friendly**: Large hit areas for buttons

## Constants

**File:** `src/constants/index.js`

App-wide constants:
- App version and metadata
- Storage key names
- Default values
- Date formatting options

## Key Design Decisions

### 1. Local-First Storage
- Uses AsyncStorage for offline-first approach
- No internet required
- Data persists between sessions

### 2. Stack Navigation
- Allows for back navigation
- Maintains navigation history
- Smooth screen transitions

### 3. Tab-Based Layout
- Two main sections: Notes and Settings
- Easy navigation between core features
- Tab bar always visible

### 4. Search Implementation
- Real-time filtering
- Searchable title and content
- Case-insensitive matching

### 5. Theme System
- Single source of truth for styling
- Easy to implement dark mode later
- Consistent spacing and typography

## Development Workflow

### Adding a New Feature

1. **Create Screen Component**
   ```javascript
   // src/screens/NewFeatureScreen.js
   import { COLORS, SPACING, FONT_SIZES } from '../utils/theme';
   
   const NewFeatureScreen = () => {
     // Component logic
   };
   ```

2. **Add Navigation**
   - Update appropriate navigator in App.js
   - Add screen options (header, etc.)

3. **Add Business Logic**
   - Create utility functions in `src/utils/`
   - Or extend `src/utils/storage.js`

4. **Style with Theme**
   - Use values from `src/utils/theme.js`
   - Maintain consistency

### Debugging

Use React Navigation debugging:
```javascript
// In App.js
<NavigationContainer linking={linking} fallback={<SplashScreen />}>
  {/* Navigation */}
</NavigationContainer>
```

## Performance Considerations

1. **FlatList Optimization**
   - Uses keyExtractor for proper rendering
   - Implements removeClippedSubviews

2. **Search Debouncing**
   - Can be added for very large note lists
   - Prevents excessive filtering

3. **Screen Optimization**
   - useFocusEffect for loading data on screen focus
   - Prevents unnecessary re-renders

## Future Enhancements & Architecture

### Rich Text Editor
```
src/components/RichTextEditor.js
```

### Note Categories
```
Storage structure:
{
  ...note,
  categoryId: "category-id",
  tags: ["tag1", "tag2"]
}
```

### Cloud Sync
```
src/services/cloudSync.js
- Firebase integration
- Data synchronization
- Conflict resolution
```

### Dark Mode
```
// Update theme.js
const COLORS = {
  light: { /* current colors */ },
  dark: { /* dark theme colors */ }
}
```

## File Size & Performance

- Minimal dependencies
- Lightweight bundle (~5-10MB compiled)
- Fast startup time
- Smooth 60 FPS animations

## Code Quality

- Consistent naming conventions
- Components are self-contained
- Clear separation of concerns
- Reusable utility functions
- Well-documented code

## Testing (Future)

```javascript
// src/__tests__/storage.test.js
// src/__tests__/screens/NotesListScreen.test.js
```

## Deployment

- Uses Expo for easy deployment
- Can build standalone APK/IPA
- Or submit to app stores via EAS Build

---

## Quick Reference Commands

```bash
# Development
npm start              # Start dev server
npm run ios           # Run iOS
npm run android       # Run Android
npm run web           # Run web

# Building
eas build --platform android   # Build APK
eas build --platform ios       # Build IPA

# Maintenance
npm update            # Update dependencies
npm audit             # Check security

# Code Quality
npm run lint          # Run linter
npm run format        # Format code
```

---

For more details, check individual file comments and the README.md.
