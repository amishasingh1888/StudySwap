import React from 'react';
import { LayoutDashboard, FileText, Users, Building2, HelpCircle, BookOpen, Gift, Award, ShieldAlert, Sparkles, Target, Clock, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab, user } = useAuth();

  const navItems = [
    { id: 'dashboard', label: 'My Dashboard', icon: LayoutDashboard, badge: 'Home' },
    { id: 'placements', label: '🎯 Placement Talks', icon: Target, badge: 'Q&A Base', highlight: true },
    { id: 'resources', label: 'Academic Resources', icon: FileText, badge: 'Cross-College' },
    { id: 'seniors', label: 'Senior Connect', icon: Users, badge: 'College Only' },
    { id: 'colleges', label: 'Explore Colleges', icon: Building2, badge: 'Directory' },
    { id: 'college-connect', label: 'Admission Connect', icon: HelpCircle, badge: 'Prospective' },
    { id: 'books', label: 'Books & Playlists', icon: BookOpen, badge: 'Curated' },
    { id: 'rewards', label: 'Badges & Honors', icon: Award, badge: 'Badges', highlight: true },
  ];

  if (user?.role === 'admin') {
    navItems.unshift({ id: 'admin', label: 'Admin Verifications', icon: ShieldAlert, badge: 'Admin Review', highlight: true });
  } else if (user && user.verification_status !== 'approved') {
    navItems.unshift({
      id: 'verification-status',
      label: 'ID Card Status',
      icon: Clock,
      badge: user.verification_status === 'rejected' ? 'Rejected' : 'Pending',
      highlight: true
    });
  }

  return (
    <aside className="w-64 shrink-0 hidden md:block">
      <div className="sticky top-20 bg-[var(--bg-card)] text-[var(--text-main)] rounded-3xl p-5 border-2 border-[var(--border-main)] shadow-neo transition-colors">
        <nav className="space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-extrabold transition-all border-2 ${
                  isActive
                    ? 'bg-hero-yellow text-black border-[var(--border-main)] shadow-neo-sm font-black'
                    : 'bg-transparent text-[var(--text-main)] border-transparent hover:bg-[var(--bg-card-secondary)] hover:border-[var(--border-main)]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-black' : 'text-[var(--text-main)]'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded border border-[var(--border-main)] ${
                    item.highlight 
                      ? 'bg-hero-pink text-black' 
                      : 'bg-[var(--bg-card)] text-[var(--text-main)]'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Community Callout Box */}
        <div className="mt-6 p-4 rounded-2xl bg-hero-yellow border-2 border-[var(--border-main)] shadow-neo-sm space-y-2 text-black">
          <p className="text-xs font-extrabold uppercase tracking-wider">Unlock Contributor Badges</p>
          <p className="text-[11px] font-semibold leading-snug">Upload high-rated notes to automatically earn Rising Star and Top Contributor badges!</p>
          <button 
            onClick={() => setActiveTab('rewards')}
            className="mt-2 text-[11px] font-black text-black underline underline-offset-2 flex items-center gap-1"
          >
            <span>View Badges & Honors</span>
            <span>→</span>
          </button>
        </div>
      </div>
    </aside>
  );
};
