import React, { useState } from 'react';
import { WelcomeScreen } from '../components/auth/WelcomeScreen';
import { CollegeAuthForm } from '../components/auth/CollegeAuthForm';
import { ProspectiveAuthForm } from '../components/auth/ProspectiveAuthForm';
import { ProspectiveExploringForm } from '../components/auth/ProspectiveExploringForm';
import { useAuth } from '../context/AuthContext';

export type AuthStep = 
  | 'WELCOME'
  | 'COLLEGE_STUDENT_AUTH'
  | 'PROSPECTIVE_STUDENT_AUTH'
  | 'PROSPECTIVE_STUDENT_EXPLORING';

export const AuthPage: React.FC = () => {
  const { login, setActiveTab } = useAuth();
  const [step, setStep] = useState<AuthStep>('WELCOME');
  const [prospectiveData, setProspectiveData] = useState<{ fullName?: string; email?: string }>({});

  // Step 1: User selects path on Welcome Screen
  const handleSelectOption = (option: 'COLLEGE_STUDENT' | 'PROSPECTIVE_STUDENT') => {
    if (option === 'COLLEGE_STUDENT') {
      setStep('COLLEGE_STUDENT_AUTH');
    } else {
      setStep('PROSPECTIVE_STUDENT_AUTH');
    }
  };

  // Step 2A: College Student Auth Form Submission
  const handleCollegeAuthSubmit = (data: {
    mode: 'login' | 'signup';
    user_type: 'COLLEGE_STUDENT';
    fullName?: string;
    email: string;
    password: string;
  }) => {
    const domain = data.email.split('@')[1]?.toLowerCase();
    const isDomainVerified = domain === 'iitb.ac.in' || domain === 'iitd.ac.in' || domain === 'nitt.edu';

    login({
      full_name: data.fullName || 'Verified College Student',
      email: data.email,
      role: 'student',
      college_id: 'c1000000-0000-0000-0000-000000000001',
      college_name: isDomainVerified ? 'Indian Institute of Technology Bombay' : 'Enrolled Engineering College',
      college_short: isDomainVerified ? 'IIT Bombay' : 'College Student',
      is_college_verified: isDomainVerified
    });

    setActiveTab('home');
  };

  // Step 2B: Prospective Student Auth Form Submission
  const handleProspectiveAuthSubmit = (data: {
    mode: 'login' | 'signup';
    user_type: 'PROSPECTIVE_STUDENT';
    fullName?: string;
    email: string;
    password: string;
  }) => {
    if (data.mode === 'signup') {
      setProspectiveData({ fullName: data.fullName, email: data.email });
      setStep('PROSPECTIVE_STUDENT_EXPLORING');
    } else {
      // Login directly
      login({
        full_name: data.fullName || 'Prospective Student',
        email: data.email,
        role: 'prospective',
        college_id: '',
        college_name: 'Exploring Colleges',
        college_short: 'Prospective',
        is_college_verified: false
      });
      setActiveTab('home');
    }
  };

  // Step 3: Prospective Student Preferences Form Submission
  const handleExploringSubmit = (prefs: {
    interested_college: string;
    branch: string;
    admission_year: number;
  }) => {
    login({
      full_name: prospectiveData.fullName || 'Prospective Student',
      email: prospectiveData.email || 'student@gmail.com',
      role: 'prospective',
      college_id: '',
      college_name: `Exploring ${prefs.interested_college}`,
      college_short: 'Prospective',
      branch: prefs.branch,
      is_college_verified: false
    });

    setActiveTab('home');
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center py-6">
      {step === 'WELCOME' && (
        <WelcomeScreen onSelectOption={handleSelectOption} />
      )}

      {step === 'COLLEGE_STUDENT_AUTH' && (
        <CollegeAuthForm
          onBack={() => setStep('WELCOME')}
          onSubmit={handleCollegeAuthSubmit}
        />
      )}

      {step === 'PROSPECTIVE_STUDENT_AUTH' && (
        <ProspectiveAuthForm
          onBack={() => setStep('WELCOME')}
          onSubmit={handleProspectiveAuthSubmit}
        />
      )}

      {step === 'PROSPECTIVE_STUDENT_EXPLORING' && (
        <ProspectiveExploringForm
          onSubmit={handleExploringSubmit}
        />
      )}
    </div>
  );
};
