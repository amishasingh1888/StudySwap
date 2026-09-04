import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, 
  ShieldCheck, 
  UserCheck, 
  UserX, 
  Eye, 
  Building2, 
  Search, 
  Filter, 
  Clock, 
  AlertCircle, 
  CheckCircle2, 
  X, 
  ExternalLink,
  RefreshCw,
  Mail,
  Calendar,
  Sparkles
} from 'lucide-react';
import { useAuth, UserRole, VerificationStatus } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { Input } from '../components/ui/Input';

interface AdminVerificationItem {
  id: string;
  full_name: string;
  email: string;
  role: UserRole;
  college_id?: string;
  college_name: string;
  college_short: string;
  id_card_url: string;
  id_card_preview_url: string;
  verification_status: VerificationStatus;
  rejection_reason?: string;
  created_at: string;
}

const initialVerifications: AdminVerificationItem[] = [
  {
    id: 'usr-pending-101',
    full_name: 'Pooja Reddy',
    email: 'pooja.reddy@nitt.edu',
    role: 'student',
    college_id: 'c1000000-0000-0000-0000-000000000003',
    college_name: 'National Institute of Technology Tiruchirappalli',
    college_short: 'NIT Trichy',
    id_card_url: 'id-cards/usr-pending-101/id_card_pooja.png',
    id_card_preview_url: 'https://images.unsplash.com/photo-1578852612716-854e527abf50?auto=format&fit=crop&w=800&q=80',
    verification_status: 'pending',
    created_at: new Date(Date.now() - 3600000 * 2).toISOString()
  },
  {
    id: 'usr-pending-102',
    full_name: 'Vikramaditya Rao',
    email: 'vikram.rao@iitd.ac.in',
    role: 'student',
    college_id: 'c1000000-0000-0000-0000-000000000002',
    college_name: 'Indian Institute of Technology Delhi',
    college_short: 'IIT Delhi',
    id_card_url: 'id-cards/usr-pending-102/id_card_vikram.png',
    id_card_preview_url: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80',
    verification_status: 'pending',
    created_at: new Date(Date.now() - 3600000 * 8).toISOString()
  },
  {
    id: 'usr-pending-104',
    full_name: 'Kabir Sengupta',
    email: 'kabir.sengupta@pilani.bits-pilani.ac.in',
    role: 'student',
    college_id: 'c1000000-0000-0000-0000-000000000004',
    college_name: 'Birla Institute of Technology and Science Pilani',
    college_short: 'BITS Pilani',
    id_card_url: 'id-cards/usr-pending-104/id_card_kabir.png',
    id_card_preview_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    verification_status: 'pending',
    created_at: new Date(Date.now() - 3600000 * 18).toISOString()
  },
  {
    id: 'usr-rejected-103',
    full_name: 'Sneha Patel',
    email: 'sneha.patel@dtu.ac.in',
    role: 'student',
    college_id: 'c1000000-0000-0000-0000-000000000005',
    college_name: 'Delhi Technological University',
    college_short: 'DTU',
    id_card_url: 'id-cards/usr-rejected-103/id_card_sneha.png',
    id_card_preview_url: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80',
    verification_status: 'rejected',
    rejection_reason: 'ID card photo is blurred and academic session year could not be verified.',
    created_at: new Date(Date.now() - 3600000 * 48).toISOString()
  },
  {
    id: 'usr-approved-105',
    full_name: 'Aarav Sharma',
    email: 'student@iitb.ac.in',
    role: 'student',
    college_id: 'c1000000-0000-0000-0000-000000000001',
    college_name: 'Indian Institute of Technology Bombay',
    college_short: 'IIT Bombay',
    id_card_url: 'id-cards/usr-demo-student-1/id_card.png',
    id_card_preview_url: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80',
    verification_status: 'approved',
    created_at: new Date(Date.now() - 3600000 * 96).toISOString()
  }
];

