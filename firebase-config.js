const firebaseConfig = {
   apiKey: "AIzaSyCPxnLP-3H7WIAeRgX4g-JufYdxdKNXKrk",
    authDomain: "blush-bloom-salon.firebaseapp.com",
    projectId: "blush-bloom-salon",
    storageBucket: "blush-bloom-salon.firebasestorage.app",
    messagingSenderId: "190543888212",
    appId: "1:190543888212:web:1818bf25414f97b18212c1",
    measurementId: "G-CF1HSJRQMZ"
};

// Initialize Firebase only once
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

// Firebase services
const auth = firebase.auth();
const db = firebase.firestore();

window.auth = auth;
window.db = db;

console.log("Firebase Connected Successfully!");