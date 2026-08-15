"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const collegeController_1 = require("../controllers/collegeController");
const resourceController_1 = require("../controllers/resourceController");
const seniorController_1 = require("../controllers/seniorController");
const rewardController_1 = require("../controllers/rewardController");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
// Health Check
router.get('/health', (req, res) => {
    res.json({
        status: 'online',
        app: 'StudySwap REST API Engine',
        timestamp: new Date().toISOString()
    });
});
// College Routes
router.get('/colleges', collegeController_1.getColleges);
router.get('/colleges/:id', collegeController_1.getCollegeById);
router.post('/auth/verify-college-email', collegeController_1.verifyCollegeEmail);
// Resource Discovery & Upload Routes
router.get('/resources', auth_1.authenticateUser, resourceController_1.getResources);
router.get('/resources/:id', auth_1.authenticateUser, resourceController_1.getResourceById);
router.post('/resources', auth_1.authenticateUser, resourceController_1.createResource);
router.post('/resources/:id/download', auth_1.authenticateUser, resourceController_1.recordDownload);
// Senior Connect Routes (College Restricted)
router.get('/seniors', auth_1.authenticateUser, seniorController_1.getCollegeSeniors);
router.get('/questions', auth_1.authenticateUser, seniorController_1.getCollegeQuestions);
router.post('/questions', auth_1.authenticateUser, seniorController_1.createQuestion);
router.post('/answers', auth_1.authenticateUser, seniorController_1.postAnswer);
// Rewards & Contribution Routes
router.get('/rewards', auth_1.authenticateUser, rewardController_1.getRewards);
router.post('/rewards/redeem', auth_1.authenticateUser, rewardController_1.redeemVoucher);
exports.default = router;
