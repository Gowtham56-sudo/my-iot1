import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import { GoogleSignin } from '@react-native-google-signin/google-signin';

export const signUpWithEmailPassword = async (name: string, email: string, password: string) => {
  try {
    const userCredential = await auth().createUserWithEmailAndPassword(email, password);
    await userCredential.user.updateProfile({ displayName: name });
    await firestore().collection('users').doc(userCredential.user.uid).set({
      name,
      email,
      createdAt: firestore.FieldValue.serverTimestamp(),
    });
    return userCredential.user;
  } catch (error) {
    throw error;
  }
};

export const signInWithEmailPassword = async (email: string, password: string) => {
  try {
    const userCredential = await auth().signInWithEmailAndPassword(email, password);
    return userCredential.user;
  } catch (error) {
    throw error;
  }
};

export const signInWithGoogle = async () => {
  try {
    // Configure Google Sign In
    GoogleSignin.configure({
      webClientId: 'YOUR_WEB_CLIENT_ID', // Get this from Google Cloud Console
    });

    // Get the users ID token
    const signInResult = await GoogleSignin.signIn();
    const { accessToken, idToken } = await GoogleSignin.getTokens();
    
    // Create a Google credential with the token
    const googleCredential = auth.GoogleAuthProvider.credential(idToken, accessToken);

    // Sign-in the user with the credential
    const userCredential = await auth().signInWithCredential(googleCredential);
    
    // Create or update user data in Firestore
    await firestore().collection('users').doc(userCredential.user.uid).set({
      name: userCredential.user.displayName,
      email: userCredential.user.email,
      lastLoginAt: firestore.FieldValue.serverTimestamp(),
    }, { merge: true });
    
    return userCredential.user;
  } catch (error) {
    throw error;
  }
};

export const signOut = async () => {
  try {
    await auth().signOut();
  } catch (error) {
    throw error;
  }
};
