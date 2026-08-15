import React, { useState } from 'react';
import { Search, ArrowRight, Building2, BookOpen, Calendar } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

export interface ProspectiveExploringFormProps {
  onSubmit: (data: {
    interested_college: string;
    branch: string;
    admission_year: number;
  }) => void;
}

export const ProspectiveExploringForm: React.FC<ProspectiveExploringFormProps> = ({ onSubmit }) => {
  const [interestedCollege, setInterestedCollege] = useState('IIT Bombay');
  const [branch, setBranch] = useState('CSE');
  const [admissionYear, setAdmissionYear] = useState(2027);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      interested_college: interestedCollege,
      branch,
      admission_year: Number(admissionYear)
    });
  };

  return (
    <div className="max-w-md mx-auto py-8 px-4 animate-fade-in">
      <div className="editorial-card-yellow rounded-3xl p-8 border-3 border-black shadow-neo-lg space-y-6">
        
        {/* Header */}
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-black text-white text-[10px] font-black uppercase tracking-wider rounded">
            Step 2 of 2 · Admission Preferences
          </div>
          <h2 className="text-3xl font-extrabold text-black font-sans uppercase pt-2">
            Tell us what you're exploring
          </h2>
          <p className="text-xs font-bold text-black/80">
            Help us personalize your college discovery feed and senior Q&A.
          </p>
        </div>

        {/* Preferences Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Interested College"
            placeholder="Search colleges (e.g. IIT Bombay, NIT Trichy)..."
            value={interestedCollege}
            onChange={(e) => setInterestedCollege(e.target.value)}
            leftIcon={<Building2 className="w-4 h-4" />}
          />

          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-black mb-1.5 font-sans">
              Target Branch / Course
            </label>
            <select
              value={branch}
              onChange={(e) => setBranch(e.target.value)}
              className="w-full bg-white text-black font-semibold rounded-xl px-4 py-3 text-sm border-2 border-black focus:outline-none focus:ring-2 focus:ring-yellow-400 shadow-neo-sm"
            >
              <option value="CSE">Computer Science & Eng (CSE)</option>
              <option value="ECE">Electronics & Comm (ECE)</option>
              <option value="EE">Electrical Engineering (EE)</option>
              <option value="ME">Mechanical Engineering (ME)</option>
              <option value="AIML">AI & Machine Learning (AI/ML)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-black mb-1.5 font-sans">
              Target Admission Year
            </label>
            <select
              value={admissionYear}
              onChange={(e) => setAdmissionYear(Number(e.target.value))}
              className="w-full bg-white text-black font-semibold rounded-xl px-4 py-3 text-sm border-2 border-black focus:outline-none focus:ring-2 focus:ring-yellow-400 shadow-neo-sm"
            >
              <option value={2026}>2026</option>
              <option value={2027}>2027</option>
              <option value={2028}>2028</option>
            </select>
          </div>

          <Button type="submit" variant="primary" className="w-full" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
            Continue to StudySwap
          </Button>
        </form>

      </div>
    </div>
  );
};
