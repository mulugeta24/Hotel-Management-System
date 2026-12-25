import React, { useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import {
  BedDouble,
  CalendarCheck,
  Car,
  CheckCircle2,
  Coffee,
  CreditCard,
  MessageSquare,
  Sparkles,
  UtensilsCrossed,
  Wine,
  X,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const QUICK_REQUESTS = [
  { id: 'chauffeur', label: 'ADD Airport Chauffeur Pickup', icon: Car },
  { id: 'rooftop', label: 'Zuri Rooftop Bar & Wine Table', icon: Wine },
  { id: 'coffee', label: 'In-Suite Ceremonial Coffee', icon: Coffee },
  { id: 'late', label: 'Complimentary Late Checkout', icon: CalendarCheck },
];

export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#062D26] via-[#D4AF76] to-[#20C997] pointer-events-none"
      style={{ scaleX }}
    />
  );
};

export const ConciergeDock: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [sentRequest, setSentRequest] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleQuickRequest = (label: string) => {
    setSentRequest(label);
    setTimeout(() => {
      setSentRequest((prev) => (prev === label ? null : prev));
    }, 3500);
  };

  return (
    <>
      {/* Floating Concierge Trigger */}
      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.5 }}
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full border border-[#D4AF76]/45 bg-[#062D26]/95 px-4 py-3 text-white shadow-[0_14px_40px_rgba(6,45,38,0.35)] backdrop-blur-md transition hover:scale-[1.03] hover:border-[#D4AF76] cursor-pointer"
        aria-label="Open 24/7 Digital Concierge"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#20C997] opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#20C997]" />
        </span>
        <MessageSquare className="h-4 w-4 text-[#D4AF76]" />
        <span className="text-xs font-bold tracking-wider uppercase text-[#FAF7F0]">
          24/7 Concierge
        </span>
      </motion.button>

      {/* Concierge Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-20 right-5 z-50 w-[340px] sm:w-[370px] overflow-hidden rounded-3xl border border-[#D4AF76]/35 bg-white shadow-[0_24px_64px_rgba(6,45,38,0.28)]"
          >
            {/* Header */}
            <div className="bg-gradient-to-br from-[#062D26] to-[#114A38] p-5 text-white">
              <div className="flex items-start justify-between">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.2em] text-[#D4AF76] uppercase">
                    <Sparkles className="h-3 w-3" />
                    Habesha Grand Concierge
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-white">
                    How may we assist you?
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-full p-1 text-white/70 hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="p-5 space-y-4">
              {/* Quick Navigation */}
              <div>
                <p className="text-[10.5px] font-bold tracking-[0.16em] text-[#6B7280] uppercase mb-2.5">
                  Explore &amp; Reserve
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      navigate('/rooms');
                      setOpen(false);
                    }}
                    className="flex items-center gap-2 rounded-xl border border-[#E8DDCB] bg-[#FAF7F0] px-3 py-2.5 text-left text-xs font-semibold text-[#062D26] hover:border-[#D4AF76] transition cursor-pointer"
                  >
                    <BedDouble className="h-4 w-4 text-[#176B50]" />
                    <span>Rooms &amp; Suites</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      navigate('/dining');
                      setOpen(false);
                    }}
                    className="flex items-center gap-2 rounded-xl border border-[#E8DDCB] bg-[#FAF7F0] px-3 py-2.5 text-left text-xs font-semibold text-[#062D26] hover:border-[#D4AF76] transition cursor-pointer"
                  >
                    <UtensilsCrossed className="h-4 w-4 text-[#E87532]" />
                    <span>Dining &amp; Bar</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      navigate('/payments');
                      setOpen(false);
                    }}
                    className="col-span-2 flex items-center justify-center gap-2 rounded-xl bg-[#062D26] px-3 py-2.5 text-xs font-bold text-[#D4AF76] hover:bg-[#0c4439] transition cursor-pointer"
                  >
                    <CreditCard className="h-4 w-4" />
                    <span>Pay for Rooms, Food, Alcohol &amp; Services</span>
                  </button>
                </div>
              </div>

              {/* Instant Requests */}
              <div>
                <p className="text-[10.5px] font-bold tracking-[0.16em] text-[#6B7280] uppercase mb-2.5">
                  Instant Guest Requests
                </p>
                <div className="space-y-1.5">
                  {QUICK_REQUESTS.map((req) => {
                    const Icon = req.icon;
                    return (
                      <button
                        key={req.id}
                        type="button"
                        onClick={() => handleQuickRequest(req.label)}
                        className="flex w-full items-center justify-between rounded-xl border border-[#ECE7DC] px-3 py-2 text-left text-xs font-medium text-[#101614] hover:bg-[#FAF7F0] hover:border-[#D4AF76]/60 transition cursor-pointer"
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon className="h-3.5 w-3.5 text-[#B88646]" />
                          <span>{req.label}</span>
                        </span>
                        <span className="text-[10px] font-bold text-[#176B50]">Request</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {sentRequest && (
                <div className="flex items-center gap-2 rounded-xl bg-[#eaf8f1] border border-[#b7e4cc] px-3 py-2 text-xs font-semibold text-[#062D26]">
                  <CheckCircle2 className="h-4 w-4 text-[#176B50] shrink-0" />
                  <span>Concierge notified: {sentRequest}</span>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
