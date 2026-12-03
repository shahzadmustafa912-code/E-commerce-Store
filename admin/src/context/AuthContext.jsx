import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      // Optionally fetch admin profile here
      setAdmin({ token });
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const { data } = await axios.post('http://localhost:5000/api/auth/login', { 
      email, 
      password,
      role: 'admin' // Explicitly specify that we're logging in as admin
    });
    if (data.role !== 'admin') {
      throw new Error('Access denied. Admin privileges required.');
    }
    localStorage.setItem('adminToken', data.token);
    axios.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
    setAdmin({ ...data, token: data.token });
  };

  const logout = () => {
    localStorage.removeItem('adminToken');
    delete axios.defaults.headers.common['Authorization'];
    setAdmin(null);
  };

  return (
    <AuthContext.Provider value={{ admin, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}; 