import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth } from '../Init/_firebase.init';

const AuthProvider = ({children}) => {

    const [user, setUser] = useState([])
    const createUser = (email, password)=>{
        return createUserWithEmailAndPassword(auth, email, password);
    }
    const signIn = (email, password)=>{
       return signInWithEmailAndPassword(auth, email, password);
    }

    const signOutUser = ()=>{
        return signOut(auth)
    }

    useEffect(()=>{
        const unsubcribe = onAuthStateChanged(auth, (currentUser)=>{
            setUser(currentUser)
        })
        return unsubcribe
    },[])

    const appInfo = {
        createUser,
        signIn,
        signOutUser,
        user,
        setUser
    }

    return <AuthContext value={appInfo}>
              {children}
    </AuthContext>
};

export default AuthProvider;