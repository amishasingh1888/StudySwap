import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Mail, Lock, User, Sparkles } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

export interface ProspectiveAuthFormProps {
  onBack: () => void;
  onSubmit: (data: {
    mode: 'login' | 'signup';
    user_type: 'PROSPECTIVE_STUDENT';
    fullName?: string;
    email: string;
    password: string;
  }) => void;
}

export const ProspectiveAuthForm: React.FC<ProspectiveAuthFormProps> = ({ onBack, onSubmit }) => {
  const [mode, setMode] = useState<'signup' | 'login'>('signup');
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
      errs.email = 'Valid personal email address is required';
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
      user_type: 'PROSPECTIVE_STUDENT',
      fullName: mode === 'signup' ? fullName : undefined,
      email,
      password
    });
  };

  return (
    <div className="max-w-md mx-auto py-8 px-4 animate-fade-in">
      <div className="editorial-card-pink rounded-3xl p-8 border-3 border-black shadow-neo-lg space-y-6">
        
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
              {mode === 'signup' ? 'Join StudySwap' : 'Prospective Student Login'}
            </h2>
            <p className="text-xs font-bold text-black/80">
              Explore colleges, ask students, and make better admission decisions.
            </p>
          </div>
        </div>

        {/* Auth Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signup' && (
            <Input
              label="Full Name"
              placeholder="e.g. Priyan Sharma"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              error={errors.fullName}
              leftIcon={<User className="w-4 h-4" />}
            />
          )}

          <Input
            label="Personal Email *"
            placeholder="student@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
            leftIcon={<Mail className="w-4 h-4" />}
          />

          <Input
            label="Password *"
            type="password"
            placeholder="••••••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
            leftIcon={<Lock className="w-4 h-4" />}
          />

          <Button type="submit" variant="primary" className="w-full" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
            {mode === 'signup' ? 'Create Account' : 'Login'}
          </Button>
        </form>

        {/* Mode Toggle Link */}
        <div className="pt-4 border-t-2 border-black/20 text-center">
          {mode === 'signup' ? (
            <p className="text-xs font-bold text-black">
              Already have an account?{' '}
              <button
                onClick={() => { setMode('login'); setErrors({}); }}
                className="font-black text-black underline hover:text-pink-900"
              >
                Login
              </button>
            </p>
          ) : (
            <p className="text-xs font-bold text-black">
              Don't have an account?{' '}
              <button
                onClick={() => { setMode('signup'); setErrors({}); }}
                className="font-black text-black underline hover:text-pink-900"
              >
                Create Account
              </button>
            </p>
          )}
        </div>

      </div>
    </div>
  );
};
