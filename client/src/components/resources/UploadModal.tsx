import React, { useState, useEffect } from 'react';
import { UploadCloud, CheckCircle2, Award, FileText, AlertCircle, Sparkles, Tag } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { useAuth } from '../../context/AuthContext';
import { MASTER_BRANCHES, MASTER_SUBJECTS, Branch, Subject } from '../../types/academic';
import { uploadNoteFile } from '../../lib/supabaseClient';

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
  const [branchId, setBranchId] = useState<string>(user?.branch_id || MASTER_BRANCHES[0].id);
  const [year, setYear] = useState<number>(user?.current_year || 2);
  const [subjectId, setSubjectId] = useState<string>('');
  const [tagsInput, setTagsInput] = useState('handwritten, exam-prep, unit-wise');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Update branch and year defaults when user profile changes
  useEffect(() => {
    if (user?.branch_id) setBranchId(user.branch_id);
    if (user?.current_year) setYear(user.current_year);
  }, [user]);

  // Filter subjects matching current branch and year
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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 50 * 1024 * 1024) {
        setError('File size exceeds 50 MB limit.');
        return;
      }
      setSelectedFile(file);
      setFileName(file.name);
      setError('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Please provide a title for your academic resource.');
      return;
    }
    if (!selectedFile && !fileName) {
      setError('Please attach a PDF document to upload.');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      let fileUrl = 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf';

      if (selectedFile) {
        const uploadRes = await uploadNoteFile(selectedFile, user?.id || 'usr-anon');
        fileUrl = uploadRes.publicUrl;
      }

      const branchObj = MASTER_BRANCHES.find((b) => b.id === branchId) || MASTER_BRANCHES[0];
      const subjectObj = availableSubjects.find((s) => s.id === subjectId);
      const tagsArray = tagsInput
        .split(',')
        .map((t) => t.trim().toLowerCase())
        .filter((t) => t.length > 0);

      const newResource = {
        id: `note-${Date.now()}`,
        uploader_id: user?.id || 'usr-student-1',
        author_name: user?.full_name || 'Verified Senior',
        college_id: user?.college_id || 'c1000000-0000-0000-0000-000000000001',
        college_name: user?.college_name || 'Indian Institute of Technology Bombay',
        college_short: user?.college_short || 'IIT Bombay',
        branch_id: branchId,
        branch_code: branchObj.code,
        branch: branchObj.name,
        year: Number(year),
        semester: Number(year) * 2 - 1,
        subject_id: subjectId || undefined,
        subject_name: subjectObj?.name || 'Core Engineering Subject',
        title,
        description,
        resource_type: resourceType,
        file_url: fileUrl,
        file_type: 'pdf',
        tags: tagsArray,
        file_size: selectedFile ? `${(selectedFile.size / 1024 / 1024).toFixed(1)} MB` : '4.2 MB',
        pages_count: 24,
        downloads_count: 0,
        likes_count: 0,
        avg_rating: 5.0,
        status: 'approved',
        created_at: new Date().toISOString()
      };

      addPoints(50, 'Academic Notes Upload Approved');
      onSuccess(newResource);
      onClose();

      // Reset form
      setTitle('');
      setDescription('');
      setSelectedFile(null);
      setFileName('');
    } catch (err: any) {
      setError(err.message || 'Failed to upload PDF note. Please check your network.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Upload Verified Academic Notes"
      subtitle="Share handwritten notes, solved PYQs, or formula sheets. All Indian college students in your branch can learn from your work."
      maxWidth="xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Reward Alert */}
        <div className="p-3.5 rounded-2xl bg-amber-500/10 border-2 border-amber-500/30 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-black text-amber-300">
            <Award className="w-4 h-4 text-amber-400" />
            <span>Earn +50 Contribution Points upon publishing!</span>
          </div>
          <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-amber-500/20 text-amber-200 font-bold">
            Multi-College Verified
          </span>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs font-bold text-rose-300 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <Input
          label="Resource Title *"
          placeholder="e.g. Complete Data Structures & Algorithms Handwritten Notes (Unit 1 to 5)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[var(--text-sub)] mb-1.5">
            Description / Overview
          </label>
          <textarea
            rows={2}
            className="w-full bg-[var(--bg-card)] text-[var(--text-main)] placeholder-slate-500 rounded-xl p-3 text-xs border-2 border-[var(--border-main)] focus:outline-none focus:border-brand-500 transition-all font-medium"
            placeholder="Key topics covered, professor references, textbook problem solutions..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        {/* Branch & Year Selection */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[var(--text-sub)] mb-1.5">
              Engineering Branch *
            </label>
            <select
              value={branchId}
              onChange={(e) => setBranchId(e.target.value)}
              className="w-full bg-[var(--bg-card)] text-[var(--text-main)] font-semibold rounded-xl px-3 py-2.5 text-xs border-2 border-[var(--border-main)] focus:outline-none focus:border-brand-500"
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
              Academic Year *
            </label>
            <select
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              className="w-full bg-[var(--bg-card)] text-[var(--text-main)] font-semibold rounded-xl px-3 py-2.5 text-xs border-2 border-[var(--border-main)] focus:outline-none focus:border-brand-500"
            >
              <option value={1}>1st Year (Freshman)</option>
              <option value={2}>2nd Year (Sophomore)</option>
              <option value={3}>3rd Year (Junior)</option>
              <option value={4}>4th Year (Senior)</option>
            </select>
          </div>
        </div>

        {/* Subject & Resource Type Selection */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[var(--text-sub)] mb-1.5">
              Tied Subject *
            </label>
            <select
              value={subjectId}
              onChange={(e) => setSubjectId(e.target.value)}
              className="w-full bg-[var(--bg-card)] text-[var(--text-main)] font-semibold rounded-xl px-3 py-2.5 text-xs border-2 border-[var(--border-main)] focus:outline-none focus:border-brand-500"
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

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[var(--text-sub)] mb-1.5">
              Resource Category
            </label>
            <select
              value={resourceType}
              onChange={(e) => setResourceType(e.target.value)}
              className="w-full bg-[var(--bg-card)] text-[var(--text-main)] font-semibold rounded-xl px-3 py-2.5 text-xs border-2 border-[var(--border-main)] focus:outline-none focus:border-brand-500"
            >
              <option value="notes">Handwritten Notes</option>
              <option value="pyq">Solved University PYQ Paper</option>
              <option value="cheat_sheet">Formula & Diagram Cheat Sheet</option>
              <option value="lab_manual">Lab Manual / Practical Solution</option>
              <option value="ppt">Lecture PPT / Slides</option>
            </select>
          </div>
        </div>

        {/* Tags */}
        <Input
          label="Search Tags (comma separated)"
          placeholder="trees, graphs, dynamic-programming, endsem"
          value={tagsInput}
          onChange={(e) => setTagsInput(e.target.value)}
          leftIcon={<Tag className="w-4 h-4" />}
        />

        {/* PDF File Dropzone */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[var(--text-sub)] mb-1.5">
            Attach PDF Document (Max 50 MB) *
          </label>
          <div className="relative border-2 border-dashed border-[var(--border-main)] hover:border-brand-500 rounded-2xl p-6 text-center cursor-pointer transition-colors bg-[var(--bg-card)] shadow-neo-sm">
            <input
              type="file"
              accept="application/pdf,.pdf"
              onChange={handleFileChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            <UploadCloud className="w-8 h-8 text-brand-400 mx-auto mb-2" />
            {fileName ? (
              <div className="flex items-center justify-center gap-2 text-xs font-black text-emerald-500">
                <FileText className="w-4 h-4" />
                <span>{fileName}</span>
              </div>
            ) : (
              <div>
                <p className="text-xs font-bold text-[var(--text-main)]">Click or drag your PDF notes here</p>
                <p className="text-[10px] text-[var(--text-sub)] mt-1">Direct upload to Supabase Notes Storage</p>
              </div>
            )}
          </div>
        </div>

        {/* Modal Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t-2 border-[var(--border-main)]">
          <Button variant="ghost" type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="yellow" type="submit" isLoading={isSubmitting}>
            Publish Notes (+50 XP)
          </Button>
        </div>
      </form>
    </Modal>
  );
};
