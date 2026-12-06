import React, { createContext, useState, useEffect, useContext } from 'react';
import toast from 'react-hot-toast';

export const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('couponUser');
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const signup = (name, email, password) => {
    const usersDb = JSON.parse(localStorage.getItem('couponUsersDb')) || [];
    if (usersDb.find(u => u.email === email.toLowerCase())) {
      toast.error("Email already registered! Please login.");
      return false;
    }
    const newUser = { name, email: email.toLowerCase(), password };
    usersDb.push(newUser);
    localStorage.setItem('couponUsersDb', JSON.stringify(usersDb));
    
    // Auto login
    const userData = { email: newUser.email, name: newUser.name, role: 'user' };
    setUser(userData);
    localStorage.setItem('couponUser', JSON.stringify(userData));
    toast.success("Account created successfully!");
    return true;
  };

  const login = (email, password) => {
    const lowerEmail = email.toLowerCase();
    
    // Admin Login
    if (lowerEmail === 'admin@couponbazaar.com') {
      if (password === 'admin123') {
        const adminData = { email: lowerEmail, name: 'Admin', role: 'admin' };
        setUser(adminData);
        localStorage.setItem('couponUser', JSON.stringify(adminData));
        toast.success("Admin Logged In!");
        return true;
      }
      toast.error("Incorrect Admin Password!");
      return false;
    }

    // User Login
    const usersDb = JSON.parse(localStorage.getItem('couponUsersDb')) || [];
    const existingUser = usersDb.find(u => u.email === lowerEmail);

    if (!existingUser) {
      toast.error("Account not found! Please Sign Up.");
      return false;
    }
    if (existingUser.password !== password) {
      toast.error("Incorrect Password!");
      return false;
    }

    const userData = { email: existingUser.email, name: existingUser.name, role: 'user' };
    setUser(userData);
    localStorage.setItem('couponUser', JSON.stringify(userData));
    toast.success("Logged in successfully!");
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('couponUser');
    toast.success("Logged out!");
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};