export const AdminDashboard: React.FC = () => {
  const { user, switchDemoRole } = useAuth();
  const [verifications, setVerifications] = useState<AdminVerificationItem[]>(initialVerifications);
  const [activeFilter, setActiveFilter] = useState<'pending' | 'approved' | 'rejected' | 'all'>('pending');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<AdminVerificationItem | null>(null);
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
  const [rejectionTarget, setRejectionTarget] = useState<AdminVerificationItem | null>(null);
  const [customReason, setCustomReason] = useState('');
  const [selectedQuickReason, setSelectedQuickReason] = useState('Blurry or unreadable ID card photo');
  const [successToast, setSuccessToast] = useState<string | null>(null);

  const quickReasons = [
    'Blurry or unreadable ID card photo',
    'Expired academic session / ID validity date',
    'Name does not match registration email/profile',
    'Institution domain mismatch or invalid college ID',
    'Other (Custom description)'
  ];

  const triggerToast = (msg: string) => {
    setSuccessToast(msg);
    setTimeout(() => setSuccessToast(null), 3500);
  };

  const handleApprove = (item: AdminVerificationItem) => {
    setVerifications(prev =>
      prev.map(v => (v.id === item.id ? { ...v, verification_status: 'approved', rejection_reason: undefined } : v))
    );
    if (selectedItem?.id === item.id) {
      setSelectedItem(prev => prev ? { ...prev, verification_status: 'approved', rejection_reason: undefined } : null);
    }
    triggerToast(`✓ Approved ${item.full_name} (${item.college_short}) successfully!`);
  };

  const handleOpenReject = (item: AdminVerificationItem) => {
    setRejectionTarget(item);
    setIsRejectModalOpen(true);
  };

  const handleConfirmReject = () => {
    if (!rejectionTarget) return;

    const reason = selectedQuickReason === 'Other (Custom description)'
      ? (customReason.trim() || 'Verification criteria not met')
      : selectedQuickReason;

    setVerifications(prev =>
      prev.map(v => (v.id === rejectionTarget.id ? { ...v, verification_status: 'rejected', rejection_reason: reason } : v))
    );

    if (selectedItem?.id === rejectionTarget.id) {
      setSelectedItem(prev => prev ? { ...prev, verification_status: 'rejected', rejection_reason: reason } : null);
    }

    setIsRejectModalOpen(false);
    setRejectionTarget(null);
    setCustomReason('');
    triggerToast(`Rejected ${rejectionTarget.full_name}'s verification request.`);
  };

  const pendingCount = verifications.filter(v => v.verification_status === 'pending').length;
  const approvedCount = verifications.filter(v => v.verification_status === 'approved').length;
  const rejectedCount = verifications.filter(v => v.verification_status === 'rejected').length;

  const filteredItems = verifications.filter(v => {
    if (activeFilter !== 'all' && v.verification_status !== activeFilter) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        v.full_name.toLowerCase().includes(q) ||
        v.email.toLowerCase().includes(q) ||
        v.college_name.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Toast Notification */}
      {successToast && (
        <div className="fixed bottom-6 right-6 z-50 p-4 rounded-2xl bg-black text-white border-2 border-hero-yellow shadow-neo flex items-center gap-3 animate-slide-up">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-xs font-black">{successToast}</span>
        </div>
      )}

      {/* Header & Metrics */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded bg-purple-300 dark:bg-purple-900/60 dark:text-purple-200 text-black text-[10px] font-black uppercase border border-[var(--border-main)] shadow-neo-sm">
              Admin Portal
            </span>
            <span className="text-xs font-bold text-[var(--text-muted)]">· Supabase Storage RLS Protected</span>
          </div>
          <h1 className="text-3xl font-extrabold text-[var(--text-main)] font-sans uppercase tracking-tight">
            Student ID Verifications
          </h1>
          <p className="text-xs font-semibold text-[var(--text-sub)]">
            Review uploaded institutional ID cards, validate college enrollment, and manage platform permissions.
          </p>
        </div>

        {/* Top Summary Cards */}
        <div className="flex items-center gap-2">
          <div className="p-3 rounded-2xl bg-hero-yellow border-2 border-[var(--border-main)] shadow-neo-sm text-center min-w-[90px]">
            <p className="text-xl font-black text-black">{pendingCount}</p>
            <p className="text-[10px] font-black uppercase text-black">Pending</p>
          </div>
          <div className="p-3 rounded-2xl bg-emerald-400 dark:bg-emerald-600 border-2 border-[var(--border-main)] shadow-neo-sm text-center min-w-[90px]">
            <p className="text-xl font-black text-black dark:text-white">{approvedCount}</p>
            <p className="text-[10px] font-black uppercase text-black dark:text-white">Approved</p>
          </div>
          <div className="p-3 rounded-2xl bg-rose-300 dark:bg-rose-700 border-2 border-[var(--border-main)] shadow-neo-sm text-center min-w-[90px]">
            <p className="text-xl font-black text-black dark:text-white">{rejectedCount}</p>
            <p className="text-[10px] font-black uppercase text-black dark:text-white">Rejected</p>
          </div>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="editorial-card rounded-2xl p-4 border-2 border-[var(--border-main)] space-y-3">
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="w-full sm:max-w-md">
            <Input
              placeholder="Search by student name, college email, or college name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              leftIcon={<Search className="w-4 h-4 text-[var(--text-main)]" />}
            />
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => setActiveFilter('pending')}
              className={`px-3 py-1.5 rounded-xl text-xs font-black border-2 transition-all ${
                activeFilter === 'pending'
                  ? 'bg-hero-yellow text-black border-[var(--border-main)] shadow-neo-sm'
                  : 'bg-[var(--bg-card)] text-[var(--text-main)] border-[var(--border-main)]/40 hover:border-[var(--border-main)]'
              }`}
            >
              Pending ({pendingCount})
            </button>
            <button
              onClick={() => setActiveFilter('approved')}
              className={`px-3 py-1.5 rounded-xl text-xs font-black border-2 transition-all ${
                activeFilter === 'approved'
                  ? 'bg-emerald-400 text-black border-[var(--border-main)] shadow-neo-sm'
                  : 'bg-[var(--bg-card)] text-[var(--text-main)] border-[var(--border-main)]/40 hover:border-[var(--border-main)]'
              }`}
            >
              Approved ({approvedCount})
            </button>
            <button
              onClick={() => setActiveFilter('rejected')}
              className={`px-3 py-1.5 rounded-xl text-xs font-black border-2 transition-all ${
                activeFilter === 'rejected'
                  ? 'bg-rose-400 text-black border-[var(--border-main)] shadow-neo-sm'
                  : 'bg-[var(--bg-card)] text-[var(--text-main)] border-[var(--border-main)]/40 hover:border-[var(--border-main)]'
              }`}
            >
              Rejected ({rejectedCount})
            </button>
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-black border-2 transition-all ${
                activeFilter === 'all'
                  ? 'bg-[var(--border-main)] text-[var(--bg-card)] border-[var(--border-main)] shadow-neo-sm'
                  : 'bg-[var(--bg-card)] text-[var(--text-main)] border-[var(--border-main)]/40 hover:border-[var(--border-main)]'
              }`}
            >
              All ({verifications.length})
            </button>
          </div>
        </div>
      </div>

      {/* Verification Cards Grid */}
      {filteredItems.length === 0 ? (
        <div className="editorial-card rounded-3xl p-12 border-2 border-[var(--border-main)] text-center space-y-3 bg-[var(--bg-card-secondary)]">
          <div className="w-12 h-12 rounded-2xl bg-hero-yellow border-2 border-[var(--border-main)] mx-auto flex items-center justify-center shadow-neo-sm">
            <CheckCircle2 className="w-6 h-6 text-black" />
          </div>
          <h3 className="text-xl font-black text-[var(--text-main)] uppercase">No records found</h3>
          <p className="text-xs font-semibold text-[var(--text-sub)]">
            No verification requests match your current search or filter criteria.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map(item => (
            <div 
              key={item.id}
              className="editorial-card rounded-3xl p-5 border-2 border-[var(--border-main)] flex flex-col justify-between shadow-neo-sm hover:shadow-neo transition-all bg-[var(--bg-card)]"
            >
              <div className="space-y-4">
                {/* Top status & date */}
                <div className="flex items-center justify-between gap-2">
                  {item.verification_status === 'pending' && (
                    <span className="px-2 py-0.5 bg-yellow-300 border border-[var(--border-main)] rounded text-[10px] font-black uppercase text-black">
                      ⏱️ Pending Review
                    </span>
                  )}
                  {item.verification_status === 'approved' && (
                    <span className="px-2 py-0.5 bg-emerald-400 border border-[var(--border-main)] rounded text-[10px] font-black uppercase text-black">
                      ✓ Approved
                    </span>
                  )}
                  {item.verification_status === 'rejected' && (
                    <span className="px-2 py-0.5 bg-rose-400 border border-[var(--border-main)] rounded text-[10px] font-black uppercase text-black">
                      ✕ Rejected
                    </span>
                  )}
                  <span className="text-[10px] font-bold text-[var(--text-muted)]">
                    {new Date(item.created_at).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>

                {/* Student Info */}
                <div>
                  <h4 className="text-base font-extrabold text-[var(--text-main)] font-sans line-clamp-1">{item.full_name}</h4>
                  <p className="text-xs font-bold text-[var(--text-sub)] flex items-center gap-1 mt-0.5 truncate">
                    <Mail className="w-3.5 h-3.5 shrink-0" />
                    <span>{item.email}</span>
                  </p>
                </div>

                {/* College Info */}
                <div className="p-2.5 rounded-xl bg-[var(--bg-card-secondary)] border border-[var(--border-main)]/20 text-xs font-bold text-[var(--text-main)] flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-[var(--text-main)] shrink-0" />
                  <span className="truncate">{item.college_name}</span>
                </div>

                {/* ID Card Image Thumbnail Preview */}
                <div 
                  onClick={() => setSelectedItem(item)}
                  className="relative rounded-2xl border-2 border-[var(--border-main)] overflow-hidden bg-neutral-900 h-36 cursor-pointer group shadow-neo-sm"
                >
                  <img 
                    src={item.id_card_preview_url} 
                    alt={`${item.full_name} ID Card`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white text-xs font-black">
                    <Eye className="w-4 h-4" />
                    <span>Inspect ID Card</span>
                  </div>
                  <div className="absolute bottom-2 right-2 px-2 py-0.5 bg-black/80 text-white rounded text-[9px] font-mono border border-white/30">
                    Signed URL
                  </div>
                </div>

                {/* Rejection Note if any */}
                {item.rejection_reason && (
                  <div className="p-2 rounded-xl bg-rose-100 dark:bg-rose-950/50 border border-rose-400 text-[11px] font-bold text-rose-900 dark:text-rose-200">
                    <span className="font-black">Reason: </span>
                    <span>{item.rejection_reason}</span>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="mt-5 pt-3 border-t-2 border-[var(--border-main)] flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 text-xs"
                  onClick={() => setSelectedItem(item)}
                  leftIcon={<Eye className="w-3.5 h-3.5" />}
                >
                  Inspect
                </Button>

                {item.verification_status !== 'approved' && (
                  <Button
                    variant="yellow"
                    size="sm"
                    className="flex-1 text-xs bg-emerald-400 hover:bg-emerald-500 text-black"
                    onClick={() => handleApprove(item)}
                    leftIcon={<UserCheck className="w-3.5 h-3.5" />}
                  >
                    Approve
                  </Button>
                )}

                {item.verification_status !== 'rejected' && (
                  <Button
                    variant="danger"
                    size="sm"
                    className="text-xs"
                    onClick={() => handleOpenReject(item)}
                    title="Reject ID"
                  >
                    <UserX className="w-3.5 h-3.5" />
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ID Card Inspector Modal */}
      {selectedItem && (
        <Modal
          isOpen={!!selectedItem}
          onClose={() => setSelectedItem(null)}
          title={`ID Card Verification: ${selectedItem.full_name}`}
          subtitle={`${selectedItem.college_name} · ${selectedItem.email}`}
          maxWidth="2xl"
        >
          <div className="space-y-5">
            {/* High-res Image Preview */}
            <div className="rounded-2xl border-3 border-black overflow-hidden bg-neutral-950 p-2 shadow-neo flex items-center justify-center min-h-[320px]">
              <img
                src={selectedItem.id_card_preview_url}
                alt={`${selectedItem.full_name} Full ID Card`}
                className="max-h-[460px] w-auto object-contain rounded-xl"
              />
            </div>

            {/* Verification Metadata Box */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-neutral-100 border border-black">
                <span className="font-semibold text-neutral-500 block">Status:</span>
                <span className="font-black uppercase text-black">{selectedItem.verification_status}</span>
              </div>
              <div className="p-3 rounded-xl bg-neutral-100 border border-black">
                <span className="font-semibold text-neutral-500 block">Storage Object:</span>
                <span className="font-mono text-[10px] text-black truncate block">{selectedItem.id_card_url}</span>
              </div>
              <div className="p-3 rounded-xl bg-neutral-100 border border-black">
                <span className="font-semibold text-neutral-500 block">Signed Access:</span>
                <span className="font-bold text-emerald-700">✓ Valid 1-Hour Token</span>
              </div>
            </div>

            {selectedItem.rejection_reason && (
              <div className="p-3 rounded-xl bg-rose-100 border-2 border-rose-300 text-xs font-bold text-rose-900">
                <span className="font-black">Current Rejection Reason: </span>
                <span>{selectedItem.rejection_reason}</span>
              </div>
            )}

            {/* Modal Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t-2 border-black">
              <Button variant="outline" size="sm" onClick={() => setSelectedItem(null)}>
                Close Window
              </Button>

              <div className="flex items-center gap-2">
                {selectedItem.verification_status !== 'rejected' && (
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => {
                      const item = selectedItem;
                      setSelectedItem(null);
                      handleOpenReject(item);
                    }}
                    leftIcon={<UserX className="w-4 h-4" />}
                  >
                    Reject ID Card
                  </Button>
                )}

                {selectedItem.verification_status !== 'approved' && (
                  <Button
                    variant="yellow"
                    size="sm"
                    className="bg-emerald-400 hover:bg-emerald-500"
                    onClick={() => {
                      handleApprove(selectedItem);
                      setSelectedItem(null);
                    }}
                    leftIcon={<UserCheck className="w-4 h-4" />}
                  >
                    Approve Student ID
                  </Button>
                )}
              </div>
            </div>
          </div>
        </Modal>
      )}

      {/* Reject Reason Selection Modal */}
      {isRejectModalOpen && rejectionTarget && (
        <Modal
          isOpen={isRejectModalOpen}
          onClose={() => setIsRejectModalOpen(false)}
          title={`Reject Verification: ${rejectionTarget.full_name}`}
          subtitle="Provide clear feedback so the student can correct and re-upload their college credentials."
          maxWidth="lg"
        >
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-black uppercase text-black mb-2">
                Select Reason for Rejection *
              </label>
              <div className="space-y-2">
                {quickReasons.map(r => (
                  <label
                    key={r}
                    className={`flex items-center gap-2.5 p-3 rounded-xl border-2 text-xs font-bold cursor-pointer transition-all ${
                      selectedQuickReason === r
                        ? 'bg-rose-50 border-black shadow-neo-sm'
                        : 'bg-white border-neutral-300 hover:border-black'
                    }`}
                  >
                    <input
                      type="radio"
                      name="rejectionReason"
                      value={r}
                      checked={selectedQuickReason === r}
                      onChange={(e) => setSelectedQuickReason(e.target.value)}
                      className="text-black focus:ring-black"
                    />
                    <span>{r}</span>
                  </label>
                ))}
              </div>
            </div>

            {selectedQuickReason === 'Other (Custom description)' && (
              <div className="animate-fade-in">
                <label className="block text-xs font-black uppercase text-black mb-1">
                  Custom Rejection Details *
                </label>
                <textarea
                  rows={3}
                  value={customReason}
                  onChange={(e) => setCustomReason(e.target.value)}
                  placeholder="Explain why the ID was rejected and what specific documentation is needed..."
                  className="w-full bg-white text-black font-semibold rounded-xl p-3 text-xs border-2 border-black focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-4 border-t-2 border-black">
              <Button variant="outline" size="sm" onClick={() => setIsRejectModalOpen(false)}>
                Cancel
              </Button>
              <Button variant="danger" size="sm" onClick={handleConfirmReject} leftIcon={<UserX className="w-4 h-4" />}>
                Confirm & Send Rejection
              </Button>
            </div>
          </div>
        </Modal>
      )}

    </div>
  );
};
