import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from 'firebase/auth';
import { auth } from '../firebase/firebase.config';
import AOS from "aos";
import "aos/dist/aos.css";

// google provider
const googleProvider = new GoogleAuthProvider()

const AuthProvider = ({children}) => {
   
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    // console.log('user form AuthProvider =>', user);
    

    // create user
    const createUser = (email, password) => {
        setLoading(true)
        return createUserWithEmailAndPassword(auth, email, password)
    }

    // log in
    const logInUser = (email, password) => {
        setLoading(true)
        return signInWithEmailAndPassword(auth, email, password)
    }

    // google singin
    const googleLogin = () => {
        setLoading(true)
        return signInWithPopup(auth, googleProvider)
    }

    // update user profile
    const updateUserProfile = (profile) => {
        setLoading(true)
        return updateProfile(auth.currentUser, profile)
    }

    // log out
    const logOutUser = () => {
        setLoading(true)
        return signOut(auth)
    }


    // get the currently signin user
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
           setUser(currentUser)
           setLoading(false)
        })
        return () => {
            unsubscribe()
        }
    }, [])

    useEffect(() => {
        AOS.init({
          duration: 800, // animation duration in ms
          easing: "ease-in-out", // easing option
          once: true, // whether animation should happen only once
        });
      }, []);
    

    const authData = {
        user,
        setUser,
        loading,
        setLoading,
        createUser,
        logInUser,
        googleLogin,
        updateUserProfile,
        logOutUser,
    }

     return <AuthContext value={authData}>
        {children}
     </AuthContext>
};

export default AuthProvider;