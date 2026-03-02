import { createContext, useContext, useState, useEffect } from 'react';

/**
 * AuthContext V41 - Local Authentication (No Firebase)
 * Purpose: Provides login functionality using hardcoded credentials and localStorage session persistence.
 */

const SESSION_KEY = 'resq_admin_session';

const mockUser = {
  uid: 'local-admin',
  email: 'admin@gits.in',
  role: 'admin',
  displayName: 'Admin User'
};

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Check for existing session in localStorage
  useEffect(() => {
    const savedSession = localStorage.getItem(SESSION_KEY);
    if (savedSession) {
      try {
        const userData = JSON.parse(savedSession);
        setUser(userData);
      } catch (e) {
        console.error("Failed to parse local session:", e);
        localStorage.removeItem(SESSION_KEY);
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    setError(null);
    const cleanEmail = email.trim().toLowerCase();
    const cleanPass = password.trim();

    // Strictly local validation
    if (cleanEmail === 'admin@gits.in' && cleanPass === 'gits') {
      const userData = { ...mockUser, email: cleanEmail };
      setUser(userData);
      localStorage.setItem(SESSION_KEY, JSON.stringify(userData));
      return;
    }

    setError("Invalid ID or Password.");
    throw new Error("Invalid credentials");
  };

  const logout = async () => {
    setUser(null);
    localStorage.removeItem(SESSION_KEY);
  };

  const register = async () => {
    throw new Error("Registration is disabled for local admin mode.");
  };

  const value = {
    user,
    loading,
    error,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
