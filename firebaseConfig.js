// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCUoWFW_lEHJMiOm3LWF4_6Ofys0RkNI14",
  authDomain: "hli-app.firebaseapp.com",
  projectId: "hli-app",
  storageBucket: "hli-app.firebasestorage.app",
  messagingSenderId: "20654462087",
  appId: "1:20654462087:web:b1e228c3f32e31fb4b9422"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);