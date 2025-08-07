import auth from '@react-native-firebase/auth';
import firebase from '@react-native-firebase/app';
import firestore from '@react-native-firebase/firestore';

// Initialize Firebase if it hasn't been initialized yet
if (!firebase.apps.length) {
  firebase.initializeApp({
    // Replace with your Firebase config
    apiKey: "AIzaSyDLIS6CKaW2S94SE3B1K5x-2EPjA85bCYw",
  authDomain: "dtronicsapp-44ab7.firebaseapp.com",
  databaseURL: "https://dtronicsapp-44ab7-default-rtdb.firebaseio.com",
  projectId: "dtronicsapp-44ab7",
  storageBucket: "dtronicsapp-44ab7.firebasestorage.app",
  messagingSenderId: "270394673517",
  appId: "1:270394673517:web:02581570a85430213a3264"
  });
}

export { auth, firestore, firebase };
