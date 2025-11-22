import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { BACKEND_BASE_URL } from '../utils/config';


const AuthContext = createContext();


export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  const saveUserToLocalStorage = (token, user, message = '') => {
    localStorage.setItem('token', token);
    localStorage.setItem('message', message);
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('id', user.id);
    localStorage.setItem('name', user.name);
    localStorage.setItem('email', user.email);
    localStorage.setItem('role', user.role);
    localStorage.setItem('profilePicture', user.profilePicture);
  };

  useEffect(() => {
    const verifyToken = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        setIsAuthenticated(false);
        setLoading(false);
        return;
      }

      try {
        const response = await axios.post(
          `${BACKEND_BASE_URL}/api/auth/verify-token`,
          {},
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
  
        if (response.data.user) {
          const verifiedUser = response.data.user;
          setIsAuthenticated(true);
          setUser(verifiedUser);
          setRole(verifiedUser.role);
        } else {
          localStorage.clear();
          setIsAuthenticated(false);
        }
      } catch (error) {
        localStorage.clear();
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };

    verifyToken();
  }, []);

  const login = (token, user, message = '') => {
    saveUserToLocalStorage(token, user, message);
    setIsAuthenticated(true);
    setUser(user);
    setRole(user.role);
  };

  const logout = () => {
    localStorage.clear();
    setIsAuthenticated(false);
    setUser(null);
    setRole(null);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        user,
        role,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
