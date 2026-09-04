export interface Branch {
  id: string;
  name: string;
  code: string;
}

export interface Subject {
  id: string;
  branch_id: string;
  year: number;
  semester?: number;
  name: string;
  code?: string;
}

export interface Note {
  id: string;
  uploader_id: string;
  uploader_name?: string;
  college_id?: string;
  college_name?: string;
  college_short?: string;
  branch_id?: string;
  branch_code?: string;
  year: number;
  subject_id?: string;
  subject_name?: string;
  title: string;
  description?: string;
  file_url: string;
  file_type?: string;
  tags: string[];
  status: 'pending' | 'approved' | 'rejected';
  downloads_count: number;
  likes_count: number;
  created_at: string;
}

export interface QueryReply {
  id: string;
  query_id: string;
  user_id: string;
  author_name: string;
  author_avatar?: string;
  author_role?: string;
  content: string;
  is_accepted: boolean;
  upvotes_count: number;
  created_at: string;
}

export interface AcademicQuery {
  id: string;
  user_id: string;
  author_name: string;
  author_college?: string;
  branch_id?: string;
  branch_code?: string;
  year: number;
  subject_id?: string;
  subject_name?: string;
  note_id?: string;
  note_title?: string;
  title: string;
  description: string;
  status: 'open' | 'resolved';
  upvotes_count: number;
  created_at: string;
  replies?: QueryReply[];
}

export const MASTER_BRANCHES: Branch[] = [
  { id: 'b1000000-0000-0000-0000-000000000001', name: 'Computer Science & Engineering', code: 'CSE' },
  { id: 'b1000000-0000-0000-0000-000000000002', name: 'Electronics & Communication Engineering', code: 'ECE' },
  { id: 'b1000000-0000-0000-0000-000000000003', name: 'Mechanical Engineering', code: 'ME' },
  { id: 'b1000000-0000-0000-0000-000000000004', name: 'Electrical Engineering', code: 'EE' },
  { id: 'b1000000-0000-0000-0000-000000000005', name: 'Information Technology', code: 'IT' },
  { id: 'b1000000-0000-0000-0000-000000000006', name: 'Artificial Intelligence & Machine Learning', code: 'AIML' },
  { id: 'b1000000-0000-0000-0000-000000000007', name: 'Civil Engineering', code: 'CIVIL' },
  { id: 'b1000000-0000-0000-0000-000000000008', name: 'Data Science & Analytics', code: 'DS' },
];

