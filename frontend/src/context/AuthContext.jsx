import { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
    
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
     
      try {
    
        const parts = token.split('.');
        if (parts.length !== 3) {
          console.error('Invalid token format');
          logoutUser();
          return;
        }
        
        const payload = JSON.parse(atob(parts[1]));
        
        if (!payload || !payload.id) {
          console.error('Invalid token payload');
          logoutUser();
          return;
        }
        
        setUser({ 
          id: payload.id,
          name: payload.name || 'User'
        });
      } catch (err) {
        console.error('Token decode error:', err);
        logoutUser();
      }
    } else {
      localStorage.removeItem('token');
      delete axios.defaults.headers.common['Authorization'];
      setUser(null);
    }
  }, [token]);

  const loginUser = (newToken) => {
    setToken(newToken);
  };

  const logoutUser = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    delete axios.defaults.headers.common['Authorization'];
  };

  return (
    <AuthContext.Provider value={{ user, token, loginUser, logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
};
