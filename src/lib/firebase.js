
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDGcpoJocwxv0GlpDhK3IGBYY6Aafy7ZAI",
  authDomain: "summarist-61e04.firebaseapp.com",
  projectId: "summarist-61e04",
  storageBucket: "summarist-61e04.firebasestorage.app",
  messagingSenderId: "686480759067",
  appId: "1:686480759067:web:2250f8aec81d1313a59bbe",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication
export const auth = getAuth(app);
// Initialize Cloud Firestore
export const db = getFirestore(app);