import Firebase from 'firebase';
import  'firebase/firestore';
import 'firebase/storage';
import 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyA0HNUBFKi9W-IPXPD5rvqD_QnNrJqHgjs",
  authDomain: "crud-lucas.firebaseapp.com",
  projectId: "crud-lucas",
  storageBucket: "crud-lucas.firebasestorage.app",
  messagingSenderId: "206411444711",
  appId: "1:206411444711:web:8dfc84fc9e523dc7e3cd42"
};

if(!Firebase.apps.length){
  Firebase.initializeApp(firebaseConfig);
}else{
  Firebase.app();
}
export default Firebase;