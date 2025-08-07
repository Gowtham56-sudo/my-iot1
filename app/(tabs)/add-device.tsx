import React, { useState } from 'react';
import { View, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { IconSymbol } from '@/components/ui/IconSymbol';

export default function AddDeviceScreen() {
  const [ssid, setSSID] = useState('');
  const [password, setPassword] = useState('');

  const scanForDevices = () => {
    // Implement WiFi scanning logic here
  };

  const connectDevice = () => {
    // Implement device connection logic here
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.title}>Add New Device</ThemedText>
      
      <TouchableOpacity style={styles.scanButton} onPress={scanForDevices}>
        <IconSymbol name="wifi" size={24} color="#FFFFFF" />
        <ThemedText style={styles.scanButtonText}>Scan for Devices</ThemedText>
      </TouchableOpacity>

      <ThemedText style={styles.subtitle}>Manual Connection</ThemedText>
      <TextInput
        style={styles.input}
        placeholder="WiFi SSID"
        value={ssid}
        onChangeText={setSSID}
        placeholderTextColor="#999"
      />
      <TextInput
        style={styles.input}
        placeholder="WiFi Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        placeholderTextColor="#999"
      />
      <TouchableOpacity style={styles.connectButton} onPress={connectDevice}>
        <ThemedText style={styles.connectButtonText}>Connect Device</ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 24,
    marginBottom: 16,
  },
  scanButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
  },
  scanButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 12,
  },
  input: {
    backgroundColor: '#F5F5F5',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    fontSize: 16,
  },
  connectButton: {
    backgroundColor: '#34C759',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  connectButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
