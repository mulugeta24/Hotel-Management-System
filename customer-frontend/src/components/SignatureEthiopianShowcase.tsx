import React, { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ChevronLeft, ChevronRight, Leaf, Flame, Wheat, Coffee, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from '../hooks/useReducedMotion';

// ── Signature dishes data ─────────────────────────────────────────────────────
const SIGNATURE_DISHES = [
  {
    id: 'mekoreni',
    nameEn: 'Mekoreni',
    nameAm: 'መኮረኒ',
    headline: 'Simple Pleasures.\nExtraordinary Taste.',
    subtitle: 'Ethiopian-Style Macaroni',
    description: 'Hand-crafted Ethiopian macaroni simmered in a rich tomato, garlic, and onion sauce — served on freshly baked injera for a uniquely satisfying fusion of cultures.',
    ingredients: ['Tomato Sauce', 'Fresh Injera', 'Garlic', 'Onion', 'Basil'],
    price: '$14',
    priceETB: 'ETB 790',
    dietary: ['Vegetarian', 'Fasting option available'],
    image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=900&q=85',
    lifestyleImage: 'https://images.unsplash.com/photo-1529543544282-ea669407fca3?auto=format&fit=crop&w=900&q=85',
    bgFrom: '#1A0A08',
    bgAccent: 'rgba(201,52,47,0.18)',
    accentColor: '#C9342F',
    labelColor: '#F4C45E',
    icon: Wheat,
    tag: 'Everyday Favourite',
    floatColors: ['#C9342F', '#F4C45E', '#287D46'],
  },
  {
    id: 'beyaynetu',
    nameEn: 'Beyaynetu',
    nameAm: 'በያይነቱ',
    headline: 'Made to Share.\nMade to Remember.',
    subtitle: 'Ethiopian Vegetarian Platter',
    description: 'A generous injera platter crowned with Shiro, Misir Wat, Kik Alicha, Gomen, Fosolia, and Azifa — a colourful, abundant celebration of Ethiopian fasting cuisine.',
    ingredients: ['Injera', 'Shiro', 'Misir Wat', 'Kik Alicha', 'Gomen', 'Fosolia'],
    price: '$22',
    priceETB: 'ETB 1,240',
    dietary: ['Vegan', 'Fasting', 'Gluten-free available'],
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85',
    lifestyleImage: 'https://images.unsplash.com/photo-1529543544282-ea669407fca3?auto=format&fit=crop&w=900&q=85',
    bgFrom: '#061A10',
    bgAccent: 'rgba(23,107,80,0.20)',
    accentColor: '#176B50',
    labelColor: '#20C997',
    icon: Leaf,
    tag: 'Vegan · Fasting',
    floatColors: ['#176B50', '#F6B85B', '#287D46'],
  },
  {
    id: 'shiro',
    nameEn: 'Shiro',
    nameAm: 'ሽሮ',
    headline: 'The Warmth of Home,\nElevated.',
    subtitle: 'Creamy Chickpea Stew',
    description: 'Velvety ground chickpea stew cooked with kibbeh, berbere, garlic, and aromatics. Served in a traditional clay pot with fresh injera — Ethiopia\'s ultimate comfort dish.',
    ingredients: ['Chickpea Powder', 'Niter Kibbeh', 'Berbere', 'Garlic', 'Green Pepper'],
    price: '$16',
    priceETB: 'ETB 900',
    dietary: ['Vegetarian', 'Fasting option available'],
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=900&q=85',
    lifestyleImage: 'https://images.unsplash.com/photo-1529543544282-ea669407fca3?auto=format&fit=crop&w=900&q=85',
    bgFrom: '#1A0C06',
    bgAccent: 'rgba(184,92,56,0.22)',
    accentColor: '#B85C38',
    labelColor: '#F6B85B',
    icon: Flame,
    tag: 'Ethiopian Classic',
    floatColors: ['#B85C38', '#F6B85B', '#8B451F'],
  },
  {
    id: 'pasta-be-injera',
    nameEn: 'Pasta Be Injera',
    nameAm: 'ፓስታ በእንጀራ',
    headline: 'Two Traditions.\nOne Extraordinary Flavor.',
    subtitle: 'Ethiopian Fusion Pasta',
    description: 'Authentic Italian-inspired spaghetti with a rich Ethiopian tomato sauce, served alongside fresh hand-made injera. Where two great food cultures meet on one plate.',
    ingredients: ['Spaghetti', 'Tomato Sauce', 'Fresh Injera', 'Garlic', 'Herbs'],
    price: '$15',
    priceETB: 'ETB 845',
    dietary: ['Vegetarian', 'Fasting option available'],
    image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=900&q=85',
    lifestyleImage: 'https://images.unsplash.com/photo-1529543544282-ea669407fca3?auto=format&fit=crop&w=900&q=85',
    bgFrom: '#1A0808',
    bgAccent: 'rgba(201,52,47,0.15)',
    accentColor: '#C9342F',
    labelColor: '#D4AF76',
    icon: Wheat,
    tag: 'Fusion Favourite',
    floatColors: ['#C9342F', '#D4AF76', '#062D26'],
  },
  {
    id: 'tibs',
    nameEn: 'Tibs',
    nameAm: 'ጥብስ',
    headline: 'The Art of\nEthiopian Siga.',
    subtitle: 'Sautéed Ethiopian Beef',
    description: 'Tender prime beef or lamb sautéed with rosemary, jalapeño, and onion in a hot clay pan. Served with injera and fresh salad — the definitive Ethiopian meat experience.',
    ingredients: ['Prime Beef', 'Rosemary', 'Jalapeño', 'Onion', 'Niter Kibbeh', 'Injera'],
    price: '$32',
    priceETB: 'ETB 1,800',
    dietary: ['Contains Meat'],
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=85',
    lifestyleImage: 'https://images.unsplash.com/photo-1529543544282-ea669407fca3?auto=format&fit=crop&w=900&q=85',
    bgFrom: '#0D0906',
    bgAccent: 'rgba(139,69,31,0.22)',
    accentColor: '#8B451F',
    labelColor: '#F6B85B',
    icon: Flame,
    tag: 'Siga & Grill',
    floatColors: ['#8B451F', '#E87532', '#F6B85B'],
  },
  {
    id: 'bunna',
    nameEn: 'Ethiopian Coffee Ceremony',
    nameAm: 'ቡና ሥርዓት',
    headline: 'From the Birthplace\nof Coffee.',
    subtitle: 'Traditional Jebena Bunna',
    description: 'A three-round traditional Ethiopian coffee ceremony using freshly roasted and hand-ground Yirgacheffe beans, served with frankincense and artisan sweets.',
    ingredients: ['Yirgacheffe Beans', 'Frankincense', 'Traditional Jebena', 'Artisan Sweets'],
    price: '$18',
    priceETB: 'ETB 1,015',
    dietary: ['Vegan', 'Caffeine'],
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85',
    lifestyleImage: 'https://images.unsplash.com/photo-1529543544282-ea669407fca3?auto=format&fit=crop&w=900&q=85',
    bgFrom: '#110A05',
    bgAccent: 'rgba(111,78,55,0.25)',
    accentColor: '#6F4E37',
    labelColor: '#C68B59',
    icon: Coffee,
    tag: 'Cultural Experience',
    floatColors: ['#6F4E37', '#C68B59', '#D4AF76'],
  },
];

// ── Floating ingredient pill ─────────────────────────────────
interface FloatingPillProps {
  text: string;
  delay: number;
  x: number;
  y: number;
  color: string;
}
const FloatingPill: React.FC<FloatingPillProps> = ({ text, delay, x, y, color }) => {
  const rm = useReducedMotion();
  return (
    <motion.div
      className="absolute glass-dark px-3 py-1.5 rounded-full text-[10px] font-bold tracking-wider whitespace-nowrap border border-white/10 pointer-events-none select-none hidden md:flex items-center gap-1.5"
      style={{ left: `${x}%`, top: `${y}%`, color }}
      initial={{ opacity: 0, scale: 0.7 }}
      animate={rm ? { opacity: 0.85 } : {
        opacity: [0, 0.85, 0.85, 0],
        y: [0, -6, -6, 0],
        scale: [0.9, 1, 1, 0.9],
      }}
      transition={{ delay, duration: 5, repeat: Infinity, repeatDelay: 3 }}
    >
      <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: color }} />
      {text}
    </motion.div>
  );
};

