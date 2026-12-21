import React, { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';

// Floating coffee bean
const CoffeeBean: React.FC<{ delay: number; x: number; y: number; size: number }> = ({ delay, x, y, size }) => {
  const rm = useReducedMotion();
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        left: `${x}%`, top: `${y}%`,
        width: size, height: size * 0.65,
        background: 'radial-gradient(ellipse, #6F4E37, #291C17)',
        border: '1px solid rgba(198,139,89,0.3)',
      }}
      animate={rm ? {} : {
        y: [0, -12, 0],
        rotate: [0, 15, -10, 0],
        opacity: [0.5, 0.9, 0.5],
      }}
      transition={{ delay, duration: 5 + delay, repeat: Infinity, ease: 'easeInOut' }}
    />
  );
};

// Steam particle
const Steam: React.FC<{ delay: number; x: number }> = ({ delay, x }) => {
  const rm = useReducedMotion();
  if (rm) return null;
  return (
    <motion.div
      className="absolute pointer-events-none rounded-full"
      style={{ left: `${x}%`, bottom: '52%', width: 3, height: 20, background: 'rgba(255,255,255,0.08)' }}
      animate={{ y: [0, -40], opacity: [0.5, 0], scaleX: [1, 2.5], scaleY: [1, 1.5] }}
      transition={{ delay, duration: 2.5, repeat: Infinity, ease: 'easeOut' }}
    />
  );
};

export const CoffeeCeremonySection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], [-30, 30]);
  const rm = useReducedMotion();

  const coffeeItems = [
    { nameEn: 'Jebena Bunna', nameAm: 'ጀበና ቡና', price: '$18 / ETB 1,015', desc: 'Full traditional ceremony — 3 rounds' },
    { nameEn: 'Ethiopian Espresso', nameAm: 'ቡና (ኤስፕሬሶ)', price: '$6 / ETB 340', desc: 'Single-origin Yirgacheffe' },
    { nameEn: 'Macchiato', nameAm: 'ማቺያቶ', price: '$5 / ETB 280', desc: 'Ethiopia\'s most popular coffee' },
    { nameEn: 'Cappuccino', nameAm: 'ካፑቺኖ', price: '$7 / ETB 395', desc: 'Double espresso with steamed milk' },
    { nameEn: 'Ethiopian Tea', nameAm: 'ሻይ', price: '$4 / ETB 225', desc: 'Spiced ginger or cinnamon tea' },
    { nameEn: 'Hot Chocolate', nameAm: 'ሆት ቸኮሌት', price: '$8 / ETB 450', desc: 'Rich dark cocoa with fresh cream' },
  ];

  return (
    <section ref={ref} className="relative py-24 sm:py-32 overflow-hidden" aria-label="Ethiopian Coffee Ceremony">
      {/* Parallax background */}
      <motion.div className="absolute inset-0 z-0" style={{ y: rm ? 0 : bgY }}>
        <img
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=2000&q=80"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(41,28,23,0.95) 0%, rgba(111,78,55,0.80) 50%, rgba(41,28,23,0.90) 100%)' }} />
      </motion.div>

      {/* Floating coffee beans */}
      {[[8, 12, 14], [85, 20, 10], [15, 70, 12], [80, 65, 16], [45, 8, 11], [60, 80, 9]].map(([x, y, s], i) => (
        <CoffeeBean key={i} delay={i * 0.6} x={x} y={y} size={s} />
      ))}

      {/* Steam */}
      {[42, 48, 54].map((x, i) => <Steam key={i} delay={i * 0.5} x={x} />)}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* Left: headline */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="w-10 h-px bg-[#C68B59]/50" />
              <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#C68B59]/80">Ethiopian Coffee Experience</span>
            </div>

            <h2 className="font-display font-bold text-white leading-tight mb-3"
              style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)' }}>
              From the Birthplace
              <br />
              <em className="not-italic" style={{ color: '#C68B59' }}>of Coffee.</em>
            </h2>

            <p className="text-[#C68B59]/80 font-display italic text-xl mb-5 font-light">
              More Than Coffee. A Moment of Connection.
            </p>

            <p className="text-[#E8DDCB]/65 text-base font-light leading-relaxed mb-8 max-w-md">
              Ethiopia is the birthplace of coffee. At Habesha Grand, our traditional Jebena Bunna ceremony transforms the act of drinking coffee into a cultural ritual — roasting, grinding, and pouring three ceremonial rounds with frankincense and artisan sweets.
            </p>

            <div className="flex gap-4">
              <Link to="/dining" className="btn-luxury px-6 py-3.5 rounded-full text-xs font-bold tracking-wider flex items-center gap-2 group">
                <span>View Coffee Menu</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link to="/contact" className="btn-secondary px-6 py-3.5 rounded-full text-xs font-semibold tracking-wider">
                Book Ceremony
              </Link>
            </div>
          </motion.div>

          {/* Right: coffee menu grid */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-3"
          >
            {coffeeItems.map((item, i) => (
              <motion.div
                key={item.nameEn}
                className="glass-dark p-4 rounded-2xl border border-[#C68B59]/15 hover:border-[#C68B59]/40 transition-all duration-300 group"
                initial={{ opacity: 0, y: 16 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.08 + 0.3 }}
                whileHover={rm ? {} : { y: -3 }}
              >
                <p className="font-display font-bold text-white text-base mb-0.5 group-hover:text-[#C68B59] transition-colors">
                  {item.nameEn}
                </p>
                <p className="font-ethiopic text-[#C68B59]/70 text-sm mb-2">{item.nameAm}</p>
                <p className="text-[#E8DDCB]/45 text-xs font-light mb-2">{item.desc}</p>
                <p className="text-[#C68B59] text-xs font-bold tracking-wider">{item.price}</p>
              </motion.div>
            ))}

            {/* Alcohol-free note */}
            <div className="sm:col-span-2 glass-dark p-3.5 rounded-xl border border-white/5 text-center">
              <p className="text-[9px] text-[#E8DDCB]/35 font-medium tracking-wider uppercase">
                All coffee and tea beverages are non-alcoholic · Served daily from 06:00 AM – 10:00 PM
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
