// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// 🔹 Replace this config with the one you got from Firebase Console → Project Settings → Web App
const firebaseConfig = {
  apiKey: "AIzaSyCVAVj4KefjgVfnWmm7eGa9yiPbGhY-i_0",
  authDomain: "my-ecommerce-webapp-5a4c6.firebaseapp.com",
  projectId: "my-ecommerce-webapp-5a4c6",
  storageBucket: "my-ecommerce-webapp-5a4c6.firebasestorage.app",
  messagingSenderId: "536279964593",
  appId: "1:536279964593:web:50aeb25b946336f608fb90",
  measurementId: "G-L0FTJX9LD7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Firebase services so you can import them anywhere
export const auth = getAuth(app);
export const db = getFirestore(app);
