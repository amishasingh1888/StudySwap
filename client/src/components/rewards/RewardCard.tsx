import React from 'react';
import { Gift, Award, CheckCircle2 } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

export interface RewardCardProps {
  id: string;
  title: string;
  description: string;
  points_required: number;
  partner_name: string;
  value_inr: number;
  category: string;
  userPoints: number;
  onRedeem: (id: string) => void;
}

export const RewardCard: React.FC<RewardCardProps> = ({
  id,
  title,
  description,
  points_required,
  partner_name,
  value_inr,
  category,
  userPoints,
  onRedeem
}) => {
  const canAfford = userPoints >= points_required;

  return (
    <div className="editorial-card rounded-2xl p-6 border-2 border-[var(--border-main)] bg-[var(--bg-card)] flex flex-col justify-between group transition-all">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <Badge variant="yellow" icon={<Award className="w-3.5 h-3.5" />}>
            {points_required} XP Points
          </Badge>
          <span className="text-xs font-black text-black bg-emerald-400 px-2.5 py-0.5 rounded border border-black font-sans shadow-neo-sm">
            ₹{value_inr} Value
          </span>
        </div>

        <h4 className="text-lg font-extrabold text-[var(--text-main)] font-sans">{title}</h4>
        <p className="text-xs font-bold text-[var(--text-muted)] mt-1">{partner_name}</p>
        <p className="text-xs font-semibold text-[var(--text-sub)] mt-2 leading-relaxed">{description}</p>
      </div>

      <div className="mt-6 pt-4 border-t-2 border-[var(--border-main)] flex items-center justify-between">
        <div className="text-xs font-bold text-[var(--text-sub)]">
          {canAfford ? (
            <span className="text-emerald-500 font-extrabold flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Ready to Redeem
            </span>
          ) : (
            <span className="text-[var(--text-muted)] font-semibold">
              Need {points_required - userPoints} more XP
            </span>
          )}
        </div>

        <Button
          variant={canAfford ? 'yellow' : 'outline'}
          size="sm"
          disabled={!canAfford}
          onClick={() => onRedeem(id)}
          leftIcon={<Gift className="w-3.5 h-3.5" />}
        >
          Claim Voucher
        </Button>
      </div>
    </div>
  );
};
