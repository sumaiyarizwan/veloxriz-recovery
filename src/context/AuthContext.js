import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [admin, setAdmin] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    try {
      const savedAuth = localStorage.getItem('veloxriz_auth');
      const savedTheme = localStorage.getItem('veloxriz_theme');
      
      if (savedAuth) {
        const authData = JSON.parse(savedAuth);
        setIsLoggedIn(true);
        setAdmin(authData.admin);
      }

      if (savedTheme) {
        const isDark = JSON.parse(savedTheme);
        setDarkMode(isDark);
        document.body.classList.toggle('dark-mode', isDark);
      }
    } catch (err) {
      console.error('Auth load error:', err);
      localStorage.removeItem('veloxriz_auth');
      localStorage.removeItem('veloxriz_theme');
    }
  }, []);

  const login = () => {
    try {
      const adminData = { id: 1, username: 'admin', fullName: 'System Administrator' };
      setAdmin(adminData);
      setIsLoggedIn(true);
      localStorage.setItem('veloxriz_auth', JSON.stringify({ admin: adminData }));
      return { success: true };
    } catch (err) {
      console.error('Login error:', err);
      return { success: false, message: 'Login failed' };
    }
  };

  const logout = () => {
    try {
      setIsLoggedIn(false);
      setAdmin(null);
      localStorage.removeItem('veloxriz_auth');
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  const toggleTheme = () => {
    try {
      const newMode = !darkMode;
      setDarkMode(newMode);
      document.body.classList.toggle('dark-mode', newMode);
      localStorage.setItem('veloxriz_theme', JSON.stringify(newMode));
    } catch (err) {
      console.error('Theme toggle error:', err);
    }
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, admin, darkMode, login, logout, toggleTheme }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;