
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// NOVAMART Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyAQE9VZxfUQf6UeDlxCc1F2NPAL2-QB0f0",
  authDomain: "novamart-16ddd.firebaseapp.com",
  projectId: "novamart-16ddd",
  storageBucket: "novamart-16ddd.firebasestorage.app",
  messagingSenderId: "981673076870",
  appId: "1:981673076870:web:e513acf50c664cf867c907"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firebase Services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
