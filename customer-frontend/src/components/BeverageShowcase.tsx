import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';

const JUICES = [
  {
    id: 'mango',
    nameEn: 'Fresh Mango Juice',
    nameAm: 'ማንጎ ጁስ',
    price: '$8', priceETB: 'ETB 450',
    desc: 'Freshly pressed ripe Ethiopian mango, served ice-cold with fresh mint. Sweet, tropical, and naturally energising.',
    image: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&w=900&q=85',
    bgFrom: '#3D1F00', bgTo: '#FFC145',
    accent: '#FFC145',
    floats: ['🥭', '🍋', '🌿'],
    tag: 'Seasonal Favourite',
  },
  {
    id: 'avocado',
    nameEn: 'Avocado Juice',
    nameAm: 'አቮካዶ ጁስ',
    price: '$9', priceETB: 'ETB 505',
    desc: 'Creamy blended avocado with cold fresh milk, honey, and vanilla. Ethiopia\'s most beloved juice — thick, nourishing, and unforgettable.',
    image: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&w=900&q=85',
    bgFrom: '#061A10', bgTo: '#176B50',
    accent: '#20C997',
    floats: ['🥑', '🍯', '🥛'],
    tag: 'Ethiopian Favourite',
  },
  {
    id: 'spris',
    nameEn: 'Ethiopian Spris',
    nameAm: 'ስፕሪስ',
    price: '$12', priceETB: 'ETB 675',
    desc: 'A stunning layered juice — avocado, papaya, and mango stacked in a tall glass. A nutritious tri-colour masterpiece.',
    image: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&w=900&q=85',
    bgFrom: '#061A10', bgTo: '#FFC145',
    accent: '#FFC145',
    floats: ['🥑', '🧡', '🥭'],
    tag: 'Ethiopian Special',
  },
  {
    id: 'watermelon',
    nameEn: 'Watermelon Juice',
    nameAm: 'ሐብሐብ ጁስ',
    price: '$7', priceETB: 'ETB 395',
    desc: 'Freshly pressed Ethiopian watermelon served ice-cold. Light, hydrating, and naturally sweet — perfect poolside.',
    image: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&w=900&q=85',
    bgFrom: '#2A0810', bgTo: '#F45B69',
    accent: '#F45B69',
    floats: ['🍉', '🧊', '🌿'],
    tag: 'Poolside Fresh',
  },
];

const WATERS = [
  { nameEn: 'Ambo Mineral Water', nameAm: 'አምቦ ውሃ', type: 'Sparkling', price: '$4 / ETB 225', brand: 'Ethiopian Brand' },
  { nameEn: 'Highland Still Water', nameAm: 'ሃይላንድ ውሃ', type: 'Still', price: '$3 / ETB 170', brand: 'Ethiopian Brand' },
  { nameEn: 'Lemon-Infused Water', nameAm: 'ሎሚ ውሃ', type: 'Infused', price: '$5 / ETB 280', brand: 'House-Made' },
  { nameEn: 'Cucumber Water', nameAm: 'ቁምቤ ውሃ', type: 'Infused', price: '$5 / ETB 280', brand: 'House-Made' },
];

const FloatingEmoji: React.FC<{ emoji: string; delay: number; x: number; y: number }> = ({ emoji, delay, x, y }) => {
  const rm = useReducedMotion();
  return (
    <motion.div
      className="absolute text-2xl pointer-events-none select-none hidden sm:block"
      style={{ left: `${x}%`, top: `${y}%` }}
      animate={rm ? {} : { y: [0, -14, 0], rotate: [0, 8, -5, 0], scale: [0.9, 1.1, 0.9] }}
      transition={{ delay, duration: 4 + delay * 0.5, repeat: Infinity, ease: 'easeInOut' }}
    >
      {emoji}
    </motion.div>
  );
};

