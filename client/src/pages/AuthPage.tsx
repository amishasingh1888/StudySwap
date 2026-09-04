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
    mode: 'login' | 'signup' | 'otp';
    user_type: 'COLLEGE_STUDENT';
    fullName?: string;
    email: string;
    password?: string;
    college_id?: string;
    new_college_name?: string;
    id_card_base64?: string;
    id_card_file_name?: string;
    verification_method?: 'email_otp' | 'password';
  }) => {
    const isAdmin = data.email.toLowerCase().includes('admin');
    const collegeName = data.new_college_name || (
      data.college_id === 'c1000000-0000-0000-0000-000000000001' ? 'Indian Institute of Technology Bombay' :
      data.college_id === 'c1000000-0000-0000-0000-000000000002' ? 'Indian Institute of Technology Delhi' :
      data.college_id === 'c1000000-0000-0000-0000-000000000003' ? 'National Institute of Technology Tiruchirappalli' :
      data.college_id === 'c1000000-0000-0000-0000-000000000004' ? 'Birla Institute of Technology & Science' :
      data.college_id === 'c1000000-0000-0000-0000-000000000005' ? 'Delhi Technological University' :
      'Enrolled Engineering College'
    );

    const collegeShort = data.new_college_name ? data.new_college_name.slice(0, 15) : (
      data.college_id === 'c1000000-0000-0000-0000-000000000001' ? 'IIT Bombay' :
      data.college_id === 'c1000000-0000-0000-0000-000000000002' ? 'IIT Delhi' :
      data.college_id === 'c1000000-0000-0000-0000-000000000003' ? 'NIT Trichy' :
      data.college_id === 'c1000000-0000-0000-0000-000000000004' ? 'BITS Pilani' :
      data.college_id === 'c1000000-0000-0000-0000-000000000005' ? 'DTU' :
      'Campus'
    );

    if (isAdmin) {
      login({
        full_name: data.fullName || 'Admin Moderator',
        email: data.email,
        role: 'admin',
        college_id: 'c1000000-0000-0000-0000-000000000001',
        college_name: 'StudySwap Admin Portal',
        college_short: 'Admin HQ',
        is_college_verified: true,
        verification_status: 'approved'
      });
      setActiveTab('admin');
      return;
    }

    // Verified student login / signup
    login({
      full_name: data.fullName || 'Verified College Student',
      email: data.email,
      role: 'student',
      college_id: data.college_id || 'c1000000-0000-0000-0000-000000000001',
      college_name: collegeName,
      college_short: collegeShort,
      is_college_verified: true,
      verification_status: 'approved',
      id_card_url: `id-cards/${data.email.replace(/[^a-z0-9]/gi, '_')}/id_card.png`,
      id_card_preview_url: data.id_card_base64 || 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80',
      branch_id: undefined, // Will prompt onboarding picker
      current_year: undefined,
      contribution_points: 100 // +100 welcome bonus for verified signup
    });

    setActiveTab('dashboard');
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
