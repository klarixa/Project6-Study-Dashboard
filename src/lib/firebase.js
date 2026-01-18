import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC6QTZoCv4WQk6N4xuunCzYmGZr3uDJAYI",
  authDomain: "study-dashboard-8085b.firebaseapp.com",
  projectId: "study-dashboard-8085b",
  storageBucket: "study-dashboard-8085b.firebasestorage.app",
  messagingSenderId: "437204688483",
  appId: "1:437204688483:web:abc15b411b41235aa72256"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);