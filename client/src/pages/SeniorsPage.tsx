import React, { useState } from 'react';
import { Users, MessageSquare, ShieldCheck, Building2, CheckCircle2, Award, Star } from 'lucide-react';
import { SeniorCard } from '../components/seniors/SeniorCard';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { useAuth } from '../context/AuthContext';

export interface SeniorsPageProps {
  onOpenAskSenior: () => void;
}

export const SeniorsPage: React.FC<SeniorsPageProps> = ({ onOpenAskSenior }) => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'seniors' | 'qa'>('seniors');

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
      bio: '4th year CSE student at IIT Bombay. Cleared Google STEP & Summer Internship. Happy to help juniors with DSA roadmap and placement prep!'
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

  const [questions, setQuestions] = useState([
    {
      id: 'q-201',
      title: 'How should I prepare for CS201 Data Structures Mid-Sem exam at IIT Bombay?',
      body: 'Looking for advice on topic weightage between Trees, Graphs, and Heaps. Which reference textbook or professor slides should I focus on most?',
      category: 'Exams',
      author_name: 'Vikram Mehta (2nd Yr CSE)',
      helpful_count: 14,
      created_at: '2 days ago',
      answer: 'Focus 60% of your time on Tree traversals (AVL, Red-Black balancing logic) and Graph DFS/BFS applications. Professor slides are primary, but solve past 3 years PYQs available on StudySwap!'
    }
  ]);

  const handleAskQuestion = (seniorId: string) => {
    onOpenAskSenior();
  };

  const handleRequestInteraction = (seniorId: string) => {
    alert(`1-on-1 Guidance Request sent to Senior! You will be notified upon confirmation.`);
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="editorial-card-pink rounded-3xl p-6 sm:p-10 border-3 border-black shadow-neo-lg flex flex-wrap items-center justify-between gap-4">
        <div>
          <Badge variant="black">Campus Mentorship Network</Badge>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-black font-sans uppercase tracking-tight mt-2">
            ASK SOMEONE WHO'S BEEN THERE.
          </h1>
          <p className="text-sm font-semibold text-black mt-1 max-w-2xl">
            Direct college-restricted mentorship: Questions are routed exclusively to verified seniors of {user?.college_name || 'your college'}.
          </p>
        </div>

        <Button variant="yellow" size="lg" onClick={onOpenAskSenior} leftIcon={<MessageSquare className="w-4 h-4" />}>
          Ask a Verified Senior
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-3 border-b-2 border-black pb-3">
        <button
          onClick={() => setActiveTab('seniors')}
          className={`px-4 py-2 rounded-xl text-xs font-black transition-all border-2 border-black ${
            activeTab === 'seniors'
              ? 'bg-black text-white shadow-neo-sm'
              : 'bg-white text-black hover:bg-neutral-100'
          }`}
        >
          Active Seniors ({seniors.length})
        </button>
        <button
          onClick={() => setActiveTab('qa')}
          className={`px-4 py-2 rounded-xl text-xs font-black transition-all border-2 border-black ${
            activeTab === 'qa'
              ? 'bg-hero-yellow text-black shadow-neo-sm'
              : 'bg-white text-black hover:bg-neutral-100'
          }`}
        >
          Campus Q&A Knowledgebase ({questions.length})
        </button>
      </div>

      {/* Seniors List */}
      {activeTab === 'seniors' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {seniors.map(senior => (
            <SeniorCard
              key={senior.user_id}
              {...senior}
              onAskQuestion={handleAskQuestion}
              onRequestInteraction={handleRequestInteraction}
            />
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {questions.map(q => (
            <Card key={q.id} className="p-6 border-2 border-black">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="yellow">{q.category}</Badge>
                <span className="text-xs font-bold text-neutral-500">{q.created_at}</span>
              </div>
              <h3 className="text-xl font-extrabold text-black mt-2 font-sans">{q.title}</h3>
              <p className="text-xs font-semibold text-neutral-700 mt-1">{q.body}</p>
              
              {q.answer && (
                <div className="mt-4 p-4 rounded-xl bg-yellow-100 border-2 border-black text-xs space-y-2">
                  <div className="flex items-center justify-between text-black font-extrabold">
                    <span>Verified Senior Answer</span>
                    <span className="text-[11px] font-bold text-black">👍 {q.helpful_count} Marked Helpful</span>
                  </div>
                  <p className="text-black font-medium leading-relaxed">{q.answer}</p>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
