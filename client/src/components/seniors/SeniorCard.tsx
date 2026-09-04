import React from 'react';
import { Star, ShieldCheck, MessageSquare, Calendar, Building2, UserCheck } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

export interface SeniorItem {
  user_id: string;
  full_name: string;
  avatar_url: string;
  college_name: string;
  branch: string;
  graduation_year: number;
  expertise: string[];
  availability_status: 'AVAILABLE' | 'LIMITED' | 'NOT_ACCEPTING';
  total_helped: number;
  rating: number;
  bio: string;
}

export interface SeniorCardProps extends SeniorItem {
  onAskQuestion: (seniorId: string) => void;
  onRequestInteraction: (seniorId: string) => void;
}

export const SeniorCard: React.FC<SeniorCardProps> = ({
  user_id,
  full_name,
  avatar_url,
  college_name,
  branch,
  graduation_year,
  expertise,
  availability_status,
  total_helped,
  rating,
  bio,
  onAskQuestion,
  onRequestInteraction
}) => {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'AVAILABLE':
        return <Badge variant="emerald">Available to Help</Badge>;
      case 'LIMITED':
        return <Badge variant="amber">Limited Availability</Badge>;
      default:
        return <Badge variant="slate">Not Accepting Requests</Badge>;
    }
  };

  return (
    <div className="editorial-card rounded-2xl p-5 border-2 border-[var(--border-main)] bg-[var(--bg-card)] flex flex-col justify-between transition-all">
      <div>
        {/* Header Profile Info */}
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-hero-yellow text-black font-extrabold text-lg flex items-center justify-center border-2 border-[var(--border-main)] shrink-0 shadow-neo-sm">
            {full_name.split(' ').map(n => n[0]).join('').slice(0, 2)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <h4 className="text-base font-extrabold text-[var(--text-main)] truncate font-sans">{full_name}</h4>
              <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
            </div>
            <p className="text-xs text-[var(--text-sub)] font-semibold">{branch} · Class of {graduation_year}</p>
            <div className="flex items-center gap-2 mt-1">
              <div className="flex items-center gap-1 text-xs font-black text-amber-500">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{rating.toFixed(1)}</span>
              </div>
              <span className="text-[var(--text-muted)]">·</span>
              <span className="text-xs font-bold text-[var(--text-muted)]">{total_helped} Juniors Helped</span>
            </div>
          </div>
        </div>

        {/* Bio */}
        <p className="text-xs font-medium text-[var(--text-sub)] mt-3 line-clamp-2 leading-relaxed">
          {bio}
        </p>

        {/* Status Badge */}
        <div className="mt-3">
          {getStatusBadge(availability_status)}
        </div>

        {/* Expertise Tags */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {expertise.map((item, idx) => (
            <span key={idx} className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-[var(--bg-card-secondary)] text-[var(--text-main)] border border-[var(--border-main)]/20">
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-5 pt-4 border-t-2 border-[var(--border-main)]/20 flex items-center gap-2">
        <Button
          variant="yellow"
          size="sm"
          className="flex-1 text-xs"
          onClick={() => onAskQuestion(user_id)}
          leftIcon={<MessageSquare className="w-3.5 h-3.5" />}
        >
          Ask Question
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="flex-1 text-xs"
          disabled={availability_status === 'NOT_ACCEPTING'}
          onClick={() => onRequestInteraction(user_id)}
          leftIcon={<Calendar className="w-3.5 h-3.5" />}
        >
          1-on-1 Help
        </Button>
      </div>
    </div>
  );
};
