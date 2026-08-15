import React, { useState } from 'react';
import { Search, Filter, Upload, FileText, CheckCircle2, Building2 } from 'lucide-react';
import { ResourceCard } from '../components/resources/ResourceCard';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useAuth } from '../context/AuthContext';

export interface ResourcesPageProps {
  onOpenUpload: () => void;
}

export const ResourcesPage: React.FC<ResourcesPageProps> = ({ onOpenUpload }) => {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBranch, setSelectedBranch] = useState('ALL');
  const [selectedType, setSelectedType] = useState('ALL');
  const [selectedSemester, setSelectedSemester] = useState('ALL');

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
      id: 'res-103',
      title: 'Operating Systems Virtual Memory & Concurrency Cheat Sheet',
      description: 'Compact 4-page quick review formula and diagram cheat sheet for process synchronization, mutex locks, and page replacement algorithms.',
      resource_type: 'cheat_sheet',
      visibility: 'PUBLIC',
      college_id: 'c1000000-0000-0000-0000-000000000003',
      college_name: 'NIT Trichy',
      branch: 'CSE',
      semester: 4,
      author_name: 'Rohan Gupta',
      file_size: '1.5 MB',
      pages_count: 4,
      download_count: 2150,
      view_count: 5600,
      avg_rating: 4.95,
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
    alert(`Opening PDF Document Viewer for Resource #${id}`);
  };

  const handleDownload = (id: string) => {
    setResources(prev => prev.map(r => r.id === id ? { ...r, download_count: r.download_count + 1 } : r));
    alert('Resource Download Initiated!');
  };

  const filteredResources = resources.filter(r => {
    if (selectedBranch !== 'ALL' && r.branch !== selectedBranch) return false;
    if (selectedType !== 'ALL' && r.resource_type !== selectedType) return false;
    if (selectedSemester !== 'ALL' && r.semester !== Number(selectedSemester)) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      if (!r.title.toLowerCase().includes(q) && !r.description?.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-black font-sans uppercase tracking-tight">Academic Resource Engine</h1>
          <p className="text-sm font-semibold text-neutral-600 mt-1">
            Access handwritten notes, solved PYQs, and cheat sheets across engineering colleges in India.
          </p>
        </div>
        <Button variant="yellow" onClick={onOpenUpload} leftIcon={<Upload className="w-4 h-4" />}>
          Upload Notes (+50 XP)
        </Button>
      </div>

      {/* Multi-faceted Search & Filter Toolbar */}
      <div className="editorial-card rounded-2xl p-5 border-2 border-black space-y-4">
        <Input
          placeholder="Search by subject, topic name, or college (e.g. Data Structures, IIT Bombay)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          leftIcon={<Search className="w-4 h-4 text-black" />}
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-black uppercase text-black mb-1">Branch</label>
            <select
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value)}
              className="w-full bg-white text-black font-semibold rounded-xl px-3 py-2 text-xs border-2 border-black focus:outline-none focus:ring-2 focus:ring-yellow-400"
            >
              <option value="ALL">All Engineering Branches</option>
              <option value="CSE">Computer Science (CSE)</option>
              <option value="ECE">Electronics (ECE)</option>
              <option value="EE">Electrical (EE)</option>
              <option value="ME">Mechanical (ME)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-black uppercase text-black mb-1">Resource Type</label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full bg-white text-black font-semibold rounded-xl px-3 py-2 text-xs border-2 border-black focus:outline-none focus:ring-2 focus:ring-yellow-400"
            >
              <option value="ALL">All Types (Notes, PYQs, Manuals)</option>
              <option value="notes">Handwritten Notes</option>
              <option value="pyq">Solved PYQ Papers</option>
              <option value="cheat_sheet">Formula Cheat Sheets</option>
              <option value="lab_manual">Lab Manuals</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-black uppercase text-black mb-1">Semester</label>
            <select
              value={selectedSemester}
              onChange={(e) => setSelectedSemester(e.target.value)}
              className="w-full bg-white text-black font-semibold rounded-xl px-3 py-2 text-xs border-2 border-black focus:outline-none focus:ring-2 focus:ring-yellow-400"
            >
              <option value="ALL">All Semesters (1 to 8)</option>
              {[1, 2, 3, 4, 5, 6, 7, 8].map(s => (
                <option key={s} value={s}>Semester {s}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Grid */}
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
    </div>
  );
};
