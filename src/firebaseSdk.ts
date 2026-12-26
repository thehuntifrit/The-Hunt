// Firebaseの読み込み口。server.ts が後から(分割して)読み込む
export { initializeApp } from "firebase/app";
export { initializeFirestore, getFirestore, persistentLocalCache, persistentMultipleTabManager, collection, onSnapshot, doc } from "firebase/firestore";
export { initializeAuth, getAuth, indexedDBLocalPersistence, browserLocalPersistence, onAuthStateChanged, signInAnonymously } from "firebase/auth";
export { initializeAppCheck, ReCaptchaEnterpriseProvider, getToken } from "firebase/app-check";
