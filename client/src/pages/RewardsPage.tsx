import React, { useState } from 'react';
import { Award, Sparkles, DownloadCloud, Star, CheckCircle2, ShieldCheck, Lock, ChevronRight, User } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';

export interface BadgeItem {
  id: string;
  name: string;
  description: string;
  icon: string;
  min_avg_rating?: number;
  min_review_count?: number;
  min_downloads?: number;
  earned: boolean;
  earned_at?: string;
  current_progress: {
    avg_rating: number;
    review_count: number;
    downloads: number;
  };
}

export const RewardsPage: React.FC = () => {
  const { user, setActiveTab } = useAuth();

  // User's current academic stats
  const userStats = {
    avg_rating: 4.8,
    review_count: 18,
    total_downloads: 1420
  };

  const badgesList: BadgeItem[] = [
    {
      id: 'b-1',
      name: 'Rising Star',
      description: 'Achieved an average rating of 4.0 or higher across at least 5 reviews.',
      icon: '✨',
      min_avg_rating: 4.0,
      min_review_count: 5,
      earned: userStats.avg_rating >= 4.0 && userStats.review_count >= 5,
      earned_at: 'Earned 2 weeks ago',
      current_progress: {
        avg_rating: userStats.avg_rating,
        review_count: userStats.review_count,
        downloads: userStats.total_downloads
      }
    },
    {
      id: 'b-2',
      name: 'Top Contributor',
      description: 'Demonstrated consistent academic excellence with a 4.5+ average rating across 15+ reviews.',
      icon: '🏆',
      min_avg_rating: 4.5,
      min_review_count: 15,
      earned: userStats.avg_rating >= 4.5 && userStats.review_count >= 15,
      earned_at: 'Earned 3 days ago',
      current_progress: {
        avg_rating: userStats.avg_rating,
        review_count: userStats.review_count,
        downloads: userStats.total_downloads
      }
    },
    {
      id: 'b-3',
      name: 'Most Downloaded',
      description: 'Created widely popular study resources reaching 100+ total downloads across all uploaded notes.',
      icon: '🚀',
      min_downloads: 100,
      earned: userStats.total_downloads >= 100,
      earned_at: 'Earned last month',
      current_progress: {
        avg_rating: userStats.avg_rating,
        review_count: userStats.review_count,
        downloads: userStats.total_downloads
      }
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="editorial-card-yellow rounded-3xl p-6 sm:p-10 border-3 border-black shadow-neo-lg flex flex-wrap items-center justify-between gap-6">
        <div>
          <Badge variant="black">Automated Academic Honors</Badge>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-black font-sans uppercase tracking-tight mt-2">
            CONTRIBUTOR BADGES & HONORS
          </h1>
          <p className="text-sm font-bold text-black/90 mt-1 max-w-2xl">
            Badges are automatically awarded by PostgreSQL triggers when fellow students review and download your uploaded notes.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 border-3 border-black shadow-neo text-center min-w-[220px]">
          <span className="text-xs uppercase font-black tracking-wider text-black">Your Contributor Level</span>
          <p className="text-3xl font-extrabold text-black font-sans mt-1">★ {userStats.avg_rating.toFixed(1)} / 5.0</p>
          <p className="text-[11px] font-bold text-neutral-600 mt-0.5">{userStats.review_count} Reviews · {userStats.total_downloads} Downloads</p>
        </div>
      </div>

      {/* Badges Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-extrabold text-[var(--text-main)] font-sans uppercase tracking-tight">
            PLATFORM REPUTATION BADGES
          </h2>
          <span className="text-xs font-bold text-[var(--text-sub)]">
            {badgesList.filter(b => b.earned).length} of {badgesList.length} Badges Unlocked
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {badgesList.map((badge) => (
            <Card
              key={badge.id}
              className={`p-6 border-3 rounded-2xl transition-all space-y-4 ${
                badge.earned
                  ? 'border-black bg-[var(--bg-card)] shadow-neo'
                  : 'border-dashed border-[var(--border-main)] opacity-70 bg-[var(--bg-card-secondary)]'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="w-14 h-14 rounded-2xl bg-hero-yellow border-2 border-black flex items-center justify-center text-2xl shadow-neo-sm">
                  {badge.icon}
                </div>
                {badge.earned ? (
                  <span className="inline-flex items-center gap-1 text-[10px] uppercase font-mono font-bold px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 border border-emerald-500 shadow-sm">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    <span>Unlocked</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[10px] uppercase font-mono font-bold px-2.5 py-1 rounded-lg bg-neutral-200 text-neutral-700 border border-neutral-400">
                    <Lock className="w-3 h-3" />
                    <span>Locked</span>
                  </span>
                )}
              </div>

              <div>
                <h3 className="text-lg font-extrabold text-[var(--text-main)] font-sans">{badge.name}</h3>
                <p className="text-xs font-medium text-[var(--text-sub)] mt-1 leading-relaxed">
                  {badge.description}
                </p>
              </div>

              {/* Requirements & Criteria Box */}
              <div className="p-3 bg-[var(--bg-card-secondary)] rounded-xl border border-[var(--border-main)] text-xs space-y-1.5 font-medium">
                <p className="text-[10px] uppercase font-black text-[var(--text-sub)]">Criteria Thresholds:</p>
                {badge.min_avg_rating && (
                  <div className="flex justify-between">
                    <span className="text-[var(--text-sub)]">Min Average Rating:</span>
                    <span className="font-bold text-[var(--text-main)]">★ {badge.min_avg_rating.toFixed(1)}</span>
                  </div>
                )}
                {badge.min_review_count && (
                  <div className="flex justify-between">
                    <span className="text-[var(--text-sub)]">Min Student Reviews:</span>
                    <span className="font-bold text-[var(--text-main)]">{badge.min_review_count} reviews</span>
                  </div>
                )}
                {badge.min_downloads && (
                  <div className="flex justify-between">
                    <span className="text-[var(--text-sub)]">Min Note Downloads:</span>
                    <span className="font-bold text-[var(--text-main)]">{badge.min_downloads} downloads</span>
                  </div>
                )}
              </div>

              {badge.earned && badge.earned_at && (
                <p className="text-[11px] font-bold text-brand-400 text-right">
                  ✓ {badge.earned_at}
                </p>
              )}
            </Card>
          ))}
        </div>
      </div>

      {/* How it Works Trigger Explanation */}
      <div className="p-6 rounded-3xl border-2 border-[var(--border-main)] bg-[var(--bg-card)] shadow-neo-sm space-y-3">
        <div className="flex items-center gap-2 text-sm font-black uppercase tracking-wider text-[var(--text-main)]">
          <Sparkles className="w-5 h-5 text-brand-400" />
          <span>How Badges Are Awarded (Real-Time PostgreSQL Trigger)</span>
        </div>
        <p className="text-xs text-[var(--text-sub)] leading-relaxed font-medium">
          Whenever a student reviews your notes on StudySwap, the database trigger <code>recalc_note_and_user_ratings()</code> immediately recalculates your weighted average rating and total downloads. Qualifying badges are automatically awarded to your profile in real-time.
        </p>
      </div>
    </div>
  );
};
