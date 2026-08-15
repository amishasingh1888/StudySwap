import React from 'react';
import { LayoutDashboard, FileText, Users, Building2, HelpCircle, BookOpen, Gift, ShieldAlert, Sparkles, Target } from 'lucide-react';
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
    { id: 'rewards', label: 'Rewards & Vouchers', icon: Gift, badge: 'Earn' },
  ];

  if (user?.role === 'admin') {
    navItems.push({ id: 'admin', label: 'Admin Portal', icon: ShieldAlert, badge: 'Moderation' });
  }

  return (
    <aside className="w-64 shrink-0 hidden md:block">
      <div className="sticky top-20 bg-white rounded-3xl p-5 border-2 border-black shadow-neo">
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
                    ? 'bg-hero-yellow text-black border-black shadow-neo-sm'
                    : 'bg-transparent text-black border-transparent hover:bg-neutral-100 hover:border-black'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4 text-black" />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded border border-black ${
                    item.highlight 
                      ? 'bg-hero-pink text-black' 
                      : 'bg-white text-black'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Community Callout Box */}
        <div className="mt-6 p-4 rounded-2xl bg-hero-pink border-2 border-black shadow-neo-sm space-y-2">
          <p className="text-xs font-extrabold text-black uppercase tracking-wider">Earn ₹250 Voucher</p>
          <p className="text-[11px] font-semibold text-black leading-snug">Upload approved notes or answer questions to unlock rewards!</p>
          <button 
            onClick={() => setActiveTab('rewards')}
            className="mt-2 text-[11px] font-black text-black underline underline-offset-2 flex items-center gap-1"
          >
            <span>View Rewards Store</span>
            <span>→</span>
          </button>
        </div>
      </div>
    </aside>
  );
};
