// src/firebase.js
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
    apiKey: "AIzaSyDRVrqFxB-Ud_aowGc-qbfpkqDxwcqe6_A",
    authDomain: "iot-app-17303.firebaseapp.com",
    databaseURL: "https://iot-app-17303-default-rtdb.firebaseio.com",
    projectId: "iot-app-17303",
    storageBucket: "iot-app-17303.firebasestorage.app",
    messagingSenderId: "396443535545",
    appId: "1:396443535545:web:50f2e992d13ca9c2b7b368",
    measurementId: "G-HL5HVXKVEC"
};

const app = initializeApp(firebaseConfig);
export const database = getDatabase(app);
