"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.redeemVoucher = exports.getRewards = void 0;
const rewardService_1 = require("../services/rewardService");
const getRewards = async (req, res) => {
    try {
        const rewards = await (0, rewardService_1.getRewardsCatalog)();
        const userId = req.user?.id || 'usr-demo-student-1';
        const userStats = rewardService_1.mockUserPointsStore[userId] || { points: 420, level: 'Trusted Contributor', redeemed: [] };
        res.json({
            success: true,
            user_points: userStats.points,
            user_level: userStats.level,
            data: rewards
        });
    }
    catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
exports.getRewards = getRewards;
const redeemVoucher = async (req, res) => {
    try {
        const userId = req.user?.id || 'usr-demo-student-1';
        const { reward_id } = req.body;
        if (!reward_id) {
            return res.status(400).json({ success: false, error: 'Reward ID is required' });
        }
        const result = await (0, rewardService_1.redeemRewardService)(userId, reward_id);
        res.json(result);
    }
    catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};
exports.redeemVoucher = redeemVoucher;
