// Firebase Modular SDK v11+ Integration
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { 
    getAuth, 
    signInWithEmailAndPassword, 
    GoogleAuthProvider, 
    FacebookAuthProvider, 
    signInWithPopup,
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-analytics.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC2lb87U1247w4_10x4BZCS6HeEWcpqTl8",
  authDomain: "sonu-mobile-care.firebaseapp.com",
  projectId: "sonu-mobile-care",
  storageBucket: "sonu-mobile-care.firebasestorage.app",
  messagingSenderId: "1022030814891",
  appId: "1:1022030814891:web:cdd4e2cb63c02ed341a1ee",
  measurementId: "G-8D3LM2X25Q"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);

// Providers
const googleProvider = new GoogleAuthProvider();
const facebookProvider = new FacebookAuthProvider();

// Export functions for use in logic files
export { 
    auth, 
    googleProvider, 
    facebookProvider, 
    signInWithEmailAndPassword, 
    signInWithPopup, 
    onAuthStateChanged, 
    signOut 
};
