import React, { useState } from 'react';
import { Building2, Users, FileText, Upload, Search, Gift, Award, ShieldCheck, Sparkles, BookOpen, ChevronRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ResourceCard } from '../components/resources/ResourceCard';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';

export interface DashboardProps {
  onOpenUpload: () => void;
  onOpenAskSenior: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onOpenUpload, onOpenAskSenior }) => {
  const { user, setActiveTab } = useAuth();
  const [activeSubTab, setActiveSubTab] = useState<'my_college' | 'explore'>('my_college');

  // Sample Resources Data
  const [resources, setResources] = useState([
    {
      id: 'res-101',
      title: 'Complete Data Structures & Algorithms Handwritten Notes (Unit 1 to 5)',
      description: 'Detailed handwritten notes with diagrams, space/time complexity analysis, and C++ code implementations for Trees, Graphs, and DP.',
      resource_type: 'notes',
      visibility: 'PUBLIC',
      college_id: 'c1000000-0000-0000-0000-000000000001',
      college_name: 'IIT Bombay',
      branch: 'CSE',
      semester: 3,
      author_name: 'Aarav Sharma (Senior)',
      file_size: '4.8 MB',
      pages_count: 42,
      download_count: 1420,
      view_count: 3890,
      avg_rating: 4.9,
      file_url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
    },
    {
      id: 'res-102',
      title: 'Digital Electronics Mid-Sem & End-Sem Solved PYQs (2020-2025)',
      description: 'Step-by-step solved previous year question papers covering K-Maps, Flip-Flops, Counters, and Sequential State Machines.',
      resource_type: 'pyq',
      visibility: 'PUBLIC',
      college_id: 'c1000000-0000-0000-0000-000000000002',
      college_name: 'IIT Delhi',
      branch: 'ECE',
      semester: 3,
      author_name: 'Ananya Verma (Senior)',
      file_size: '8.2 MB',
      pages_count: 65,
      download_count: 980,
      view_count: 2450,
      avg_rating: 4.8,
      file_url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
    },
    {
      id: 'res-104',
      title: 'IIT Bombay CS201 Lab Manual & Problem Set Solutions',
      description: 'Official lab assignment guidelines with working C++ code benchmarks and memory optimization notes.',
      resource_type: 'lab_manual',
      visibility: 'COLLEGE_ONLY',
      college_id: 'c1000000-0000-0000-0000-000000000001',
      college_name: 'IIT Bombay',
      branch: 'CSE',
      semester: 3,
      author_name: 'Aarav Sharma',
      file_size: '3.1 MB',
      pages_count: 28,
      download_count: 430,
      view_count: 1100,
      avg_rating: 4.75,
      file_url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
    }
  ]);

  const handlePreview = (id: string) => {
    alert(`Opening PDF Preview for Resource #${id}`);
  };

  const handleDownload = (id: string) => {
    setResources(prev => prev.map(r => r.id === id ? { ...r, download_count: r.download_count + 1 } : r));
    alert('Download Started! Resource saved to your downloads.');
  };

  return (
    <div className="space-y-8">
      {/* Welcome Editorial Header */}
      <div className="editorial-card-yellow rounded-3xl p-6 sm:p-8 border-3 border-black shadow-neo-lg flex flex-wrap items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2">
            <Badge variant="black">Verified Student Dashboard</Badge>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-black font-sans uppercase tracking-tight mt-2">
            Welcome back, {user?.full_name || 'Student'}! 👋
          </h1>
          <p className="text-sm font-semibold text-black mt-1">
            {user?.college_name} · {user?.branch} · Semester {user?.semester}
          </p>
        </div>

        {/* Quick Action CTAs */}
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary" onClick={onOpenUpload} leftIcon={<Upload className="w-4 h-4" />}>
            Upload Notes (+50 XP)
          </Button>
          <Button variant="secondary" onClick={onOpenAskSenior} leftIcon={<Users className="w-4 h-4" />}>
            Ask Senior
          </Button>
        </div>
      </div>

      {/* Contribution Progress Bar */}
      <div className="editorial-card rounded-2xl p-5 border-2 border-black flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-hero-yellow border-2 border-black flex items-center justify-center shadow-neo-sm">
            <Award className="w-6 h-6 text-black" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-extrabold text-black">{user?.contribution_points || 420} XP Points</span>
              <Badge variant="pink">{user?.level || 'Trusted Contributor'}</Badge>
            </div>
            <p className="text-xs font-semibold text-neutral-600 mt-0.5">
              80 XP points away from unlocking your next ₹500 Flipkart Educational Pass!
            </p>
          </div>
        </div>

        <Button variant="outline" size="sm" onClick={() => setActiveTab('rewards')} rightIcon={<ChevronRight className="w-4 h-4" />}>
          Rewards Store
        </Button>
      </div>

      {/* Subtabs Header */}
      <div className="flex items-center justify-between border-b-2 border-black pb-3">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveSubTab('my_college')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-extrabold transition-all border-2 border-black ${
              activeSubTab === 'my_college'
                ? 'bg-black text-white shadow-neo-sm'
                : 'bg-white text-black hover:bg-neutral-100'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>My Campus Feed ({user?.college_short || 'IIT Bombay'})</span>
          </button>
          <button
            onClick={() => setActiveSubTab('explore')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-extrabold transition-all border-2 border-black ${
              activeSubTab === 'explore'
                ? 'bg-hero-yellow text-black shadow-neo-sm'
                : 'bg-white text-black hover:bg-neutral-100'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Cross-College Resources</span>
          </button>
        </div>
      </div>

      {/* Resource Cards Feed Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {resources
          .filter(r => activeSubTab === 'my_college' ? r.college_id === user?.college_id || r.visibility === 'COLLEGE_ONLY' : r.visibility === 'PUBLIC')
          .map(resource => (
            <ResourceCard
              key={resource.id}
              {...resource}
              onPreview={handlePreview}
              onDownload={handleDownload}
            />
          ))}
      </div>
    </div>
  );
};
