// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDPxhEyvh6ffB8m-ZjY6mf0sT1LhkILxOw",
  authDomain: "recipe-collection-data.firebase.com",
  projectId: "recipe-collection-data",
  storageBucket: "recipe-collection-data.firebasestorage.app",
  messagingSenderId: "308465884038",
  appId: "1:308465884038:web:565938c622e93b827bea07",
  measurementId: "G-8BDJ0XF1NS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);