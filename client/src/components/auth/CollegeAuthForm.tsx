import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, AlertCircle, ArrowRight, ShieldCheck, Mail, Lock, User, Building2, KeyRound, RefreshCw } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { sendEmailVerificationOtp, verifyEmailVerificationOtp } from '../../lib/supabaseClient';

export interface CollegeAuthData {
  mode: 'login' | 'signup' | 'otp';
  user_type: 'COLLEGE_STUDENT';
  fullName?: string;
  email: string;
  password?: string;
  college_id?: string;
  new_college_name?: string;
  verification_method?: 'email_otp' | 'password';
}

export interface CollegeAuthFormProps {
  onBack: () => void;
  onSubmit: (data: CollegeAuthData) => void;
}

const defaultCollegesList = [
  { id: 'c1000000-0000-0000-0000-000000000001', name: 'Indian Institute of Technology Bombay (IITB)' },
  { id: 'c1000000-0000-0000-0000-000000000002', name: 'Indian Institute of Technology Delhi (IITD)' },
  { id: 'c1000000-0000-0000-0000-000000000003', name: 'National Institute of Technology Tiruchirappalli (NITT)' },
  { id: 'c1000000-0000-0000-0000-000000000004', name: 'Birla Institute of Technology & Science (BITS Pilani)' },
  { id: 'c1000000-0000-0000-0000-000000000005', name: 'Delhi Technological University (DTU)' },
  { id: 'OTHER', name: '➕ Other (Add / Enter College Name)' }
];