export const BeverageShowcase: React.FC = () => {
  const [activeJuice, setActiveJuice] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const rm = useReducedMotion();

  const juice = JUICES[activeJuice];

  return (
    <section ref={ref} className="relative overflow-hidden" aria-label="Fresh Juice and Beverages">
      {/* JUICE SECTION */}
      <div className="relative py-24 sm:py-32">
        <AnimatePresence mode="wait">
          <motion.div
            key={juice.id + '-bg'}
            className="absolute inset-0 z-0"
            style={{ background: `linear-gradient(135deg, ${juice.bgFrom} 0%, ${juice.bgTo}30 100%)` }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: rm ? 0.1 : 0.9 }}
          />
        </AnimatePresence>

        {/* Floating emojis */}
        {juice.floats.map((e, i) => (
          <FloatingEmoji key={e} emoji={e} delay={i * 0.6} x={i === 0 ? 10 : i === 1 ? 80 : 20} y={i === 0 ? 20 : i === 1 ? 15 : 70} />
        ))}

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center justify-center gap-3 mb-3">
              <span className="w-10 h-px" style={{ background: `${juice.accent}50` }} />
              <span className="text-[10px] font-bold tracking-[0.25em] uppercase" style={{ color: juice.accent }}>Fresh Juice Bar</span>
              <span className="w-10 h-px" style={{ background: `${juice.accent}50` }} />
            </div>
            <h2 className="font-display font-bold text-white leading-tight"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}>
              Freshness <em className="not-italic" style={{ color: juice.accent }}>You Can Feel.</em>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: juice image */}
            <div className="relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={juice.id}
                  className="relative rounded-3xl overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.5)] border border-white/8"
                  initial={{ opacity: 0, scale: rm ? 1 : 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: rm ? 1 : 0.95 }}
                  transition={{ duration: 0.6 }}
                >
                  <img
                    src={juice.image}
                    alt={juice.nameEn}
                    className="w-full h-[340px] sm:h-[420px] object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-5 left-5">
                    <span className="text-[9px] font-bold tracking-widest uppercase px-2.5 py-1.5 rounded-full"
                      style={{ background: `${juice.accent}20`, color: juice.accent, border: `1px solid ${juice.accent}30` }}>
                      {juice.tag}
                    </span>
                    <p className="text-white font-display font-bold text-xl mt-2">{juice.nameEn}</p>
                    <p className="font-ethiopic text-sm" style={{ color: juice.accent }}>{juice.nameAm}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right: juice details + selector */}
            <div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={juice.id + '-info'}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45 }}
                >
                  <p className="text-[#E8DDCB]/65 text-base font-light leading-relaxed mb-5">{juice.desc}</p>
                  <div className="flex items-center gap-4 mb-7">
                    <div>
                      <p className="text-[9px] text-white/35 uppercase tracking-wider">From</p>
                      <p className="font-display font-bold text-2xl" style={{ color: juice.accent }}>{juice.price}</p>
                    </div>
                    <div>
                      <p className="text-[9px] text-white/35 uppercase tracking-wider">In ETB</p>
                      <p className="text-xs text-white/40 font-medium">{juice.priceETB}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Juice selector */}
              <div className="grid grid-cols-2 gap-2 mb-6">
                {JUICES.map((j, i) => (
                  <button key={j.id} onClick={() => setActiveJuice(i)}
                    className={`p-3 rounded-xl border text-left transition-all duration-300 cursor-pointer ${
                      i === activeJuice ? 'border-white/25 bg-white/8' : 'border-white/5 hover:border-white/12 hover:bg-white/4'
                    }`}>
                    <p className={`text-xs font-semibold ${i === activeJuice ? 'text-white' : 'text-white/50'}`}>{j.nameEn}</p>
                    <p className={`text-[10px] font-ethiopic mt-0.5 ${i === activeJuice ? '' : 'text-white/25'}`}
                      style={{ color: i === activeJuice ? j.accent : undefined }}>{j.nameAm}</p>
                  </button>
                ))}
              </div>

              <div className="flex gap-3">
                <Link to="/dining" className="btn-culinary px-5 py-3 rounded-full text-xs font-bold tracking-wider flex items-center gap-2 group">
                  <span>Full Juice Menu</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* WATER SECTION */}
      <div className="relative py-20 bg-gradient-to-br from-[#123B56] via-[#168CA5]/40 to-[#DDF5FF]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="flex items-center justify-center gap-3 mb-3">
              <span className="w-10 h-px bg-[#27C5B8]/40" />
              <span className="section-label text-[#27C5B8]/80">Pure Hydration</span>
              <span className="w-10 h-px bg-[#27C5B8]/40" />
            </div>
            <h2 className="font-display font-bold text-white leading-tight"
              style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)' }}>
              Pure Refreshment.{' '}
              <em className="text-[#27C5B8] not-italic">Exceptional Moments.</em>
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {WATERS.map((w, i) => (
              <motion.div
                key={w.nameEn}
                className="glass-dark p-5 rounded-2xl border border-[#27C5B8]/15 hover:border-[#27C5B8]/35 transition-all duration-300 text-center group"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 + 0.3 }}
                whileHover={rm ? {} : { y: -3 }}
              >
                {/* Condensation visual */}
                <div className="w-10 h-14 mx-auto mb-3 rounded-lg relative"
                  style={{ background: 'linear-gradient(180deg, rgba(221,245,255,0.15) 0%, rgba(39,197,184,0.08) 100%)', border: '1px solid rgba(39,197,184,0.2)' }}>
                  <div className="absolute top-1 left-1 w-1 h-1 rounded-full bg-[#DDF5FF]/30" />
                  <div className="absolute top-3 right-1.5 w-0.5 h-2 rounded-full bg-[#DDF5FF]/20" />
                </div>
                <span className="text-[9px] font-bold tracking-widest uppercase text-[#27C5B8]/60 block mb-1">{w.brand}</span>
                <p className="font-display font-bold text-white text-sm mb-0.5 group-hover:text-[#27C5B8] transition-colors">{w.nameEn}</p>
                <p className="font-ethiopic text-[#27C5B8]/60 text-xs mb-2">{w.nameAm}</p>
                <span className="inline-block px-2 py-0.5 rounded-full bg-[#27C5B8]/10 text-[#27C5B8] text-[9px] font-bold tracking-wider">{w.type}</span>
                <p className="text-xs text-[#DDF5FF]/50 font-medium mt-2">{w.price}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
