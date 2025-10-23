import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyCUROVxXds9xXraSQrRSCViTCAmXxuR9cM",
  authDomain: "green-nest-bk.firebaseapp.com",
  projectId: "green-nest-bk",
  storageBucket: "green-nest-bk.firebasestorage.app",
  messagingSenderId: "1030814870727",
  appId: "1:1030814870727:web:fcba10a6f238dc826d62e2"
};

export const app = initializeApp(firebaseConfig);