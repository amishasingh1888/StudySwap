export type UserRole = 'student' | 'senior' | 'prospective' | 'admin';
export type VerificationStatus = 'pending' | 'approved' | 'rejected';
export type ResourceType = 'notes' | 'pyq' | 'ppt' | 'lab_manual' | 'assignment' | 'cheat_sheet' | 'question_bank';
export type VisibilityType = 'PUBLIC' | 'COLLEGE_ONLY' | 'PRIVATE';
export type SeniorAvailability = 'AVAILABLE' | 'LIMITED' | 'NOT_ACCEPTING';

export interface College {
  id: string;
  name: string;
  short_name?: string;
  code?: string;
  domain?: string;
  location?: string;
  state?: string;
  type?: string;
  status?: 'pending' | 'approved' | 'rejected';
  website?: string;
  logo_url?: string;
}

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  avatar_url?: string;
  role: UserRole;
  college_id?: string;
  is_college_verified: boolean;
  verification_status: VerificationStatus;
  id_card_url?: string;
  rejection_reason?: string;
  verified_domain?: string;
  course_id?: string;
  branch_id?: string;
  semester: number;
  graduation_year?: number;
  bio?: string;
  interests?: string[];
  expertise?: string[];
  contribution_points: number;
  level: string;
}

export interface UserVerificationRecord {
  id: string;
  full_name: string;
  email: string;
  role: UserRole;
  college_id?: string;
  college_name?: string;
  college_short?: string;
  id_card_url?: string;
  id_card_preview_url?: string;
  verification_status: VerificationStatus;
  rejection_reason?: string;
  created_at: string;
}

export interface AcademicResource {
  id: string;
  title: string;
  description?: string;
  resource_type: ResourceType;
  visibility: VisibilityType;
  status: 'pending' | 'approved' | 'rejected';
  college_id: string;
  course_id?: string;
  branch_id?: string;
  semester: number;
  subject_id: string;
  author_id: string;
  file_url: string;
  file_size?: string;
  file_type?: string;
  pages_count: number;
  download_count: number;
  view_count: number;
  save_count: number;
  avg_rating: number;
  ratings_count: number;
  created_at: string;
}

export interface Question {
  id: string;
  title: string;
  body: string;
  category: string;
  college_id: string;
  author_id: string;
  status: 'open' | 'answered' | 'closed';
  created_at: string;
}

export interface Answer {
  id: string;
  question_id: string;
  author_id: string;
  body: string;
  helpful_count: number;
  created_at: string;
}

export interface Reward {
  id: string;
  title: string;
  description: string;
  points_required: number;
  partner_name: string;
  voucher_code: string;
  value_inr: number;
  category: string;
}
