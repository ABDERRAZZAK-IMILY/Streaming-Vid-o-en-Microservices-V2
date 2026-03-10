import { useState, useEffect, useContext, createContext } from 'react';
import type { ReactNode } from 'react';
import type { User } from '../model/User.model';
import { registerUser, getAllUsers } from '../services/userService';

interface AuthContextType {
  currentUser: User | null;
  login: (email: string, password: string) => Promise<User>;
  register: (username: string, email: string, password: string) => Promise<User>;
  logout: () => void;
  loading: boolean;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = localStorage.getItem('loggedUser');
    if (user) {
      setCurrentUser(JSON.parse(user));
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<User> => {
    const users = await getAllUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
      throw new Error('Identifiants incorrects');
    }
    localStorage.setItem('loggedUser', JSON.stringify(user));
    setCurrentUser(user);
    return user;
  };

  const register = async (username: string, email: string, password: string): Promise<User> => {
    const user = await registerUser({ username, email, password });
    localStorage.setItem('loggedUser', JSON.stringify(user));
    setCurrentUser(user);
    return user;
  };

  const logout = () => {
    localStorage.removeItem('loggedUser');
    setCurrentUser(null);
  };

  const value = { currentUser, login, register, logout, loading, isAuthenticated: !!currentUser };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};