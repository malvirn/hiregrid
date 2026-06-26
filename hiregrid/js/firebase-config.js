// ============================================
//  HIREGRID — FIREBASE CONFIGURATION
// ============================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyBqWzkgDBm0g59nq-hVdbalcG4zpU6qhxk",
  authDomain: "hiregrid-b7ab2.firebaseapp.com",
  projectId: "hiregrid-b7ab2",
  storageBucket: "hiregrid-b7ab2.firebasestorage.app",
  messagingSenderId: "889747169792",
  appId: "1:889747169792:web:a0ea3bb0fc5e47d14baee5",
  measurementId: "G-NY4BME8RSD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export services for use across the app
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);