export const CollegeAuthForm: React.FC<CollegeAuthFormProps> = ({ onBack, onSubmit }) => {
  const [authMethod, setAuthMethod] = useState<'otp' | 'password'>('otp');
  const [mode, setMode] = useState<'login' | 'signup'>('signup');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [demoOtpHint, setDemoOtpHint] = useState<string | null>(null);
  const [selectedCollegeId, setSelectedCollegeId] = useState('c1000000-0000-0000-0000-000000000001');
  const [customCollegeName, setCustomCollegeName] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const handleSendOtp = async () => {
    if (!email.trim() || !email.includes('@')) {
      setErrors({ email: 'Please enter a valid student email address' });
      return;
    }

    if (mode === 'signup' && !fullName.trim()) {
      setErrors({ fullName: 'Please enter your full name' });
      return;
    }

    setIsLoading(true);
    setErrors({});

    try {
      const res = await sendEmailVerificationOtp(email);
      setOtpSent(true);
      if (res.demoOtp) {
        setDemoOtpHint(res.demoOtp);
      }
    } catch (err: any) {
      setErrors({ general: err.message || 'Failed to send OTP code. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtpAndSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!otpCode || otpCode.length < 6) {
      setErrors({ otp: 'Please enter the 6-digit OTP code sent to your email' });
      return;
    }

    setIsLoading(true);
    setErrors({});

    try {
      await verifyEmailVerificationOtp(email, otpCode);
      
      onSubmit({
        mode: 'signup',
        user_type: 'COLLEGE_STUDENT',
        fullName: fullName || email.split('@')[0],
        email,
        college_id: selectedCollegeId !== 'OTHER' ? selectedCollegeId : undefined,
        new_college_name: selectedCollegeId === 'OTHER' ? customCollegeName : undefined,
        verification_method: 'email_otp'
      });
    } catch (err: any) {
      setErrors({ otp: err.message || 'Invalid or expired OTP code' });
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (mode === 'signup' && !fullName.trim()) errs.fullName = 'Full Name is required';
    if (!email.trim() || !email.includes('@')) errs.email = 'Valid college email is required';
    if (!password || password.length < 6) errs.password = 'Password must be at least 6 characters';
    if (mode === 'signup' && selectedCollegeId === 'OTHER' && !customCollegeName.trim()) {
      errs.customCollege = 'Please enter your college name';
    }

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setIsLoading(true);
    onSubmit({
      mode,
      user_type: 'COLLEGE_STUDENT',
      fullName: mode === 'signup' ? fullName : undefined,
      email,
      password,
      college_id: selectedCollegeId !== 'OTHER' ? selectedCollegeId : undefined,
      new_college_name: selectedCollegeId === 'OTHER' ? customCollegeName : undefined,
      verification_method: 'password'
    });
    setIsLoading(false);
  };

  return (
    <div className="max-w-lg mx-auto py-6 px-4 animate-fade-in">
      <div className="editorial-card-yellow rounded-3xl p-6 sm:p-8 border-3 border-black shadow-neo-lg space-y-6">
        
        {/* Back Button & Header */}
        <div>
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-black hover:underline mb-3"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to account choices</span>
          </button>

          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-black font-sans uppercase tracking-tight">
              {authMethod === 'otp' ? 'Instant Email OTP Verification' : (mode === 'login' ? 'Student Login' : 'Student Sign Up')}
            </h2>
            <p className="text-xs font-bold text-black/80">
              {authMethod === 'otp' 
                ? 'Get a 6-digit one-time code on your college email to verify your account immediately.'
                : 'Sign in with your password to access your college dashboard.'}
            </p>
          </div>

          {/* Verification Badge */}
          <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border-2 border-black rounded-xl text-xs font-black text-black shadow-neo-sm">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>⚡ Instant Verified Status via OTP</span>
          </div>
        </div>

        {/* Tab Switcher: Email OTP vs Password */}
        <div className="grid grid-cols-2 gap-2 p-1.5 bg-black/10 rounded-2xl border-2 border-black">
          <button
            type="button"
            onClick={() => { setAuthMethod('otp'); setErrors({}); }}
            className={`py-2 px-3 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 ${
              authMethod === 'otp'
                ? 'bg-black text-white shadow-sm'
                : 'text-black hover:bg-black/5'
            }`}
          >
            <KeyRound className="w-3.5 h-3.5" />
            <span>Email OTP (Instant)</span>
          </button>
          <button
            type="button"
            onClick={() => { setAuthMethod('password'); setErrors({}); }}
            className={`py-2 px-3 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 ${
              authMethod === 'password'
                ? 'bg-black text-white shadow-sm'
                : 'text-black hover:bg-black/5'
            }`}
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Password Login</span>
          </button>
        </div>

        {errors.general && (
          <div className="p-3 bg-rose-100 border-2 border-rose-500 rounded-xl text-xs font-bold text-rose-800 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{errors.general}</span>
          </div>
        )}

        {/* ================= EMAIL OTP FLOW ================= */}
        {authMethod === 'otp' && (
          <div className="space-y-4">
            {!otpSent ? (
              <div className="space-y-4">
                <Input
                  label="Full Name *"
                  placeholder="e.g. Aarav Sharma"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  error={errors.fullName}
                  leftIcon={<User className="w-4 h-4" />}
                />

                <Input
                  label="College Email *"
                  placeholder="student@iitb.ac.in"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  error={errors.email}
                  leftIcon={<Mail className="w-4 h-4" />}
                />

                {/* College Selection */}
                <div>
                  <label className="block text-xs font-black uppercase tracking-wider text-black mb-1.5">
                    Select Enrolled College *
                  </label>
                  <select
                    value={selectedCollegeId}
                    onChange={(e) => setSelectedCollegeId(e.target.value)}
                    className="w-full bg-white text-black font-bold rounded-xl px-3 py-2.5 text-xs border-2 border-black focus:outline-none focus:ring-2 focus:ring-black shadow-neo-sm"
                  >
                    {defaultCollegesList.map((col) => (
                      <option key={col.id} value={col.id}>
                        {col.name}
                      </option>
                    ))}
                  </select>
                </div>

                {selectedCollegeId === 'OTHER' && (
                  <div className="p-3 bg-white rounded-2xl border-2 border-black shadow-neo-sm space-y-1.5">
                    <Input
                      label="Enter College / University Full Name *"
                      placeholder="e.g. Vellore Institute of Technology"
                      value={customCollegeName}
                      onChange={(e) => setCustomCollegeName(e.target.value)}
                      error={errors.customCollege}
                      leftIcon={<Building2 className="w-4 h-4" />}
                    />
                  </div>
                )}

                <Button
                  type="button"
                  variant="primary"
                  className="w-full mt-2"
                  size="lg"
                  onClick={handleSendOtp}
                  isLoading={isLoading}
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Send 6-Digit OTP to Email
                </Button>
              </div>
            ) : (
              <form onSubmit={handleVerifyOtpAndSubmit} className="space-y-4">
                <div className="p-3.5 bg-white rounded-2xl border-2 border-black shadow-neo-sm">
                  <p className="text-xs font-extrabold text-black">
                    We sent a 6-digit verification code to:
                  </p>
                  <p className="text-sm font-mono font-black text-brand-700 mt-0.5">{email}</p>
                  {demoOtpHint && (
                    <div className="mt-2 p-2 bg-amber-50 rounded-lg border border-amber-300 text-[11px] font-bold text-amber-900">
                      💡 <strong>Demo Mode OTP:</strong> Use code <span className="font-mono underline">{demoOtpHint}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-black uppercase tracking-wider text-black mb-1.5">
                    Enter 6-Digit OTP Code *
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    placeholder="123456"
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                    className="w-full text-center tracking-widest font-mono text-2xl font-black bg-white text-black rounded-xl p-3 border-2 border-black focus:outline-none focus:ring-2 focus:ring-black shadow-neo-sm"
                  />
                  {errors.otp && (
                    <p className="text-[11px] font-black text-rose-600 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.otp}</span>
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={handleSendOtp}
                    disabled={isLoading}
                    className="text-xs font-black text-black hover:underline flex items-center gap-1"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Resend OTP</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => { setOtpSent(false); setOtpCode(''); }}
                    className="text-xs font-black text-black/70 hover:underline"
                  >
                    Change Email
                  </button>
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  className="w-full mt-2"
                  size="lg"
                  isLoading={isLoading}
                  rightIcon={<CheckCircle2 className="w-4 h-4" />}
                >
                  Verify OTP & Access StudySwap
                </Button>
              </form>
            )}
          </div>
        )}

        {/* ================= PASSWORD FLOW ================= */}
        {authMethod === 'password' && (
          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            {mode === 'signup' && (
              <Input
                label="Full Name *"
                placeholder="e.g. Aarav Sharma"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                error={errors.fullName}
                leftIcon={<User className="w-4 h-4" />}
              />
            )}

            <Input
              label="College Email *"
              placeholder="student@iitb.ac.in"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
              leftIcon={<Mail className="w-4 h-4" />}
            />

            {mode === 'signup' && (
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-black mb-1.5">
                  Select Enrolled College *
                </label>
                <select
                  value={selectedCollegeId}
                  onChange={(e) => setSelectedCollegeId(e.target.value)}
                  className="w-full bg-white text-black font-bold rounded-xl px-3 py-2.5 text-xs border-2 border-black focus:outline-none focus:ring-2 focus:ring-black shadow-neo-sm"
                >
                  {defaultCollegesList.map((col) => (
                    <option key={col.id} value={col.id}>
                      {col.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <Input
              label="Password *"
              type="password"
              placeholder="••••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
              leftIcon={<Lock className="w-4 h-4" />}
            />

            <Button
              type="submit"
              variant="primary"
              className="w-full mt-2"
              size="lg"
              isLoading={isLoading}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              {mode === 'login' ? 'Login & Open Dashboard' : 'Sign Up with Password'}
            </Button>

            <div className="pt-2 text-center">
              {mode === 'login' ? (
                <button
                  type="button"
                  onClick={() => { setMode('signup'); setErrors({}); }}
                  className="text-xs font-black text-black underline"
                >
                  New here? Create student account
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => { setMode('login'); setErrors({}); }}
                  className="text-xs font-black text-black underline"
                >
                  Already registered? Login with password
                </button>
              )}
            </div>
          </form>
        )}

      </div>
    </div>
  );
};
