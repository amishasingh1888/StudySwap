import React, { useState } from 'react';
import { MessageSquare, AlertCircle, Building2 } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { useAuth } from '../../context/AuthContext';

export interface AskSeniorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (question: any) => void;
}

export const AskSeniorModal: React.FC<AskSeniorModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const { user } = useAuth();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [category, setCategory] = useState('academics');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !body) {
      setError('Please fill in both question title and description details.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onSuccess({
        id: `q-${Date.now()}`,
        title,
        body,
        category,
        college_id: user?.college_id || 'c1000000-0000-0000-0000-000000000001',
        author_name: user?.full_name || 'Verified Student',
        status: 'open',
        created_at: new Date().toISOString(),
        answers: []
      });
      onClose();
      setTitle('');
      setBody('');
    }, 800);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Ask a Verified Senior"
      subtitle={`Your question will be routed exclusively to verified seniors of ${user?.college_short || 'your college'}.`}
      maxWidth="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="p-3 rounded-xl bg-brand-500/10 border border-brand-500/30 flex items-center gap-2 text-xs text-brand-300 font-medium">
          <Building2 className="w-4 h-4 text-brand-400 shrink-0" />
          <span>College-Specific Guidance: Questions are restricted to seniors of {user?.college_name}.</span>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
            Category Topic
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-surface-card text-slate-100 rounded-xl px-3 py-2.5 text-sm border border-slate-700/70 focus:outline-none focus:border-brand-500"
          >
            <option value="academics">Academics & Subject Guidance</option>
            <option value="exams">Mid-Sem & End-Sem Exam Strategy</option>
            <option value="projects">Major/Minor Engineering Projects</option>
            <option value="internships">SDE / Core Internships Preparation</option>
            <option value="placements">Campus Placements & Interview Tips</option>
            <option value="college_life">Clubs, Attendance & Campus Life</option>
          </select>
        </div>

        <Input
          label="Question Title *"
          placeholder="e.g. How to prepare for ECE 3rd Semester Signal Processing Mid-Sem?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
            Details & Context *
          </label>
          <textarea
            rows={4}
            className="w-full bg-surface-card text-slate-100 placeholder-slate-500 rounded-xl p-3 text-sm border border-slate-700/70 focus:outline-none focus:border-brand-500 transition-all"
            placeholder="Include specific professors, subject codes, or topics you need help understanding..."
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
          <Button variant="ghost" type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="glow" type="submit" isLoading={isSubmitting} leftIcon={<MessageSquare className="w-4 h-4" />}>
            Post Question to Seniors
          </Button>
        </div>
      </form>
    </Modal>
  );
};
