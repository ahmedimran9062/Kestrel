import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA75aynWZXHEMbgEfva119Ot0loEp6yz4c",
  authDomain: "kestrel-dee06.firebaseapp.com",
  projectId: "kestrel-dee06",
  storageBucket: "kestrel-dee06.firebasestorage.app",
  messagingSenderId: "1053327298396",
  appId: "1:1053327298396:web:119b9aad7c48fe031afb99",
  measurementId: "G-P3RLR7E12L",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
