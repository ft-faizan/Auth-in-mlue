
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAZtMgFsoJgiGByfo6UZ8wpZBJgsjjtL2w",
  authDomain: "track-49646.firebaseapp.com",
  projectId: "track-49646",
  storageBucket: "track-49646.firebasestorage.app",
  messagingSenderId: "364210251702",
  appId: "1:364210251702:web:dfb46c0190ed5242030317",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);