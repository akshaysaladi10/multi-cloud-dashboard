import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyBnc37kPPrrcwv2Jht49MBVpmck8yuUrP8",
  authDomain: "multi-cloud-dashboard-c40c7.firebaseapp.com",
  databaseURL: "https://multi-cloud-dashboard-c40c7-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "multi-cloud-dashboard-c40c7",
  storageBucket: "multi-cloud-dashboard-c40c7.appspot.com",
  messagingSenderId: "916096823984",
  appId: "1:916096823984:web:27f70aacaaf85f41598175"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export { db };