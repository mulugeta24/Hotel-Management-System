import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';

const JUICES = [
  {
    id: 'mango',
    nameEn: 'Fresh Mango Juice',
    nameAm: 'ማንጎ ጁስ',
    price: '$8', priceETB: 'ETB 450',
    desc: 'Freshly pressed ripe Ethiopian mango, served ice-cold with fresh mint. Sweet, tropical, and naturally energising.',
    image: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&w=900&q=90',
    accent: '#E87532', bg: '#FFF5EC', iconBg: '#FEEBD8',
    badges: ['100% Fresh', 'No Sugar Added'],
    emoji: '🥭',
  },
  {
    id: 'avocado',
    nameEn: 'Avocado Juice',
    nameAm: 'አቮካዶ ጁስ',
    price: '$9', priceETB: 'ETB 505',
    desc: "Creamy blended avocado with cold fresh milk, honey, and vanilla. Ethiopia's most beloved juice — thick and nourishing.",
    image: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&w=900&q=90',
    accent: '#176B50', bg: '#EEF9F3', iconBg: '#DAF0E6',
    badges: ['Ethiopian Favourite', 'High Protein'],
    emoji: '🥑',
  },
  {
    id: 'spris',
    nameEn: 'Ethiopian Spris',
    nameAm: 'ስፕሪስ',
    price: '$12', priceETB: 'ETB 675',
    desc: 'A stunning layered juice — avocado, papaya, and mango stacked in a tall glass. A beautiful, nutritious tri-colour masterpiece.',
    image: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&w=900&q=90',
    accent: '#D4AF76', bg: '#FBF8EE', iconBg: '#F5EED0',
    badges: ['Ethiopian Special', 'Three Fruits'],
    emoji: '🧃',
  },
  {
    id: 'watermelon',
    nameEn: 'Watermelon Juice',
    nameAm: 'ሐብሐብ ጁስ',
    price: '$7', priceETB: 'ETB 395',
    desc: 'Freshly pressed Ethiopian watermelon served ice-cold. Light, hydrating, and naturally sweet — perfect poolside.',
    image: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&w=900&q=90',
    accent: '#E84062', bg: '#FFF0F3', iconBg: '#FFE0E7',
    badges: ['Poolside Favourite', 'Refreshing'],
    emoji: '🍉',
  },
];

const WATERS = [
  { nameEn: 'Ambo Mineral Water', nameAm: 'አምቦ ውሃ', type: 'Sparkling', price: '$4', brand: 'Ethiopian Brand', accent: '#27C5B8' },
  { nameEn: 'Highland Still Water', nameAm: 'ሃይላንድ ውሃ', type: 'Still', price: '$3', brand: 'Ethiopian Brand', accent: '#168CA5' },
  { nameEn: 'Lemon-Infused Water', nameAm: 'ሎሚ ውሃ', type: 'Infused', price: '$5', brand: 'House-Made', accent: '#E8C220' },
  { nameEn: 'Cucumber Water', nameAm: 'ቁምቤ ውሃ', type: 'Infused', price: '$5', brand: 'House-Made', accent: '#176B50' },
];

