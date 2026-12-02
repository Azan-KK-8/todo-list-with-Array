
//  Firebase Code


// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js";

import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js";

import {
  getFirestore,
  setDoc,
  doc,
  collection,
  serverTimestamp,
  getDoc
} from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCWkWSGHA505UIADvaYm0e_H4HLV1K7ok4",
  authDomain: "authentication-2-and-firestore.firebaseapp.com",
  projectId: "authentication-2-and-firestore",
  storageBucket: "authentication-2-and-firestore.firebasestorage.app",
  messagingSenderId: "909506489896",
  appId: "1:909506489896:web:330473d4c0d7c21706cf1d"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
// Authentication Register / Login
// Registered

const ResForm = document.getElementById("form-register");
const ResName = document.getElementById("reg-name");
const ResEmail = document.getElementById("reg-email");
const ResPassword = document.getElementById("reg-password");
const Resbtn = document.getElementById("btn-reg");
if (ResForm) {
  ResForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    let NameValue = ResName.value;
    let EmailValue = ResEmail.value.trim();
    let PasswordValue = ResPassword.value;
    console.log("Name :", NameValue)
    console.log("Email :", EmailValue)
    console.log("Password :", PasswordValue)

    if (!NameValue || !EmailValue || !PasswordValue) {
      alert("Please fill all fields");
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth, 
        EmailValue,
        PasswordValue
      );
      const user = userCredential.user;
      await setDoc(doc(db, "users", user.uid), {
        name: NameValue,
        email: EmailValue,
        createdAt: serverTimestamp()
      });
      alert("Registration SuccssFully !");
      window.location.href = "./todo.html";
      console.log("Registered User:", user.uid);
      ResForm.reset();x
    } catch (Error) {

      console.log("login error :", Error);
      console.log("Registration Error", Error.code, Error.message);
      // alert(error.message);
    }
  });
}
// Login
const LogForm = document.getElementById("log-form");
const LogEmail = document.getElementById("log-email");
const LogPass = document.getElementById("log-pass");
const LogBtn = document.getElementById("log-btn");
if (LogForm) {
  LogForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    let LogEmailValue = LogEmail.value;
    let LogPassValue = LogPass.value;
    console.log("Email", LogEmailValue);
    console.log("Password", LogPassValue);
    try {
      const userCredential = await signInWithEmailAndPassword(auth, LogEmailValue, LogPassValue);
      console.log("User SignUp SuccessFull", userCredential.user);
      const RawUser = await getDoc(doc(db, "users", userCredential.user.uid));
      const user = await RawUser.data();
      console.log("user", user);
      alert("SuccessFull login !");
      LogForm.reset();
      window.location.href = "./todo.html";
      //  await setDoc(doc(db,"user",user.uid),{

      //  })

    } catch (error) {

      console.log("login error :", error);
      console.log("login error :", error.code, error.message);
      // alert(error.message);
    }
  })
}
