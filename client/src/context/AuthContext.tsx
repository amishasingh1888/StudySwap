import React, { createContext, useContext, useState, useEffect } from 'react';

export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  role: 'student' | 'senior' | 'prospective' | 'admin';
  college_id: string;
  college_name: string;
  college_short: string;
  is_college_verified: boolean;
  verified_domain?: string;
  branch: string;
  semester: number;
  contribution_points: number;
  level: string;
  avatar_url: string;
}

interface AuthContextType {
  user: UserProfile | null;
  isAuthenticated: boolean;
  login: (userData: Partial<UserProfile>) => void;
  logout: () => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  addPoints: (amount: number, reason: string) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const defaultUser: UserProfile = {
  id: 'usr-demo-student-1',
  email: 'student@iitb.ac.in',
  full_name: 'Aarav Sharma',
  role: 'student',
  college_id: 'c1000000-0000-0000-0000-000000000001',
  college_name: 'Indian Institute of Technology Bombay',
  college_short: 'IIT Bombay',
  is_college_verified: true,
  verified_domain: 'iitb.ac.in',
  branch: 'Computer Science & Engineering',
  semester: 3,
  contribution_points: 420,
  level: 'Trusted Contributor',
  avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80'
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [activeTab, setActiveTab] = useState<string>('auth');

  useEffect(() => {
    if (user) {
      localStorage.setItem('studyswap_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('studyswap_user');
    }
  }, [user]);

  const login = (userData: Partial<UserProfile>) => {
    setUser({ ...defaultUser, ...userData });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('studyswap_user');
    setActiveTab('auth');
  };

  const updateProfile = (updates: Partial<UserProfile>) => {
    if (!user) return;
    setUser({ ...user, ...updates });
  };

  const addPoints = (amount: number, reason: string) => {
    if (!user) return;
    const newPoints = user.contribution_points + amount;
    let newLevel = user.level;
    if (newPoints >= 500) newLevel = 'Mentor';
    else if (newPoints >= 300) newLevel = 'Trusted Contributor';
    else if (newPoints >= 100) newLevel = 'Contributor';

    setUser({
      ...user,
      contribution_points: newPoints,
      level: newLevel
    });
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      login,
      logout,
      updateProfile,
      addPoints,
      activeTab,
      setActiveTab
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
