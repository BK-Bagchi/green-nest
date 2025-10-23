import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCUROVxXds9xXraSQrRSCViTCAmXxuR9cM",
  authDomain: "green-nest-bk.firebaseapp.com",
  projectId: "green-nest-bk",
  storageBucket: "green-nest-bk.firebasestorage.app",
  messagingSenderId: "1030814870727",
  appId: "1:1030814870727:web:fcba10a6f238dc826d62e2",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { auth, googleProvider };
