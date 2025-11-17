// Replace the placeholders below with your Firebase project config.
// You will get these values from Firebase Console -> Project Settings -> SDK setup and configuration
import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyD5px3f1zsbYDDQG1OJIZvCCE3IlfiIyYs",
  authDomain: "subsentry1.firebaseapp.com",
  projectId: "subsentry1",
  storageBucket: "subsentry1.firebasestorage.app",
  messagingSenderId: "1073173795222",
  appId: "1:1073173795222:web:056a3230815059395f8db7"
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const googleProvider = new GoogleAuthProvider()
export const db = getFirestore(app)
