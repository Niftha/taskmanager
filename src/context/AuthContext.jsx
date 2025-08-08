import React, { createContext, useState, useContext, useEffect } from 'react';

// Using localStorage for authentication during development
const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    // Check if user exists in localStorage
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  // Mock function to generate a simple token
  const generateToken = () => {
    return Math.random().toString(36).substring(2, 15) + 
           Math.random().toString(36).substring(2, 15);
  };

  // Register user
  const register = async (userData) => {
    try {
      setError('');
      console.log('Registering user:', userData);
      
      // Validate email format
      const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
      if (!emailRegex.test(userData.email)) {
        setError('Please provide a valid email address');
        return false;
      }

      // Check if password meets minimum length
      if (userData.password.length < 6) {
        setError('Password must be at least 6 characters');
        return false;
      }

      // Check if name is provided
      if (!userData.name || userData.name.trim() === '') {
        setError('Please provide your full name');
        return false;
      }

      // Check if email already exists
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const existingUser = users.find(user => user.email === userData.email);
      if (existingUser) {
        setError('Email already registered');
        return false;
      }

      // Create new user
      const newUser = {
        id: Date.now().toString(),
        name: userData.name,
        email: userData.email,
        role: userData.role || 'user',
        createdAt: new Date().toISOString()
      };

      // Store user in local storage
      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));
      
      // Generate and store token
      const token = generateToken();
      localStorage.setItem('token', token);
      localStorage.setItem('currentUser', JSON.stringify(newUser));
      
      setToken(token);
      setCurrentUser(newUser);
      return true;
    } catch (err) {
      console.error('Registration error:', err.message);
      setError('Registration failed. Please check your information.');
      return false;
    }
  };

  // Login user
  const login = async (email, password) => {
    try {
      setError('');
      
      // Get users from localStorage
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const user = users.find(user => user.email === email);
      
      // In a real app, we would check password hash
      // For demo, we just check if user exists
      if (!user) {
        setError('Invalid credentials');
        return false;
      }
      
      // Generate and store token
      const token = generateToken();
      localStorage.setItem('token', token);
      localStorage.setItem('currentUser', JSON.stringify(user));
      
      setToken(token);
      setCurrentUser(user);
      return true;
    } catch (err) {
      setError('Invalid credentials');
      return false;
    }
  };

  // Logout user
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('currentUser');
    setToken('');
    setCurrentUser(null);
  };

  const value = {
    currentUser,
    login,
    logout,
    register,
    loading,
    error
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};