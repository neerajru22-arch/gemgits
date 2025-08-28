
import React, { useState, useMemo } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext } from './contexts/AuthContext';
import type { User } from './types';
import { mockUsers } from './constants';
import LoginPage from './pages/Login';
import MainLayout from './components/layout/MainLayout';
import DashboardPage from './pages/Dashboard';
import ContactsPage from './pages/Contacts';
import UsersPage from './pages/Users';

function App() {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string): boolean => {
    const foundUser = mockUsers.find(u => u.email === email && u.status === 'active');
    if (foundUser) {
      setUser(foundUser);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  const authContextValue = useMemo(() => ({
    user,
    login,
    logout
  }), [user]);

  return (
    <AuthContext.Provider value={authContextValue}>
      <HashRouter>
        <Routes>
          <Route path="/login" element={user ? <Navigate to="/" /> : <LoginPage />} />
          <Route path="/" element={user ? <MainLayout /> : <Navigate to="/login" />}>
            <Route index element={<DashboardPage />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="contacts" element={<ContactsPage />} />
            {user?.role === 'admin' && <Route path="users" element={<UsersPage />} />}
          </Route>
          <Route path="*" element={<Navigate to={user ? "/" : "/login"} />} />
        </Routes>
      </HashRouter>
    </AuthContext.Provider>
  );
}

export default App;
