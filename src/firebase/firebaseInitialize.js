import firebaseConfig from './firebaseConfig';
import { initializeApp } from 'firebase/app';

// Initialize Firebase
const initialization = () => {
    if (!firebaseConfig.apiKey) return null;
    return initializeApp(firebaseConfig);
}
export default initialization
