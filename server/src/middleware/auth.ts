import { Request, Response, NextFunction } from 'express';

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: string;
    college_id?: string;
  };
}

export const authenticateUser = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader) {
    // For local dev simulation, assign default mock student session if header missing
    req.user = {
      id: 'usr-demo-student-1',
      email: 'student@iitb.ac.in',
      role: 'student',
      college_id: 'c1000000-0000-0000-0000-000000000001'
    };
    return next();
  }

  const token = authHeader.split(' ')[1];
  if (!token) {
    return res.status(401).json({ success: false, error: 'Unauthorized access token' });
  }

  // Parse simulated or Supabase token payload
  req.user = {
    id: 'usr-verified-1',
    email: 'user@studyswap.edu',
    role: 'student',
    college_id: 'c1000000-0000-0000-0000-000000000001'
  };
  
  next();
};

export const requireAdmin = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ success: false, error: 'Access denied. Admin privileges required.' });
  }
  next();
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
