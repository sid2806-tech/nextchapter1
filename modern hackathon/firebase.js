// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCTS1uinV3TalWaxYHcfe06XvgQkrUsBsY",
  authDomain: "nextchapter-d24ef.firebaseapp.com",
  projectId: "nextchapter-d24ef",
  storageBucket: "nextchapter-d24ef.firebasestorage.app",
  messagingSenderId: "354421407174",
  appId: "1:354421407174:web:e4345f1f9ee9aa1437c6c7",
  measurementId: "G-BCHRE47KQY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);