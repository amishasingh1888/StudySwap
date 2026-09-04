import React, { createContext, useContext, useState, useEffect } from 'react';

export type VerificationStatus = 'pending' | 'approved' | 'rejected';
export type UserRole = 'student' | 'senior' | 'prospective' | 'admin';

export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  college_id: string;
  college_name: string;
  college_short: string;
  is_college_verified: boolean;
  verification_status: VerificationStatus;
  rejection_reason?: string;
  id_card_url?: string;
  id_card_preview_url?: string;
  verified_domain?: string;
  branch: string;
  branch_id?: string;
  branch_code?: string;
  semester: number;
  current_year?: number;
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
  updateProfileBranchYear: (branchId: string, branchCode: string, branchName: string, year: number) => void;
  addPoints: (amount: number, reason: string) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  switchDemoRole: (role: UserRole, status?: VerificationStatus) => void;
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
  verification_status: 'approved',
  id_card_url: 'id-cards/usr-demo-student-1/id_card.png',
  id_card_preview_url: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80',
  verified_domain: 'iitb.ac.in',
  branch: 'Computer Science & Engineering',
  branch_id: 'b1000000-0000-0000-0000-000000000001',
  branch_code: 'CSE',
  semester: 3,
  current_year: 2,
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

  const updateProfileBranchYear = (branchId: string, branchCode: string, branchName: string, year: number) => {
    if (!user) return;
    setUser({
      ...user,
      branch_id: branchId,
      branch_code: branchCode,
      branch: branchName,
      current_year: year,
      semester: year * 2 - 1,
    });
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

  const switchDemoRole = (role: UserRole, status: VerificationStatus = 'approved') => {
    if (role === 'admin') {
      setUser({
        id: 'admin-system-1',
        email: 'admin@studyswap.edu',
        full_name: 'Admin Moderator',
        role: 'admin',
        college_id: 'c1000000-0000-0000-0000-000000000001',
        college_name: 'StudySwap Network Moderation',
        college_short: 'Admin HQ',
        is_college_verified: true,
        verification_status: 'approved',
        branch: 'Administration',
        semester: 8,
        contribution_points: 9999,
        level: 'Administrator',
        avatar_url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&q=80'
      });
      setActiveTab('admin');
    } else {
      setUser({
        id: 'usr-student-state',
        email: 'student@iitb.ac.in',
        full_name: 'Aarav Sharma',
        role: role,
        college_id: 'c1000000-0000-0000-0000-000000000001',
        college_name: 'Indian Institute of Technology Bombay',
        college_short: 'IIT Bombay',
        is_college_verified: status === 'approved',
        verification_status: status,
        rejection_reason: status === 'rejected' ? 'ID card expired / Name mismatch on institutional roll list.' : undefined,
        id_card_url: 'usr-student-state/id_card.png',
        id_card_preview_url: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80',
        branch: 'Computer Science & Engineering',
        branch_id: 'b1000000-0000-0000-0000-000000000001',
        branch_code: 'CSE',
        semester: 3,
        current_year: 2,
        contribution_points: 420,
        level: 'Contributor',
        avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80'
      });
      setActiveTab('dashboard');
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      login,
      logout,
      updateProfile,
      updateProfileBranchYear,
      addPoints,
      activeTab,
      setActiveTab,
      switchDemoRole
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
