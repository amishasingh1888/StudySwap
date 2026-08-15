import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import { getRewardsCatalog, redeemRewardService, mockUserPointsStore } from '../services/rewardService';

export const getRewards = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const rewards = await getRewardsCatalog();
    const userId = req.user?.id || 'usr-demo-student-1';
    const userStats = mockUserPointsStore[userId] || { points: 420, level: 'Trusted Contributor', redeemed: [] };

    res.json({
      success: true,
      user_points: userStats.points,
      user_level: userStats.level,
      data: rewards
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const redeemVoucher = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.user?.id || 'usr-demo-student-1';
    const { reward_id } = req.body;

    if (!reward_id) {
      return res.status(400).json({ success: false, error: 'Reward ID is required' });
    }

    const result = await redeemRewardService(userId, reward_id);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ success: false, error: error.message });
  }
};
