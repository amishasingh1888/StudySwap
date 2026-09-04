import React, { useState, useEffect } from 'react';
import { Building2, Users, FileText, Upload, Search, Gift, Award, ShieldCheck, Sparkles, BookOpen, ChevronRight, Filter, RotateCcw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ResourceCard } from '../components/resources/ResourceCard';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { MASTER_BRANCHES, MASTER_SUBJECTS } from '../types/academic';

export interface DashboardProps {
  onOpenUpload: () => void;
  onOpenAskSenior: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onOpenUpload, onOpenAskSenior }) => {
  const { user, setActiveTab } = useAuth();
  const [activeSubTab, setActiveSubTab] = useState<'all_colleges' | 'my_college'>('all_colleges');

  // Filter state defaulting to user's profile branch and year
  const [filterBranchId, setFilterBranchId] = useState<string>(user?.branch_id || MASTER_BRANCHES[0].id);
  const [filterYear, setFilterYear] = useState<number>(user?.current_year || 2);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (user?.branch_id) setFilterBranchId(user.branch_id);
    if (user?.current_year) setFilterYear(user.current_year);
  }, [user?.branch_id, user?.current_year]);

  // Sample Multi-College Academic Notes Dataset
  const [resources, setResources] = useState([
    {
      id: 'res-101',
      title: 'Complete Data Structures & Algorithms Handwritten Notes (Unit 1 to 5)',
      description: 'Detailed handwritten notes with diagrams, space/time complexity analysis, and C++ code implementations for Trees, Graphs, and DP.',
      resource_type: 'notes',
      visibility: 'PUBLIC',
      college_id: 'c1000000-0000-0000-0000-000000000001',
      college_name: 'IIT Bombay',
      branch_id: 'b1000000-0000-0000-0000-000000000001',
      branch: 'CSE',
      year: 2,
      semester: 3,
      author_name: 'Aarav Sharma (Senior)',
      file_size: '4.8 MB',
      pages_count: 42,
      download_count: 1420,
      view_count: 3890,
      avg_rating: 4.9,
      tags: ['trees', 'graphs', 'dynamic-programming', 'handwritten'],
      file_url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
    },
    {
      id: 'res-102',
      title: 'Operating Systems Core Kernel & Synchronization Notes',
      description: 'Deadlock avoidance, Semaphore implementations, Virtual Memory paging, and Linux scheduling notes.',
      resource_type: 'notes',
      visibility: 'PUBLIC',
      college_id: 'c1000000-0000-0000-0000-000000000002',
      college_name: 'IIT Delhi',
      branch_id: 'b1000000-0000-0000-0000-000000000001',
      branch: 'CSE',
      year: 2,
      semester: 4,
      author_name: 'Priya Mehta (Senior)',
      file_size: '6.2 MB',
      pages_count: 55,
      download_count: 1100,
      view_count: 3100,
      avg_rating: 4.85,
      tags: ['semaphores', 'paging', 'deadlocks', 'linux'],
      file_url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
    },
    {
      id: 'res-103',
      title: 'Digital Electronics Mid-Sem & End-Sem Solved PYQs (2020-2025)',
      description: 'Step-by-step solved previous year question papers covering K-Maps, Flip-Flops, Counters, and Sequential State Machines.',
      resource_type: 'pyq',
      visibility: 'PUBLIC',
      college_id: 'c1000000-0000-0000-0000-000000000002',
      college_name: 'IIT Delhi',
      branch_id: 'b1000000-0000-0000-0000-000000000002',
      branch: 'ECE',
      year: 2,
      semester: 3,
      author_name: 'Ananya Verma (Senior)',
      file_size: '8.2 MB',
      pages_count: 65,
      download_count: 980,
      view_count: 2450,
      avg_rating: 4.8,
      tags: ['k-maps', 'flip-flops', 'counters'],
      file_url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
    },
    {
      id: 'res-104',
      title: 'Computer Networks (CS301) Top 50 Exam Formula & Packet Cheat Sheet',
      description: 'Quick revision sheets for Subnetting, TCP 3-Way Handshake, OSPF routing, and DNS protocol headers.',
      resource_type: 'cheat_sheet',
      visibility: 'PUBLIC',
      college_id: 'c1000000-0000-0000-0000-000000000003',
      college_name: 'NIT Trichy',
      branch_id: 'b1000000-0000-0000-0000-000000000001',
      branch: 'CSE',
      year: 3,
      semester: 5,
      author_name: 'Karan Patel',
      file_size: '2.4 MB',
      pages_count: 14,
      download_count: 2150,
      view_count: 5300,
      avg_rating: 4.95,
      tags: ['subnetting', 'tcp-ip', 'cheat-sheet'],
      file_url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
    }
  ]);

  const handlePreview = (id: string) => {
    alert(`Opening Supabase PDF Document viewer for #${id}`);
  };

  const handleDownload = (id: string) => {
    setResources(prev => prev.map(r => r.id === id ? { ...r, download_count: r.download_count + 1 } : r));
    alert('📥 PDF Download Initiated! Document is ready.');
  };

  const handleResetToProfile = () => {
    if (user?.branch_id) setFilterBranchId(user.branch_id);
    if (user?.current_year) setFilterYear(user.current_year);
  };

  const isFilteredAwayFromProfile = 
    (user?.branch_id && filterBranchId !== user.branch_id) || 
    (user?.current_year && filterYear !== user.current_year);

  // Filter resources
  const filteredResources = resources.filter((r) => {
    // College scope
    if (activeSubTab === 'my_college' && r.college_id !== user?.college_id) {
      return false;
    }
    // Branch filter
    if (filterBranchId && r.branch_id !== filterBranchId) {
      return false;
    }
    // Year filter
    if (filterYear && r.year !== filterYear) {
      return false;
    }
    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = r.title.toLowerCase().includes(q);
      const matchDesc = r.description.toLowerCase().includes(q);
      const matchTags = r.tags?.some(t => t.toLowerCase().includes(q));
      if (!matchTitle && !matchDesc && !matchTags) return false;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Welcome Editorial Header */}
      <div className="editorial-card-yellow rounded-3xl p-6 sm:p-8 border-3 border-black shadow-neo-lg flex flex-wrap items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2">
            <Badge variant="black">Multi-College Verified Network</Badge>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-black font-sans uppercase tracking-tight mt-2">
            Welcome back, {user?.full_name || 'Student'}! 👋
          </h1>
          <p className="text-xs sm:text-sm font-bold text-black/90 mt-1">
            {user?.college_name} · {user?.branch_code || user?.branch} · Year {user?.current_year || 2}
          </p>
        </div>

        {/* Action CTAs */}
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary" onClick={onOpenUpload} leftIcon={<Upload className="w-4 h-4" />}>
            Upload Notes (+50 XP)
          </Button>
          <Button variant="secondary" onClick={onOpenAskSenior} leftIcon={<Users className="w-4 h-4" />}>
            Ask Senior / Doubts
          </Button>
        </div>
      </div>

      {/* Contribution Progress */}
      <div className="editorial-card rounded-2xl p-4 sm:p-5 border-2 border-[var(--border-main)] bg-[var(--bg-card)] flex flex-wrap items-center justify-between gap-4 transition-all">
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 rounded-2xl bg-hero-yellow border-2 border-[var(--border-main)] flex items-center justify-center shadow-neo-sm">
            <Award className="w-5 h-5 text-black" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-base sm:text-lg font-extrabold text-[var(--text-main)]">{user?.contribution_points || 420} XP Points</span>
              <Badge variant="pink">{user?.level || 'Trusted Contributor'}</Badge>
            </div>
            <p className="text-xs font-semibold text-[var(--text-sub)] mt-0.5">
              Upload approved handwritten PDF notes to climb the national leaderboard.
            </p>
          </div>
        </div>

        <Button variant="outline" size="sm" onClick={() => setActiveTab('rewards')} rightIcon={<ChevronRight className="w-4 h-4" />}>
          Rewards Store
        </Button>
      </div>

      {/* Branch & Year Browsing Filter Bar */}
      <div className="p-4 rounded-2xl border-2 border-[var(--border-main)] bg-[var(--bg-card)] shadow-neo-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[var(--text-main)]">
            <Filter className="w-4 h-4 text-brand-500" />
            <span>Academic Feed Filter</span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-brand-500/20 text-brand-400 font-mono font-bold">
              Cross-College Shared
            </span>
          </div>

          {isFilteredAwayFromProfile && (
            <button
              onClick={handleResetToProfile}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-400 hover:underline"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset to My Profile ({user?.branch_code || 'CSE'} Yr {user?.current_year || 2})</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          {/* Branch Dropdown */}
          <div className="sm:col-span-4">
            <label className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-sub)] mb-1">
              Engineering Major
            </label>
            <select
              value={filterBranchId}
              onChange={(e) => setFilterBranchId(e.target.value)}
              className="w-full bg-[var(--bg-card-secondary)] text-[var(--text-main)] font-semibold rounded-xl px-3 py-2 text-xs border-2 border-[var(--border-main)] focus:outline-none focus:border-brand-500"
            >
              {MASTER_BRANCHES.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.code} — {b.name}
                </option>
              ))}
            </select>
          </div>

          {/* Year Dropdown */}
          <div className="sm:col-span-3">
            <label className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-sub)] mb-1">
              Study Year
            </label>
            <select
              value={filterYear}
              onChange={(e) => setFilterYear(Number(e.target.value))}
              className="w-full bg-[var(--bg-card-secondary)] text-[var(--text-main)] font-semibold rounded-xl px-3 py-2 text-xs border-2 border-[var(--border-main)] focus:outline-none focus:border-brand-500"
            >
              <option value={1}>1st Year (Freshman)</option>
              <option value={2}>2nd Year (Sophomore)</option>
              <option value={3}>3rd Year (Junior)</option>
              <option value={4}>4th Year (Senior)</option>
            </select>
          </div>

          {/* Quick Search */}
          <div className="sm:col-span-5">
            <label className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-sub)] mb-1">
              Search Topics / Units / Tags
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="e.g. Trees, Semaphore, K-Maps..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[var(--bg-card-secondary)] text-[var(--text-main)] font-medium rounded-xl pl-8 pr-3 py-2 text-xs border-2 border-[var(--border-main)] focus:outline-none focus:border-brand-500"
              />
              <Search className="w-3.5 h-3.5 text-[var(--text-sub)] absolute left-2.5 top-2.5" />
            </div>
          </div>
        </div>
      </div>

      {/* Scope Subtabs (All Colleges vs My Campus) */}
      <div className="flex items-center justify-between border-b-2 border-[var(--border-main)] pb-2">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveSubTab('all_colleges')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-black transition-all border-2 border-[var(--border-main)] ${
              activeSubTab === 'all_colleges'
                ? 'bg-hero-yellow text-black shadow-neo-sm'
                : 'bg-[var(--bg-card)] text-[var(--text-main)] hover:bg-[var(--bg-card-secondary)]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>All Colleges Shared Feed ({filteredResources.length})</span>
          </button>
          <button
            onClick={() => setActiveSubTab('my_college')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-black transition-all border-2 border-[var(--border-main)] ${
              activeSubTab === 'my_college'
                ? 'bg-hero-yellow text-black shadow-neo-sm'
                : 'bg-[var(--bg-card)] text-[var(--text-main)] hover:bg-[var(--bg-card-secondary)]'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>My Campus Only ({user?.college_short || 'IITB'})</span>
          </button>
        </div>
      </div>

      {/* Resource Cards Feed Grid */}
      {filteredResources.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredResources.map(resource => (
            <ResourceCard
              key={resource.id}
              {...resource}
              onPreview={handlePreview}
              onDownload={handleDownload}
            />
          ))}
        </div>
      ) : (
        <div className="p-12 text-center rounded-3xl border-2 border-dashed border-[var(--border-main)] bg-[var(--bg-card)] space-y-3">
          <FileText className="w-10 h-10 text-brand-400 mx-auto" />
          <h3 className="text-base font-black text-[var(--text-main)]">
            No notes found for this filter combination
          </h3>
          <p className="text-xs text-[var(--text-sub)] max-w-md mx-auto">
            Be the first senior from your college to upload verified PDF handwritten notes or solved PYQs for this subject!
          </p>
          <Button variant="yellow" size="sm" onClick={onOpenUpload} leftIcon={<Upload className="w-4 h-4" />}>
            Upload Notes & Earn +50 XP
          </Button>
        </div>
      )}
    </div>
  );
};
