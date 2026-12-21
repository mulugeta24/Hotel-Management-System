import React, { useRef } from 'react';
import { Check, ArrowRight, Gift, Clock } from 'lucide-react';
import { motion, useInView } from 'framer-motion';

interface SpecialOfferProps {
  onClaimOffer?: () => void;
}

const benefits = [
  'Complimentary gourmet breakfast daily',
  'Early check-in & guaranteed late check-out',
  'Ultra high-speed complimentary Wi-Fi',
  'Complimentary $100 spa & dining credit',
];

export const SpecialOffer: React.FC<SpecialOfferProps> = ({ onClaimOffer }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section ref={ref} className="py-20 relative overflow-hidden bg-[#FAF7F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="relative rounded-3xl overflow-hidden shadow-[0_30px_80px_rgba(6,45,38,0.18)] border border-[#D4AF76]/30"
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        >
          {/* Background */}
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1800&q=80"
              alt=""
              aria-hidden="true"
              className="w-full h-full object-cover object-center scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#062D26]/95 via-[#062D26]/85 to-[#062D26]/70" />
          </div>

          <div className="relative z-10 p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

            {/* Left */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark border border-[#D4AF76]/40 text-xs font-bold text-[#D4AF76] mb-6">
                <Gift className="w-4 h-4" />
                <span className="uppercase tracking-widest">Seasonal Privilege</span>
              </div>

              <h2
                className="font-display font-bold text-white leading-tight mb-4"
                style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)' }}
              >
                Stay Longer.{' '}
                <em className="text-gold-gradient not-italic">Experience More.</em>
              </h2>

              <p className="text-base sm:text-lg text-[#E8DDCB]/70 font-light leading-relaxed mb-8 max-w-xl">
                Enjoy exclusive benefits and up to 25% savings when you book 3 or more consecutive nights at Habesha Grand Hotel.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {benefits.map((benefit, idx) => (
                  <motion.div
                    key={idx}
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: -16 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: idx * 0.08 + 0.4 }}
                  >
                    <div className="w-5 h-5 rounded-full gradient-royal-emerald flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-sm font-medium text-[#E8DDCB]/85">{benefit}</span>
                  </motion.div>
                ))}
              </div>

              <div className="flex items-center gap-2 text-xs text-[#D4AF76]/60">
                <Clock className="w-3.5 h-3.5" />
                <span>Limited-time offer — valid through December 2026</span>
              </div>
            </div>

            {/* Right CTA Card */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <motion.div
                className="w-full max-w-sm glass-dark rounded-2xl p-6 sm:p-8 border border-[#D4AF76]/40 shadow-2xl text-center"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.7, delay: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
              >
                <span className="section-label text-[#D4AF76]/70 block mb-2">Limited Time</span>
                <p
                  className="font-display font-bold text-white mb-1"
                  style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)' }}
                >
                  Save Up To 25%
                </p>
                <p className="text-xs text-[#E8DDCB]/40 mb-6 font-light">Valid for direct suite bookings</p>

                <div className="p-3.5 bg-[#062D26]/60 border border-dashed border-[#D4AF76]/40 rounded-xl mb-6 flex items-center justify-between">
                  <div className="text-left">
                    <span className="text-[9px] text-[#D4AF76]/50 uppercase tracking-wider block mb-0.5">Promo Code</span>
                    <span className="text-sm font-mono font-bold text-[#D4AF76]">HABESHAEXTEND</span>
                  </div>
                  <span className="text-[9px] text-[#20C997] bg-[#20C997]/10 px-2 py-1 rounded-md font-semibold">Applied Auto</span>
                </div>

                <button
                  onClick={onClaimOffer}
                  className="btn-luxury w-full py-4 rounded-xl text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer shadow-xl"
                >
                  <span>Claim This Offer</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
};
