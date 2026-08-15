"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.redeemRewardService = exports.getRewardsCatalog = exports.mockUserPointsStore = exports.mockRewards = void 0;
exports.mockRewards = [
    {
        id: 'r1000000-0000-0000-0000-000000000001',
        title: '₹250 Amazon Book Voucher',
        description: 'Redeem against engineering textbooks, GATE prep guides, and notebooks on Amazon India.',
        points_required: 300,
        partner_name: 'Amazon Academic',
        voucher_code: 'SWAP-BOOK-250-X92',
        value_inr: 250,
        category: 'books'
    },
    {
        id: 'r1000000-0000-0000-0000-000000000002',
        title: '₹500 Flipkart Educational Pass',
        description: 'Valid for scientific calculators, engineering drawing kits, and electronics lab components.',
        points_required: 550,
        partner_name: 'Flipkart Student Hub',
        voucher_code: 'SWAP-FLIP-500-A14',
        value_inr: 500,
        category: 'stationery'
    },
    {
        id: 'r1000000-0000-0000-0000-000000000003',
        title: 'Free Coursera Specialization Pass',
        description: 'Access full specialization certification pass for Algorithms, AI/ML, and Cloud Architecture.',
        points_required: 800,
        partner_name: 'Coursera Academic',
        voucher_code: 'SWAP-COURSERA-FREE-882',
        value_inr: 1500,
        category: 'courses'
    }
];
exports.mockUserPointsStore = {
    'usr-demo-student-1': {
        points: 420,
        level: 'Trusted Contributor',
        redeemed: []
    }
};
const getRewardsCatalog = async () => {
    return exports.mockRewards;
};
exports.getRewardsCatalog = getRewardsCatalog;
const redeemRewardService = async (userId, rewardId) => {
    const user = exports.mockUserPointsStore[userId] || { points: 420, level: 'Trusted Contributor', redeemed: [] };
    const reward = exports.mockRewards.find(r => r.id === rewardId);
    if (!reward) {
        throw new Error('Reward offer not found');
    }
    if (user.points < reward.points_required) {
        throw new Error(`Insufficient points. You need ${reward.points_required} points but currently have ${user.points}.`);
    }
    // Deduct points & record voucher code
    user.points -= reward.points_required;
    user.redeemed.push(reward.id);
    exports.mockUserPointsStore[userId] = user;
    return {
        success: true,
        reward_title: reward.title,
        voucher_code: reward.voucher_code,
        points_deducted: reward.points_required,
        remaining_points: user.points
    };
};
exports.redeemRewardService = redeemRewardService;
