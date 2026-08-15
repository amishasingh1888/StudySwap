import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, AlertCircle, ArrowRight, ShieldCheck, Mail, Lock, User } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Badge } from '../ui/Badge';

export interface CollegeAuthFormProps {
  onBack: () => void;
  onSubmit: (data: {
    mode: 'login' | 'signup';
    user_type: 'COLLEGE_STUDENT';
    fullName?: string;
    email: string;
    password: string;
  }) => void;
}

export const CollegeAuthForm: React.FC<CollegeAuthFormProps> = ({ onBack, onSubmit }) => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (mode === 'signup' && !fullName.trim()) {
      errs.fullName = 'Full Name is required';
    }
    if (!email.trim() || !email.includes('@')) {
      errs.email = 'Valid email address is required';
    } else if (mode === 'signup' && !email.toLowerCase().includes('.')) {
      errs.email = 'Please provide a valid institutional email';
    }
    if (!password || password.length < 6) {
      errs.password = 'Password must be at least 6 characters';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({
      mode,
      user_type: 'COLLEGE_STUDENT',
      fullName: mode === 'signup' ? fullName : undefined,
      email,
      password
    });
  };

  return (
    <div className="max-w-md mx-auto py-8 px-4 animate-fade-in">
      <div className="editorial-card-yellow rounded-3xl p-8 border-3 border-black shadow-neo-lg space-y-6">
        
        {/* Back Button & Header */}
        <div>
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-black hover:underline mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to account choices</span>
          </button>

          <div className="space-y-1">
            <h2 className="text-3xl font-extrabold text-black font-sans uppercase">
              {mode === 'login' ? 'College Student Login' : 'College Student Sign Up'}
            </h2>
            <p className="text-xs font-bold text-black/80">
              Use your college account to access your campus community.
            </p>
          </div>

          <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 bg-white border-2 border-black rounded-lg text-xs font-extrabold text-black shadow-neo-sm">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>✓ College verification required</span>
          </div>
        </div>

        {/* Auth Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signup' && (
            <Input
              label="Full Name"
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

          <div>
            <Input
              label="Password *"
              type="password"
              placeholder="••••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
              leftIcon={<Lock className="w-4 h-4" />}
            />
            {mode === 'login' && (
              <div className="text-right mt-1.5">
                <button
                  type="button"
                  onClick={() => alert('Password reset instructions sent to your college email.')}
                  className="text-xs font-black text-black hover:underline"
                >
                  Forgot Password?
                </button>
              </div>
            )}
          </div>

          <Button type="submit" variant="primary" className="w-full" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
            {mode === 'login' ? 'Login with College Account' : 'Sign Up with College Email'}
          </Button>
        </form>

        {/* Mode Toggle Link */}
        <div className="pt-4 border-t-2 border-black/20 text-center">
          {mode === 'login' ? (
            <p className="text-xs font-bold text-black">
              Don't have a college account?{' '}
              <button
                onClick={() => { setMode('signup'); setErrors({}); }}
                className="font-black text-black underline hover:text-amber-800"
              >
                Sign Up with College Email
              </button>
            </p>
          ) : (
            <p className="text-xs font-bold text-black">
              Already have an account?{' '}
              <button
                onClick={() => { setMode('login'); setErrors({}); }}
                className="font-black text-black underline hover:text-amber-800"
              >
                Login
              </button>
            </p>
          )}
        </div>

      </div>
    </div>
  );
};
