import React, { useState, useEffect } from 'react';
import { Users, MessageSquare, ShieldCheck, Building2, CheckCircle2, Award, Star, Filter, ThumbsUp, Sparkles, Send } from 'lucide-react';
import { SeniorCard } from '../components/seniors/SeniorCard';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { useAuth } from '../context/AuthContext';
import { MASTER_BRANCHES, AcademicQuery } from '../types/academic';

export interface SeniorsPageProps {
  onOpenAskSenior: () => void;
}

export const SeniorsPage: React.FC<SeniorsPageProps> = ({ onOpenAskSenior }) => {
  const { user, addPoints } = useAuth();
  const [activeTab, setActiveTab] = useState<'seniors' | 'qa'>('qa');

  // Branch & Year filters
  const [selectedBranchId, setSelectedBranchId] = useState(user?.branch_id || MASTER_BRANCHES[0].id);
  const [selectedYear, setSelectedYear] = useState<number>(user?.current_year || 2);
  const [replyInput, setReplyInput] = useState<Record<string, string>>({});

  useEffect(() => {
    if (user?.branch_id) setSelectedBranchId(user.branch_id);
    if (user?.current_year) setSelectedYear(user.current_year);
  }, [user?.branch_id, user?.current_year]);

  const [seniors] = useState([
    {
      user_id: 'usr-senior-1',
      full_name: 'Aarav Sharma',
      avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
      college_id: 'c1000000-0000-0000-0000-000000000001',
      college_name: 'IIT Bombay',
      branch: 'Computer Science & Eng',
      graduation_year: 2027,
      expertise: ['Data Structures', 'Competitive Programming', 'SDE Internships', 'Operating Systems'],
      availability_status: 'AVAILABLE' as const,
      total_helped: 38,
      rating: 4.9,
      bio: '4th year CSE student at IIT Bombay. Cleared Google Summer Internship. Happy to help juniors with DSA roadmap and placement prep!'
    },
    {
      user_id: 'usr-senior-2',
      full_name: 'Ananya Verma',
      avatar_url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80',
      college_id: 'c1000000-0000-0000-0000-000000000001',
      college_name: 'IIT Bombay',
      branch: 'Electronics Engineering',
      graduation_year: 2026,
      expertise: ['Digital Electronics', 'VLSI Design', 'Core Electronics', 'Campus Clubs'],
      availability_status: 'LIMITED' as const,
      total_helped: 24,
      rating: 4.85,
      bio: 'Final year ECE student at IITB. Passionate about signal processing & hardware design.'
    }
  ]);

  const [questions, setQuestions] = useState<AcademicQuery[]>([
    {
      id: 'q-201',
      user_id: 'usr-student-2',
      author_name: 'Vikram Mehta',
      author_college: 'IIT Bombay',
      branch_id: 'b1000000-0000-0000-0000-000000000001',
      branch_code: 'CSE',
      year: 2,
      subject_name: 'Data Structures & Algorithms',
      title: 'How should I prepare for CS201 Data Structures Mid-Sem exam at IIT Bombay?',
      description: 'Looking for advice on topic weightage between Trees, Graphs, and Heaps. Which reference textbook or professor slides should I focus on most?',
      status: 'open',
      upvotes_count: 14,
      created_at: '2 hours ago',
      replies: [
        {
          id: 'rep-1',
          query_id: 'q-201',
          user_id: 'usr-senior-1',
          author_name: 'Aarav Sharma (Senior)',
          author_role: 'Senior',
          content: 'Focus 60% of your time on Tree traversals (AVL, Red-Black balancing logic) and Graph DFS/BFS applications. Solve past 3 years PYQs available on StudySwap notes section!',
          is_accepted: true,
          upvotes_count: 8,
          created_at: '1 hour ago'
        }
      ]
    },
    {
      id: 'q-202',
      user_id: 'usr-student-3',
      author_name: 'Rahul Nair',
      author_college: 'NIT Trichy',
      branch_id: 'b1000000-0000-0000-0000-000000000001',
      branch_code: 'CSE',
      year: 2,
      subject_name: 'Operating Systems',
      title: 'Best way to understand Peterson Algorithm and Semaphore Race Conditions?',
      description: 'Struggling with thread synchronization and critical section problem proofs. Any good diagrams or visual resources?',
      status: 'open',
      upvotes_count: 9,
      created_at: '4 hours ago',
      replies: []
    },
    {
      id: 'q-203',
      user_id: 'usr-student-4',
      author_name: 'Simran Kaur',
      author_college: 'IIT Delhi',
      branch_id: 'b1000000-0000-0000-0000-000000000002',
      branch_code: 'ECE',
      year: 2,
      subject_name: 'Electronic Circuits & Devices',
      title: 'How to quickly analyze BJT Small-Signal Hybrid-Pi models for Midsem?',
      description: 'I keep getting confused on input/output impedance equations when bypass capacitor is removed.',
      status: 'open',
      upvotes_count: 6,
      created_at: '1 day ago',
      replies: []
    }
  ]);

  const handleUpvote = (queryId: string) => {
    setQuestions(prev => prev.map(q => q.id === queryId ? { ...q, upvotes_count: q.upvotes_count + 1 } : q));
  };

  const handlePostReply = (queryId: string) => {
    const text = replyInput[queryId];
    if (!text || !text.trim()) return;

    const newReply = {
      id: `rep-${Date.now()}`,
      query_id: queryId,
      user_id: user?.id || 'usr-me',
      author_name: `${user?.full_name || 'Verified Student'} (${user?.college_short || 'IITB'})`,
      author_role: 'Senior',
      content: text,
      is_accepted: false,
      upvotes_count: 0,
      created_at: 'Just now'
    };

    setQuestions(prev => prev.map(q => {
      if (q.id === queryId) {
        return {
          ...q,
          replies: [...(q.replies || []), newReply]
        };
      }
      return q;
    }));

    addPoints(30, 'Answered Junior Question');
    setReplyInput(prev => ({ ...prev, [queryId]: '' }));
    alert('Answer posted! You earned +30 XP points.');
  };

  // Filter questions by branch and year
  const filteredQuestions = questions.filter(q => {
    if (selectedBranchId && q.branch_id !== selectedBranchId) return false;
    if (selectedYear && q.year !== selectedYear) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="editorial-card-pink rounded-3xl p-6 sm:p-8 border-3 border-black shadow-neo-lg flex flex-wrap items-center justify-between gap-4">
        <div>
          <Badge variant="black">Cross-College Senior Mentorship</Badge>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-black font-sans uppercase tracking-tight mt-2">
            Ask Someone Who's Been There.
          </h1>
          <p className="text-xs sm:text-sm font-bold text-black/90 mt-1 max-w-2xl">
            Get your engineering doubts answered by verified seniors across India's top colleges.
          </p>
        </div>

        <Button variant="yellow" size="lg" onClick={onOpenAskSenior} leftIcon={<MessageSquare className="w-4 h-4" />}>
          Post a Doubt / Question
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-3 border-b-2 border-[var(--border-main)] pb-3">
        <button
          onClick={() => setActiveTab('qa')}
          className={`px-4 py-2 rounded-xl text-xs font-black transition-all border-2 border-[var(--border-main)] ${
            activeTab === 'qa'
              ? 'bg-hero-yellow text-black shadow-neo-sm'
              : 'bg-[var(--bg-card)] text-[var(--text-main)] hover:bg-[var(--bg-card-secondary)]'
          }`}
        >
          Branch Doubts & Questions ({filteredQuestions.length})
        </button>
        <button
          onClick={() => setActiveTab('seniors')}
          className={`px-4 py-2 rounded-xl text-xs font-black transition-all border-2 border-[var(--border-main)] ${
            activeTab === 'seniors'
              ? 'bg-hero-yellow text-black shadow-neo-sm'
              : 'bg-[var(--bg-card)] text-[var(--text-main)] hover:bg-[var(--bg-card-secondary)]'
          }`}
        >
          Verified Campus Mentors ({seniors.length})
        </button>
      </div>

      {/* Q&A Tab */}
      {activeTab === 'qa' && (
        <div className="space-y-5">
          {/* Branch & Year Filter Dropdown Bar */}
          <div className="p-4 rounded-2xl border-2 border-[var(--border-main)] bg-[var(--bg-card)] shadow-neo-sm flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-black uppercase text-[var(--text-main)]">
              <Filter className="w-4 h-4 text-brand-500" />
              <span>Filter Doubts by Major & Year</span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <select
                value={selectedBranchId}
                onChange={(e) => setSelectedBranchId(e.target.value)}
                className="bg-[var(--bg-card-secondary)] text-[var(--text-main)] font-semibold rounded-xl px-3 py-1.5 text-xs border-2 border-[var(--border-main)] focus:outline-none focus:border-brand-500"
              >
                {MASTER_BRANCHES.map(b => (
                  <option key={b.id} value={b.id}>
                    {b.code} — {b.name}
                  </option>
                ))}
              </select>

              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(Number(e.target.value))}
                className="bg-[var(--bg-card-secondary)] text-[var(--text-main)] font-semibold rounded-xl px-3 py-1.5 text-xs border-2 border-[var(--border-main)] focus:outline-none focus:border-brand-500"
              >
                <option value={1}>1st Year</option>
                <option value={2}>2nd Year</option>
                <option value={3}>3rd Year</option>
                <option value={4}>4th Year</option>
              </select>
            </div>
          </div>

          {/* Doubts List */}
          {filteredQuestions.length > 0 ? (
            <div className="space-y-4">
              {filteredQuestions.map(q => (
                <Card key={q.id} className="p-5 sm:p-6 border-2 border-[var(--border-main)] bg-[var(--bg-card)] shadow-neo-sm space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs px-2 py-0.5 rounded font-mono font-bold bg-brand-500/20 text-brand-400">
                        {q.branch_code || 'CSE'} · Year {q.year}
                      </span>
                      {q.subject_name && (
                        <span className="text-xs font-bold text-[var(--text-sub)]">
                          {q.subject_name}
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] font-bold text-[var(--text-sub)]">{q.created_at}</span>
                  </div>

                  <div>
                    <h3 className="text-lg font-black text-[var(--text-main)] font-sans">{q.title}</h3>
                    <p className="text-xs font-medium text-[var(--text-sub)] mt-1">{q.description}</p>
                    <p className="text-[11px] font-bold text-brand-400 mt-1">Asked by {q.author_name} ({q.author_college})</p>
                  </div>

                  {/* Existing Replies */}
                  {q.replies && q.replies.length > 0 && (
                    <div className="space-y-2 pt-2">
                      {q.replies.map(rep => (
                        <div key={rep.id} className="p-3.5 rounded-xl bg-amber-500/10 border-2 border-amber-500/30 text-xs space-y-1">
                          <div className="flex items-center justify-between font-black text-amber-300">
                            <span className="flex items-center gap-1.5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                              <span>{rep.author_name}</span>
                            </span>
                            <span className="text-[10px] font-mono text-amber-400 font-bold">
                              👍 {rep.upvotes_count} Upvotes
                            </span>
                          </div>
                          <p className="text-[var(--text-main)] font-medium leading-relaxed">{rep.content}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Reply Input Box */}
                  <div className="pt-2 border-t border-[var(--border-main)] flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="Write an answer or helpful tip to help junior (+30 XP)..."
                      value={replyInput[q.id] || ''}
                      onChange={(e) => setReplyInput(prev => ({ ...prev, [q.id]: e.target.value }))}
                      onKeyDown={(e) => { if (e.key === 'Enter') handlePostReply(q.id); }}
                      className="flex-1 bg-[var(--bg-card-secondary)] text-[var(--text-main)] text-xs rounded-xl px-3 py-2 border-2 border-[var(--border-main)] focus:outline-none focus:border-brand-500 font-medium"
                    />
                    <Button variant="yellow" size="sm" onClick={() => handlePostReply(q.id)} rightIcon={<Send className="w-3.5 h-3.5" />}>
                      Reply
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center rounded-3xl border-2 border-dashed border-[var(--border-main)] bg-[var(--bg-card)] space-y-3">
              <MessageSquare className="w-10 h-10 text-brand-400 mx-auto" />
              <h3 className="text-base font-black text-[var(--text-main)]">
                No active questions in this branch & year
              </h3>
              <p className="text-xs text-[var(--text-sub)] max-w-md mx-auto">
                Have a doubt in your engineering curriculum? Ask now and verified seniors will help you out!
              </p>
              <Button variant="yellow" size="sm" onClick={onOpenAskSenior}>
                Ask a Doubt
              </Button>
            </div>
          )}
        </div>
      )}

      {/* Seniors Tab */}
      {activeTab === 'seniors' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {seniors.map(senior => (
            <SeniorCard
              key={senior.user_id}
              {...senior}
              onAskQuestion={() => onOpenAskSenior()}
              onRequestInteraction={() => alert('1-on-1 Mentorship Request Sent!')}
            />
          ))}
        </div>
      )}
    </div>
  );
};
