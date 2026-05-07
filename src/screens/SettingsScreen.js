import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SettingsScreen = () => {
  const [noteCount, setNoteCount] = useState(0);

  useEffect(() => { loadNoteCount(); }, []);

  const loadNoteCount = async () => {
    const notes = await AsyncStorage.getItem('@cozy_notes_notes');
    if (notes) setNoteCount(JSON.parse(notes).length);
  };

  const handleClearAll = () => {
    Alert.alert('Clear All Notes', 'This cannot be undone. Continue?', [
      { text: 'Cancel' },
      {
        text: 'Clear',
        onPress: async () => {
          await AsyncStorage.setItem('@cozy_notes_notes', JSON.stringify([]));
          setNoteCount(0);
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>About</Text>
      <View style={styles.card}>
        <Text style={styles.appName}>Cozy Notes</Text>
        <Text style={styles.appDesc}>Your simple note-taking companion</Text>
        <Text style={styles.version}>Version 1.0.0</Text>
      </View>

      <Text style={styles.heading}>Statistics</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Total Notes</Text>
        <Text style={styles.count}>{noteCount}</Text>
      </View>

      <Text style={styles.heading}>Data</Text>
      <TouchableOpacity style={styles.dangerBtn} onPress={handleClearAll}>
        <Text style={styles.dangerText}>Clear All Notes</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  heading: { fontSize: 13, fontWeight: '600', color: '#999', marginTop: 24, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 },
  card: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 16, marginBottom: 4 },
  appName: { fontSize: 17, fontWeight: '700', color: '#333', marginBottom: 4 },
  appDesc: { fontSize: 14, color: '#666', marginBottom: 4 },
  version: { fontSize: 12, color: '#999' },
  label: { fontSize: 14, color: '#666', marginBottom: 4 },
  count: { fontSize: 32, fontWeight: '700', color: '#333' },
  dangerBtn: { borderWidth: 1, borderColor: '#e53935', borderRadius: 8, padding: 14, alignItems: 'center' },
  dangerText: { fontSize: 15, color: '#e53935', fontWeight: '600' },
});

export default SettingsScreen;
