import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  BedDouble,
  Calendar,
  Car,
  CheckCircle2,
  ConciergeBell,
  CreditCard,
  Download,
  Phone,
  QrCode,
  ShoppingBag,
  Sparkles,
  UtensilsCrossed,
  Wallet,
  X,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useCustomer } from '../../context/CustomerContext';
import { customerSpendingChartData } from '../../data/customerMockData';

const AnimatedCounter: React.FC<{ value: number; prefix?: string }> = ({
  value,
  prefix = '',
}) => {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    let start = 0;
    const duration = 600;
    const stepTime = 20;
    const steps = duration / stepTime;
    const inc = value / steps;
    const timer = setInterval(() => {
      start += inc;
      if (start >= value) {
        setDisplay(value);
        clearInterval(timer);
      } else {
        setDisplay(Math.round(start));
      }
    }, stepTime);
    return () => clearInterval(timer);
  }, [value]);

  return (
    <span>
      {prefix}
      {display.toLocaleString()}
    </span>
  );
};

export const CustomerDashboard: React.FC = () => {
  const {
    profile,
    language,
    theme,
    reservations,
    orders,
    transactions,
    updateReservationStatus,
    createRoomServiceRequest,
    showToast,
  } = useCustomer();

  const navigate = useNavigate();
  const [qrOpen, setQrOpen] = useState(false);
  const isDark = theme === 'dark';

  const upcomingOrActive = reservations.filter(
    (r) => r.status === 'Confirmed' || r.status === 'Checked-in' || r.status === 'Pending'
  );
  const featuredStay = upcomingOrActive[0] || reservations[0];
  const activeOrdersCount = orders.filter(
    (o) => o.status !== 'Delivered' && o.status !== 'Cancelled'
  ).length;
  const totalSpentETB = transactions
    .filter((t) => t.status === 'Paid')
    .reduce((s, t) => s + t.amountETB, 0);

  const firstName = profile.fullName.split(' ')[0];

  const cardBg = isDark
    ? 'bg-[#0f241f] border-white/10 text-white'
    : 'bg-white border-[#E8DDCB] text-[#101614]';

  const summaryCards = [
    {
      label: language === 'am' ? 'የእኔ ቦታ ማስያዣዎች' : 'My Reservations',
      value: upcomingOrActive.length,
      sub: `${reservations.length} total stays`,
      icon: Calendar,
      accent: 'bg-[#176B50]/12 text-[#176B50]',
      to: '/customer/reservations',
    },
    {
      label: language === 'am' ? 'ንቁ ትዕዛዞች' : 'Active Orders',
      value: activeOrdersCount,
      sub: 'Kitchen & room service',
      icon: ShoppingBag,
      accent: 'bg-[#E87532]/12 text-[#E87532]',
      to: '/customer/orders',
    },
    {
      label: language === 'am' ? 'የታማኝነት ነጥቦች' : 'Loyalty Points',
      value: profile.availablePoints,
      sub: `${profile.membershipTier} Tier`,
      icon: Award,
      accent: 'bg-[#D4AF76]/20 text-[#B88646]',
      to: '/customer/rewards',
    },
    {
      label: language === 'am' ? 'ጠቅላላ ወጪ' : 'Total Spending',
      value: totalSpentETB,
      prefix: 'ETB ',
      sub: 'Completed payments',
      icon: Wallet,
      accent: 'bg-[#20C997]/15 text-[#176B50]',
      to: '/customer/payments',
    },
  ];

  const quickActions = [
    { label: 'Book a Room', icon: BedDouble, color: 'bg-[#eaf8f1] text-[#176B50]', onClick: () => navigate('/customer/book-room') },
    { label: 'Order Food', icon: UtensilsCrossed, color: 'bg-[#fdf1ea] text-[#E87532]', onClick: () => navigate('/customer/restaurant') },
    { label: 'Room Service', icon: ConciergeBell, color: 'bg-[#f4effd] text-[#6d28d9]', onClick: () => navigate('/customer/room-service') },
    { label: 'Contact Reception', icon: Phone, color: 'bg-[#eef6ff] text-[#1d4ed8]', onClick: () => navigate('/customer/support') },
    {
      label: 'Housekeeping',
      icon: Sparkles,
      color: 'bg-[#fef7e6] text-[#B88646]',
      onClick: async () => {
        await createRoomServiceRequest({
          roomNumber: featuredStay?.roomNumber || '304',
          serviceType: 'Room Cleaning & Turndown',
          quantity: 1,
          preferredTime: 'Now',
          priceETB: 0,
          isComplimentary: true,
        });
      },
    },
    { label: 'Airport Pickup', icon: Car, color: 'bg-[#ecfdf5] text-[#047857]', onClick: () => navigate('/customer/services') },
    { label: 'Book Spa', icon: Sparkles, color: 'bg-[#fdf2f8] text-[#be185d]', onClick: () => navigate('/customer/services') },
    { label: 'Make Payment', icon: CreditCard, color: 'bg-[#f1f5f9] text-[#062D26]', onClick: () => navigate('/customer/payments') },
  ];

  return (
    <div className="space-y-6">
      {/* 1. Cinematic Welcome Banner */}
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative overflow-hidden rounded-3xl bg-[#062D26] p-6 sm:p-9 text-white shadow-xl"
      >
        <img
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=80"
          alt="Habesha Grand Resort"
          className="absolute inset-0 h-full w-full object-cover opacity-35 transition-transform duration-1000 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#062D26] via-[#062D26]/80 to-transparent" />

        <div className="relative z-10 max-w-2xl space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF76]/40 bg-white/10 px-3.5 py-1 text-[11px] font-bold tracking-[0.18em] text-[#D4AF76] uppercase backdrop-blur-xs">
            <Sparkles className="h-3.5 w-3.5" />
            {profile.membershipTier} Privilege Member · {profile.membershipId}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight">
            {language === 'am' ? `እንኳን ደህና መጡ፣ ${firstName} 👋` : `Welcome back, ${firstName} 👋`}
          </h2>
          <p className="text-sm sm:text-base text-white/80 font-light">
            {language === 'am'
              ? 'ቀጣዩ የማይረሳ የቅንጦት ቆይታዎ ይጠብቅዎታል።'
              : 'Your next unforgettable experience awaits at Habesha Grand Addis Ababa.'}
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={() => navigate('/customer/book-room')}
              className="rounded-xl bg-[#D4AF76] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#062D26] shadow-md hover:bg-[#F5DEB3] transition cursor-pointer"
            >
              Book a Room
            </button>
            <button
              type="button"
              onClick={() => navigate('/customer/restaurant')}
              className="rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-xs hover:bg-white/20 transition cursor-pointer"
            >
              Explore Menu
            </button>
          </div>
        </div>
      </motion.section>

      {/* 2. Four Interactive Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <motion.button
              key={card.label}
              type="button"
              onClick={() => navigate(card.to)}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
              whileHover={{ y: -3 }}
              className={`rounded-2xl border p-5 text-left shadow-xs transition hover:shadow-md cursor-pointer ${cardBg}`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold opacity-70">{card.label}</span>
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${card.accent}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <p className="mt-3 font-display text-2xl sm:text-3xl font-bold">
                <AnimatedCounter value={card.value} prefix={card.prefix} />
              </p>
              <p className="mt-1 text-xs font-medium text-[#176B50]">{card.sub}</p>
            </motion.button>
          );
        })}
      </div>

      {/* 3. Main 12-Col Grid: Current/Upcoming Stay + Spending Chart */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Current & Upcoming Stay */}
        <div className={`xl:col-span-7 rounded-3xl border p-5 sm:p-6 shadow-xs ${cardBg}`}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-[10.5px] font-bold tracking-[0.18em] text-[#B88646] uppercase">
                Current &amp; Upcoming Stay
              </p>
              <h3 className="font-display text-2xl font-bold">
                {featuredStay ? featuredStay.roomName : 'No Active Stays'}
              </h3>
            </div>
            {featuredStay && (
              <span className="rounded-full bg-[#176B50]/15 px-3 py-1 text-xs font-bold text-[#176B50]">
                Check-in in 1 day
              </span>
            )}
          </div>

          {featuredStay ? (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
              <div className="md:col-span-5 overflow-hidden rounded-2xl">
                <img
                  src={featuredStay.roomImage}
                  alt={featuredStay.roomName}
                  className="h-48 md:h-full w-full object-cover"
                />
              </div>

              <div className="md:col-span-7 flex flex-col justify-between space-y-4">
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="opacity-60 block">Reservation ID</span>
                    <strong className="text-sm">{featuredStay.id}</strong>
                  </div>
                  <div>
                    <span className="opacity-60 block">Assigned Room</span>
                    <strong className="text-sm">
                      {featuredStay.roomNumber ? `Suite ${featuredStay.roomNumber}` : 'At Check-in'}
                    </strong>
                  </div>
                  <div>
                    <span className="opacity-60 block">Check-in → Check-out</span>
                    <strong>
                      {featuredStay.checkIn} → {featuredStay.checkOut}
                    </strong>
                  </div>
                  <div>
                    <span className="opacity-60 block">Stay &amp; Guests</span>
                    <strong>
                      {featuredStay.nights} Nights · {featuredStay.guests} Guests
                    </strong>
                  </div>
                  <div>
                    <span className="opacity-60 block">Total Price</span>
                    <strong className="text-sm text-[#176B50]">
                      ETB {featuredStay.totalETB.toLocaleString()}
                    </strong>
                  </div>
                  <div>
                    <span className="opacity-60 block">Status</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#d8f3e5] px-2.5 py-0.5 text-[11px] font-bold text-[#096141]">
                      <CheckCircle2 className="h-3 w-3" />
                      {featuredStay.status} · {featuredStay.paymentStatus}
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-2 pt-2 border-t border-[#E8DDCB]/40">
                  <button
                    type="button"
                    onClick={() => navigate('/customer/reservations')}
                    className="rounded-xl bg-[#062D26] px-3.5 py-2 text-xs font-bold text-[#D4AF76] hover:bg-[#176B50] hover:text-white transition cursor-pointer"
                  >
                    View Reservation
                  </button>
                  {featuredStay.status === 'Confirmed' && (
                    <button
                      type="button"
                      onClick={() => updateReservationStatus(featuredStay.id, 'Checked-in')}
                      className="rounded-xl bg-[#176B50] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#062D26] transition cursor-pointer"
                    >
                      Digital Check-in
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setQrOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#D4AF76]/50 px-3 py-2 text-xs font-bold hover:bg-[#D4AF76]/15 transition cursor-pointer"
                  >
                    <QrCode className="h-3.5 w-3.5" /> QR Code
                  </button>
                  <button
                    type="button"
                    onClick={() => showToast(`Confirmation PDF downloaded for ${featuredStay.id}`)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8DDCB] px-3 py-2 text-xs font-semibold hover:bg-black/5 transition cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" /> Confirmation
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="py-10 text-center space-y-3">
              <p className="text-sm opacity-70">You have no upcoming stays.</p>
              <button
                type="button"
                onClick={() => navigate('/customer/book-room')}
                className="btn-primary rounded-xl px-5 py-2.5 text-xs font-bold uppercase"
              >
                Book Your First Stay
              </button>
            </div>
          )}
        </div>

        {/* Spending Visualization (Recharts) */}
        <div className={`xl:col-span-5 rounded-3xl border p-5 sm:p-6 shadow-xs ${cardBg}`}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-[10.5px] font-bold tracking-[0.18em] text-[#B88646] uppercase">
                6-Month Activity
              </p>
              <h3 className="font-display text-2xl font-bold">Hospitality Spend (ETB)</h3>
            </div>
          </div>
          <div className="h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={customerSpendingChartData}>
                <defs>
                  <linearGradient id="custSpend" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#176B50" stopOpacity={0.32} />
                    <stop offset="95%" stopColor="#176B50" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E8DDCB" opacity={0.4} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  width={55}
                  tick={{ fontSize: 11 }}
                  tickFormatter={(v: number) => `${Math.round(v / 1000)}k`}
                />
                <Tooltip formatter={(v) => [`ETB ${Number(v).toLocaleString()}`, 'Spend']} />
                <Area
                  type="monotone"
                  dataKey="amount"
                  stroke="#176B50"
                  strokeWidth={2.5}
                  fill="url(#custSpend)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* 4. Quick Actions Grid */}
      <div className={`rounded-3xl border p-5 sm:p-6 shadow-xs ${cardBg}`}>
        <h3 className="font-display text-xl font-bold mb-4">Quick Concierge Actions</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {quickActions.map((act) => {
            const Icon = act.icon;
            return (
              <button
                key={act.label}
                type="button"
                onClick={act.onClick}
                className={`flex flex-col items-center justify-center gap-2 rounded-2xl border p-3.5 text-center transition hover:-translate-y-0.5 hover:shadow-md cursor-pointer ${
                  isDark ? 'border-white/10 bg-white/5' : 'border-[#E8DDCB] bg-[#FAF7F0]/70'
                }`}
              >
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${act.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <span className="text-xs font-semibold leading-tight">{act.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* QR Code Modal */}
      {qrOpen && featuredStay && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs">
          <div className="w-full max-w-sm rounded-3xl bg-white p-6 text-center text-[#062D26] shadow-2xl">
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#B88646]">
                Digital Key &amp; Check-in QR
              </span>
              <button type="button" onClick={() => setQrOpen(false)} className="p-1 cursor-pointer">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mx-auto my-4 flex h-44 w-44 items-center justify-center rounded-2xl border-2 border-dashed border-[#176B50] bg-[#FAF7F0]">
              <QrCode className="h-28 w-28 text-[#062D26]" />
            </div>
            <p className="font-display text-xl font-bold">{featuredStay.roomName}</p>
            <p className="text-xs text-[#062D26]/65 mt-1">{featuredStay.qrPayload}</p>
          </div>
        </div>
      )}
    </div>
  );
};
