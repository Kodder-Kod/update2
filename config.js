import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth"; 
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyAd5GBH1siUNr7l6moH3lkq3pGR0BORO1Y",
  authDomain: "sehwebsite001.firebaseapp.com",
  databaseURL: "https://sehwebsite001-default-rtdb.firebaseio.com",
  projectId: "sehwebsite001",
  storageBucket: "sehwebsite001.firebasestorage.app",
  messagingSenderId: "134330036321",
  appId: "1:134330036321:web:a7a0ee4480827603cc3a20",
  measurementId: "G-Z9GPVDH5SS"
};


const app = initializeApp(firebaseConfig);

// Initialize Firebase services using the modular SDK
const db = getDatabase(app);

// Initialize Firebase Auth with React Native persistence
const auth = getAuth(app);

export { db, auth };


