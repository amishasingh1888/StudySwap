import React, { useState } from 'react';
import { BookOpen, GraduationCap, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { useAuth } from '../../context/AuthContext';
import { MASTER_BRANCHES } from '../../types/academic';

interface BranchYearPickerModalProps {
  isOpen: boolean;
  onClose?: () => void;
  canDismiss?: boolean;
}

export const BranchYearPickerModal: React.FC<BranchYearPickerModalProps> = ({
  isOpen,
  onClose,
  canDismiss = false,
}) => {
  const { user, updateProfileBranchYear } = useAuth();
  const [selectedBranchId, setSelectedBranchId] = useState<string>(
    user?.branch_id || MASTER_BRANCHES[0].id
  );
  const [selectedYear, setSelectedYear] = useState<number>(user?.current_year || 2);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    const chosenBranch = MASTER_BRANCHES.find((b) => b.id === selectedBranchId) || MASTER_BRANCHES[0];
    
    setTimeout(() => {
      updateProfileBranchYear(chosenBranch.id, chosenBranch.code, chosenBranch.name, selectedYear);
      setIsSaving(false);
      if (onClose) onClose();
    }, 400);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={canDismiss && onClose ? onClose : () => {}}
      title="Personalize Your Academic Feed"
      subtitle="Select your Engineering branch and study year. We will customize your notes, question bank, and peer connections."
      maxWidth="lg"
    >
      <div className="space-y-6">
        {/* Branch Selection */}
        <div>
          <label className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[var(--text-muted)] mb-3">
            <BookOpen className="w-4 h-4 text-brand-500" />
            <span>Select Your Major / Branch</span>
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-56 overflow-y-auto pr-1">
            {MASTER_BRANCHES.map((branch) => {
              const isSelected = selectedBranchId === branch.id;
              return (
                <button
                  key={branch.id}
                  type="button"
                  onClick={() => setSelectedBranchId(branch.id)}
                  className={`flex items-start justify-between p-3 rounded-xl border-2 text-left transition-all ${
                    isSelected
                      ? 'border-[var(--border-main)] bg-[var(--brand-yellow)] text-black shadow-neo-sm font-bold'
                      : 'border-[var(--border-main)] bg-[var(--bg-card)] hover:bg-[var(--bg-hover)] text-[var(--text-main)]'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs px-2 py-0.5 rounded-md font-mono font-bold ${
                        isSelected ? 'bg-black text-white' : 'bg-brand-500/20 text-brand-400'
                      }`}>
                        {branch.code}
                      </span>
                    </div>
                    <p className="text-xs mt-1.5 font-semibold leading-tight line-clamp-2">
                      {branch.name}
                    </p>
                  </div>
                  {isSelected && <CheckCircle2 className="w-4 h-4 text-black shrink-0 mt-0.5" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Year Selection */}
        <div>
          <label className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[var(--text-muted)] mb-3">
            <GraduationCap className="w-4 h-4 text-brand-500" />
            <span>Select Your Current Academic Year</span>
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {[1, 2, 3, 4].map((year) => {
              const isSelected = selectedYear === year;
              const yearLabels: Record<number, string> = {
                1: '1st Year (Freshman)',
                2: '2nd Year (Sophomore)',
                3: '3rd Year (Junior)',
                4: '4th Year (Senior)',
              };

              return (
                <button
                  key={year}
                  type="button"
                  onClick={() => setSelectedYear(year)}
                  className={`p-3.5 rounded-xl border-2 text-center transition-all ${
                    isSelected
                      ? 'border-[var(--border-main)] bg-[var(--brand-yellow)] text-black shadow-neo-sm font-bold'
                      : 'border-[var(--border-main)] bg-[var(--bg-card)] hover:bg-[var(--bg-hover)] text-[var(--text-main)]'
                  }`}
                >
                  <p className="text-lg font-black">{year}</p>
                  <p className="text-[11px] font-medium mt-0.5 opacity-90">{yearLabels[year]}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Perks Box */}
        <div className="p-3.5 rounded-xl bg-brand-500/10 border-2 border-brand-500/30 flex items-center gap-3">
          <Sparkles className="w-5 h-5 text-brand-400 shrink-0" />
          <p className="text-xs text-[var(--text-main)] leading-relaxed">
            <strong>Cross-College Notes:</strong> You'll automatically see verified notes and exam cheat sheets curated for Year {selectedYear} across all engineering colleges.
          </p>
        </div>

        {/* Submit Button */}
        <div className="flex items-center justify-end gap-3 pt-2">
          {canDismiss && onClose && (
            <Button variant="ghost" type="button" onClick={onClose}>
              Cancel
            </Button>
          )}
          <Button
            variant="yellow"
            className="w-full sm:w-auto"
            onClick={handleSave}
            isLoading={isSaving}
            rightIcon={<ArrowRight className="w-4 h-4" />}
          >
            Save & Enter Feed
          </Button>
        </div>
      </div>
    </Modal>
  );
};
