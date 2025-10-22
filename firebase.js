import { signOut } from "firebase-react-hooks";
import { getAnalytics } from "firebase/analytics";
import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth";
import {createUserWithEmailAndPassword} from "firebase/auth";
import { signInWithEmailAndPassword } from "firebase/auth/cordova";
import {addDoc, collection, getFirestore} from "firebase/firestore"


const firebaseConfig = {
  apiKey: "AIzaSyDa2SAwO_d4VF7Nok7oiF7mIgg3ZenvoKw",
  authDomain: "netflix-clone-cebb3.firebaseapp.com",
  projectId: "netflix-clone-cebb3",
  storageBucket: "netflix-clone-cebb3.firebasestorage.app",
  messagingSenderId: "989979603332",
  appId: "1:989979603332:web:8b53c9453a412797f4edd1",
  measurementId: "G-ZQ5TWBE70D",
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

const auth = getAuth(app);
const database = getFirestore(app);

const signup = async (name,email,password) => {
  try {
    const res = await createUserWithEmailAndPassword(auth,email,password);
    const user = res.user;
    await addDoc(collection(database,"user"), {
      uid : user.uid,
      authProvider : "local",
      name,
      email : res.email      
    })

  } catch (error) {
    console.log(error);
    alert(error);
  }
}

const login = async (email,password) => {
  try {
    await signInWithEmailAndPassword (auth,email, password);
  } catch (error) { 
    console.log(error);
    alert(error);
  }
}

const logout = () => {
  signOut(auth);
}

export {auth, database, login, signup, logout};

