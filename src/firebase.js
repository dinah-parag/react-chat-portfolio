// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCP3pySj3HueeMTdXveGHf5b1_L_BQMcKo",
  authDomain: "react-chat-portfolio-ca43b.firebaseapp.com",
  projectId: "react-chat-portfolio-ca43b",
  storageBucket: "react-chat-portfolio-ca43b.firebasestorage.app",
  messagingSenderId: "197143332830",
  appId: "1:197143332830:web:d94964804ad91268537f4f"
};

const app = initializeApp(firebaseConfig); // Inicia o app

export const auth = getAuth(app);          // Exporta Autenticação
export const db = getFirestore(app);       // Exporta Banco de Dados
export const googleProvider = new GoogleAuthProvider(); // Exporta Login Google