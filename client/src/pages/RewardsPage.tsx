import React, { useState } from 'react';
import { Award, Gift, ShieldCheck, CheckCircle2, Copy, Sparkles } from 'lucide-react';
import { RewardCard } from '../components/rewards/RewardCard';
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { useAuth } from '../context/AuthContext';

export const RewardsPage: React.FC = () => {
  const { user } = useAuth();
  const [selectedReward, setSelectedReward] = useState<any | null>(null);
  const [claimedCode, setClaimedCode] = useState('');
  const [isCopied, setIsCopied] = useState(false);

  const rewards = [
    {
      id: 'r1000000-0000-0000-0000-000000000001',
      title: '₹250 Amazon Book Voucher',
      description: 'Redeem against technical textbooks, notebooks, and reference materials on Amazon India.',
      points_required: 300,
      partner_name: 'Amazon Academic',
      voucher_code: 'SWAP-BOOK-250-X92',
      value_inr: 250,
      category: 'books'
    },
    {
      id: 'r1000000-0000-0000-0000-000000000002',
      title: '₹500 Flipkart Educational Discount',
      description: 'Unlock discount on scientific calculators, electronics, and stationery items.',
      points_required: 550,
      partner_name: 'Flipkart Student Hub',
      voucher_code: 'SWAP-FLIP-500-A14',
      value_inr: 500,
      category: 'stationery'
    },
    {
      id: 'r1000000-0000-0000-0000-000000000003',
      title: 'Free Coursera Specialization Pass',
      description: 'Access premium certification courses for algorithms, AI/ML, and cloud architecture.',
      points_required: 800,
      partner_name: 'Coursera Academic',
      voucher_code: 'SWAP-COURSERA-FREE-882',
      value_inr: 1500,
      category: 'courses'
    }
  ];

  const handleRedeemClick = (id: string) => {
    const reward = rewards.find(r => r.id === id);
    if (reward) {
      setSelectedReward(reward);
      setClaimedCode(reward.voucher_code);
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(claimedCode);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Balance Summary Header */}
      <div className="editorial-card-yellow rounded-3xl p-6 sm:p-10 border-3 border-black shadow-neo-lg flex flex-wrap items-center justify-between gap-6">
        <div>
          <Badge variant="black">Gamified Contribution Network</Badge>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-black font-sans uppercase tracking-tight mt-2">
            HELP STUDENTS. UNLOCK REWARDS.
          </h1>
          <p className="text-sm font-semibold text-black mt-1 max-w-2xl">
            Upload approved handwritten notes (+50 XP) or answer junior questions (+30 XP) to redeem real Amazon book vouchers and Coursera passes.
          </p>

          <div className="mt-4 p-3 bg-white rounded-xl border-2 border-black font-bold text-xs">
            🎉 "You're 120 XP away from your next ₹500 Flipkart Educational Pass!"
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border-3 border-black shadow-neo text-center min-w-[200px]">
          <span className="text-xs uppercase font-black tracking-wider text-black">Your XP Balance</span>
          <p className="text-4xl font-extrabold text-black font-sans mt-1">{user?.contribution_points || 420} XP</p>
          <Badge variant="pink" className="mt-2">{user?.level || 'Trusted Contributor'}</Badge>
        </div>
      </div>

      {/* Rewards Catalog Grid */}
      <div className="space-y-4">
        <h2 className="text-2xl font-extrabold text-black font-sans uppercase tracking-tight">
          VOUCHER REWARDS CATALOG
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {rewards.map(reward => (
            <RewardCard
              key={reward.id}
              {...reward}
              userPoints={user?.contribution_points || 420}
              onRedeem={handleRedeemClick}
            />
          ))}
        </div>
      </div>

      {/* Redeem Voucher Modal */}
      <Modal
        isOpen={!!selectedReward}
        onClose={() => setSelectedReward(null)}
        title="Voucher Unlocked! 🎉"
        subtitle="Congratulations! Your contribution score has been verified and your voucher code is generated."
        maxWidth="md"
      >
        {selectedReward && (
          <div className="space-y-4 text-center">
            <div className="p-4 rounded-2xl bg-yellow-100 border-2 border-black">
              <p className="text-sm font-extrabold text-black">{selectedReward.title}</p>
              <p className="text-xs font-semibold text-neutral-600 mt-0.5">{selectedReward.partner_name}</p>
            </div>

            <div>
              <p className="text-xs font-black uppercase tracking-wider text-black mb-2">
                Your Exclusive Voucher Code
              </p>
              <div className="flex items-center justify-center gap-2 bg-white p-3 rounded-2xl border-2 border-black shadow-neo-sm">
                <span className="font-mono text-xl font-extrabold text-black tracking-widest">{claimedCode}</span>
                <Button variant="yellow" size="sm" onClick={handleCopyCode} leftIcon={<Copy className="w-3.5 h-3.5" />}>
                  {isCopied ? 'Copied!' : 'Copy'}
                </Button>
              </div>
            </div>

            <p className="text-xs font-semibold text-neutral-600">
              Use this code during checkout on {selectedReward.partner_name} platform to claim your ₹{selectedReward.value_inr} discount.
            </p>

            <Button variant="primary" className="w-full" onClick={() => setSelectedReward(null)}>
              Done
            </Button>
          </div>
        )}
      </Modal>
    </div>
  );
};
