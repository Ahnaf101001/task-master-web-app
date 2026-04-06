// src/firebase/firebase.config.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
// For production: store these in .env file as VITE_FIREBASE_API_KEY etc.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyCMdMXkWb5ij9aOnSQWMbLSVnXSmElNDtI",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "task-master-web-app.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "task-master-web-app",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "task-master-web-app.appspot.com",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "130084491300",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:130084491300:web:6773aa75a085c6c221c8b1"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export default auth;
