import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBZ4vXsAuylXbRSFKyGAZKsmey2q6SS8vs",
  authDomain: "resume-builder-1aec8.firebaseapp.com",
  projectId: "resume-builder-1aec8",
  storageBucket: "resume-builder-1aec8.firebasestorage.app",
  messagingSenderId: "264334963149",
  appId: "1:264334963149:web:bd804e5a88e661cd051484",
  measurementId: "G-CZQ1TQVN0M"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export default app;