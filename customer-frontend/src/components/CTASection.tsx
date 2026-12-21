import React, { useRef } from 'react';
import { Calendar, Phone, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

interface CTASectionProps {
  onOpenBooking?: () => void;
}

export const CTASection: React.FC<CTASectionProps> = ({ onOpenBooking }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <section ref={ref} className="relative py-28 overflow-hidden" aria-label="Reserve your stay">
      {/* Background parallax */}
      <motion.div className="absolute inset-0 z-0" style={{ y: bgY }}>
        <img
          src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=2000&q=80"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#062D26]/85 via-[#062D26]/75 to-[#101614]/90" />
      </motion.div>

      {/* Gold accent lines */}
      <div className="absolute inset-0 z-5 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF76]/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF76]/30 to-transparent" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

        {/* Monogram symbol */}
        <motion.div
          className="w-16 h-16 rounded-full border border-[#D4AF76]/40 glass-dark mx-auto flex items-center justify-center mb-8"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <span className="font-display text-2xl font-bold text-[#D4AF76]">H</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="w-10 h-px bg-[#D4AF76]/50" />
            <span className="section-label text-[#D4AF76]/70">Reservations &amp; Inquiries</span>
            <span className="w-10 h-px bg-[#D4AF76]/50" />
          </div>

          <h2
            className="font-display font-bold text-white leading-tight mb-5"
            style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)' }}
          >
            Your Next Escape{' '}
            <em className="text-gold-gradient not-italic">Starts Here.</em>
          </h2>

          <p className="text-base sm:text-xl text-[#E8DDCB]/65 font-light leading-relaxed max-w-2xl mx-auto mb-10">
            Reserve your room and experience hospitality designed around you. Allow us to orchestrate an unforgettable stay in the heart of Addis Ababa.
          </p>
        </motion.div>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <button
            onClick={onOpenBooking}
            className="btn-luxury w-full sm:w-auto px-10 py-4 rounded-full text-sm font-bold tracking-wider uppercase flex items-center justify-center gap-3 cursor-pointer shadow-2xl group"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Your Stay</span>
            <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>

          <Link
            to="/contact"
            className="btn-secondary w-full sm:w-auto px-10 py-4 rounded-full text-sm font-semibold tracking-wider flex items-center justify-center gap-2.5 group"
          >
            <Phone className="w-4 h-4 text-[#D4AF76]" />
            <span>Contact Us</span>
          </Link>
        </motion.div>

        {/* Guarantees */}
        <motion.div
          className="mt-12 flex items-center justify-center flex-wrap gap-6 text-xs text-[#E8DDCB]/40 font-light"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
        >
          <span>Direct Booking Best Rate</span>
          <span className="text-[#D4AF76]/30">•</span>
          <span>Complimentary High-Speed Wi-Fi</span>
          <span className="text-[#D4AF76]/30">•</span>
          <span>Priority Room Allocation</span>
        </motion.div>
      </div>
    </section>
  );
};
