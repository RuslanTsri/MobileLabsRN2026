import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
    apiKey: "AIzaSyAtG0qJOK8DIiVkikn66BipLZby_fW4cds",
    authDomain: "react-native-lab-e2601.firebaseapp.com",
    projectId: "react-native-lab-e2601",
    storageBucket: "react-native-lab-e2601.firebasestorage.app",
    messagingSenderId: "702262594955",
    appId: "1:702262594955:web:5b32629a0db67087b6b38e",
    measurementId: "G-J1Z70WX5Y2"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);