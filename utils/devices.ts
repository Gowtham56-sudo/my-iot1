import { firestore } from '../config/firebase';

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
  const homeData = {
    name,
    userId,
    createdAt: firestore.FieldValue.serverTimestamp(),
  };
  const homeRef = await firestore().collection('homes').add(homeData);
  return {
    id: homeRef.id,
    ...homeData,
  };
};

export const addRoom = async (homeId: string, name: string) => {
  const roomData = {
    name,
    homeId,
    createdAt: firestore.FieldValue.serverTimestamp(),
  };
  const roomRef = await firestore().collection('rooms').add(roomData);
  return {
    id: roomRef.id,
    ...roomData,
  };
};

export const addDevice = async (
  roomId: string,
  homeId: string,
  name: string,
  type: 'light' | 'fan',
  esp8266Id: string
) => {
  const deviceData = {
    name,
    type,
    isOn: false,
    roomId,
    homeId,
    esp8266Id,
    createdAt: firestore.FieldValue.serverTimestamp(),
  };
  const deviceRef = await firestore().collection('devices').add(deviceData);
  return {
    id: deviceRef.id,
    ...deviceData,
  };
};

export const toggleDevice = async (deviceId: string, isOn: boolean) => {
  await firestore().collection('devices').doc(deviceId).update({ isOn });
};

export const updateDeviceVoltage = async (deviceId: string, voltage: number) => {
  const timestamp = firestore.FieldValue.serverTimestamp();
  await firestore().collection('devices').doc(deviceId).update({ voltage });
  await firestore().collection('voltage-logs').add({
    deviceId,
    voltage,
    timestamp,
  });
};

export const getHomes = async (userId: string) => {
  const snapshot = await firestore()
    .collection('homes')
    .where('userId', '==', userId)
    .get();
  
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
};

export const getRooms = async (homeId: string) => {
  const snapshot = await firestore()
    .collection('rooms')
    .where('homeId', '==', homeId)
    .get();
  
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
};

export const getDevices = async (roomId: string) => {
  const snapshot = await firestore()
    .collection('devices')
    .where('roomId', '==', roomId)
    .get();
  
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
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

  const snapshot = await firestore()
    .collection('voltage-logs')
    .where('deviceId', '==', deviceId)
    .where('timestamp', '>=', startDate)
    .where('timestamp', '<=', now)
    .orderBy('timestamp')
    .get();

  return snapshot.docs.map(doc => doc.data());
};
