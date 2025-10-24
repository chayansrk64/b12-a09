import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '../firebase/firebase.config';
import { toast } from 'react-toastify';

const AuthProvider = ({children}) => {
   
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    // console.log('user form AuthProvider =>', user);


    const createUser = (email, password) => {
        setLoading(true)
        return createUserWithEmailAndPassword(auth, email, password)
    }

    // log out
    const logOutUser = () => {
        signOut(auth)
        .then(() => {
            toast("Logout successfull!")
        })
        .catch(error => toast(error.message))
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

    const authData = {
        user,
        setUser,
        loading,
        setLoading,
        createUser,
        logOutUser,
    }

     return <AuthContext value={authData}>
        {children}
     </AuthContext>
};

export default AuthProvider;