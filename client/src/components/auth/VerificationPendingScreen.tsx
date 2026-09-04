import React, { useState } from 'react';
import { 
  Clock, 
  ShieldAlert, 
  ShieldCheck, 
  AlertCircle, 
  Building2, 
  FileText, 
  UploadCloud, 
  Eye, 
  CheckCircle2, 
  Lock, 
  Unlock, 
  RefreshCw, 
  UserCheck, 
  ArrowRight,
  ExternalLink,
  Info
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Modal } from '../ui/Modal';

export const VerificationPendingScreen: React.FC = () => {
  const { user, updateProfile, switchDemoRole } = useAuth();
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isReuploading, setIsReuploading] = useState(false);
  const [newIdFile, setNewIdFile] = useState<{ name: string; base64: string } | null>(null);

  if (!user) return null;

  const isRejected = user.verification_status === 'rejected';
  const isPending = user.verification_status === 'pending' || !user.verification_status;

  const handleReuploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newIdFile) return;

    setIsReuploading(true);
    setTimeout(() => {
      updateProfile({
        verification_status: 'pending',
        rejection_reason: undefined,
        id_card_preview_url: newIdFile.base64,
        id_card_url: `id-cards/${user.id}/reuploaded_id.png`
      });
      setIsReuploading(false);
      setNewIdFile(null);
      alert('Updated ID Card submitted for review!');
    }, 1000);
  };

  return (
    <div className="max-w-3xl mx-auto py-6 space-y-6 animate-fade-in">
      
      {/* Main Status Hero Card */}
      <div className={`editorial-card rounded-3xl p-6 sm:p-8 border-3 border-[var(--border-main)] shadow-neo-lg ${
        isRejected ? 'bg-rose-50 dark:bg-rose-950/30' : 'bg-amber-50 dark:bg-amber-950/20'
      }`}>
        
        {/* Status Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b-2 border-[var(--border-main)]/20">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-2xl border-2 border-[var(--border-main)] flex items-center justify-center shadow-neo-sm ${
              isRejected ? 'bg-rose-400 text-black' : 'bg-hero-yellow text-black animate-pulse'
            }`}>
              {isRejected ? (
                <ShieldAlert className="w-6 h-6 text-black" />
              ) : (
                <Clock className="w-6 h-6 text-black" />
              )}
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-main)] font-sans uppercase tracking-tight">
                {isRejected ? 'Verification Rejected' : 'Verification Under Review'}
              </h2>
              <p className="text-xs font-bold text-[var(--text-sub)]">
                {isRejected 
                  ? 'Your institutional ID card did not meet the validation criteria.' 
                  : 'Our campus moderation team is reviewing your college ID card.'}
              </p>
            </div>
          </div>

          <div>
            {isRejected ? (
              <Badge variant="pink" icon={<AlertCircle className="w-3.5 h-3.5" />}>
                ACTION REQUIRED
              </Badge>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-yellow-300 border-2 border-black rounded-lg text-xs font-black text-black shadow-neo-sm">
                <span className="w-2 h-2 rounded-full bg-amber-600 animate-ping"></span>
                <span>STATUS: PENDING REVIEW</span>
              </span>
            )}
          </div>
        </div>

        {/* Rejection Reason Alert (if rejected) */}
        {isRejected && (
          <div className="mt-6 p-4 rounded-2xl bg-[var(--bg-card)] border-2 border-[var(--border-main)] shadow-neo-sm space-y-2">
            <div className="flex items-center gap-2 text-xs font-black text-rose-500 uppercase tracking-wider">
              <AlertCircle className="w-4 h-4" />
              <span>Admin Rejection Reason</span>
            </div>
            <p className="text-xs font-bold text-rose-950 dark:text-rose-200 bg-rose-100 dark:bg-rose-900/40 p-3 rounded-xl border border-rose-300 dark:border-rose-800">
              "{user.rejection_reason || 'ID card scan was blurry or student enrollment could not be confirmed.'}"
            </p>
            <p className="text-[11px] font-semibold text-[var(--text-sub)]">
              Please take a clear, well-lit photo of your official college identity card showing your name, photo, and roll number.
            </p>
          </div>
        )}

        {/* Student Application Summary Details */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 bg-[var(--bg-card)] rounded-2xl border-2 border-[var(--border-main)] shadow-neo-sm space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-[var(--text-main)] flex items-center gap-2">
              <Building2 className="w-4 h-4 text-[var(--text-main)]" />
              <span>Institutional Details</span>
            </h4>
            <div className="space-y-1.5 text-xs">
              <div>
                <span className="font-semibold text-[var(--text-muted)]">Student Name: </span>
                <span className="font-extrabold text-[var(--text-main)]">{user.full_name}</span>
              </div>
              <div>
                <span className="font-semibold text-[var(--text-muted)]">College Email: </span>
                <span className="font-extrabold text-[var(--text-main)]">{user.email}</span>
              </div>
              <div>
                <span className="font-semibold text-[var(--text-muted)]">Selected College: </span>
                <span className="font-extrabold text-[var(--text-main)]">{user.college_name || 'Pending College Assignment'}</span>
              </div>
            </div>
          </div>

          <div className="p-4 bg-[var(--bg-card)] rounded-2xl border-2 border-[var(--border-main)] shadow-neo-sm space-y-3 flex flex-col justify-between">
            <div>
              <h4 className="text-xs font-black uppercase tracking-wider text-[var(--text-main)] flex items-center gap-2">
                <FileText className="w-4 h-4 text-[var(--text-main)]" />
                <span>Submitted ID Card</span>
              </h4>
              <p className="text-[11px] font-semibold text-[var(--text-muted)] mt-1">
                Private Supabase Storage path: <code className="bg-[var(--bg-card-secondary)] text-[var(--text-main)] px-1 py-0.5 rounded border border-[var(--border-main)]/30 font-mono text-[10px]">{user.id_card_url || 'id-cards/pending.png'}</code>
              </p>
            </div>

            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setIsPreviewOpen(true)}
              leftIcon={<Eye className="w-3.5 h-3.5" />}
            >
              Preview ID Card Image
            </Button>
          </div>
        </div>

        {/* Re-upload Form (for rejected users) */}
        {isRejected && (
          <form onSubmit={handleReuploadSubmit} className="mt-6 p-5 bg-[var(--bg-card)] rounded-2xl border-2 border-[var(--border-main)] shadow-neo-sm space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-[var(--text-main)]">
              Resubmit ID Card for Review
            </h4>

            <div className="relative border-2 border-dashed border-[var(--border-main)] hover:border-amber-400 rounded-2xl p-4 text-center cursor-pointer bg-[var(--bg-card-secondary)] transition-colors">
              <input
                type="file"
                accept="image/*,.pdf"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onload = () => {
                      setNewIdFile({ name: file.name, base64: reader.result as string });
                    };
                    reader.readAsDataURL(file);
                  }
                }}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              <UploadCloud className="w-6 h-6 text-[var(--text-main)] mx-auto mb-1" />
              {newIdFile ? (
                <p className="text-xs font-extrabold text-emerald-500">✓ Selected: {newIdFile.name}</p>
              ) : (
                <p className="text-xs font-bold text-[var(--text-main)]">Click to select new ID Card photo</p>
              )}
            </div>

            {newIdFile && (
              <Button type="submit" variant="yellow" size="sm" isLoading={isReuploading} className="w-full">
                Submit New ID Card for Re-evaluation
              </Button>
            )}
          </form>
        )}

        {/* Feature Access Matrix */}
        <div className="mt-6 p-5 bg-[var(--bg-card)] rounded-2xl border-2 border-[var(--border-main)] shadow-neo-sm space-y-3">
          <h4 className="text-xs font-black uppercase tracking-wider text-[var(--text-main)] flex items-center gap-1.5">
            <Info className="w-4 h-4 text-[var(--text-main)]" />
            <span>Platform Access During Review</span>
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[var(--bg-card-secondary)] border border-[var(--border-main)]/20 font-bold text-[var(--text-main)]">
              <Lock className="w-4 h-4 text-amber-500 shrink-0" />
              <span>Notes Upload & Download (Locked)</span>
            </div>
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[var(--bg-card-secondary)] border border-[var(--border-main)]/20 font-bold text-[var(--text-main)]">
              <Lock className="w-4 h-4 text-amber-500 shrink-0" />
              <span>Direct Senior Messaging (Locked)</span>
            </div>
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[var(--bg-card-secondary)] border border-[var(--border-main)]/20 font-bold text-[var(--text-main)]">
              <Unlock className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Browse College Directory (Available)</span>
            </div>
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[var(--bg-card-secondary)] border border-[var(--border-main)]/20 font-bold text-[var(--text-main)]">
              <Unlock className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Read Placement Q&A Base (Available)</span>
            </div>
          </div>
        </div>

        {/* Estimated Turnaround Time Note */}
        <div className="mt-6 flex items-center justify-between text-xs font-bold text-[var(--text-sub)] pt-4 border-t-2 border-[var(--border-main)]/20">
          <span>⏱️ Estimated Review Time: 2 - 6 Hours</span>
          <span className="text-[11px] text-[var(--text-muted)]">Verification ID: #{user.id.slice(0, 12)}</span>
        </div>

      </div>

      {/* Demo State Switcher for Pair Programming & Testing */}
      <div className="editorial-card rounded-2xl p-4 border-2 border-[var(--border-main)] bg-[var(--bg-card)] flex flex-wrap items-center justify-between gap-3 shadow-neo-sm">
        <div className="flex items-center gap-2">
          <RefreshCw className="w-4 h-4 text-[var(--text-main)]" />
          <span className="text-xs font-black uppercase text-[var(--text-main)]">Quick Test Role Switcher:</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => switchDemoRole('student', 'pending')}
            className={`px-2.5 py-1 text-xs font-black rounded-lg border border-[var(--border-main)] transition-all ${
              user.verification_status === 'pending' ? 'bg-hero-yellow text-black shadow-neo-sm' : 'bg-[var(--bg-card-secondary)] text-[var(--text-main)] hover:bg-[var(--bg-card)]'
            }`}
          >
            Pending Student
          </button>
          <button
            onClick={() => switchDemoRole('student', 'approved')}
            className={`px-2.5 py-1 text-xs font-black rounded-lg border border-[var(--border-main)] transition-all ${
              user.verification_status === 'approved' && user.role === 'student' ? 'bg-emerald-400 text-black shadow-neo-sm' : 'bg-[var(--bg-card-secondary)] text-[var(--text-main)] hover:bg-[var(--bg-card)]'
            }`}
          >
            Approved Student
          </button>
          <button
            onClick={() => switchDemoRole('student', 'rejected')}
            className={`px-2.5 py-1 text-xs font-black rounded-lg border border-[var(--border-main)] transition-all ${
              user.verification_status === 'rejected' ? 'bg-hero-pink text-black shadow-neo-sm' : 'bg-[var(--bg-card-secondary)] text-[var(--text-main)] hover:bg-[var(--bg-card)]'
            }`}
          >
            Rejected Student
          </button>
          <button
            onClick={() => switchDemoRole('admin', 'approved')}
            className="px-2.5 py-1 text-xs font-black rounded-lg border border-[var(--border-main)] bg-purple-300 dark:bg-purple-800 text-black dark:text-white shadow-neo-sm"
          >
            ⚡ Switch to Admin Dashboard
          </button>
        </div>
      </div>

      {/* ID Card Image Preview Modal */}
      <Modal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        title="Student Identity Card"
        subtitle={`Submitted by ${user.full_name} (${user.college_name || 'Enrolled College'})`}
        maxWidth="lg"
      >
        <div className="space-y-4">
          <div className="rounded-2xl border-2 border-black overflow-hidden bg-neutral-900 shadow-neo flex items-center justify-center p-2 min-h-[300px]">
            <img
              src={user.id_card_preview_url || 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80'}
              alt="College ID Preview"
              className="max-h-[420px] w-auto object-contain rounded-lg"
            />
          </div>
          <div className="flex items-center justify-between text-xs font-bold text-neutral-600">
            <span>Security: Protected in private Supabase Storage</span>
            <Button variant="outline" size="sm" onClick={() => setIsPreviewOpen(false)}>
              Close Preview
            </Button>
          </div>
        </div>
      </Modal>

    </div>
  );
};
