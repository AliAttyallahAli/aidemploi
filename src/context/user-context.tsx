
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

export interface UserActivity {
    id: string;
    service: string;
    category: string;
    date: Date;
    status: 'En cours' | 'Terminé' | 'Approuvé' | 'Rejeté';
}


interface UserContextType {
  user: UserProfile | null;
  activities: UserActivity[];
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

const mockActivities: UserActivity[] = [
    { id: '1', service: 'Analyse de CV', category: 'Outil IA', date: new Date('2024-07-15'), status: 'Terminé' },
    { id: '2', service: 'Demande de Micro-crédit', category: 'Micro-finance', date: new Date('2024-07-10'), status: 'Approuvé' },
    { id: '3', service: 'Inscription Formation "Développement Web"', category: 'Formation', date: new Date('2024-07-05'), status: 'En cours' },
    { id: '4', service: 'Recommandations personnalisées', category: 'Outil IA', date: new Date('2024-06-28'), status: 'Terminé' },
];


export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [activities, setActivities] = useState<UserActivity[]>([]);
  const [loading, setLoading] = useState(false);

  const login = () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setUser(mockUser);
      setActivities(mockActivities);
      setLoading(false);
    }, 500);
  };

  const logout = () => {
    setUser(null);
    setActivities([]);
  };

  const updateUser = (profile: UserProfile) => {
    setUser(profile);
  };

  return (
    <UserContext.Provider value={{ user, loading, login, logout, updateUser, activities }}>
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
