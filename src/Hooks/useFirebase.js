import { API_URL } from '../api';
import { useEffect, useState } from 'react';
import initialization from './../firebase/firebaseInitialize';
import {
    getAuth, signInWithPopup, GoogleAuthProvider, onAuthStateChanged, updateProfile,
    signInWithEmailAndPassword, createUserWithEmailAndPassword,
    signOut, sendEmailVerification, getIdToken
} from "firebase/auth";
import axios from 'axios';

const firebaseApp = initialization();
const useFirebase = () => {
    const [user, setUser] = useState({});
    let [loading, setLoading] = useState(true)
    let [loadingAdmin, setLoadingAdmin] = useState(true)
    let [error, setError] = useState(false);
    const auth = firebaseApp ? getAuth() : null;
    const googleProvider = new GoogleAuthProvider();
    const [isAdmin, setIsAdmin] = useState(false);

    const signInGoogle = (navigate, redirect_uri) => {
        setError('');
        if (!auth) { setError('Firebase is not set up yet.'); return; }
        signInWithPopup(auth, googleProvider)
            .then(response => {
                setUser(response.user);
                addUserToDB(response.user.email, response.user.displayName, true)
                if (isAdmin) {
                    navigate('/dashboard', { replace: true });
                }
                else {
                    navigate(redirect_uri, { replace: true });
                }
            })
            .catch(error => setError(error.message))
            .finally(() => {
                setLoading(false);
            });
    }

    const createUser = (email, pass, uname, navigate, redirect_uri) => {
        setError('');
        if (!auth) { setError('Firebase is not set up yet.'); return; }
        createUserWithEmailAndPassword(auth, email, pass)
            .then((result) => {
                // // Update user by providing nrewly registerd person name 
                // setUserFullName(uname)
                const newUser = {
                    displayName: uname,
                    email
                }
                setUser(newUser);
                addUserToDB(email, uname, false)
                navigate(redirect_uri);
                sendVerification();
            })
            .catch(error => {
                setError(error.message)
            })
            .finally(() => {
                setLoading(false);
            });
    }

    const setUserFullName = (username) => {
        setLoading(true);
        updateProfile(auth.currentUser, {
            displayName: username
        })
            .then(() => { })
            .catch((error) => { })
            .finally(() => setLoading(false));
    }

    const signInEmailPass = (email, pass, navigate, redirect_uri) => {
        setError('');
        if (!auth) { setError('Firebase is not set up yet.'); return; }
        signInWithEmailAndPassword(auth, email, pass)
            .then(response => {
                setUser(response.user);
                if (isAdmin) {
                    navigate('/dashboard', { replace: true });
                }
                else {
                    navigate(redirect_uri, { replace: true });
                }
            })
            .catch(error => setError(error.message))
            .finally(() => setLoading(false));
    }

    const addUserToDB = (email, userName, isGoogleSignIn) => {
        let url = `${API_URL}/user?email=${email}`
        axios.get(url)
            .then(result => {
                if ((isGoogleSignIn && !result.data.email) || !isGoogleSignIn) {
                    const newUser = { email, userName, role: 'user' }
                    axios.post(`${API_URL}/users`, newUser)
                        .then(result => {
                            setUserFullName(userName);
                            alert('User Registered Successfully!')
                        })
                        .catch(e => alert('User Registered Failed!'))
                }
            })
            .finally(() => setLoading(false));
    }

    const logOut = () => {
        setError('')
        if (!auth) { setUser({}); return; }
        setLoading(true);
        signOut(auth)
            .then(() => setUser({}))
            .catch(error => setError(error.message))
            .finally(() => setLoading(false));
    }
    const sendVerification = () => auth?.currentUser && sendEmailVerification(auth.currentUser);

    useEffect(() => {
        if (!auth) {
            setLoading(false);
            setLoadingAdmin(false);
            return;
        }
        // For performance unsubscribe used 
        const unsubscribe = onAuthStateChanged(auth, user => {
            setError('')
            if (user) {
                let url = `${API_URL}/user/admin?email=${user.email}`;
                axios.get(url)
                    .then(result => {
                        if (result.data) {
                            setIsAdmin(true);
                        }
                        else{
                            setIsAdmin(false);
                        }
                    })
                    .catch(() => setIsAdmin(false))
                    .finally(() => setLoadingAdmin(false))
                getIdToken(user)
                    .then(tokenID => localStorage.setItem('tokenID', tokenID));
                setUser(user);
            }
            else {
                setUser({});
                setLoadingAdmin(false);
            }
            setLoading(false);
        });
        return () => unsubscribe;
    }, [auth]);

    // useEffect(() => {
    //     let url = `${API_URL}/user/admin?email=${user.email}`;
    //     axios.get(url)
    //         .then(result => {
    //             if (result.data) {
    //                 setIsAdmin(true);
    //             }
    //         })
    //         .finally(() => setLoadingAdmin(false))
    // }, [user.email, loading])

    return {
        user,
        loading,
        setUser,
        setError,
        error,
        signInGoogle,
        signInEmailPass,
        logOut,
        createUser,
        setUserFullName,
        sendVerification,
        isAdmin,
        loadingAdmin
    };
};

export default useFirebase;