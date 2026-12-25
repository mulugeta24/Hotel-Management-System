import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, Gift, Sparkles } from 'lucide-react';
import { useCustomer } from '../../context/CustomerContext';

const REWARDS_CATALOG = [
  { id: 'rw-1', title: 'Complimentary Airport Limousine Transfer', cost: 2500, badge: 'Popular' },
  { id: 'rw-2', title: 'Royal Abyssinian Hammam Spa Session', cost: 5000, badge: 'Wellness' },
  { id: 'rw-3', title: 'Zuri Rooftop Dinner for Two + Wine Pairing', cost: 6500, badge: 'Dining' },
  { id: 'rw-4', title: '1 Free Night in Deluxe King Room', cost: 12000, badge: 'Stay' },
];

export const CustomerRewards: React.FC = () => {
  const { profile, redeemPoints, theme } = useCustomer();
  const isDark = theme === 'dark';
  const cardBg = isDark
    ? 'bg-[#0f241f] border-white/10 text-white'
    : 'bg-white border-[#E8DDCB] text-[#101614]';

  const progressPct = Math.min(
    100,
    Math.round((profile.lifetimePoints / profile.nextTierPoints) * 100)
  );

  return (
    <div className="space-y-6">
      {/* Emerald & Champagne Gold Digital Membership Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-[#062D26] via-[#0d4638] to-[#176B50] p-7 text-white shadow-2xl border border-[#D4AF76]/40 flex flex-col justify-between min-h-[240px]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[10px] font-bold tracking-[0.25em] text-[#D4AF76] uppercase">
                HABESHA GRAND PRIVILEGE CLUB
              </p>
              <h2 className="font-display text-3xl font-bold text-[#F5DEB3] mt-1">
                {profile.membershipTier} Member
              </h2>
            </div>
            <Award className="h-9 w-9 text-[#D4AF76]" />
          </div>

          <div className="my-5">
            <p className="text-xs text-white/70">Available Points</p>
            <p className="font-display text-4xl font-bold text-white">
              {profile.availablePoints.toLocaleString()} <span className="text-base text-[#D4AF76]">pts</span>
            </p>
          </div>

          <div className="flex items-center justify-between text-xs border-t border-white/15 pt-3">
            <div>
              <p className="text-white/60 text-[10px] uppercase">Member Name</p>
              <p className="font-bold">{profile.fullName}</p>
            </div>
            <div className="text-right">
              <p className="text-white/60 text-[10px] uppercase">Membership ID</p>
              <p className="font-mono font-bold text-[#D4AF76]">{profile.membershipId}</p>
            </div>
          </div>
        </div>

        {/* Tier Progress & Benefits */}
        <div className={`lg:col-span-7 rounded-3xl border p-6 shadow-xs flex flex-col justify-between ${cardBg}`}>
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-display text-2xl font-bold">Path to Diamond Tier</h3>
              <span className="text-xs font-bold text-[#176B50]">
                {profile.lifetimePoints.toLocaleString()} / {profile.nextTierPoints.toLocaleString()} lifetime pts
              </span>
            </div>
            <div className="h-3 w-full rounded-full bg-[#E8DDCB]/60 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.8 }}
                className="h-full rounded-full bg-gradient-to-r from-[#176B50] to-[#D4AF76]"
              />
            </div>
            <p className="mt-2 text-xs opacity-70">
              Earn {(profile.nextTierPoints - profile.lifetimePoints).toLocaleString()} more points to unlock Diamond VIP Suite Upgrades.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-5">
            {[
              '15% Direct Booking & Dining Discount',
              'Complimentary Early Check-in & 14:00 Checkout',
              'Executive Club Lounge & Coffee Ceremony',
              'Priority Room Upgrade on Arrival',
            ].map((b) => (
              <div key={b} className="flex items-center gap-2 text-xs font-medium">
                <CheckCircle2 className="h-4 w-4 text-[#176B50] shrink-0" />
                <span>{b}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Redeem Rewards */}
      <div className={`rounded-3xl border p-6 shadow-xs ${cardBg}`}>
        <h3 className="font-display text-2xl font-bold mb-4 flex items-center gap-2">
          <Gift className="h-5 w-5 text-[#D4AF76]" /> Redeem Your Points
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {REWARDS_CATALOG.map((rw) => (
            <div
              key={rw.id}
              className={`rounded-2xl border p-4 flex flex-col justify-between gap-4 ${
                isDark ? 'border-white/10 bg-white/5' : 'border-[#E8DDCB] bg-[#FAF7F0]'
              }`}
            >
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#062D26] px-2.5 py-0.5 text-[10px] font-bold text-[#D4AF76]">
                  <Sparkles className="h-3 w-3" /> {rw.badge}
                </span>
                <h4 className="mt-2 font-display text-lg font-bold leading-snug">{rw.title}</h4>
              </div>
              <div>
                <p className="text-sm font-bold text-[#176B50] mb-2">
                  {rw.cost.toLocaleString()} pts
                </p>
                <button
                  type="button"
                  onClick={() => redeemPoints(rw.cost, rw.title)}
                  className="btn-primary w-full rounded-xl py-2 text-xs font-bold uppercase cursor-pointer"
                >
                  Redeem
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
