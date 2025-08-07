import auth from '@react-native-firebase/auth';
import firebase from '@react-native-firebase/app';

// @ts-ignore
const database = require('@react-native-firebase/database').default;

// Initialize Firebase if it hasn't been initialized yet
if (!firebase.apps.length) {
  firebase.initializeApp({
    // Replace with your Firebase config
    apiKey: "your-api-key",
    authDomain: "your-auth-domain",
    projectId: "your-project-id",
    storageBucket: "your-storage-bucket",
    messagingSenderId: "your-messaging-sender-id",
    appId: "your-app-id",
    databaseURL: "your-database-url"
  });
}

export { auth, database, firebase };
