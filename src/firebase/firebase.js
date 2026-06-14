import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyBevSp16MAsGZPx4yYzq88Fr0uglPnXyR4",
  authDomain: "kartigo-17april.firebaseapp.com",
  projectId: "kartigo-17april",
  storageBucket: "kartigo-17april.firebasestorage.app",
  messagingSenderId: "470257600677",
  appId: "1:470257600677:web:9b82de1eb57e3da614654c"
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getFirestore(app)