export const MASTER_SUBJECTS: Subject[] = [
  // Year 1 (Common)
  { id: 's-101', branch_id: 'b1000000-0000-0000-0000-000000000001', year: 1, semester: 1, name: 'Engineering Mathematics I', code: 'MATH101' },
  { id: 's-102', branch_id: 'b1000000-0000-0000-0000-000000000001', year: 1, semester: 1, name: 'Engineering Physics', code: 'PHY101' },
  { id: 's-103', branch_id: 'b1000000-0000-0000-0000-000000000001', year: 1, semester: 1, name: 'Basic Electrical & Electronics', code: 'BEE101' },
  { id: 's-104', branch_id: 'b1000000-0000-0000-0000-000000000001', year: 1, semester: 2, name: 'Engineering Mathematics II', code: 'MATH102' },
  { id: 's-105', branch_id: 'b1000000-0000-0000-0000-000000000001', year: 1, semester: 2, name: 'Programming for Problem Solving (C)', code: 'CS102' },

  // CSE Year 2
  { id: 's-201', branch_id: 'b1000000-0000-0000-0000-000000000001', year: 2, semester: 3, name: 'Data Structures & Algorithms', code: 'CS201' },
  { id: 's-202', branch_id: 'b1000000-0000-0000-0000-000000000001', year: 2, semester: 3, name: 'Discrete Mathematics', code: 'CS202' },
  { id: 's-203', branch_id: 'b1000000-0000-0000-0000-000000000001', year: 2, semester: 3, name: 'Digital Logic & Computer Design', code: 'CS203' },
  { id: 's-204', branch_id: 'b1000000-0000-0000-0000-000000000001', year: 2, semester: 4, name: 'Operating Systems', code: 'CS204' },
  { id: 's-205', branch_id: 'b1000000-0000-0000-0000-000000000001', year: 2, semester: 4, name: 'Object-Oriented Programming (Java/C++)', code: 'CS205' },
  { id: 's-206', branch_id: 'b1000000-0000-0000-0000-000000000001', year: 2, semester: 4, name: 'Database Management Systems (DBMS)', code: 'CS206' },

  // CSE Year 3
  { id: 's-301', branch_id: 'b1000000-0000-0000-0000-000000000001', year: 3, semester: 5, name: 'Computer Networks', code: 'CS301' },
  { id: 's-302', branch_id: 'b1000000-0000-0000-0000-000000000001', year: 3, semester: 5, name: 'Theory of Computation (Automata)', code: 'CS302' },
  { id: 's-303', branch_id: 'b1000000-0000-0000-0000-000000000001', year: 3, semester: 5, name: 'Software Engineering', code: 'CS303' },
  { id: 's-304', branch_id: 'b1000000-0000-0000-0000-000000000001', year: 3, semester: 6, name: 'Compiler Design', code: 'CS304' },
  { id: 's-305', branch_id: 'b1000000-0000-0000-0000-000000000001', year: 3, semester: 6, name: 'Artificial Intelligence', code: 'CS305' },
  { id: 's-306', branch_id: 'b1000000-0000-0000-0000-000000000001', year: 3, semester: 6, name: 'Web Technologies & Cloud Basics', code: 'CS306' },

  // CSE Year 4
  { id: 's-401', branch_id: 'b1000000-0000-0000-0000-000000000001', year: 4, semester: 7, name: 'Cryptography & Network Security', code: 'CS401' },
  { id: 's-402', branch_id: 'b1000000-0000-0000-0000-000000000001', year: 4, semester: 7, name: 'Distributed Systems & Cloud Computing', code: 'CS402' },
  { id: 's-403', branch_id: 'b1000000-0000-0000-0000-000000000001', year: 4, semester: 8, name: 'Major Capstone Project', code: 'CS403' },

  // ECE Subjects
  { id: 's-ec201', branch_id: 'b1000000-0000-0000-0000-000000000002', year: 2, semester: 3, name: 'Signals & Systems', code: 'EC201' },
  { id: 's-ec202', branch_id: 'b1000000-0000-0000-0000-000000000002', year: 2, semester: 3, name: 'Electronic Circuits & Devices', code: 'EC202' },
  { id: 's-ec203', branch_id: 'b1000000-0000-0000-0000-000000000002', year: 2, semester: 4, name: 'Analog Communication', code: 'EC203' },
  { id: 's-ec301', branch_id: 'b1000000-0000-0000-0000-000000000002', year: 3, semester: 5, name: 'Digital Signal Processing (DSP)', code: 'EC301' },
  { id: 's-ec302', branch_id: 'b1000000-0000-0000-0000-000000000002', year: 3, semester: 6, name: 'VLSI Design & Embedded Systems', code: 'EC302' },

  // ME Subjects
  { id: 's-me201', branch_id: 'b1000000-0000-0000-0000-000000000003', year: 2, semester: 3, name: 'Engineering Thermodynamics', code: 'ME201' },
  { id: 's-me202', branch_id: 'b1000000-0000-0000-0000-000000000003', year: 2, semester: 3, name: 'Strength of Materials', code: 'ME202' },
  { id: 's-me203', branch_id: 'b1000000-0000-0000-0000-000000000003', year: 2, semester: 4, name: 'Fluid Mechanics & Machinery', code: 'ME203' },
  { id: 's-me301', branch_id: 'b1000000-0000-0000-0000-000000000003', year: 3, semester: 5, name: 'Heat & Mass Transfer', code: 'ME301' },
  { id: 's-me302', branch_id: 'b1000000-0000-0000-0000-000000000003', year: 3, semester: 6, name: 'Design of Machine Elements', code: 'ME302' },
];
