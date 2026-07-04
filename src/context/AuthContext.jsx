import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

// Keys for localStorage
const USERS_KEY = 'chowlet_users';
const SESSION_KEY = 'chowlet_session';

// Helpers
const getUsers = () => JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
const saveUsers = (users) => localStorage.setItem(USERS_KEY, JSON.stringify(users));
const getSession = () => JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
const saveSession = (user) => localStorage.setItem(SESSION_KEY, JSON.stringify(user));
const clearSession = () => localStorage.removeItem(SESSION_KEY);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => getSession());

  const signup = (name, email, password, role) => {
    const users = getUsers();
    const exists = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      throw new Error('An account with this email already exists.');
    }
    const newUser = {
      id: `usr_${Date.now()}`,
      name,
      email: email.toLowerCase(),
      password, // plain text for demo only
      role,
      createdAt: new Date().toISOString(),
    };
    saveUsers([...users, newUser]);

    // Auto-login after signup
    const session = { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role };
    saveSession(session);
    setCurrentUser(session);
    return session;
  };

  const login = (email, password) => {
    const users = getUsers();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!user) {
      throw new Error('No account found with this email.');
    }
    if (user.password !== password) {
      throw new Error('Incorrect password. Please try again.');
    }
    const session = { id: user.id, name: user.name, email: user.email, role: user.role };
    saveSession(session);
    setCurrentUser(session);
    return session;
  };

  const logout = () => {
    clearSession();
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ currentUser, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
