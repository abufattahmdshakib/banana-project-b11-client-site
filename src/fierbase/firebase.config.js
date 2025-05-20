//NOT FOR SHARE


import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";


// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBYvDtKSfid9JN1eUKH2CNc5U_xAXmIzu8",
    authDomain: "my-banana-project-502ab.firebaseapp.com",
    projectId: "my-banana-project-502ab",
    storageBucket: "my-banana-project-502ab.firebasestorage.app",
    messagingSenderId: "853858391212",
    appId: "1:853858391212:web:c66bb6999fae476270bb09"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
 export const auth = getAuth(app);
 export default app;