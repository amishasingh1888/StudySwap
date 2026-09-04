/**
 * Middleware: requireAdmin.js
 * Checks that the authenticated user has role === 'admin', else returns 403.
 */
function requireAdmin(req, res, next) {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      error: 'Authentication required. Please log in.'
    });
  }

  if (req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      error: 'Access denied. Admin privileges required.'
    });
  }

  next();
}

module.exports = { requireAdmin };
module.exports.default = requireAdmin;
