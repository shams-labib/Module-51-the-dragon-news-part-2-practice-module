// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC2GouWmid8C5RIBotNzVrJVKmvhP7GaGY",
  authDomain: "practice-module-51-c4623.firebaseapp.com",
  projectId: "practice-module-51-c4623",
  storageBucket: "practice-module-51-c4623.firebasestorage.app",
  messagingSenderId: "1016380077997",
  appId: "1:1016380077997:web:f61acf9af78f7895ea1324"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);