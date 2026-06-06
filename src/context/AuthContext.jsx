import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase/config";

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Hardcoded Admin Auth State
  const [isAdmin, setIsAdmin] = useState(() => {
    return localStorage.getItem("isAdminLoggedIn") === "true";
  });

  const loginAdmin = () => {
    setIsAdmin(true);
    localStorage.setItem("isAdminLoggedIn", "true");
  };

  const logoutAdmin = () => {
    setIsAdmin(false);
    localStorage.removeItem("isAdminLoggedIn");
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    isAdmin,
    loginAdmin,
    logoutAdmin,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
