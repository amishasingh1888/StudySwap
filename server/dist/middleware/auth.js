"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireCollegeMatch = exports.requireAdmin = exports.authenticateUser = void 0;
const authenticateUser = (req, res, next) => {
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
exports.authenticateUser = authenticateUser;
const requireAdmin = (req, res, next) => {
    if (!req.user || req.user.role !== 'admin') {
        return res.status(403).json({ success: false, error: 'Access denied. Admin privileges required.' });
    }
    next();
};
exports.requireAdmin = requireAdmin;
const requireCollegeMatch = (collegeIdParamKey = 'college_id') => {
    return (req, res, next) => {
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
exports.requireCollegeMatch = requireCollegeMatch;
