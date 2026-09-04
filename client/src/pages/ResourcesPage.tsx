import React, { useState, useEffect } from 'react';
import { Search, Filter, Upload, FileText, CheckCircle2, Building2, RotateCcw } from 'lucide-react';
import { ResourceCard } from '../components/resources/ResourceCard';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useAuth } from '../context/AuthContext';
import { MASTER_BRANCHES } from '../types/academic';

export interface ResourcesPageProps {
  onOpenUpload: () => void;
}

export const ResourcesPage: React.FC<ResourcesPageProps> = ({ onOpenUpload }) => {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBranchId, setSelectedBranchId] = useState(user?.branch_id || 'ALL');
  const [selectedYear, setSelectedYear] = useState<string>(user?.current_year ? String(user.current_year) : 'ALL');
  const [selectedType, setSelectedType] = useState('ALL');

  useEffect(() => {
    if (user?.branch_id) setSelectedBranchId(user.branch_id);
    if (user?.current_year) setSelectedYear(String(user.current_year));
  }, [user?.branch_id, user?.current_year]);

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
      tags: ['trees', 'graphs', 'dynamic-programming'],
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
      id: 'res-103',
      title: 'Operating Systems Virtual Memory & Concurrency Cheat Sheet',
      description: 'Compact 4-page quick review formula and diagram cheat sheet for process synchronization, mutex locks, and page replacement algorithms.',
      resource_type: 'cheat_sheet',
      visibility: 'PUBLIC',
      college_id: 'c1000000-0000-0000-0000-000000000003',
      college_name: 'NIT Trichy',
      branch_id: 'b1000000-0000-0000-0000-000000000001',
      branch: 'CSE',
      year: 2,
      semester: 4,
      author_name: 'Rohan Gupta',
      file_size: '1.5 MB',
      pages_count: 4,
      download_count: 2150,
      view_count: 5600,
      avg_rating: 4.95,
      tags: ['virtual-memory', 'mutex', 'paging'],
      file_url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
    },
    {
      id: 'res-104',
      title: 'Engineering Thermodynamics Handwritten Formula Book',
      description: 'First & Second Laws, Carnot Engine derivations, Entropy equations, and Rankine cycle problem sets with solved examples.',
      resource_type: 'notes',
      visibility: 'PUBLIC',
      college_id: 'c1000000-0000-0000-0000-000000000004',
      college_name: 'BITS Pilani',
      branch_id: 'b1000000-0000-0000-0000-000000000003',
      branch: 'ME',
      year: 2,
      semester: 3,
      author_name: 'Siddharth Rao',
      file_size: '5.4 MB',
      pages_count: 36,
      download_count: 870,
      view_count: 2200,
      avg_rating: 4.88,
      tags: ['thermodynamics', 'carnot', 'rankine'],
      file_url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
    }
  ]);

  const handlePreview = (id: string) => {
    alert(`Opening PDF Document Viewer for Resource #${id}`);
  };

  const handleDownload = (id: string) => {
    setResources(prev => prev.map(r => r.id === id ? { ...r, download_count: r.download_count + 1 } : r));
    alert('✓ Resource Download Initiated! Document is opening.');
  };

  const filteredResources = resources.filter(r => {
    if (selectedBranchId !== 'ALL' && r.branch_id !== selectedBranchId) return false;
    if (selectedYear !== 'ALL' && r.year !== Number(selectedYear)) return false;
    if (selectedType !== 'ALL' && r.resource_type !== selectedType) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = r.title.toLowerCase().includes(q);
      const matchDesc = r.description?.toLowerCase().includes(q);
      const matchTags = r.tags?.some(t => t.toLowerCase().includes(q));
      if (!matchTitle && !matchDesc && !matchTags) return false;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-[var(--text-main)] font-sans uppercase tracking-tight">Academic Resource Engine</h1>
          <p className="text-xs sm:text-sm font-semibold text-[var(--text-sub)] mt-1">
            Access handwritten notes, solved PYQs, and cheat sheets shared across all Indian engineering colleges.
          </p>
        </div>
        <Button variant="yellow" onClick={onOpenUpload} leftIcon={<Upload className="w-4 h-4" />}>
          Upload Notes (+50 XP)
        </Button>
      </div>

      {/* Multi-faceted Search & Filter Toolbar */}
      <div className="editorial-card rounded-2xl p-4 sm:p-5 border-2 border-[var(--border-main)] bg-[var(--bg-card)] space-y-4 transition-all shadow-neo-sm">
        <Input
          placeholder="Search by topic, unit name, tags (e.g. Trees, Thermodynamics, K-Maps)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          leftIcon={<Search className="w-4 h-4 text-[var(--text-main)]" />}
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-black uppercase text-[var(--text-main)] mb-1">Branch</label>
            <select
              value={selectedBranchId}
              onChange={(e) => setSelectedBranchId(e.target.value)}
              className="w-full bg-[var(--input-bg)] text-[var(--input-text)] font-semibold rounded-xl px-3 py-2 text-xs border-2 border-[var(--border-main)] focus:outline-none focus:ring-2 focus:ring-amber-400"
            >
              <option value="ALL">All Engineering Branches</option>
              {MASTER_BRANCHES.map(b => (
                <option key={b.id} value={b.id}>
                  {b.code} — {b.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-black uppercase text-[var(--text-main)] mb-1">Study Year</label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="w-full bg-[var(--input-bg)] text-[var(--input-text)] font-semibold rounded-xl px-3 py-2 text-xs border-2 border-[var(--border-main)] focus:outline-none focus:ring-2 focus:ring-amber-400"
            >
              <option value="ALL">All Years (1st to 4th)</option>
              <option value="1">1st Year (Freshman)</option>
              <option value="2">2nd Year (Sophomore)</option>
              <option value="3">3rd Year (Junior)</option>
              <option value="4">4th Year (Senior)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-black uppercase text-[var(--text-main)] mb-1">Resource Type</label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full bg-[var(--input-bg)] text-[var(--input-text)] font-semibold rounded-xl px-3 py-2 text-xs border-2 border-[var(--border-main)] focus:outline-none focus:ring-2 focus:ring-amber-400"
            >
              <option value="ALL">All Types (Notes, PYQs, Manuals)</option>
              <option value="notes">Handwritten Notes</option>
              <option value="pyq">Solved PYQ Papers</option>
              <option value="cheat_sheet">Formula Cheat Sheets</option>
              <option value="lab_manual">Lab Manuals</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid */}
      {filteredResources.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
            No matching resources found
          </h3>
          <p className="text-xs text-[var(--text-sub)] max-w-md mx-auto">
            Try adjusting your search query or branch filter.
          </p>
        </div>
      )}
    </div>
  );
};
