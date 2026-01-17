// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyABjBZoHifW7GVbAQULXdvuW55qqcRvGS8",
  authDomain: "comeback-4705d.firebaseapp.com",
  projectId: "comeback-4705d",
  storageBucket: "comeback-4705d.firebasestorage.app",
  messagingSenderId: "266155322882",
  appId: "1:266155322882:web:4a62e54e6cb5a3fa24c11b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();