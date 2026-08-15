import { Router } from 'express';
import { getColleges, getCollegeById, verifyCollegeEmail } from '../controllers/collegeController';
import { getResources, getResourceById, createResource, recordDownload } from '../controllers/resourceController';
import { getCollegeSeniors, getCollegeQuestions, createQuestion, postAnswer } from '../controllers/seniorController';
import { getRewards, redeemVoucher } from '../controllers/rewardController';
import { authenticateUser } from '../middleware/auth';

const router = Router();

// Health Check
router.get('/health', (req, res) => {
  res.json({
    status: 'online',
    app: 'StudySwap REST API Engine',
    timestamp: new Date().toISOString()
  });
});

// College Routes
router.get('/colleges', getColleges);
router.get('/colleges/:id', getCollegeById);
router.post('/auth/verify-college-email', verifyCollegeEmail);

// Resource Discovery & Upload Routes
router.get('/resources', authenticateUser, getResources);
router.get('/resources/:id', authenticateUser, getResourceById);
router.post('/resources', authenticateUser, createResource);
router.post('/resources/:id/download', authenticateUser, recordDownload);

// Senior Connect Routes (College Restricted)
router.get('/seniors', authenticateUser, getCollegeSeniors);
router.get('/questions', authenticateUser, getCollegeQuestions);
router.post('/questions', authenticateUser, createQuestion);
router.post('/answers', authenticateUser, postAnswer);

// Rewards & Contribution Routes
router.get('/rewards', authenticateUser, getRewards);
router.post('/rewards/redeem', authenticateUser, redeemVoucher);

export default router;
