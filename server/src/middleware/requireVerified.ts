import { Response, NextFunction } from 'express';
import { AuthenticatedRequest } from './auth';

/**
 * Middleware: requireVerified
 * Enforces that the authenticated user has an 'approved' verification_status.
 * Returns 403 Forbidden if the user is unverified, pending, or rejected.
 */
export const requireVerified = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      error: 'Authentication required. Please log in.'
    });
  }

  // Admins bypass verification requirements
  if (req.user.role === 'admin') {
    return next();
  }

  if (req.user.verification_status !== 'approved') {
    return res.status(403).json({
      success: false,
      error: 'Account verification required: Only students with approved college ID verification can access this feature.',
      verification_status: req.user.verification_status || 'pending',
      requires_approval: true
    });
  }

  next();
};

export default requireVerified;
