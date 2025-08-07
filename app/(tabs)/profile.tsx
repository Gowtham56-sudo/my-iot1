import React from 'react';
import { ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { IconSymbol } from '@/components/ui/IconSymbol';

export default function ProfileScreen() {
  const handleLogout = () => {
    // Implement logout logic
  };

  return (
    <ScrollView style={styles.container}>
      <ThemedView style={styles.header}>
        <IconSymbol name="person.circle.fill" size={80} color="#007AFF" />
        <ThemedText style={styles.name}>John Doe</ThemedText>
        <ThemedText style={styles.email}>john.doe@example.com</ThemedText>
      </ThemedView>

      <ThemedView style={styles.section}>
        <TouchableOpacity style={styles.menuItem}>
          <IconSymbol name="info.circle" size={24} color="#007AFF" />
          <ThemedText style={styles.menuText}>About</ThemedText>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <IconSymbol name="questionmark.circle" size={24} color="#007AFF" />
          <ThemedText style={styles.menuText}>Help & FAQ</ThemedText>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <IconSymbol name="message" size={24} color="#007AFF" />
          <ThemedText style={styles.menuText}>Feedback</ThemedText>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <ThemedText style={styles.version}>Version 1.0.0</ThemedText>
        </TouchableOpacity>
      </ThemedView>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <ThemedText style={styles.logoutText}>Logout</ThemedText>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    padding: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 12,
  },
  email: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
  section: {
    padding: 16,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  menuText: {
    fontSize: 16,
    marginLeft: 12,
  },
  version: {
    fontSize: 14,
    color: '#666',
  },
  logoutButton: {
    margin: 16,
    padding: 16,
    backgroundColor: '#FF3B30',
    borderRadius: 12,
    alignItems: 'center',
  },
  logoutText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
