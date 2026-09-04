import { Router } from 'express';
import { getColleges, getCollegeById, verifyCollegeEmail } from '../controllers/collegeController';
import { getResources, getResourceById, createResource, recordDownload } from '../controllers/resourceController';
import { getCollegeSeniors, getCollegeQuestions, createQuestion, postAnswer } from '../controllers/seniorController';
import { getRewards, redeemVoucher } from '../controllers/rewardController';
import { registerUser } from '../controllers/authController';
import { getPendingVerifications, updateVerificationStatus } from '../controllers/adminController';
import { authenticateUser } from '../middleware/auth';
import { requireVerified } from '../middleware/requireVerified';
import { requireAdmin } from '../middleware/requireAdmin';

const router = Router();

// Health Check
router.get('/health', (req, res) => {
  res.json({
    status: 'online',
    app: 'StudySwap REST API Engine',
    timestamp: new Date().toISOString()
  });
});

// Auth & Signup Routes
router.post('/auth/signup', registerUser);
router.post('/auth/register', registerUser);
router.post('/auth/verify-college-email', verifyCollegeEmail);

// College Routes
router.get('/colleges', getColleges);
router.get('/colleges/:id', getCollegeById);

// Resource Discovery & Upload Routes (Protected by requireVerified for upload & download)
router.get('/resources', authenticateUser, getResources);
router.get('/resources/:id', authenticateUser, getResourceById);
router.post('/resources', authenticateUser, requireVerified, createResource);
router.post('/resources/:id/download', authenticateUser, requireVerified, recordDownload);

// Senior Connect Routes (College Restricted)
router.get('/seniors', authenticateUser, getCollegeSeniors);
router.get('/questions', authenticateUser, getCollegeQuestions);
router.post('/questions', authenticateUser, createQuestion);
router.post('/answers', authenticateUser, postAnswer);

// Rewards & Contribution Routes
router.get('/rewards', authenticateUser, getRewards);
router.post('/rewards/redeem', authenticateUser, redeemVoucher);

// Admin Verification Routes (Protected by requireAdmin)
router.get('/admin/verifications', authenticateUser, requireAdmin, getPendingVerifications);
router.patch('/admin/verifications/:userId', authenticateUser, requireAdmin, updateVerificationStatus);

export default router;

