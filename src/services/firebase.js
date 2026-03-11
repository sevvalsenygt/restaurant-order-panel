import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBL9uxmnyzMaP8-D82oHTZTHJMPdSGbuqs",
  authDomain: "restaurant-order-panel-bd38c.firebaseapp.com",
  projectId: "restaurant-order-panel-bd38c",
  storageBucket: "restaurant-order-panel-bd38c.firebasestorage.app",
  messagingSenderId: "786761225359",
  appId: "1:786761225359:web:7c74deb1a4c3e1fe454cfa"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);