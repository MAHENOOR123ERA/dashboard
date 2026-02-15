// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAWbeNQ2nsIidh40PmujR0Tv9fPAhqHbos",
  authDomain: "fem-hack-2.firebaseapp.com",
  projectId: "fem-hack-2",
  storageBucket: "fem-hack-2.firebasestorage.app",
  messagingSenderId: "947864831436",
  appId: "1:947864831436:web:81036f0cd4259d01308969"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;