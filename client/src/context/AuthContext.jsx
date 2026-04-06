import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check localStorage for session on mount
    const savedAuth = localStorage.getItem('taskflow_auth');
    if (savedAuth === 'true') {
      setIsAuthenticated(true);
      setUser({ email: 'user@gmail.com', name: 'User' });
    }
  }, []);

  const login = (email, password) => {
    if (email === 'user@gmail.com' && password === '12345') {
      setIsAuthenticated(true);
      setUser({ email, name: 'User' });
      localStorage.setItem('taskflow_auth', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('taskflow_auth');
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
