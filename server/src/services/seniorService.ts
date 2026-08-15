import { Question, Answer } from '../types';

export interface SeniorItem {
  user_id: string;
  full_name: string;
  avatar_url: string;
  college_id: string;
  college_name: string;
  branch: string;
  graduation_year: number;
  expertise: string[];
  availability_status: 'AVAILABLE' | 'LIMITED' | 'NOT_ACCEPTING';
  total_helped: number;
  rating: number;
  bio: string;
}

export const mockSeniors: SeniorItem[] = [
  {
    user_id: 'usr-senior-1',
    full_name: 'Aarav Sharma',
    avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
    college_id: 'c1000000-0000-0000-0000-000000000001', // IIT Bombay
    college_name: 'IIT Bombay',
    branch: 'Computer Science',
    graduation_year: 2027,
    expertise: ['Data Structures & Algorithms', 'Competitive Programming', 'SDE Internships', 'Operating Systems'],
    availability_status: 'AVAILABLE',
    total_helped: 38,
    rating: 4.9,
    bio: '4th year CSE student at IIT Bombay. Cleared Google STEP & Summer Internship. Happy to help juniors with DSA roadmap and placement prep!'
  },
  {
    user_id: 'usr-senior-2',
    full_name: 'Ananya Verma',
    avatar_url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80',
    college_id: 'c1000000-0000-0000-0000-000000000001', // IIT Bombay
    college_name: 'IIT Bombay',
    branch: 'Electronics Engineering',
    graduation_year: 2026,
    expertise: ['Digital Electronics', 'VLSI Design', 'Core Electronics', 'Campus Clubs'],
    availability_status: 'LIMITED',
    total_helped: 24,
    rating: 4.85,
    bio: 'Final year ECE student at IITB. Passionate about signal processing & hardware design.'
  },
  {
    user_id: 'usr-senior-3',
    full_name: 'Rohan Gupta',
    avatar_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
    college_id: 'c1000000-0000-0000-0000-000000000002', // IIT Delhi
    college_name: 'IIT Delhi',
    branch: 'Computer Science',
    graduation_year: 2026,
    expertise: ['AI/ML', 'Machine Learning', 'Systems Programming', 'Research'],
    availability_status: 'AVAILABLE',
    total_helped: 45,
    rating: 4.95,
    bio: 'Research intern at Microsoft Research, IIT Delhi CS senior.'
  }
];

export const mockQuestions: (Question & { author_name: string; answers: (Answer & { author_name: string })[] })[] = [
  {
    id: 'q-201',
    title: 'How should I prepare for CS201 Data Structures Mid-Sem exam at IIT Bombay?',
    body: 'Looking for advice on topic weightage between Trees, Graphs, and Heaps. Which reference textbook or professor slides should I focus on most?',
    category: 'exams',
    college_id: 'c1000000-0000-0000-0000-000000000001', // IIT Bombay
    author_id: 'usr-student-10',
    author_name: 'Vikram Mehta (2nd Yr CSE)',
    status: 'answered',
    created_at: new Date(Date.now() - 86400000 * 2).toISOString(),
    answers: [
      {
        id: 'ans-301',
        question_id: 'q-201',
        author_id: 'usr-senior-1',
        author_name: 'Aarav Sharma (Senior CSE)',
        body: 'Focus 60% of your time on Tree traversals (AVL, Red-Black balancing logic) and Graph DFS/BFS applications. Professor slides are primary, but solve past 3 years PYQs available on StudySwap!',
        helpful_count: 14,
        created_at: new Date(Date.now() - 86400000 * 1).toISOString()
      }
    ]
  }
];

export const getSeniorsByCollegeService = async (collegeId: string) => {
  return mockSeniors.filter(s => s.college_id === collegeId);
};

export const getQuestionsByCollegeService = async (collegeId: string) => {
  return mockQuestions.filter(q => q.college_id === collegeId);
};
