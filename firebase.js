import { initializeApp } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAsWvUScj9NOgF7TK2vgn0gQ4aL5YIubu8",
  authDomain: "grievance-system-5460b.firebaseapp.com",
  projectId: "grievance-system-5460b",
  storageBucket: "grievance-system-5460b.firebasestorage.app",
  messagingSenderId: "933626703303",
  appId: "1:933626703303:web:17d692fa0fb7613b713de2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export the database so other files can use it
export const db = getFirestore(app);