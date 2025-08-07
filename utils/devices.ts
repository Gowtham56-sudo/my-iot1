import { database } from '../config/firebase';

export interface Device {
  id: string;
  name: string;
  type: 'light' | 'fan';
  isOn: boolean;
  voltage?: number;
  roomId: string;
  homeId: string;
  esp8266Id: string;
}

export interface Room {
  id: string;
  name: string;
  homeId: string;
}

export interface Home {
  id: string;
  name: string;
  userId: string;
}

export const addHome = async (userId: string, name: string) => {
  const homeRef = database().ref('homes').push();
  const homeData = {
    id: homeRef.key,
    name,
    userId,
    createdAt: new Date().toISOString(),
  };
  await homeRef.set(homeData);
  return homeData;
};

export const addRoom = async (homeId: string, name: string) => {
  const roomRef = database().ref('rooms').push();
  const roomData = {
    id: roomRef.key,
    name,
    homeId,
    createdAt: new Date().toISOString(),
  };
  await roomRef.set(roomData);
  return roomData;
};

export const addDevice = async (
  roomId: string,
  homeId: string,
  name: string,
  type: 'light' | 'fan',
  esp8266Id: string
) => {
  const deviceRef = database().ref('devices').push();
  const deviceData = {
    id: deviceRef.key,
    name,
    type,
    isOn: false,
    roomId,
    homeId,
    esp8266Id,
    createdAt: new Date().toISOString(),
  };
  await deviceRef.set(deviceData);
  return deviceData;
};

export const toggleDevice = async (deviceId: string, isOn: boolean) => {
  await database().ref(`devices/${deviceId}/isOn`).set(isOn);
};

export const updateDeviceVoltage = async (deviceId: string, voltage: number) => {
  await database().ref(`devices/${deviceId}/voltage`).set(voltage);
  await database().ref(`voltage-logs/${deviceId}`).push({
    voltage,
    timestamp: new Date().toISOString(),
  });
};

export const getHomes = async (userId: string) => {
  const snapshot = await database()
    .ref('homes')
    .orderByChild('userId')
    .equalTo(userId)
    .once('value');
  return Object.values(snapshot.val() || {});
};

export const getRooms = async (homeId: string) => {
  const snapshot = await database()
    .ref('rooms')
    .orderByChild('homeId')
    .equalTo(homeId)
    .once('value');
  return Object.values(snapshot.val() || {});
};

export const getDevices = async (roomId: string) => {
  const snapshot = await database()
    .ref('devices')
    .orderByChild('roomId')
    .equalTo(roomId)
    .once('value');
  return Object.values(snapshot.val() || {});
};

export const getVoltageHistory = async (
  deviceId: string,
  period: 'daily' | 'weekly' | 'monthly'
) => {
  const now = new Date();
  let startDate = new Date();

  switch (period) {
    case 'daily':
      startDate.setDate(now.getDate() - 1);
      break;
    case 'weekly':
      startDate.setDate(now.getDate() - 7);
      break;
    case 'monthly':
      startDate.setMonth(now.getMonth() - 1);
      break;
  }

  const snapshot = await database()
    .ref(`voltage-logs/${deviceId}`)
    .orderByChild('timestamp')
    .startAt(startDate.toISOString())
    .endAt(now.toISOString())
    .once('value');

  return Object.values(snapshot.val() || {});
};
