// App Version
export const APP_VERSION = '1.0.0';

// App Name
export const APP_NAME = 'Cozy Notes';

// App Description
export const APP_DESCRIPTION = 'Your Simple and Comfortable Note-Taking Companion';

// Storage Keys
export const STORAGE_KEYS = {
  NOTES: '@cozy_notes_notes',
  CONFIG: '@cozy_notes_config',
  LAST_OPENED: '@cozy_notes_last_opened',
};

// Default Values
export const DEFAULTS = {
  EMPTY_NOTE_TITLE: 'Untitled Note',
  SEARCH_DEBOUNCE_MS: 300,
};

// Time Formatting Options
export const DATE_FORMAT_OPTIONS = {
  full: {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  },
  short: {
    month: 'short',
    day: 'numeric',
  },
};