// ── Steam effect for Shiro ───────────────────────────────────
const SteamParticle: React.FC<{ delay: number; x: number }> = ({ delay, x }) => {
  const rm = useReducedMotion();
  if (rm) return null;
  return (
    <motion.div
      className="absolute w-1 rounded-full pointer-events-none"
      style={{ left: `${x}%`, bottom: '45%', background: 'rgba(255,255,255,0.15)', height: '30px' }}
      animate={{ y: [-10, -50], opacity: [0.4, 0], scaleX: [1, 2] }}
      transition={{ delay, duration: 2.5, repeat: Infinity, ease: 'easeOut' }}
    />
  );
};

// ── Main component ───────────────────────────────────────────
interface SignatureEthiopianShowcaseProps {
  onReserve?: () => void;
}

export const SignatureEthiopianShowcase: React.FC<SignatureEthiopianShowcaseProps> = ({ onReserve }) => {
  const [active, setActive] = useState(0);
  const [showLifestyle, setShowLifestyle] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const rm = useReducedMotion();

  const dish = SIGNATURE_DISHES[active];
  const DishIcon = dish.icon;

  const goNext = useCallback(() => {
    setShowLifestyle(false);
    setActive((p) => (p + 1) % SIGNATURE_DISHES.length);
  }, []);

  const goPrev = useCallback(() => {
    setShowLifestyle(false);
    setActive((p) => (p - 1 + SIGNATURE_DISHES.length) % SIGNATURE_DISHES.length);
  }, []);

  const selectDish = useCallback((i: number) => {
    setShowLifestyle(false);
    setActive(i);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-20 sm:py-28 overflow-hidden"
      aria-label="Signature Ethiopian Food Showcase"
    >
      {/* Dynamic background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={dish.id + '-bg'}
          className="absolute inset-0 z-0"
          style={{ background: `radial-gradient(ellipse 80% 70% at 60% 50%, ${dish.bgAccent}, ${dish.bgFrom} 70%)` }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: rm ? 0.1 : 0.9 }}
        />
      </AnimatePresence>

      {/* Ambient glow */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 w-[500px] h-[500px] rounded-full blur-[100px]"
          style={{ background: `${dish.accentColor}08` }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section headline */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-12 h-px bg-[#D4AF76]/40" />
            <span className="section-label text-[#D4AF76]/70">Ethiopian Culinary Heritage</span>
            <span className="w-12 h-px bg-[#D4AF76]/40" />
          </div>
          <h2 className="font-display font-bold text-white leading-tight mb-2"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}>
            Taste the Culture.{' '}
            <em className="text-gold-gradient not-italic">Feel the Experience.</em>
          </h2>
          <p className="text-[#E8DDCB]/60 text-base mt-2 max-w-lg mx-auto font-light">
            Authentic Ethiopian cuisine and unforgettable hospitality.
          </p>
        </motion.div>

        {/* Main split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* LEFT — text content */}
          <div className="order-2 lg:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={dish.id + '-text'}
                initial={{ opacity: 0, x: rm ? 0 : -24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: rm ? 0 : 24 }}
                transition={{ duration: 0.55 }}
              >
                {/* Tag */}
                <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase border mb-5`}
                  style={{ background: `${dish.accentColor}18`, color: dish.accentColor, borderColor: `${dish.accentColor}40` }}>
                  <DishIcon className="w-3 h-3" />
                  {dish.tag}
                </span>

                {/* Names */}
                <h3 className="font-display font-bold text-white leading-tight mb-1"
                  style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}>
                  {dish.nameEn}
                </h3>
                <p className="text-[#D4AF76] font-ethiopic text-xl mb-2">{dish.nameAm}</p>
                <p className="text-[#E8DDCB]/55 text-sm font-semibold tracking-wide uppercase mb-5">{dish.subtitle}</p>

                {/* Headline */}
                <div className="mb-4">
                  {dish.headline.split('\n').map((line, i) => (
                    <p key={i} className="font-display italic leading-tight text-[#D4AF76]"
                      style={{ fontSize: 'clamp(1.1rem, 2vw, 1.4rem)' }}>{line}</p>
                  ))}
                </div>

                <p className="text-[#E8DDCB]/70 text-sm font-light leading-relaxed mb-6 max-w-md">
                  {dish.description}
                </p>

                {/* Ingredients */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {dish.ingredients.map((ing) => (
                    <span key={ing} className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] text-white/60 font-medium">
                      {ing}
                    </span>
                  ))}
                </div>

                {/* Dietary */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {dish.dietary.map((d) => (
                    <span key={d} className="px-2.5 py-1 rounded-full bg-[#176B50]/15 border border-[#20C997]/20 text-[10px] text-[#20C997] font-semibold">
                      ✓ {d}
                    </span>
                  ))}
                </div>

                {/* Price */}
                <div className="flex items-center gap-4 mb-7 pb-6 border-b border-white/8">
                  <div>
                    <p className="text-[9px] text-white/35 uppercase tracking-wider">From</p>
                    <p className="font-display font-bold text-[#D4AF76]" style={{ fontSize: '1.6rem' }}>{dish.price}</p>
                  </div>
                  <div className="text-left">
                    <p className="text-[9px] text-white/35 uppercase tracking-wider">In ETB</p>
                    <p className="text-xs text-white/45 font-medium">{dish.priceETB}</p>
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap gap-3">
                  <Link to="/dining" className="btn-culinary px-6 py-3 rounded-full text-xs font-bold tracking-wider flex items-center gap-2 group">
                    <span>Explore Our Menu</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <button onClick={onReserve} className="btn-luxury px-6 py-3 rounded-full text-xs font-bold tracking-wider">
                    Reserve a Table
                  </button>
                  <Link to="/experiences" className="btn-secondary px-5 py-3 rounded-full text-xs font-semibold tracking-wider">
                    Discover Experiences
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation controls */}
            <div className="flex items-center gap-3 mt-8">
              <button onClick={goPrev} aria-label="Previous dish"
                className="w-10 h-10 rounded-full border border-white/15 text-white/60 hover:text-[#D4AF76] hover:border-[#D4AF76]/50 flex items-center justify-center transition-all cursor-pointer">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex gap-1.5">
                {SIGNATURE_DISHES.map((_, i) => (
                  <button key={i} onClick={() => selectDish(i)} aria-label={`Go to ${SIGNATURE_DISHES[i].nameEn}`}
                    className={`rounded-full transition-all duration-300 cursor-pointer ${
                      i === active ? 'w-6 h-1.5 bg-[#D4AF76]' : 'w-1.5 h-1.5 bg-white/20 hover:bg-white/40'
                    }`}
                  />
                ))}
              </div>
              <button onClick={goNext} aria-label="Next dish"
                className="w-10 h-10 rounded-full border border-white/15 text-white/60 hover:text-[#D4AF76] hover:border-[#D4AF76]/50 flex items-center justify-center transition-all cursor-pointer">
                <ChevronRight className="w-5 h-5" />
              </button>
              <span className="text-xs text-white/30 ml-2">{active + 1} / {SIGNATURE_DISHES.length}</span>
            </div>
          </div>

          {/* RIGHT — cinematic image */}
          <div className="order-1 lg:order-2 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">

              {/* Main food image */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={dish.id + (showLifestyle ? '-life' : '-food')}
                  className="relative rounded-3xl overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.7)] border border-white/8 group cursor-pointer"
                  initial={{ opacity: 0, scale: rm ? 1 : 0.95, rotate: rm ? 0 : -2 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: rm ? 1 : 0.95, rotate: rm ? 0 : 2 }}
                  transition={{ duration: rm ? 0.1 : 0.65, ease: [0.34, 1.56, 0.64, 1] }}
                  onClick={() => setShowLifestyle((p) => !p)}
                  title={showLifestyle ? 'Show food' : 'Show lifestyle'}
                >
                  <motion.img
                    src={showLifestyle ? dish.lifestyleImage : dish.image}
                    alt={showLifestyle ? `People enjoying ${dish.nameEn}` : dish.nameEn}
                    className="w-full h-[380px] sm:h-[460px] object-cover object-center"
                    loading="lazy"
                    animate={rm ? {} : { scale: [1, 1.03, 1] }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                  {/* Toggle hint */}
                  <div className="absolute bottom-4 right-4 glass-dark px-3 py-1.5 rounded-full text-[10px] font-bold text-[#D4AF76] border border-[#D4AF76]/20">
                    {showLifestyle ? '← Food' : 'Lifestyle →'}
                  </div>

                  {/* Food name overlay */}
                  <div className="absolute bottom-4 left-4">
                    <p className="text-xs font-bold text-white/60 uppercase tracking-wider">{dish.nameEn}</p>
                    <p className="text-[#D4AF76] font-ethiopic text-sm">{dish.nameAm}</p>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Floating ingredient pills */}
              {dish.ingredients.slice(0, 3).map((ing, i) => (
                <FloatingPill
                  key={ing + dish.id}
                  text={ing}
                  delay={i * 0.6 + 0.5}
                  x={i === 0 ? 5 : i === 1 ? 65 : 10}
                  y={i === 0 ? 10 : i === 1 ? 8 : 65}
                  color={dish.floatColors[i] || '#D4AF76'}
                />
              ))}

              {/* Shiro steam effect */}
              {dish.id === 'shiro' && (
                <div className="absolute inset-0 pointer-events-none">
                  {[35, 45, 55].map((x, i) => (
                    <SteamParticle key={i} delay={i * 0.4} x={x} />
                  ))}
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Bottom dish quick-selector */}
        <motion.div
          className="mt-14 grid grid-cols-3 sm:grid-cols-6 gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          {SIGNATURE_DISHES.map((d, i) => {
            const Icon = d.icon;
            return (
              <button
                key={d.id}
                onClick={() => selectDish(i)}
                className={`p-3 rounded-xl border text-left transition-all duration-300 cursor-pointer group ${
                  i === active
                    ? 'border-[#D4AF76]/50 bg-white/8'
                    : 'border-white/5 hover:border-white/15 hover:bg-white/4'
                }`}
              >
                <Icon className={`w-4 h-4 mb-1.5 ${i === active ? 'text-[#D4AF76]' : 'text-white/40'}`} />
                <p className={`text-xs font-semibold leading-tight ${i === active ? 'text-white' : 'text-white/50'}`}>{d.nameEn}</p>
                <p className={`text-[10px] font-ethiopic mt-0.5 ${i === active ? 'text-[#D4AF76]/70' : 'text-white/25'}`}>{d.nameAm}</p>
              </button>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
};
