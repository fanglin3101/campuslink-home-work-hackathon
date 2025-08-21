import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (userData: Omit<User, 'id' | 'isVerified' | 'createdAt'>) => Promise<void>;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => Promise<void>;
  uploadProfileImage: (file: File) => Promise<string>;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('campuslink_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error('Error parsing saved user:', error);
        localStorage.removeItem('campuslink_user');
      }
    }
    setLoading(false);
  }, []);

  const validateUniversityEmail = (email: string): boolean => {
    return email.toLowerCase().endsWith('.ac.kr');
  };

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      // Validate university email format
      if (!validateUniversityEmail(email)) {
        throw new Error('Please use your Korean university email address ending with .ac.kr');
      }

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Check if user exists in localStorage from signup
      const existingUsers = JSON.parse(localStorage.getItem('campuslink_users') || '[]');
      const existingUser = existingUsers.find((u: User) => u.email === email);
      
      if (!existingUser) {
        throw new Error('Account not found. Please sign up first to create an account.');
      }
      
      // Use the existing user data from signup
      setUser(existingUser);
      localStorage.setItem('campuslink_user', JSON.stringify(existingUser));
    } finally {
      setLoading(false);
    }
  };

  const signup = async (userData: Omit<User, 'id' | 'isVerified' | 'createdAt'>) => {
    setLoading(true);
    try {
      // Validate university email format
      if (!validateUniversityEmail(userData.email)) {
        throw new Error('Please use your Korean university email address ending with .ac.kr');
      }

      // Check if user already exists
      const existingUsers = JSON.parse(localStorage.getItem('campuslink_users') || '[]');
      const existingUser = existingUsers.find((u: User) => u.email === userData.email);
      
      if (existingUser) {
        throw new Error('An account with this email already exists. Please sign in instead.');
      }

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newUser: User = {
        ...userData,
        id: Date.now().toString(),
        isVerified: false,
        createdAt: new Date()
      };
      
      // Save to users list for future logins
      const updatedUsers = [...existingUsers, newUser];
      localStorage.setItem('campuslink_users', JSON.stringify(updatedUsers));
      
      setUser(newUser);
      localStorage.setItem('campuslink_user', JSON.stringify(newUser));
    } finally {
      setLoading(false);
    }
  };

  // Optimized profile image upload using base64 encoding for instant results
  const uploadProfileImage = async (file: File): Promise<string> => {
    if (!user) throw new Error('User not authenticated');

    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = (e) => {
        const base64String = e.target?.result as string;
        resolve(base64String);
      };
      
      reader.onerror = () => {
        reject(new Error('Failed to read file'));
      };
      
      // Convert to base64 for instant local storage
      reader.readAsDataURL(file);
    });
  };

  const updateProfile = async (updates: Partial<User>) => {
    if (!user) throw new Error('User not authenticated');

    setLoading(true);
    try {
      const updatedUser = {
        ...user,
        ...updates,
        updatedAt: new Date()
      };

      // Update in users list
      const existingUsers = JSON.parse(localStorage.getItem('campuslink_users') || '[]');
      const updatedUsers = existingUsers.map((u: User) => 
        u.id === user.id ? updatedUser : u
      );
      localStorage.setItem('campuslink_users', JSON.stringify(updatedUsers));

      setUser(updatedUser);
      localStorage.setItem('campuslink_user', JSON.stringify(updatedUser));
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('campuslink_user');
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      login, 
      signup, 
      logout, 
      updateProfile, 
      uploadProfileImage, 
      loading 
    }}>
      {children}
    </AuthContext.Provider>
  );
};
