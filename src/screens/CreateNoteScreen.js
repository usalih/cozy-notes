import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { createNote } from '../utils/storage';

const CreateNoteScreen = ({ navigation }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!title.trim() && !content.trim()) {
      Alert.alert('Empty Note', 'Write something before saving.');
      return;
    }
    setSaving(true);
    await createNote(title.trim() || 'Untitled Note', content);
    setSaving(false);
    navigation.goBack();
  };

  const handleCancel = () => {
    if (!title.trim() && !content.trim()) {
      navigation.goBack();
    } else {
      Alert.alert('Discard Note', 'Discard this note?', [
        { text: 'Keep' },
        { text: 'Discard', onPress: () => navigation.goBack() },
      ]);
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
      <View style={styles.toolbar}>
        <TouchableOpacity onPress={handleCancel} disabled={saving}>
          <Text style={styles.cancel}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleSave} disabled={saving} style={styles.saveBtn}>
          <Text style={styles.saveText}>{saving ? 'Saving...' : 'Save'}</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.body}>
        <TextInput
          style={styles.titleInput}
          placeholder="Title"
          value={title}
          onChangeText={setTitle}
          multiline
        />
        <View style={styles.divider} />
        <TextInput
          style={styles.contentInput}
          placeholder="Start writing..."
          value={content}
          onChangeText={setContent}
          multiline
          textAlignVertical="top"
        />
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  toolbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  cancel: { fontSize: 15, color: '#666' },
  saveBtn: { backgroundColor: '#333', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 6 },
  saveText: { color: '#fff', fontSize: 15, fontWeight: '600' },
  body: { flex: 1, padding: 16 },
  titleInput: { fontSize: 20, fontWeight: '600', color: '#333', marginBottom: 12 },
  divider: { height: 1, backgroundColor: '#ddd', marginBottom: 12 },
  contentInput: { flex: 1, fontSize: 15, color: '#333', lineHeight: 22 },
});

export default CreateNoteScreen;
