// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBFYwYsln03SvO8kj7Zq7m8f42tGzdGryI",
  authDomain: "local-kids-toy-store-platform.firebaseapp.com",
  projectId: "local-kids-toy-store-platform",
  storageBucket: "local-kids-toy-store-platform.firebasestorage.app",
  messagingSenderId: "424452158691",
  appId: "1:424452158691:web:8c6d91cda6ea3d5e9c41d6",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export default app;
