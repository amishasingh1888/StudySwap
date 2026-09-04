import React, { useState, useEffect } from 'react';
import { MessageSquare, AlertCircle, Building2, BookOpen, GraduationCap, Sparkles } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { useAuth } from '../../context/AuthContext';
import { MASTER_BRANCHES, MASTER_SUBJECTS } from '../../types/academic';

export interface AskSeniorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (question: any) => void;
}

export const AskSeniorModal: React.FC<AskSeniorModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const { user } = useAuth();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [branchId, setBranchId] = useState<string>(user?.branch_id || MASTER_BRANCHES[0].id);
  const [year, setYear] = useState<number>(user?.current_year || 2);
  const [subjectId, setSubjectId] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user?.branch_id) setBranchId(user.branch_id);
    if (user?.current_year) setYear(user.current_year);
  }, [user]);

  const availableSubjects = MASTER_SUBJECTS.filter(
    (s) => s.branch_id === branchId && s.year === Number(year)
  );

  useEffect(() => {
    if (availableSubjects.length > 0) {
      setSubjectId(availableSubjects[0].id);
    } else {
      setSubjectId('');
    }
  }, [branchId, year]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      setError('Please fill in both the doubt title and description details.');
      return;
    }

    setIsSubmitting(true);
    const branchObj = MASTER_BRANCHES.find((b) => b.id === branchId) || MASTER_BRANCHES[0];
    const subjectObj = availableSubjects.find((s) => s.id === subjectId);

    setTimeout(() => {
      setIsSubmitting(false);
      onSuccess({
        id: `query-${Date.now()}`,
        user_id: user?.id || 'usr-asker-1',
        author_name: user?.full_name || 'Verified Student',
        author_college: user?.college_short || 'IIT Bombay',
        branch_id: branchId,
        branch_code: branchObj.code,
        year: Number(year),
        subject_id: subjectId || undefined,
        subject_name: subjectObj?.name || 'General Topic',
        title,
        description,
        status: 'open',
        upvotes_count: 0,
        created_at: new Date().toISOString(),
        replies: []
      });
      onClose();
      setTitle('');
      setDescription('');
    }, 600);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Post an Academic Doubt / Query"
      subtitle="Ask questions about tough concepts, exam patterns, or roadmap advice. Verified seniors and peers in your branch will answer."
      maxWidth="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Info Banner */}
        <div className="p-3 rounded-xl bg-brand-500/10 border-2 border-brand-500/30 flex items-center gap-2.5 text-xs text-[var(--text-main)] font-semibold">
          <Sparkles className="w-4 h-4 text-brand-400 shrink-0" />
          <span>Cross-College Guidance: Seniors across top engineering colleges can see and answer your question.</span>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs font-bold text-rose-300 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Branch & Year */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[var(--text-sub)] mb-1.5">
              Branch *
            </label>
            <select
              value={branchId}
              onChange={(e) => setBranchId(e.target.value)}
              className="w-full bg-[var(--bg-card)] text-[var(--text-main)] font-semibold rounded-xl px-3 py-2 text-xs border-2 border-[var(--border-main)] focus:outline-none focus:border-brand-500"
            >
              {MASTER_BRANCHES.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.code} — {b.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[var(--text-sub)] mb-1.5">
              Year of Study *
            </label>
            <select
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              className="w-full bg-[var(--bg-card)] text-[var(--text-main)] font-semibold rounded-xl px-3 py-2 text-xs border-2 border-[var(--border-main)] focus:outline-none focus:border-brand-500"
            >
              <option value={1}>1st Year</option>
              <option value={2}>2nd Year</option>
              <option value={3}>3rd Year</option>
              <option value={4}>4th Year</option>
            </select>
          </div>
        </div>

        {/* Subject */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[var(--text-sub)] mb-1.5">
            Related Subject
          </label>
          <select
            value={subjectId}
            onChange={(e) => setSubjectId(e.target.value)}
            className="w-full bg-[var(--bg-card)] text-[var(--text-main)] font-semibold rounded-xl px-3 py-2 text-xs border-2 border-[var(--border-main)] focus:outline-none focus:border-brand-500"
          >
            {availableSubjects.length > 0 ? (
              availableSubjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} {s.code ? `(${s.code})` : ''}
                </option>
              ))
            ) : (
              <option value="">General Engineering Topic</option>
            )}
          </select>
        </div>

        <Input
          label="Question Title *"
          placeholder="e.g. How to approach Dynamic Programming state transitions for CS201 midsem?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[var(--text-sub)] mb-1.5">
            Question Details & Context *
          </label>
          <textarea
            rows={4}
            className="w-full bg-[var(--bg-card)] text-[var(--text-main)] placeholder-slate-500 rounded-xl p-3 text-xs border-2 border-[var(--border-main)] focus:outline-none focus:border-brand-500 transition-all font-medium"
            placeholder="Explain what concept is confusing, which problem set you're attempting, or what tips you need..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-3 border-t-2 border-[var(--border-main)]">
          <Button variant="ghost" type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="yellow" type="submit" isLoading={isSubmitting} leftIcon={<MessageSquare className="w-4 h-4" />}>
            Post Question to Seniors
          </Button>
        </div>
      </form>
    </Modal>
  );
};
