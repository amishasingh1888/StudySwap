import { Request, Response, NextFunction } from 'express';
import { supabase, isSupabaseConfigured } from '../config/supabase';
import { UserRole, VerificationStatus } from '../types';

export interface AuthenticatedUser {
  id: string;
  email: string;
  full_name?: string;
  role: UserRole;
  college_id?: string;
  verification_status: VerificationStatus;
  id_card_url?: string;
  rejection_reason?: string;
}

export interface AuthenticatedRequest extends Request {
  user?: AuthenticatedUser;
}

export const authenticateUser = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  const simRole = (req.headers['x-user-role'] as UserRole) || undefined;
  const simStatus = (req.headers['x-verification-status'] as VerificationStatus) || undefined;
  const simUserId = (req.headers['x-user-id'] as string) || undefined;

  // Custom dev simulation headers support
  if (simRole || simStatus || simUserId) {
    req.user = {
      id: simUserId || (simRole === 'admin' ? 'admin-system-1' : 'usr-demo-student-1'),
      email: simRole === 'admin' ? 'admin@studyswap.edu' : 'student@iitb.ac.in',
      full_name: simRole === 'admin' ? 'System Administrator' : 'Aarav Sharma',
      role: simRole || 'student',
      college_id: 'c1000000-0000-0000-0000-000000000001',
      verification_status: simStatus || (simRole === 'admin' ? 'approved' : 'pending'),
      id_card_url: 'id-cards/usr-demo-student-1/id_card.png'
    };
    return next();
  }

  if (!authHeader) {
    // Default mock session for development if no token provided
    req.user = {
      id: 'usr-demo-student-1',
      email: 'student@iitb.ac.in',
      full_name: 'Aarav Sharma',
      role: 'student',
      college_id: 'c1000000-0000-0000-0000-000000000001',
      verification_status: 'approved',
      id_card_url: 'id-cards/usr-demo-student-1/id_card.png'
    };
    return next();
  }

  const token = authHeader.split(' ')[1];
  if (!token) {
    return res.status(401).json({ success: false, error: 'Unauthorized: Missing access token' });
  }

  try {
    // If live Supabase configured, verify JWT token
    if (isSupabaseConfigured()) {
      const { data: { user }, error } = await supabase.auth.getUser(token);
      if (error || !user) {
        return res.status(401).json({ success: false, error: 'Invalid or expired access token' });
      }

      // Query public.users table for profile and verification info
      const { data: profile } = await supabase
        .from('users')
        .select('*')
        .eq('id', user.id)
        .single();

      req.user = {
        id: user.id,
        email: user.email || '',
        full_name: profile?.full_name || user.user_metadata?.full_name || user.email,
        role: (profile?.role || user.user_metadata?.role || 'student') as UserRole,
        college_id: profile?.college_id || user.user_metadata?.college_id,
        verification_status: (profile?.verification_status || user.user_metadata?.verification_status || 'pending') as VerificationStatus,
        id_card_url: profile?.id_card_url || user.user_metadata?.id_card_url,
        rejection_reason: profile?.rejection_reason
      };
      return next();
    }

    // Dev simulated token decoding
    const isMockAdmin = token.includes('admin') || token.startsWith('adm-');
    req.user = {
      id: isMockAdmin ? 'admin-system-1' : 'usr-verified-1',
      email: isMockAdmin ? 'admin@studyswap.edu' : 'user@studyswap.edu',
      full_name: isMockAdmin ? 'StudySwap Admin' : 'Verified Student',
      role: isMockAdmin ? 'admin' : 'student',
      college_id: 'c1000000-0000-0000-0000-000000000001',
      verification_status: isMockAdmin ? 'approved' : 'approved',
      id_card_url: 'id-cards/usr-verified-1/id_card.png'
    };
    next();
  } catch (err: any) {
    return res.status(401).json({ success: false, error: err.message || 'Authentication failed' });
  }
};

export const requireCollegeMatch = (collegeIdParamKey = 'college_id') => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    const targetCollegeId = req.params[collegeIdParamKey] || req.body[collegeIdParamKey];
    if (req.user?.role !== 'admin' && req.user?.college_id !== targetCollegeId) {
      return res.status(403).json({
        success: false,
        error: 'College Restriction: Student-to-senior interaction is strictly restricted to your verified college.'
      });
    }
    next();
  };
};
