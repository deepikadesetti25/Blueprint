import React, { createContext, useState, useEffect, useContext } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock auto-login from localStorage if present
    const storedUser = localStorage.getItem('auditor_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    // Simulation of network delay
    await new Promise((resolve) => setTimeout(resolve, 800));
    
    // Accept any valid-looking credentials for demo
    const name = email.split('@')[0];
    const newUser = {
      id: 'usr-' + Math.random().toString(36).substr(2, 9),
      name: name.charAt(0).toUpperCase() + name.slice(1),
      email: email,
      role: 'Building Code Auditor',
      company: 'Apex Design & Development',
      avatarUrl: null
    };
    
    localStorage.setItem('auditor_user', JSON.stringify(newUser));
    setUser(newUser);
    return newUser;
  };

  const register = async (email, name, password) => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    
    const newUser = {
      id: 'usr-' + Math.random().toString(36).substr(2, 9),
      name: name,
      email: email,
      role: 'Associate Architect',
      company: 'Apex Design & Development',
      avatarUrl: null
    };
    
    localStorage.setItem('auditor_user', JSON.stringify(newUser));
    setUser(newUser);
    return newUser;
  };

  const logout = async () => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    localStorage.removeItem('auditor_user');
    setUser(null);
  };

  const updateProfile = async (updatedData) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const updatedUser = { ...user, ...updatedData };
    localStorage.setItem('auditor_user', JSON.stringify(updatedUser));
    setUser(updatedUser);
    return updatedUser;
  };

  const changePassword = async (currentPassword, newPassword) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return true; // Mock success
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, loading, login, register, logout, updateProfile, changePassword }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
