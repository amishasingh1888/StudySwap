/**
 * Middleware: requireVerified.js
 * Checks the authenticated user's verification_status is 'approved', else returns 403.
 */
function requireVerified(req, res, next) {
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
}

module.exports = { requireVerified };
module.exports.default = requireVerified;
