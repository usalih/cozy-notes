import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getAllNotes, deleteNote, searchNotes } from '../utils/storage';

const NotesListScreen = ({ navigation }) => {
  const [notes, setNotes] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  useFocusEffect(useCallback(() => { loadNotes(); }, []));

  const loadNotes = async () => {
    setNotes(await getAllNotes());
  };

  const handleSearch = async (text) => {
    setSearchQuery(text);
    if (text.length > 0) {
      setNotes(await searchNotes(text));
    } else {
      loadNotes();
    }
  };

  const handleDelete = (id) => {
    Alert.alert('Delete Note', 'Delete this note?', [
      { text: 'Cancel' },
      { text: 'Delete', onPress: async () => { await deleteNote(id); loadNotes(); } },
    ]);
  };

  const renderItem = ({ item }) => {
    const date = new Date(item.updatedAt).toLocaleDateString();
    const preview = item.content.substring(0, 60).replace(/\n/g, ' ') || 'No content';
    return (
      <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('NoteDetail', { noteId: item.id })}>
        <View style={styles.cardRow}>
          <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
          <TouchableOpacity onPress={() => handleDelete(item.id)}>
            <Text style={styles.deleteBtn}>Delete</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.preview} numberOfLines={2}>{preview}</Text>
        <Text style={styles.date}>{date}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.search}
        placeholder="Search notes..."
        value={searchQuery}
        onChangeText={handleSearch}
      />
      <FlatList
        data={notes}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16, paddingBottom: 80 }}
        ListEmptyComponent={<Text style={styles.empty}>No notes yet. Tap + to create one.</Text>}
      />
      <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('CreateNote')}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  search: {
    margin: 16,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    fontSize: 15,
  },
  card: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
  },
  cardRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  title: { flex: 1, fontSize: 16, fontWeight: '600', color: '#333' },
  deleteBtn: { fontSize: 13, color: '#e53935', marginLeft: 8 },
  preview: { fontSize: 13, color: '#666', marginBottom: 4 },
  date: { fontSize: 11, color: '#999' },
  empty: { textAlign: 'center', color: '#999', marginTop: 40, fontSize: 15 },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fabText: { color: '#fff', fontSize: 28, lineHeight: 30 },
});

export default NotesListScreen;
