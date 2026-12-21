import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowDown, Calendar, Compass } from 'lucide-react';

interface HeroProps {
  onOpenBooking?: () => void;
  onExploreRooms?: () => void;
}

const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=2000&q=85',
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2000&q=85',
  'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=2000&q=85',
];

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, onExploreRooms }) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 600], [0, 120]);
  const textY = useTransform(scrollY, [0, 400], [0, 60]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  const [currentImg, setCurrentImg] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    const timer = setInterval(() => {
      setCurrentImg((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const scrollToExplore = () => {
    const target = document.getElementById('booking-widget-section');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero — Habesha Grand Hotel"
    >
      {/* ── Layered Background ── */}
      <motion.div className="absolute inset-0 z-0" style={{ y: bgY }}>
        <AnimatePresence mode="wait">
          <motion.img
            key={currentImg}
            src={HERO_IMAGES[currentImg]}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-center scale-110"
            initial={{ opacity: 0, scale: 1.12 }}
            animate={{ opacity: 1, scale: 1.05 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1] }}
          />
        </AnimatePresence>

        {/* Cinematic overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#062D26]/95 via-[#062D26]/70 to-[#062D26]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101614]/90 via-transparent to-[#062D26]/50" />

        {/* Ambient gold glow — left center */}
        <div className="absolute top-1/3 left-1/5 w-[500px] h-[500px] bg-[#D4AF76]/8 rounded-full blur-[80px] pointer-events-none" />
        {/* Ambient emerald glow — right */}
        <div className="absolute bottom-1/4 right-1/5 w-[400px] h-[400px] bg-[#176B50]/12 rounded-full blur-[80px] pointer-events-none" />
      </motion.div>

      {/* ── Animated Gold Accent Lines ── */}
      <div className="absolute inset-0 z-5 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute top-[22%] left-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(212,175,118,0.4), transparent)' }}
          initial={{ width: 0, opacity: 0 }}
          animate={isLoaded ? { width: '45%', opacity: 1 } : {}}
          transition={{ delay: 1.2, duration: 1.5, ease: 'easeOut' }}
        />
        <motion.div
          className="absolute bottom-[28%] right-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(212,175,118,0.3), transparent)' }}
          initial={{ width: 0, opacity: 0 }}
          animate={isLoaded ? { width: '35%', opacity: 1 } : {}}
          transition={{ delay: 1.6, duration: 1.5, ease: 'easeOut' }}
        />
        {/* Vertical decorative line */}
        <motion.div
          className="absolute left-[7%] top-[20%] w-px bg-gradient-to-b from-transparent via-[#D4AF76]/30 to-transparent"
          initial={{ height: 0, opacity: 0 }}
          animate={isLoaded ? { height: '60%', opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 1.2, ease: 'easeOut' }}
        />
      </div>

      {/* ── Hero Content ── */}
      <motion.div
        className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-28 pb-32 w-full"
        style={{ y: textY, opacity }}
      >
        <div className="max-w-[680px]">
          {/* Badge */}
          <motion.div
            className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full glass-dark mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            <div className="w-1.5 h-1.5 rounded-full bg-[#20C997] animate-pulse" />
            <span className="section-label text-[#D4AF76] tracking-[0.22em]">
              Habesha Grand Hotel &amp; Resort · Addis Ababa
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            className="font-display font-bold text-white leading-[1.0] tracking-[-0.02em] mb-6"
            style={{ fontSize: 'clamp(3.2rem, 7vw, 6.5rem)' }}
            initial={{ opacity: 0, y: 40 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          >
            Stay Extraordinary.
            <br />
            <em className="text-gold-gradient not-italic">Experience Ethiopia.</em>
          </motion.h1>

          {/* Supporting Headline */}
          <motion.p
            className="text-lg sm:text-xl text-[#E8DDCB]/85 font-light leading-relaxed max-w-[520px] mb-10"
            initial={{ opacity: 0, y: 30 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.75, duration: 0.8 }}
          >
            An unforgettable journey of luxury, culture, and extraordinary flavors.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
            initial={{ opacity: 0, y: 24 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.0, duration: 0.7 }}
          >
            <button
              onClick={onOpenBooking}
              className="btn-luxury px-8 py-4 rounded-full text-sm flex items-center gap-3 group shadow-2xl"
            >
              <Calendar className="w-4 h-4 shrink-0" />
              <span>Reserve Your Stay</span>
            </button>

            <button
              onClick={onExploreRooms}
              className="btn-secondary px-8 py-4 rounded-full text-sm flex items-center gap-2.5 group"
            >
              <Compass className="w-4 h-4 text-[#D4AF76] group-hover:rotate-45 transition-transform duration-300" />
              <span>Explore Rooms</span>
            </button>
          </motion.div>

          {/* Trust Metrics */}
          <motion.div
            className="mt-14 pt-8 border-t border-white/10 grid grid-cols-3 gap-6 max-w-[480px]"
            initial={{ opacity: 0 }}
            animate={isLoaded ? { opacity: 1 } : {}}
            transition={{ delay: 1.3, duration: 0.8 }}
          >
            {[
              { value: '5-Star', label: 'Luxury Award' },
              { value: '100%', label: 'Best Rate' },
              { value: '24/7', label: 'Concierge' },
            ].map((m, i) => (
              <div key={i} className={i > 0 ? 'border-l border-white/10 pl-6' : ''}>
                <p className="text-xl sm:text-2xl font-display font-bold text-[#D4AF76] leading-none mb-1">{m.value}</p>
                <p className="text-[10px] text-[#E8DDCB]/60 uppercase tracking-wider font-semibold">{m.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* ── Image Dots ── */}
      <div className="absolute bottom-14 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {HERO_IMAGES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentImg(i)}
            className={`rounded-full transition-all duration-500 cursor-pointer ${
              i === currentImg ? 'w-8 h-1.5 bg-[#D4AF76]' : 'w-1.5 h-1.5 bg-white/30 hover:bg-white/60'
            }`}
            aria-label={`Hero image ${i + 1}`}
          />
        ))}
      </div>

      {/* ── Scroll Indicator ── */}
      <motion.div
        className="absolute bottom-6 right-8 z-20 hidden lg:flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={isLoaded ? { opacity: 1 } : {}}
        transition={{ delay: 1.8 }}
      >
        <button
          onClick={scrollToExplore}
          className="flex flex-col items-center gap-2 text-[#E8DDCB]/50 hover:text-[#D4AF76] transition-colors cursor-pointer focus:outline-none"
          aria-label="Scroll to explore"
        >
          <span
            className="text-[9px] uppercase tracking-[0.35em] font-bold"
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
          >
            Scroll
          </span>
          <div className="w-6 h-10 rounded-full border border-current flex items-start justify-center pt-1.5">
            <motion.div
              className="w-1 h-2.5 rounded-full bg-current"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
          <ArrowDown className="w-3.5 h-3.5" />
        </button>
      </motion.div>
    </section>
  );
};
