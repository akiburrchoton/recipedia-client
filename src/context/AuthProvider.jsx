import React, { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { auth } from "../firebase/firebase.init";

function AuthProvider({ children }) {
  const [loggedinUser, setLoggedinUser] = useState(null);
  const [loading, setloading] = useState(true);

  //   console.log(loading, loggedinUser);

  useEffect(() => {
    // To hold the logged in user data
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setLoggedinUser(currentUser);
      setloading(false);
    });

    return () => {
      unsubscribe();
    };
  }, []);
  const createUser = (email, password) => {
    setloading(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const loginUser = (email, password) => {
    setloading(true);

    return signInWithEmailAndPassword(auth, email, password);
  };

  const logoutUser = () => {
    return signOut(auth);
  };

  const userInfo = {
    createUser,
    loginUser,
    loggedinUser,
    setLoggedinUser,
    logoutUser,
    loading,
    setloading,
  };

  return <AuthContext value={userInfo}>{children}</AuthContext>;
}

export default AuthProvider;
