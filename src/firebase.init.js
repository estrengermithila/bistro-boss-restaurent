// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCuu52wN9-TFUnmyxcMllWIyYQ-RkL9vg0",
  authDomain: "bistro-boss-restaurant-af042.firebaseapp.com",
  projectId: "bistro-boss-restaurant-af042",
  storageBucket: "bistro-boss-restaurant-af042.firebasestorage.app",
  messagingSenderId: "852909536964",
  appId: "1:852909536964:web:8c7be441d65db4ac4a7b91"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export default auth