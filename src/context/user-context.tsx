'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface UserProfile {
    firstname: string;
    lastname: string;
    avatar: string;
    birthdate?: Date;
    birthplace?: string;
    bio?: string;
    city?: string;
    country?: string;
    job?: string;
    school?: string;
    university?: string;
    maritalStatus?: 'single' | 'married' | 'divorced' | 'widowed';
    interests?: string;
}

interface UserContextType {
  user: UserProfile | null;
  loading: boolean;
  login: () => void;
  logout: () => void;
  updateUser: (profile: UserProfile) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

// Mock user data
const mockUser: UserProfile = {
  firstname: 'Amina',
  lastname: 'Diallo',
  avatar: 'https://placehold.co/100x100.png',
  birthdate: new Date('1995-08-12'),
  birthplace: 'Dakar',
  bio: 'Passionnée par les nouvelles technologies et l\'entrepreneuriat social.',
  city: 'Dakar',
  country: 'Sénégal',
  job: 'Développeuse Frontend',
  school: 'Lycée Lamine Gueye',
  university: 'École Supérieure Polytechnique',
  maritalStatus: 'single',
  interests: 'Codage, randonnée, lecture',
};

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(false);

  const login = () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setUser(mockUser);
      setLoading(false);
    }, 500);
  };

  const logout = () => {
    setUser(null);
  };

  const updateUser = (profile: UserProfile) => {
    setUser(profile);
  };

  return (
    <UserContext.Provider value={{ user, loading, login, logout, updateUser }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
