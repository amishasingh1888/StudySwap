import React, { useState } from 'react';
import { UploadCloud, CheckCircle2, Award, FileText, AlertCircle } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { useAuth } from '../../context/AuthContext';

export interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (resource: any) => void;
}

export const UploadModal: React.FC<UploadModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const { user, addPoints } = useAuth();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [resourceType, setResourceType] = useState('notes');
  const [visibility, setVisibility] = useState('PUBLIC');
  const [branch, setBranch] = useState('CSE');
  const [semester, setSemester] = useState(3);
  const [fileName, setFileName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 25 * 1024 * 1024) {
        setError('File size exceeds 25 MB limit.');
        return;
      }
      setFileName(file.name);
      setError('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) {
      setError('Please provide a title for your academic resource.');
      return;
    }
    if (!fileName) {
      setError('Please attach a PDF or document file.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      addPoints(50, 'Resource Upload Approved');
      onSuccess({
        id: `res-${Date.now()}`,
        title,
        description,
        resource_type: resourceType,
        visibility,
        college_id: user?.college_id || 'c1000000-0000-0000-0000-000000000001',
        college_name: user?.college_short || 'IIT Bombay',
        branch,
        semester: Number(semester),
        author_name: user?.full_name || 'Verified Student',
        file_size: '3.2 MB',
        pages_count: 18,
        download_count: 0,
        view_count: 1,
        avg_rating: 5.0,
        file_url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
      });
      onClose();
      // Reset form
      setTitle('');
      setDescription('');
      setFileName('');
    }, 1000);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Upload Academic Resource"
      subtitle="Share handwritten notes, solved PYQs, or cheat sheets to help fellow students and earn +50 points."
      maxWidth="xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Points Reward Alert */}
        <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
            <Award className="w-4 h-4 text-amber-400" />
            <span>Earn +50 Contribution Points upon community review!</span>
          </div>
          <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-amber-500/20 text-amber-200">Verified</span>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <Input
          label="Resource Title *"
          placeholder="e.g. Complete Operating Systems Notes (Unit 1 to 4) - IIT Bombay"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
            Description
          </label>
          <textarea
            rows={2}
            className="w-full bg-surface-card text-slate-100 placeholder-slate-500 rounded-xl p-3 text-sm border border-slate-700/70 focus:outline-none focus:border-brand-500 transition-all"
            placeholder="Brief details regarding topics covered, professor reference slides, or exam solutions..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        {/* Selection Grids */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Resource Type
            </label>
            <select
              value={resourceType}
              onChange={(e) => setResourceType(e.target.value)}
              className="w-full bg-surface-card text-slate-100 rounded-xl px-3 py-2.5 text-sm border border-slate-700/70 focus:outline-none focus:border-brand-500"
            >
              <option value="notes">Handwritten Notes</option>
              <option value="pyq">Solved PYQ Paper</option>
              <option value="cheat_sheet">Formula & Diagram Cheat Sheet</option>
              <option value="lab_manual">Lab Manual / Practical Code</option>
              <option value="ppt">Lecture Presentation (PPT)</option>
              <option value="assignment">Assignment Solution</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Access Visibility
            </label>
            <select
              value={visibility}
              onChange={(e) => setVisibility(e.target.value)}
              className="w-full bg-surface-card text-slate-100 rounded-xl px-3 py-2.5 text-sm border border-slate-700/70 focus:outline-none focus:border-brand-500"
            >
              <option value="PUBLIC">PUBLIC — Discoverable Across All Colleges</option>
              <option value="COLLEGE_ONLY">COLLEGE ONLY — Restricted to Verified {user?.college_short || 'My College'} Members</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Engineering Branch
            </label>
            <select
              value={branch}
              onChange={(e) => setBranch(e.target.value)}
              className="w-full bg-surface-card text-slate-100 rounded-xl px-3 py-2.5 text-sm border border-slate-700/70 focus:outline-none focus:border-brand-500"
            >
              <option value="CSE">Computer Science & Eng (CSE)</option>
              <option value="ECE">Electronics & Comm (ECE)</option>
              <option value="EE">Electrical Engineering (EE)</option>
              <option value="ME">Mechanical Engineering (ME)</option>
              <option value="AIML">AI & Machine Learning (AI/ML)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Academic Semester
            </label>
            <select
              value={semester}
              onChange={(e) => setSemester(Number(e.target.value))}
              className="w-full bg-surface-card text-slate-100 rounded-xl px-3 py-2.5 text-sm border border-slate-700/70 focus:outline-none focus:border-brand-500"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map(s => (
                <option key={s} value={s}>Semester {s}</option>
              ))}
            </select>
          </div>
        </div>

        {/* File Dropzone */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
            Attach Document (PDF, PPT, ZIP) *
          </label>
          <div className="relative border-2 border-dashed border-slate-700 hover:border-brand-500 rounded-2xl p-6 text-center cursor-pointer transition-colors bg-surface-card/50">
            <input
              type="file"
              accept=".pdf,.ppt,.pptx,.doc,.docx,.zip"
              onChange={handleFileChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            <UploadCloud className="w-8 h-8 text-brand-400 mx-auto mb-2" />
            {fileName ? (
              <div className="flex items-center justify-center gap-2 text-xs font-bold text-emerald-400">
                <FileText className="w-4 h-4" />
                <span>{fileName}</span>
              </div>
            ) : (
              <div>
                <p className="text-xs font-semibold text-slate-200">Click or drag PDF file here</p>
                <p className="text-[11px] text-slate-500 mt-1">Supports PDF, PPTX up to 25 MB</p>
              </div>
            )}
          </div>
        </div>

        {/* Modal Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
          <Button variant="ghost" type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="glow" type="submit" isLoading={isSubmitting}>
            Publish Resource (+50 pts)
          </Button>
        </div>
      </form>
    </Modal>
  );
};
