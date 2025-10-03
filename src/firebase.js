import { getAnalytics } from "firebase/analytics";
import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth";
import {createUserWithEmailAndPassword} from "firebase/auth";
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

const signUp = async (email,password) => {
  try {
    const res = await createUserWithEmailAndPassword(auth,email,password);
    const user = res.user;
    await addDoc(collection(database,"user"), {
      uid : user.uid,
      authProvider : "local",
      email : res.email      
    })

  } catch (error) {
    console.log(error);
  }
}

const signIn = async (email,password) => {
  try {
    
  } catch (error) {
    console.log(error);
  }
}

const logOut = async


