import React, { useRef } from 'react';
import { ArrowRight, Award, Users, Coffee } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

const stats = [
  { value: '15+', label: 'Years of Hospitality', suffix: '' },
  { value: '120+', label: 'Luxury Rooms', suffix: '' },
  { value: '50K+', label: 'Happy Guests', suffix: '' },
];

const awards = [
  { icon: Award, text: 'Forbes 5-Star 2025' },
  { icon: Users, text: '50,000+ Guests Served' },
  { icon: Coffee, text: 'Finest Ethiopian Coffee' },
];

export const WelcomeSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <section
      ref={sectionRef}
      className="py-24 sm:py-32 relative overflow-hidden bg-[#FAF7F0]"
    >
      {/* Soft decorative background shape */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#E8DDCB]/40 clip-path-none pointer-events-none" style={{ clipPath: 'polygon(20% 0, 100% 0, 100% 100%, 0% 100%)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left: Stacked Images */}
          <motion.div
            className="relative"
            style={{ y: imgY }}
          >
            {/* Main Image */}
            <motion.div
              className="relative rounded-3xl overflow-hidden shadow-[0_30px_80px_rgba(6,45,38,0.18)] border border-[#D4AF76]/20 group"
              initial={{ opacity: 0, x: -40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            >
              <img
                src="https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1000&q=80"
                alt="Habesha Grand Hotel Lobby"
                className="w-full h-[480px] sm:h-[560px] object-cover object-center transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#062D26]/30 via-transparent to-transparent" />
            </motion.div>

            {/* Floating secondary image */}
            <motion.div
              className="absolute -bottom-8 -right-6 sm:-right-10 w-48 h-48 sm:w-56 sm:h-56 rounded-2xl overflow-hidden shadow-2xl border-2 border-white"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.4, ease: [0.76, 0, 0.24, 1] }}
            >
              <img
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80"
                alt="Hotel pool"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </motion.div>

            {/* Award badge */}
            <motion.div
              className="absolute top-6 -left-5 sm:-left-8 glass-pearl px-4 py-3 rounded-2xl shadow-xl border border-[#D4AF76]/30 max-w-[200px]"
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.5 }}
            >
              <div className="flex items-center gap-2.5 mb-1">
                <div className="w-8 h-8 rounded-full gradient-royal-emerald flex items-center justify-center shrink-0">
                  <Award className="w-4 h-4 text-[#D4AF76]" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-[#062D26] uppercase tracking-wider">Five-Star</p>
                  <p className="text-[9px] text-[#B88646] font-semibold">Forbes Travel Guide 2025</p>
                </div>
              </div>
              <p className="text-[10px] text-[#062D26]/60 leading-snug font-light">
                Recognized for unparalleled personalized hospitality.
              </p>
            </motion.div>

            {/* Gold corner ornament */}
            <div className="absolute -top-5 -left-5 w-16 h-16 border-t-2 border-l-2 border-[#D4AF76]/50 rounded-tl-2xl pointer-events-none" />
          </motion.div>

          {/* Right: Text Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <div className="flex items-center gap-2.5 mb-5">
                <span className="w-8 h-px bg-[#B88646]" />
                <span className="section-label-dark">The Habesha Grand Experience</span>
              </div>

              <h2
                className="font-display font-bold text-[#062D26] leading-[1.08] tracking-tight mb-6"
                style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
              >
                More Than a Stay.{' '}
                <em className="text-emerald-gradient not-italic">A Place to Belong.</em>
              </h2>

              <p className="text-base sm:text-lg text-[#062D26]/70 font-light leading-relaxed mb-5">
                From the moment you arrive, every detail is thoughtfully designed to make your stay effortless, comfortable, and memorable. We blend classical Ethiopian grand hospitality with modern bespoke luxury.
              </p>

              <p className="text-sm sm:text-base text-[#062D26]/55 font-light leading-relaxed mb-8">
                Whether you are here for international business, an intimate retreat, or rejuvenating wellness, our dedicated ambassadors curate an experience precisely attuned to your rhythm.
              </p>

              {/* Awards row */}
              <div className="flex flex-wrap gap-3 mb-8">
                {awards.map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-2 px-3.5 py-2 bg-[#E8DDCB]/60 rounded-full border border-[#D4AF76]/30">
                    <Icon className="w-3.5 h-3.5 text-[#B88646] shrink-0" />
                    <span className="text-xs font-semibold text-[#062D26]/75">{text}</span>
                  </div>
                ))}
              </div>

              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-bold tracking-wider text-[#176B50] hover:text-[#062D26] transition-colors group"
              >
                <span>Discover Our Story</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1.5" />
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="mt-10 pt-8 border-t border-[#D4AF76]/25 grid grid-cols-3 gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.5 }}
            >
              {stats.map((s, i) => (
                <div key={i} className={i > 0 ? 'border-l border-[#D4AF76]/25 pl-4 sm:pl-6' : ''}>
                  <span className="block font-display font-bold text-[#176B50] mb-1" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>
                    {s.value}
                  </span>
                  <span className="text-[11px] sm:text-xs text-[#062D26]/55 font-semibold tracking-wide leading-tight block">
                    {s.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