export const BeverageShowcase: React.FC = () => {
  const [activeJuice, setActiveJuice] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const juice = JUICES[activeJuice];

  return (
    <section ref={ref} className="overflow-hidden" aria-label="Fresh Juice and Beverages">

      {/* ── JUICE SECTION — bright, colourful ── */}
      <div className="relative py-20 sm:py-28 overflow-hidden" style={{ background: juice.bg }}>

        {/* Background transition */}
        <AnimatePresence mode="wait">
          <motion.div key={juice.id + '-bg'} className="absolute inset-0"
            style={{ background: juice.bg }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }} />
        </AnimatePresence>

        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl opacity-25 pointer-events-none"
          style={{ background: `radial-gradient(circle, ${juice.accent}30, transparent 70%)`, transform: 'translate(30%,-30%)' }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

          <motion.div className="text-center mb-12"
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4"
              style={{ background: `${juice.accent}12`, border: `1px solid ${juice.accent}20` }}>
              <span style={{ color: juice.accent }} className="text-lg">{juice.emoji}</span>
              <span className="text-[10px] font-bold tracking-[0.25em] uppercase" style={{ color: juice.accent }}>Fresh Juice Bar</span>
            </div>
            <h2 className="font-display font-bold text-[#101614] leading-tight"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}>
              Freshness{' '}
              <AnimatePresence mode="wait">
                <motion.span key={juice.id + '-h'}
                  className="italic"
                  style={{ color: juice.accent }}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.35 }}>
                  You Can Feel.
                </motion.span>
              </AnimatePresence>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Food image */}
            <div className="relative">
              <AnimatePresence mode="wait">
                <motion.div key={juice.id + '-img'}
                  className="relative rounded-3xl overflow-hidden"
                  style={{ boxShadow: `0 24px 60px ${juice.accent}20, 0 4px 16px rgba(0,0,0,0.08)` }}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5 }}>
                  <img src={juice.image} alt={juice.nameEn}
                    className="w-full h-72 sm:h-80 object-cover" loading="lazy" />
                  <div className="absolute bottom-0 left-0 right-0 h-20"
                    style={{ background: `linear-gradient(to top, ${juice.bg}ee, transparent)` }} />
                  <div className="absolute bottom-5 left-5">
                    <p className="font-display font-bold text-[#101614] text-xl">{juice.nameEn}</p>
                    <p className="font-ethiopic text-sm" style={{ color: juice.accent }}>{juice.nameAm}</p>
                  </div>
                  {/* Price badge */}
                  <div className="absolute top-4 right-4 bg-white rounded-xl px-3 py-2 shadow-md"
                    style={{ border: `1.5px solid ${juice.accent}25` }}>
                    <p className="font-display font-bold" style={{ color: juice.accent, fontSize: '1.3rem' }}>{juice.price}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Details + selector */}
            <div>
              <AnimatePresence mode="wait">
                <motion.div key={juice.id + '-info'}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4 }}>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4"
                    style={{ background: juice.iconBg, border: `1px solid ${juice.accent}25` }}>
                    <span className="text-sm">{juice.emoji}</span>
                    <span className="text-[9px] font-bold tracking-widest uppercase" style={{ color: juice.accent }}>Fresh Pressed Daily</span>
                  </div>
                  <h3 className="font-display font-bold text-[#101614] mb-1"
                    style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)' }}>
                    {juice.nameEn}
                  </h3>
                  <p className="font-ethiopic mb-3" style={{ color: juice.accent }}>{juice.nameAm}</p>
                  <p className="text-sm text-[#062D26]/60 font-light leading-relaxed mb-5 max-w-sm">{juice.desc}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {juice.badges.map((b) => (
                      <span key={b} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold"
                        style={{ background: '#E8F5EE', color: '#176B50', border: '1px solid #176B5020' }}>
                        <Check className="w-3 h-3" />{b}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Juice selector */}
              <div className="grid grid-cols-2 gap-2 mb-6">
                {JUICES.map((j, i) => (
                  <button key={j.id} onClick={() => setActiveJuice(i)}
                    className="p-3 rounded-xl border text-left transition-all duration-200 cursor-pointer"
                    style={{
                      background: i === activeJuice ? j.iconBg : 'white',
                      borderColor: i === activeJuice ? `${j.accent}30` : '#F0EDE8',
                      boxShadow: i === activeJuice ? `0 4px 12px ${j.accent}10` : 'none',
                    }}>
                    <span className="text-base">{j.emoji}</span>
                    <p className="text-xs font-bold mt-1"
                      style={{ color: i === activeJuice ? j.accent : '#062D26', opacity: i === activeJuice ? 1 : 0.6 }}>
                      {j.nameEn}
                    </p>
                    <p className="text-xs font-bold" style={{ color: i === activeJuice ? j.accent : '#062D26', opacity: 0.5 }}>{j.price}</p>
                  </button>
                ))}
              </div>

              <Link to="/dining"
                className="flex items-center justify-center gap-2 py-3.5 rounded-xl text-xs font-bold tracking-wider uppercase text-white group transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5"
                style={{ background: `linear-gradient(135deg, ${juice.accent}, ${juice.accent}bb)` }}>
                View Full Juice Menu
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── WATER SECTION — clean, light blue ── */}
      <div className="relative py-16 overflow-hidden" style={{ background: '#F0FAFA' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-10"
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4"
              style={{ background: '#27C5B815', border: '1px solid #27C5B825' }}>
              <span className="text-lg">💧</span>
              <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#27C5B8]">Pure Hydration</span>
            </div>
            <h2 className="font-display font-bold text-[#101614] leading-tight"
              style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)' }}>
              Pure Refreshment.{' '}
              <span className="italic text-[#27C5B8]">Exceptional Moments.</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {WATERS.map((w, i) => (
              <motion.div key={w.nameEn}
                className="bg-white rounded-2xl p-5 text-center group hover:-translate-y-1 transition-all duration-250 cursor-pointer"
                style={{ border: `1.5px solid ${w.accent}20`, boxShadow: `0 4px 16px ${w.accent}08` }}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.08 + 0.2 }}>
                <div className="w-12 h-16 mx-auto mb-3 rounded-xl flex items-center justify-center"
                  style={{ background: `${w.accent}10`, border: `1.5px solid ${w.accent}20` }}>
                  <span className="text-2xl">💧</span>
                </div>
                <span className="text-[8px] font-bold tracking-widest uppercase px-2 py-1 rounded-full inline-block mb-2"
                  style={{ background: `${w.accent}12`, color: w.accent }}>
                  {w.brand}
                </span>
                <p className="font-display font-bold text-[#101614] text-sm mb-0.5 group-hover:text-[#168CA5] transition-colors">{w.nameEn}</p>
                <p className="font-ethiopic text-xs mb-2" style={{ color: w.accent }}>{w.nameAm}</p>
                <span className="text-[9px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full"
                  style={{ background: `${w.accent}10`, color: w.accent }}>{w.type}</span>
                <p className="font-bold text-sm mt-2" style={{ color: w.accent }}>{w.price}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
