import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, Alert, ScrollView, ActivityIndicator } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getNoteById, updateNote, deleteNote } from '../utils/storage';

const NoteDetailScreen = ({ route, navigation }) => {
  const { noteId } = route.params;
  const [note, setNote] = useState(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [hasChanges, setHasChanges] = useState(false);

  useFocusEffect(useCallback(() => { loadNote(); }, [noteId]));

  const loadNote = async () => {
    setLoading(true);
    const fetched = await getNoteById(noteId);
    if (fetched) {
      setNote(fetched);
      setTitle(fetched.title);
      setContent(fetched.content);
      setIsEditing(false);
      setHasChanges(false);
    }
    setLoading(false);
  };

  const handleSave = async () => {
    if (hasChanges) {
      const updated = await updateNote(noteId, title, content);
      if (updated) { setNote(updated); setHasChanges(false); }
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    if (hasChanges) {
      Alert.alert('Discard Changes', 'Discard your changes?', [
        { text: 'Keep' },
        { text: 'Discard', onPress: () => { setTitle(note.title); setContent(note.content); setIsEditing(false); setHasChanges(false); } },
      ]);
    } else {
      setIsEditing(false);
    }
  };

  const handleDelete = () => {
    Alert.alert('Delete Note', 'Delete this note permanently?', [
      { text: 'Cancel' },
      { text: 'Delete', onPress: async () => { await deleteNote(noteId); navigation.goBack(); } },
    ]);
  };

  if (loading) return <View style={styles.center}><ActivityIndicator /></View>;
  if (!note) return <View style={styles.center}><Text>Note not found</Text></View>;

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
      <View style={styles.toolbar}>
        <View style={styles.row}>
          {isEditing
            ? <TouchableOpacity onPress={handleCancel}><Text style={styles.cancel}>Cancel</Text></TouchableOpacity>
            : <TouchableOpacity onPress={() => navigation.goBack()}><Text style={styles.back}>Back</Text></TouchableOpacity>
          }
        </View>
        <View style={styles.row}>
          {isEditing
            ? <TouchableOpacity onPress={handleSave}><Text style={styles.save}>Save</Text></TouchableOpacity>
            : <>
                <TouchableOpacity onPress={() => setIsEditing(true)} style={styles.btn}><Text style={styles.btnText}>Edit</Text></TouchableOpacity>
                <TouchableOpacity onPress={handleDelete} style={styles.btn}><Text style={styles.deleteText}>Delete</Text></TouchableOpacity>
              </>
          }
        </View>
      </View>

      <ScrollView style={styles.body} keyboardShouldPersistTaps="handled">
        {isEditing ? (
          <>
            <TextInput style={styles.titleInput} value={title} onChangeText={(t) => { setTitle(t); setHasChanges(true); }} placeholder="Title" multiline />
            <View style={styles.divider} />
            <TextInput style={styles.contentInput} value={content} onChangeText={(t) => { setContent(t); setHasChanges(true); }} placeholder="Note content" multiline textAlignVertical="top" />
          </>
        ) : (
          <>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.content}>{content}</Text>
            <Text style={styles.date}>Created: {new Date(note.createdAt).toLocaleString()}</Text>
          </>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  toolbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  row: { flexDirection: 'row', alignItems: 'center' },
  back: { fontSize: 15, color: '#333' },
  cancel: { fontSize: 15, color: '#666' },
  save: { fontSize: 15, color: '#333', fontWeight: '600' },
  btn: { marginLeft: 16 },
  btnText: { fontSize: 15, color: '#333' },
  deleteText: { fontSize: 15, color: '#e53935' },
  body: { flex: 1, padding: 16 },
  titleInput: { fontSize: 20, fontWeight: '600', color: '#333', marginBottom: 12 },
  divider: { height: 1, backgroundColor: '#ddd', marginBottom: 12 },
  contentInput: { fontSize: 15, color: '#333', lineHeight: 22, minHeight: 200 },
  title: { fontSize: 20, fontWeight: '600', color: '#333', marginBottom: 12 },
  content: { fontSize: 15, color: '#333', lineHeight: 22, marginBottom: 24 },
  date: { fontSize: 12, color: '#999' },
});

export default NoteDetailScreen;
