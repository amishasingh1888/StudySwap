import React, { useState } from 'react';
import { 
  Target, Search, Filter, MessageSquare, ThumbsUp, CheckCircle2, 
  AlertTriangle, Sparkles, Plus, BookOpen, Award, ArrowRight, X, ChevronDown, ChevronUp, Share2, Tag, ShieldCheck, UserCheck
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';

export interface PlacementAnswer {
  id: string;
  author_name: string;
  author_role: string;
  author_college: string;
  is_verified_senior: boolean;
  content: string;
  upvotes: number;
  is_best_answer: boolean;
  created_at: string;
}

export interface PlacementPost {
  id: string;
  category: 'questions' | 'experiences' | 'guides';
  title: string;
  content: string;
  branch: string;
  company: string;
  topic: string;
  tags: string[];
  author_name: string;
  author_college: string;
  author_role: string;
  is_verified_senior: boolean;
  created_at: string;
  upvotes: number;
  answers: PlacementAnswer[];
}

const INITIAL_POSTS: PlacementPost[] = [
  {
    id: 'post-1',
    category: 'questions',
    title: 'Qualcomm ECE Hardware Engineer Interview: What digital design & Verilog topics are asked in Round 2?',
    content: 'I have my Qualcomm ECE campus placement technical round scheduled next week. Can seniors share what specific state machine, timing analysis (setup/hold time), and Verilog coding questions are frequently tested?',
    branch: 'ECE',
    company: 'Qualcomm',
    topic: 'Core Electronics & VLSI',
    tags: ['#InterviewRound', '#OnCampus', '#Verilog', '#SetupHold'],
    author_name: 'Anish Ray',
    author_college: 'IIT Bombay',
    author_role: '3rd Year ECE Student',
    is_verified_senior: false,
    created_at: '2 hours ago',
    upvotes: 24,
    answers: [
      {
        id: 'ans-1',
        author_name: 'Ananya Verma',
        author_role: '4th Year ECE (Placed at Qualcomm)',
        author_college: 'IIT Bombay',
        is_verified_senior: true,
        content: 'Focus heavily on Setup and Hold time violations! Practice calculating max frequency given clock jitter, setup time, and gate delays. In Verilog, they often ask to code a Non-Overlapping Clock Generator and a Synchronous FIFO. Make sure your reset logic (synchronous vs asynchronous) is crystal clear.',
        upvotes: 38,
        is_best_answer: true,
        created_at: '1 hour ago'
      },
      {
        id: 'ans-2',
        author_name: 'Ketan Deshmukh',
        author_role: 'Final Year ECE',
        author_college: 'NIT Trichy',
        is_verified_senior: true,
        content: 'Also review FSM design (Mealy vs Moore machines). They will ask you to draw the state diagram for a sequence detector (e.g. detect "1011" with overlapping allowed) and then implement it using D flip-flops.',
        upvotes: 19,
        is_best_answer: false,
        created_at: '45 mins ago'
      }
    ]
  },
  {
    id: 'post-2',
    category: 'experiences',
    title: 'Qualcomm ECE Hardware Engineer Full Interview Experience (4 Rounds - Selected)',
    content: 'Here is my complete breakdown of Qualcomm’s on-campus drive for ECE students: Round 1 was an online test on Aptitude + C programming + CMOS/Digital. Round 2 & 3 were technical rounds focusing on STA, FIFO design, and static CMOS gates. Round 4 was HR. Key takeaway: Know your final year projects thoroughly!',
    branch: 'ECE',
    company: 'Qualcomm',
    topic: 'Interview Experience',
    tags: ['#InterviewRound', '#OnCampus', '#PPO', '#Selected'],
    author_name: 'Ananya Verma',
    author_college: 'IIT Bombay',
    author_role: '4th Year ECE (Selected)',
    is_verified_senior: true,
    created_at: 'Yesterday',
    upvotes: 89,
    answers: [
      {
        id: 'ans-3',
        author_name: 'Priya Sundaram',
        author_role: '3rd Year EE',
        author_college: 'NIT Trichy',
        is_verified_senior: false,
        content: 'Super helpful writeup! How deeply did they ask C programming questions for ECE students?',
        upvotes: 12,
        is_best_answer: false,
        created_at: '18 hours ago'
      },
      {
        id: 'ans-4',
        author_name: 'Ananya Verma',
        author_role: '4th Year ECE (Selected)',
        author_college: 'IIT Bombay',
        is_verified_senior: true,
        content: 'Bitwise operators and pointer manipulation! E.g. setting/clearing the nth bit of a register and writing a function for endianness conversion.',
        upvotes: 27,
        is_best_answer: true,
        created_at: '16 hours ago'
      }
    ]
  },
  {
    id: 'post-3',
    category: 'guides',
    title: 'Qualcomm & Texas Instruments ECE Core Placement Preparation Roadmap 2026',
    content: 'Comprehensive 8-week structured roadmap covering Digital Electronics (Rabaey), Static Timing Analysis, Verilog HDL, Microprocessors 8085/8086, and C Pointers for core hardware roles.',
    branch: 'ECE',
    company: 'Qualcomm',
    topic: 'Core Electronics & VLSI',
    tags: ['#CheatSheet', '#Roadmap', '#CoreJobs', '#VLSI'],
    author_name: 'Siddharth Rao',
    author_college: 'IIT Delhi',
    author_role: 'Senior Hardware Architect Alum',
    is_verified_senior: true,
    created_at: '3 days ago',
    upvotes: 142,
    answers: [
      {
        id: 'ans-5',
        author_name: 'Vikram Joshi',
        author_role: '3rd Year ECE',
        author_college: 'BITS Pilani',
        is_verified_senior: false,
        content: 'This roadmap saved my preparation! The timing analysis section was spot on.',
        upvotes: 15,
        is_best_answer: true,
        created_at: '2 days ago'
      }
    ]
  },
  {
    id: 'post-4',
    category: 'questions',
    title: 'Google Software Engineering Intern (STEP/SWE): How to prepare for Graphs & Dynamic Programming in 4 weeks?',
    content: 'Applied for Google SWE intern. I am comfortable with basic Data Structures, but struggle with Hard DP on Trees and Graph Shortest Path algorithms. What problems are a must-solve?',
    branch: 'CSE',
    company: 'Google',
    topic: 'DSA & Coding',
    tags: ['#Internship', '#DSA', '#Google', '#CodingRound'],
    author_name: 'Rohit Mehta',
    author_college: 'IIT Bombay',
    author_role: '2nd Year CSE',
    is_verified_senior: false,
    created_at: '5 hours ago',
    upvotes: 56,
    answers: [
      {
        id: 'ans-6',
        author_name: 'Aarav Sharma',
        author_role: '4th Year CSE (Cleared Google STEP)',
        author_college: 'IIT Bombay',
        is_verified_senior: true,
        content: 'For Google, focus on Graph Traversals (BFS/DFS), Dijkstra, Topological Sort, and Disjoint Set Union (DSU). For DP: Knapsack patterns, LCS, and Matrix Chain Multiplication. Practice articulating your thought process out loud while coding!',
        upvotes: 62,
        is_best_answer: true,
        created_at: '3 hours ago'
      }
    ]
  },
  {
    id: 'post-5',
    category: 'experiences',
    title: 'Microsoft Off-Campus SDE Drive 2026: Online Assessment & 3 Technical Rounds',
    content: 'Full writeup of the 3 technical rounds focusing on Binary Trees, System Design basics (LRU Cache), and OOP principles.',
    branch: 'CSE',
    company: 'Microsoft',
    topic: 'DSA & Coding',
    tags: ['#OffCampus', '#SDE1', '#Microsoft', '#SystemDesign'],
    author_name: 'Neha Kapoor',
    author_college: 'IIT Delhi',
    author_role: 'Verified Senior',
    is_verified_senior: true,
    created_at: '4 days ago',
    upvotes: 110,
    answers: []
  }
];

const BRANCH_OPTIONS = ['All Branches', 'ECE', 'CSE', 'EE', 'ME', 'Civil', 'IT', 'Chemical'];
const COMPANY_OPTIONS = ['All Companies', 'Qualcomm', 'Google', 'Microsoft', 'Amazon', 'Texas Instruments', 'Goldman Sachs', 'TCS', 'Uber'];
const TOPIC_OPTIONS = ['All Topics', 'DSA & Coding', 'Core Electronics & VLSI', 'System Design', 'Core Mechanical/Civil', 'Aptitude & HR', 'Resumes & Portfolio'];
const TAG_OPTIONS = ['All Tags', '#InterviewRound', '#OffCampus', '#OnCampus', '#PPO', '#Internship', '#CheatSheet', '#Roadmap'];

export const PlacementTalksPage: React.FC = () => {
  const { user } = useAuth();
  
  // Active Category Tab
  const [activeCategory, setActiveCategory] = useState<'questions' | 'experiences' | 'guides'>('questions');
  
  // Filters & Search
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBranch, setSelectedBranch] = useState('All Branches');
  const [selectedCompany, setSelectedCompany] = useState('All Companies');
  const [selectedTopic, setSelectedTopic] = useState('All Topics');
  const [selectedTag, setSelectedTag] = useState('All Tags');
  const [sortBy, setSortBy] = useState<'newest' | 'helpful' | 'unanswered'>('newest');

  // Posts State
  const [posts, setPosts] = useState<PlacementPost[]>(INITIAL_POSTS);
  const [expandedPostId, setExpandedPostId] = useState<string | null>('post-1');
  const [newAnswerText, setNewAnswerText] = useState<{ [postId: string]: string }>({});

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalCategory, setModalCategory] = useState<'questions' | 'experiences' | 'guides'>('questions');
  const [modalTitle, setModalTitle] = useState('');
  const [modalContent, setModalContent] = useState('');
  const [modalBranch, setModalBranch] = useState('ECE');
  const [modalCompany, setModalCompany] = useState('Qualcomm');
  const [modalTopic, setModalTopic] = useState('Core Electronics & VLSI');
  const [modalTagInput, setModalTagInput] = useState('#InterviewRound');

  // Live Similar Posts Search for Modal
  const similarPosts = modalTitle.trim().length > 3
    ? posts.filter(p => p.title.toLowerCase().includes(modalTitle.toLowerCase().trim()))
    : [];

  // Submit New Post
  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!modalTitle.trim() || !modalContent.trim()) {
      alert('Please fill out both title and content for your post.');
      return;
    }

    const tagsArray = modalTagInput.split(',').map(t => t.trim()).filter(Boolean);
    if (!tagsArray.length) tagsArray.push('#PlacementTalks');

    const newPost: PlacementPost = {
      id: `post-${Date.now()}`,
      category: modalCategory,
      title: modalTitle,
      content: modalContent,
      branch: modalBranch,
      company: modalCompany,
      topic: modalTopic,
      tags: tagsArray,
      author_name: user?.full_name || 'Campus Student',
      author_college: user?.college_short || 'IIT Bombay',
      author_role: user?.role === 'senior' ? 'Verified Senior' : `${user?.branch || 'Engineering'} Student`,
      is_verified_senior: user?.is_college_verified || false,
      created_at: 'Just now',
      upvotes: 1,
      answers: []
    };

    setPosts([newPost, ...posts]);
    setIsModalOpen(false);
    setModalTitle('');
    setModalContent('');
    alert(`Your ${modalCategory.slice(0, -1)} has been published to 🎯 Placement Talks!`);
  };

  // Upvote Post
  const handleUpvotePost = (postId: string) => {
    setPosts(prev => prev.map(p => p.id === postId ? { ...p, upvotes: p.upvotes + 1 } : p));
  };

  // Upvote Answer
  const handleUpvoteAnswer = (postId: string, answerId: string) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          answers: p.answers.map(a => a.id === answerId ? { ...a, upvotes: a.upvotes + 1 } : a)
        };
      }
      return p;
    }));
  };

  // Mark Best Answer
  const handleMarkBestAnswer = (postId: string, answerId: string) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          answers: p.answers.map(a => ({
            ...a,
            is_best_answer: a.id === answerId
          }))
        };
      }
      return p;
    }));
  };

  // Submit New Answer
  const handleAddAnswer = (postId: string) => {
    const text = newAnswerText[postId];
    if (!text || !text.trim()) return;

    const newAns: PlacementAnswer = {
      id: `ans-${Date.now()}`,
      author_name: user?.full_name || 'Student Contributor',
      author_role: user?.college_short ? `${user.college_short} Student` : 'Campus Member',
      author_college: user?.college_name || 'Verified College',
      is_verified_senior: true,
      content: text.trim(),
      upvotes: 1,
      is_best_answer: false,
      created_at: 'Just now'
    };

    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          answers: [...p.answers, newAns]
        };
      }
      return p;
    }));

    setNewAnswerText(prev => ({ ...prev, [postId]: '' }));
  };

  // Filter Posts
  const filteredPosts = posts.filter(post => {
    // Category match
    if (post.category !== activeCategory) return false;

    // Search query match
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchesSearch = 
        post.title.toLowerCase().includes(q) ||
        post.content.toLowerCase().includes(q) ||
        post.company.toLowerCase().includes(q) ||
        post.tags.some(t => t.toLowerCase().includes(q));
      if (!matchesSearch) return false;
    }

    // Branch filter
    if (selectedBranch !== 'All Branches' && post.branch !== selectedBranch) return false;

    // Company filter
    if (selectedCompany !== 'All Companies' && post.company !== selectedCompany) return false;

    // Topic filter
    if (selectedTopic !== 'All Topics' && post.topic !== selectedTopic) return false;

    // Tag filter
    if (selectedTag !== 'All Tags' && !post.tags.includes(selectedTag)) return false;

    return true;
  }).sort((a, b) => {
    if (sortBy === 'helpful') return b.upvotes - a.upvotes;
    if (sortBy === 'unanswered') return a.answers.length - b.answers.length;
    return 0; // Newest by default order
  });

  return (
    <div className="space-y-8 animate-fade-in pb-16">
      
      {/* 1. HERO BRANDING & INTRO HEADER */}
      <div className="editorial-card-yellow rounded-3xl p-6 sm:p-10 border-3 border-black shadow-neo-lg space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-black text-white text-xs font-black uppercase tracking-wider rounded-md shadow-neo-sm">
            <Target className="w-4 h-4 text-yellow-400" />
            <span>Structured Knowledge Community</span>
          </div>

          <Badge variant="pink" icon={<Sparkles className="w-3.5 h-3.5" />}>
            Verified Student & Senior Contributions
          </Badge>
        </div>

        <div className="space-y-2">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-black font-sans uppercase tracking-tight leading-tight">
            🎯 PLACEMENT TALKS
          </h1>
          <p className="text-base sm:text-lg text-black font-semibold max-w-3xl leading-relaxed">
            A structured placement knowledge base, Q&A, and interview repository. Search verified company experiences, technical round questions, and preparation roadmaps contributed by seniors.
          </p>
        </div>

        {/* Category Selector Tabs (Questions | Experiences | Guides) */}
        <div className="pt-4 border-t-2 border-black/20 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 bg-white p-1.5 rounded-2xl border-2 border-black shadow-neo">
            <button
              onClick={() => setActiveCategory('questions')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-extrabold transition-all border-2 ${
                activeCategory === 'questions'
                  ? 'bg-black text-white border-black shadow-neo-sm'
                  : 'bg-transparent text-black border-transparent hover:bg-neutral-100'
              }`}
            >
              <MessageSquare className="w-4 h-4 text-yellow-300" />
              <span>Questions</span>
              <span className="ml-1 px-1.5 py-0.5 rounded text-[10px] bg-yellow-400 text-black font-black">
                {posts.filter(p => p.category === 'questions').length}
              </span>
            </button>

            <button
              onClick={() => setActiveCategory('experiences')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-extrabold transition-all border-2 ${
                activeCategory === 'experiences'
                  ? 'bg-black text-white border-black shadow-neo-sm'
                  : 'bg-transparent text-black border-transparent hover:bg-neutral-100'
              }`}
            >
              <Award className="w-4 h-4 text-pink-300" />
              <span>Placement Experiences</span>
              <span className="ml-1 px-1.5 py-0.5 rounded text-[10px] bg-pink-400 text-black font-black">
                {posts.filter(p => p.category === 'experiences').length}
              </span>
            </button>

            <button
              onClick={() => setActiveCategory('guides')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-extrabold transition-all border-2 ${
                activeCategory === 'guides'
                  ? 'bg-black text-white border-black shadow-neo-sm'
                  : 'bg-transparent text-black border-transparent hover:bg-neutral-100'
              }`}
            >
              <BookOpen className="w-4 h-4 text-cyan-300" />
              <span>Preparation Guides</span>
              <span className="ml-1 px-1.5 py-0.5 rounded text-[10px] bg-cyan-400 text-black font-black">
                {posts.filter(p => p.category === 'guides').length}
              </span>
            </button>
          </div>

          <Button variant="primary" size="lg" onClick={() => setIsModalOpen(true)} leftIcon={<Plus className="w-5 h-5" />}>
            Ask Question / Share
          </Button>
        </div>
      </div>

      {/* 2. DYNAMIC COMBINATION INDICATOR BANNER */}
      <div className="bg-white rounded-2xl p-4 border-2 border-black shadow-neo flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs font-extrabold text-black">
          <span className="px-2 py-1 bg-black text-white rounded border border-black font-mono">ACTIVE MATRIX</span>
          <span className="text-amber-600 font-black">
            {selectedBranch} × {selectedCompany}
          </span>
          <span>→</span>
          <span className="capitalize font-black underline decoration-2 decoration-hero-yellow">
            {activeCategory === 'questions' ? 'Questions' : activeCategory === 'experiences' ? 'Experiences' : 'Guides'}
          </span>
        </div>

        <div className="flex items-center gap-3 text-xs font-bold text-neutral-600">
          <span>Sort By:</span>
          {(['newest', 'helpful', 'unanswered'] as const).map((sort) => (
            <button
              key={sort}
              onClick={() => setSortBy(sort)}
              className={`px-3 py-1 rounded-lg border border-black font-black uppercase text-[10px] transition-all ${
                sortBy === sort ? 'bg-black text-white shadow-neo-sm' : 'bg-neutral-100 text-black hover:bg-neutral-200'
              }`}
            >
              {sort}
            </button>
          ))}
        </div>
      </div>

      {/* 3. FILTERS & SEARCH CONTROLS */}
      <div className="editorial-card rounded-2xl p-5 border-2 border-black space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          
          {/* Search Input */}
          <div className="md:col-span-2 relative">
            <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search placement questions, Verilog, Google, STA..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border-2 border-black rounded-xl pl-9 pr-3 py-2 text-xs font-extrabold text-black focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          {/* Branch Filter */}
          <div>
            <select
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value)}
              className="w-full bg-white border-2 border-black rounded-xl px-3 py-2 text-xs font-extrabold text-black focus:outline-none"
            >
              {BRANCH_OPTIONS.map(b => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>

          {/* Company Filter */}
          <div>
            <select
              value={selectedCompany}
              onChange={(e) => setSelectedCompany(e.target.value)}
              className="w-full bg-white border-2 border-black rounded-xl px-3 py-2 text-xs font-extrabold text-black focus:outline-none"
            >
              {COMPANY_OPTIONS.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Topic Filter */}
          <div>
            <select
              value={selectedTopic}
              onChange={(e) => setSelectedTopic(e.target.value)}
              className="w-full bg-white border-2 border-black rounded-xl px-3 py-2 text-xs font-extrabold text-black focus:outline-none"
            >
              {TOPIC_OPTIONS.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-neutral-200 text-xs font-extrabold">
          <span className="text-neutral-500 font-bold mr-1">Popular Tags:</span>
          {TAG_OPTIONS.map(tag => (
            <button
              key={tag}
              onClick={() => setSelectedTag(selectedTag === tag ? 'All Tags' : tag)}
              className={`px-2.5 py-1 rounded-lg border text-[11px] font-black transition-all ${
                selectedTag === tag
                  ? 'bg-black text-white border-black'
                  : 'bg-neutral-100 text-black border-neutral-300 hover:border-black'
              }`}
            >
              {tag}
            </button>
          ))}
          {(selectedBranch !== 'All Branches' || selectedCompany !== 'All Companies' || selectedTopic !== 'All Topics' || selectedTag !== 'All Tags' || searchQuery) && (
            <button
              onClick={() => {
                setSelectedBranch('All Branches');
                setSelectedCompany('All Companies');
                setSelectedTopic('All Topics');
                setSelectedTag('All Tags');
                setSearchQuery('');
              }}
              className="ml-auto text-xs font-black text-amber-700 underline hover:text-black"
            >
              Clear Filters
            </button>
          )}
        </div>
      </div>

      {/* 4. POSTS FEED LISTING */}
      <div className="space-y-6">
        {filteredPosts.length === 0 ? (
          <div className="editorial-card rounded-3xl p-12 text-center border-2 border-black space-y-4">
            <AlertTriangle className="w-10 h-10 text-amber-500 mx-auto" />
            <h3 className="text-xl font-extrabold text-black">No matching placement discussions found</h3>
            <p className="text-xs font-semibold text-neutral-600 max-w-md mx-auto">
              Be the first to ask a structured question or share your experience for {selectedBranch} × {selectedCompany}!
            </p>
            <Button variant="primary" onClick={() => setIsModalOpen(true)}>
              Ask a Structured Question
            </Button>
          </div>
        ) : (
          filteredPosts.map((post) => {
            const isExpanded = expandedPostId === post.id;
            const hasAnswers = post.answers.length > 0;

            return (
              <div 
                key={post.id} 
                className={`editorial-card rounded-3xl border-3 border-black transition-all overflow-hidden ${
                  isExpanded ? 'shadow-neo-lg bg-white' : 'hover:border-black shadow-neo-sm'
                }`}
              >
                
                {/* Post Header & Badges */}
                <div className="p-6 sm:p-8 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="yellow">{post.branch}</Badge>
                      <Badge variant="pink">{post.company}</Badge>
                      <span className="px-2 py-0.5 rounded border border-black bg-neutral-100 text-black text-[10px] font-black uppercase">
                        {post.topic}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-bold text-neutral-500">
                      <span>{post.created_at}</span>
                      <span>·</span>
                      <span className="font-extrabold text-black">{post.author_college}</span>
                    </div>
                  </div>

                  {/* Post Title */}
                  <h2 
                    onClick={() => setExpandedPostId(isExpanded ? null : post.id)}
                    className="text-xl sm:text-2xl font-black text-black hover:text-amber-600 transition-colors cursor-pointer leading-snug"
                  >
                    {post.title}
                  </h2>

                  {/* Post Body Content */}
                  <p className="text-sm font-medium text-neutral-800 leading-relaxed">
                    {post.content}
                  </p>

                  {/* Post Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {post.tags.map((t, idx) => (
                      <span key={idx} className="text-[11px] font-extrabold text-amber-700 bg-amber-50 border border-amber-300 px-2 py-0.5 rounded">
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Author Bar & Action Footer */}
                  <div className="pt-4 border-t-2 border-neutral-100 flex flex-wrap items-center justify-between gap-4">
                    
                    {/* Author Badge */}
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center font-black text-xs border border-black shadow-neo-sm">
                        {post.author_name.charAt(0)}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-extrabold text-black">{post.author_name}</span>
                          {post.is_verified_senior && (
                            <span title="Verified Senior">
                              <ShieldCheck className="w-4 h-4 text-emerald-600" />
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] font-bold text-neutral-500">{post.author_role}</span>
                      </div>
                    </div>

                    {/* Interactive Buttons */}
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleUpvotePost(post.id)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-2 border-black bg-neutral-50 hover:bg-yellow-300 text-black text-xs font-black transition-all shadow-neo-sm"
                      >
                        <ThumbsUp className="w-3.5 h-3.5" />
                        <span>Helpful ({post.upvotes})</span>
                      </button>

                      <button
                        onClick={() => setExpandedPostId(isExpanded ? null : post.id)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-2 border-black text-xs font-black transition-all ${
                          isExpanded ? 'bg-black text-white' : 'bg-hero-yellow text-black hover:bg-yellow-400'
                        }`}
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>{post.answers.length} Answers</span>
                        {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>
                    </div>

                  </div>
                </div>

                {/* 5. EXPANDABLE ANSWERS & COMMUNITY CONTRIBUTIONS */}
                {isExpanded && (
                  <div className="bg-neutral-50 border-t-3 border-black p-6 sm:p-8 space-y-6">
                    <div className="flex items-center justify-between border-b-2 border-black/20 pb-3">
                      <h3 className="text-sm font-extrabold uppercase tracking-wider text-black flex items-center gap-2">
                        <span>💬 Community Answers ({post.answers.length})</span>
                      </h3>
                      <span className="text-xs font-bold text-neutral-500">
                        Voluntary contributions by campus seniors & peers
                      </span>
                    </div>

                    {/* Answers List */}
                    <div className="space-y-4">
                      {!hasAnswers ? (
                        <p className="text-xs font-bold text-neutral-500 italic py-2">
                          No answers submitted yet. Be the first senior or student to contribute an answer below!
                        </p>
                      ) : (
                        post.answers.map((ans) => (
                          <div 
                            key={ans.id}
                            className={`p-5 rounded-2xl border-2 border-black space-y-3 ${
                              ans.is_best_answer ? 'bg-amber-50 border-amber-500 shadow-neo-sm' : 'bg-white'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-3">
                              <div className="flex items-center gap-2">
                                <div className="w-7 h-7 rounded-full bg-hero-yellow text-black flex items-center justify-center font-black text-xs border border-black">
                                  {ans.author_name.charAt(0)}
                                </div>
                                <div>
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-xs font-black text-black">{ans.author_name}</span>
                                    {ans.is_verified_senior && (
                                      <Badge variant="black">Verified Senior</Badge>
                                    )}
                                    {ans.is_best_answer && (
                                      <span className="bg-emerald-500 text-white text-[10px] font-black px-2 py-0.5 rounded border border-black flex items-center gap-1 shadow-neo-sm">
                                        ⭐ Best Answer
                                      </span>
                                    )}
                                  </div>
                                  <span className="text-[10px] font-bold text-neutral-500">{ans.author_college} · {ans.author_role}</span>
                                </div>
                              </div>

                              <span className="text-[10px] font-bold text-neutral-400">{ans.created_at}</span>
                            </div>

                            <p className="text-xs font-semibold text-neutral-800 leading-relaxed pl-1">
                              {ans.content}
                            </p>

                            <div className="flex items-center justify-between pt-2 border-t border-neutral-100">
                              <button
                                onClick={() => handleUpvoteAnswer(post.id, ans.id)}
                                className="flex items-center gap-1 text-xs font-black text-black hover:text-amber-600"
                              >
                                <ThumbsUp className="w-3.5 h-3.5" />
                                <span>Helpful ({ans.upvotes})</span>
                              </button>

                              {!ans.is_best_answer && (
                                <button
                                  onClick={() => handleMarkBestAnswer(post.id, ans.id)}
                                  className="text-[11px] font-extrabold text-emerald-700 hover:underline"
                                >
                                  Mark as Best Answer
                                </button>
                              )}
                            </div>
                          </div>
                        ))
                      )}
                    </div>

                    {/* Submit Answer Input Box */}
                    <div className="pt-4 border-t-2 border-black/20 space-y-3">
                      <h4 className="text-xs font-extrabold uppercase text-black">
                        Contribute your answer or tip:
                      </h4>
                      <div className="flex gap-2">
                        <textarea
                          rows={2}
                          placeholder="Type your structured answer, interview tip, or resource link..."
                          value={newAnswerText[post.id] || ''}
                          onChange={(e) => setNewAnswerText({ ...newAnswerText, [post.id]: e.target.value })}
                          className="w-full p-3 text-xs font-semibold bg-white border-2 border-black rounded-xl focus:outline-none focus:ring-2 focus:ring-black"
                        />
                      </div>
                      <div className="flex justify-end">
                        <Button 
                          variant="yellow" 
                          size="sm" 
                          onClick={() => handleAddAnswer(post.id)}
                          rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                        >
                          Submit Answer (+30 XP)
                        </Button>
                      </div>
                    </div>

                  </div>
                )}

              </div>
            );
          })
        )}
      </div>

      {/* 6. ASK / POST STRUCTURED QUESTION MODAL WITH DUPLICATE WARNING */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full border-3 border-black shadow-neo-lg p-6 sm:p-8 space-y-6 animate-fade-in relative max-h-[90vh] overflow-y-auto">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b-2 border-black pb-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-hero-yellow border-2 border-black flex items-center justify-center font-black">
                  🎯
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-black font-sans uppercase">
                    Post to Placement Talks
                  </h3>
                  <p className="text-xs font-bold text-neutral-600">
                    Structured Q&A format to help students & build a reusable knowledge base.
                  </p>
                </div>
              </div>

              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-lg border-2 border-black hover:bg-neutral-100"
              >
                <X className="w-5 h-5 text-black" />
              </button>
            </div>

            <form onSubmit={handleCreatePost} className="space-y-4">
              
              {/* Category Selector */}
              <div>
                <label className="block text-xs font-black uppercase mb-1 text-black">Type of Content *</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setModalCategory('questions')}
                    className={`p-2.5 text-xs font-extrabold rounded-xl border-2 text-center transition-all ${
                      modalCategory === 'questions' ? 'bg-black text-white border-black' : 'bg-neutral-50 text-black border-neutral-300'
                    }`}
                  >
                    💬 Question
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalCategory('experiences')}
                    className={`p-2.5 text-xs font-extrabold rounded-xl border-2 text-center transition-all ${
                      modalCategory === 'experiences' ? 'bg-black text-white border-black' : 'bg-neutral-50 text-black border-neutral-300'
                    }`}
                  >
                    📜 Experience
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalCategory('guides')}
                    className={`p-2.5 text-xs font-extrabold rounded-xl border-2 text-center transition-all ${
                      modalCategory === 'guides' ? 'bg-black text-white border-black' : 'bg-neutral-50 text-black border-neutral-300'
                    }`}
                  >
                    📚 Guide
                  </button>
                </div>
              </div>

              {/* Title Input */}
              <div>
                <label className="block text-xs font-black uppercase mb-1 text-black">
                  Title / Main Question *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Qualcomm ECE Round 2 Digital Logic & Verilog questions asked?"
                  value={modalTitle}
                  onChange={(e) => setModalTitle(e.target.value)}
                  className="w-full p-3 text-xs font-bold bg-white border-2 border-black rounded-xl focus:outline-none focus:ring-2 focus:ring-black"
                  required
                />
              </div>

              {/* LIVE SIMILAR QUESTIONS / DUPLICATE DETECTOR WARNING */}
              {similarPosts.length > 0 && (
                <div className="p-4 bg-amber-50 border-2 border-amber-500 rounded-2xl space-y-2 animate-fade-in">
                  <div className="flex items-center gap-2 text-amber-800 font-extrabold text-xs">
                    <AlertTriangle className="w-4 h-4 shrink-0 text-amber-600" />
                    <span>⚠️ Similar existing questions found (Check before posting to prevent duplicates):</span>
                  </div>
                  <ul className="space-y-1 pl-6 list-disc text-xs text-neutral-800 font-semibold">
                    {similarPosts.map(p => (
                      <li key={p.id} className="hover:underline cursor-pointer" onClick={() => setExpandedPostId(p.id)}>
                        {p.title} <span className="text-[10px] text-amber-700 font-bold">({p.answers.length} answers)</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Matrix Options (Branch + Company + Topic) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-black uppercase mb-1 text-black">Branch *</label>
                  <select
                    value={modalBranch}
                    onChange={(e) => setModalBranch(e.target.value)}
                    className="w-full p-2.5 text-xs font-bold bg-white border-2 border-black rounded-xl"
                  >
                    {BRANCH_OPTIONS.filter(b => b !== 'All Branches').map(b => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-black uppercase mb-1 text-black">Company *</label>
                  <select
                    value={modalCompany}
                    onChange={(e) => setModalCompany(e.target.value)}
                    className="w-full p-2.5 text-xs font-bold bg-white border-2 border-black rounded-xl"
                  >
                    {COMPANY_OPTIONS.filter(c => c !== 'All Companies').map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-black uppercase mb-1 text-black">Topic *</label>
                  <select
                    value={modalTopic}
                    onChange={(e) => setModalTopic(e.target.value)}
                    className="w-full p-2.5 text-xs font-bold bg-white border-2 border-black rounded-xl"
                  >
                    {TOPIC_OPTIONS.filter(t => t !== 'All Topics').map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Tags Input */}
              <div>
                <label className="block text-xs font-black uppercase mb-1 text-black">
                  Tags (Comma Separated)
                </label>
                <input
                  type="text"
                  placeholder="#InterviewRound, #OnCampus, #Verilog, #SetupHold"
                  value={modalTagInput}
                  onChange={(e) => setModalTagInput(e.target.value)}
                  className="w-full p-2.5 text-xs font-bold bg-white border-2 border-black rounded-xl"
                />
              </div>

              {/* Content / Details Input */}
              <div>
                <label className="block text-xs font-black uppercase mb-1 text-black">
                  Detailed Description *
                </label>
                <textarea
                  rows={4}
                  placeholder="Provide context, specific topics, questions asked during rounds, or interview experience details..."
                  value={modalContent}
                  onChange={(e) => setModalContent(e.target.value)}
                  className="w-full p-3 text-xs font-semibold bg-white border-2 border-black rounded-xl focus:outline-none focus:ring-2 focus:ring-black"
                  required
                />
              </div>

              {/* Submit CTA */}
              <div className="pt-2 flex items-center justify-end gap-3 border-t border-neutral-200">
                <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Publish Post (+20 XP)
                </Button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
};
