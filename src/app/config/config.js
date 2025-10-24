// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAFHGGSzqd-xIm7m1KXqQG50K_x1-Upp64",
  authDomain: "nextapp-5f338.firebaseapp.com",
  projectId: "nextapp-5f338",
  storageBucket: "nextapp-5f338.firebasestorage.app",
  messagingSenderId: "379294986007",
  appId: "1:379294986007:web:9c7f33c3b3e3bf922e5152"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth=getAuth(app);