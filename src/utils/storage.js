import AsyncStorage from '@react-native-async-storage/async-storage';

const NOTES_KEY = '@cozy_notes_notes';
const APP_CONFIG_KEY = '@cozy_notes_config';

const initializeStorage = async () => {
  try {
    const existingNotes = await AsyncStorage.getItem(NOTES_KEY);
    if (existingNotes === null) {
      await AsyncStorage.setItem(NOTES_KEY, JSON.stringify([]));
    }
    
    const existingConfig = await AsyncStorage.getItem(APP_CONFIG_KEY);
    if (existingConfig === null) {
      const defaultConfig = {
        theme: 'light',
        fontSize: 'medium',
      };
      await AsyncStorage.setItem(APP_CONFIG_KEY, JSON.stringify(defaultConfig));
    }
  } catch (error) {
    console.error('Storage initialization error:', error);
  }
};

export const getAllNotes = async () => {
  try {
    const notes = await AsyncStorage.getItem(NOTES_KEY);
    return notes ? JSON.parse(notes) : [];
  } catch (error) {
    console.error('Error retrieving notes:', error);
    return [];
  }
};

export const getNoteById = async (id) => {
  try {
    const notes = await getAllNotes();
    return notes.find(note => note.id === id);
  } catch (error) {
    console.error('Error retrieving note:', error);
    return null;
  }
};

export const createNote = async (title, content) => {
  try {
    const notes = await getAllNotes();
    const newNote = {
      id: Date.now().toString(),
      title: title || 'Untitled Note',
      content: content || '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    notes.unshift(newNote);
    await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(notes));
    return newNote;
  } catch (error) {
    console.error('Error creating note:', error);
    return null;
  }
};

export const updateNote = async (id, title, content) => {
  try {
    const notes = await getAllNotes();
    const noteIndex = notes.findIndex(note => note.id === id);
    
    if (noteIndex !== -1) {
      notes[noteIndex] = {
        ...notes[noteIndex],
        title: title || 'Untitled Note',
        content,
        updatedAt: new Date().toISOString(),
      };
      await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(notes));
      return notes[noteIndex];
    }
    return null;
  } catch (error) {
    console.error('Error updating note:', error);
    return null;
  }
};

export const deleteNote = async (id) => {
  try {
    const notes = await getAllNotes();
    const filteredNotes = notes.filter(note => note.id !== id);
    await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(filteredNotes));
    return true;
  } catch (error) {
    console.error('Error deleting note:', error);
    return false;
  }
};

export const searchNotes = async (query) => {
  try {
    const notes = await getAllNotes();
    const lowerQuery = query.toLowerCase();
    return notes.filter(note =>
      note.title.toLowerCase().includes(lowerQuery) ||
      note.content.toLowerCase().includes(lowerQuery)
    );
  } catch (error) {
    console.error('Error searching notes:', error);
    return [];
  }
};

export const getAppConfig = async () => {
  try {
    const config = await AsyncStorage.getItem(APP_CONFIG_KEY);
    return config ? JSON.parse(config) : { theme: 'light', fontSize: 'medium' };
  } catch (error) {
    console.error('Error retrieving config:', error);
    return { theme: 'light', fontSize: 'medium' };
  }
};

export const updateAppConfig = async (config) => {
  try {
    await AsyncStorage.setItem(APP_CONFIG_KEY, JSON.stringify(config));
    return true;
  } catch (error) {
    console.error('Error updating config:', error);
    return false;
  }
};

export { initializeStorage };
