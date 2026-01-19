import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
    apiKey: "AIzaSyAT1AJChO0oTo31xS2Ab63mTHra7xRZ0lA",
    authDomain: "cinextra-8985d.firebaseapp.com",
    projectId: "cinextra-8985d",
    storageBucket: "cinextra-8985d.firebasestorage.app",
    messagingSenderId: "6056893920",
    appId: "1:6056893920:web:d62e07edf378e33763df85",
    measurementId: "G-SY505VN82G"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// const auth = initializeAuth(app, {
//  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
// });
const auth = getAuth(app);

// Initialize Firestore
const db = getFirestore(app);

export { auth, db };
