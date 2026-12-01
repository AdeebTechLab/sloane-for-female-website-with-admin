
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";

import { 
    getAuth 
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

import { 
    getFirestore 
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

import { 
    getStorage 
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-storage.js";


const firebaseConfig = {
    apiKey: "AIzaSyCPxnLP-3H7WIAeRgX4g-JufYdxdKNXKrk",
    authDomain: "blush-bloom-salon.firebaseapp.com",
    projectId: "blush-bloom-salon",
    storageBucket: "blush-bloom-salon.firebasestorage.app",
    messagingSenderId: "190543888212",
    appId: "1:190543888212:web:1818bf25414f97b18212c1",
    measurementId: "G-CF1HSJRQMZ"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);


// Firebase Services
export const auth = getAuth(app);

export const db = getFirestore(app);

export const storage = getStorage(app);

console.log("Firebase Connected Successfully!");
