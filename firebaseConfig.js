import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC4wuurvHEefLrhgl2BwlTQNEbR8PQC4fo",
  authDomain: "shoppinglistfb-6e335.firebaseapp.com",
  databaseURL: "https://shoppinglistfb-6e335-default-rtdb.firebaseio.com",
  projectId: "shoppinglistfb-6e335",
  storageBucket: "shoppinglistfb-6e335.firebasestorage.app",
  messagingSenderId: "436304232196",
  appId: "1:436304232196:web:594efb0434cbe2e82b9a51"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);