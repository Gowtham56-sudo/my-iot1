import React, { useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { IconSymbol } from '@/components/ui/IconSymbol';

interface Home {
  id: string;
  name: string;
  rooms: Room[];
}

interface Room {
  id: string;
  name: string;
  devices: Device[];
}

interface Device {
  id: string;
  name: string;
  type: 'light' | 'fan';
  isOn: boolean;
}

export default function HomeScreen() {
  const [homes, setHomes] = useState<Home[]>([
    {
      id: '1',
      name: 'My Home',
      rooms: [
        {
          id: '1',
          name: 'Living Room',
          devices: [
            { id: '1', name: 'Main Light', type: 'light', isOn: false },
            { id: '2', name: 'Fan', type: 'fan', isOn: true },
          ],
        },
        {
          id: '2',
          name: 'Kitchen',
          devices: [
            { id: '3', name: 'Kitchen Light', type: 'light', isOn: true },
          ],
        },
      ],
    },
  ]);

  const toggleDevice = (homeId: string, roomId: string, deviceId: string) => {
    setHomes(homes.map(home => {
      if (home.id === homeId) {
        return {
          ...home,
          rooms: home.rooms.map(room => {
            if (room.id === roomId) {
              return {
                ...room,
                devices: room.devices.map(device => {
                  if (device.id === deviceId) {
                    return { ...device, isOn: !device.isOn };
                  }
                  return device;
                }),
              };
            }
            return room;
          }),
        };
      }
      return home;
    }));
  };

  return (
    <ScrollView style={styles.container}>
      {homes.map(home => (
        <ThemedView key={home.id} style={styles.homeCard}>
          <ThemedText style={styles.homeTitle}>{home.name}</ThemedText>
          
          {home.rooms.map(room => (
            <ThemedView key={room.id} style={styles.roomCard}>
              <ThemedText style={styles.roomTitle}>{room.name}</ThemedText>
              
              <View style={styles.devicesGrid}>
                {room.devices.map(device => (
                  <TouchableOpacity
                    key={device.id}
                    style={[styles.deviceCard, device.isOn && styles.deviceCardActive]}
                    onPress={() => toggleDevice(home.id, room.id, device.id)}
                  >
                    <IconSymbol
                      name={device.type === 'light' ? 'lightbulb.fill' : 'fan'}
                      size={32}
                      color={device.isOn ? '#FFFFFF' : '#666666'}
                    />
                    <ThemedText style={[styles.deviceName, device.isOn && styles.deviceNameActive]}>
                      {device.name}
                    </ThemedText>
                    <ThemedText style={[styles.deviceStatus, device.isOn && styles.deviceStatusActive]}>
                      {device.isOn ? 'ON' : 'OFF'}
                    </ThemedText>
                  </TouchableOpacity>
                ))}
              </View>
            </ThemedView>
          ))}
        </ThemedView>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  homeCard: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  homeTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  roomCard: {
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
    backgroundColor: '#F5F5F5',
  },
  roomTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  devicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -8,
  },
  deviceCard: {
    width: '44%',
    margin: '3%',
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  deviceCardActive: {
    backgroundColor: '#007AFF',
  },
  deviceName: {
    fontSize: 14,
    fontWeight: '500',
    marginTop: 8,
    textAlign: 'center',
  },
  deviceNameActive: {
    color: '#FFFFFF',
  },
  deviceStatus: {
    fontSize: 12,
    color: '#666666',
    marginTop: 4,
  },
  deviceStatusActive: {
    color: '#FFFFFF',
  },
});
