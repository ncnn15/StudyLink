import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyA9OoTeQglZBaVjPfv17NvCX-klsSEAEYQ",
  authDomain: "studylink-5df97.firebaseapp.com",
  projectId: "studylink-5df97",
  storageBucket: "studylink-5df97.firebasestorage.app",
  messagingSenderId: "755429305203",
  appId: "1:755429305203:web:54c056ca17d0609ea2b306",
  measurementId: "G-ZY2ET6EPN6",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
