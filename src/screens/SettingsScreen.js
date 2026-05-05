import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../utils/theme';

const SettingsScreen = () => {
  const [noteCount, setNoteCount] = useState(0);

  useEffect(() => {
    loadNoteCount();
  }, []);

  const loadNoteCount = async () => {
    try {
      const notes = await AsyncStorage.getItem('@cozy_notes_notes');
      if (notes) {
        const parsedNotes = JSON.parse(notes);
        setNoteCount(parsedNotes.length);
      }
    } catch (error) {
      console.error('Error loading note count:', error);
    }
  };

  const handleClearAllNotes = () => {
    Alert.alert(
      'Clear All Notes',
      'Are you sure you want to delete all notes? This action cannot be undone.',
      [
        { text: 'Cancel', onPress: () => {} },
        {
          text: 'Clear',
          onPress: async () => {
            try {
              await AsyncStorage.setItem('@cozy_notes_notes', JSON.stringify([]));
              setNoteCount(0);
              Alert.alert('Success', 'All notes have been deleted');
            } catch (error) {
              Alert.alert('Error', 'Failed to clear notes');
            }
          },
        },
      ]
    );
  };

  const handleExportNotes = async () => {
    try {
      const notes = await AsyncStorage.getItem('@cozy_notes_notes');
      if (notes) {
        // In a real app, you would export to file or cloud
        Alert.alert('Export', 'Export feature will be available soon');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to export notes');
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* App Info */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <MaterialCommunityIcons name="information" size={20} color={COLORS.primary} />
          <Text style={styles.sectionTitle}>About</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.appName}>Cozy Notes</Text>
          <Text style={styles.appDescription}>
            Your Simple and Comfortable Note-Taking Companion
          </Text>
          <Text style={styles.version}>Version 1.0.0</Text>
        </View>
      </View>

      {/* Statistics */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <MaterialCommunityIcons name="chart-box" size={20} color={COLORS.primary} />
          <Text style={styles.sectionTitle}>Statistics</Text>
        </View>
        <View style={styles.card}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Total Notes</Text>
            <Text style={styles.statValue}>{noteCount}</Text>
          </View>
        </View>
      </View>

      {/* Features */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <MaterialCommunityIcons name="star" size={20} color={COLORS.primary} />
          <Text style={styles.sectionTitle}>Features</Text>
        </View>
        <View style={styles.card}>
          <View style={styles.featureItem}>
            <MaterialCommunityIcons name="check-circle" size={18} color={COLORS.success} />
            <Text style={styles.featureText}>Quick Note Creation</Text>
          </View>
          <View style={styles.featureItem}>
            <MaterialCommunityIcons name="check-circle" size={18} color={COLORS.success} />
            <Text style={styles.featureText}>Easy Editing & Organization</Text>
          </View>
          <View style={styles.featureItem}>
            <MaterialCommunityIcons name="check-circle" size={18} color={COLORS.success} />
            <Text style={styles.featureText}>Search Functionality</Text>
          </View>
          <View style={styles.featureItem}>
            <MaterialCommunityIcons name="check-circle" size={18} color={COLORS.success} />
            <Text style={styles.featureText}>Lightweight & Fast</Text>
          </View>
          <View style={styles.featureItem}>
            <MaterialCommunityIcons name="check-circle" size={18} color={COLORS.success} />
            <Text style={styles.featureText}>Minimal Design</Text>
          </View>
        </View>
      </View>

      {/* Data Management */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <MaterialCommunityIcons name="database" size={20} color={COLORS.primary} />
          <Text style={styles.sectionTitle}>Data</Text>
        </View>
        <TouchableOpacity style={styles.actionButton} onPress={handleExportNotes}>
          <MaterialCommunityIcons name="download" size={20} color={COLORS.primary} />
          <Text style={styles.actionButtonText}>Export Notes (Coming Soon)</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.actionButton, styles.actionButtonDanger]}
          onPress={handleClearAllNotes}
        >
          <MaterialCommunityIcons name="trash-can" size={20} color={COLORS.surface} />
          <Text style={[styles.actionButtonText, styles.actionButtonTextDanger]}>
            Clear All Notes
          </Text>
        </TouchableOpacity>
      </View>

      {/* About Developer */}
      <View style={styles.section}>
        <View style={styles.card}>
          <View style={styles.developerInfo}>
            <Text style={styles.developerText}>
              Created with ❤️ for better note-taking
            </Text>
            <Text style={styles.developerSubtext}>
              Simple. Comfortable. Reliable.
            </Text>
          </View>
        </View>
      </View>

      <View style={{ height: SPACING.xl }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
  },
  section: {
    marginBottom: SPACING['2xl'],
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginLeft: SPACING.md,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  appName: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },
  appDescription: {
    fontSize: FONT_SIZES.base,
    color: COLORS.textSecondary,
    marginBottom: SPACING.md,
    lineHeight: 20,
  },
  version: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textLight,
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
  },
  statValue: {
    fontSize: FONT_SIZES['3xl'],
    fontWeight: '700',
    color: COLORS.primary,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  featureText: {
    fontSize: FONT_SIZES.base,
    color: COLORS.textPrimary,
    marginLeft: SPACING.md,
    flex: 1,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  actionButtonDanger: {
    backgroundColor: COLORS.error,
    borderColor: COLORS.error,
  },
  actionButtonText: {
    fontSize: FONT_SIZES.base,
    fontWeight: '500',
    color: COLORS.textPrimary,
    marginLeft: SPACING.md,
    flex: 1,
  },
  actionButtonTextDanger: {
    color: COLORS.surface,
  },
  developerInfo: {
    alignItems: 'center',
  },
  developerText: {
    fontSize: FONT_SIZES.base,
    color: COLORS.textPrimary,
    fontWeight: '500',
    textAlign: 'center',
    marginBottom: SPACING.sm,
  },
  developerSubtext: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
});

export default SettingsScreen;
