import React, { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight, Flame, Wheat, Coffee, Star, Users, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from '../hooks/useReducedMotion';

// ── Dish catalog ─────────────────────────────────────────────────────────────
const DISHES = [
  {
    id: 'mekoreni',
    nameEn: 'Mekoreni',
    nameAm: 'መኮረኒ',
    headline: 'Simple Pleasures.\nExtraordinary Taste.',
    subtitle: 'Ethiopian-Style Macaroni',
    description: 'Hand-crafted Ethiopian macaroni simmered in a rich tomato, garlic, and onion sauce — served on freshly baked injera for a uniquely satisfying fusion of cultures.',
    ingredients: ['🍅 Tomato Sauce', '🫓 Fresh Injera', '🧄 Garlic', '🧅 Onion', '🌿 Basil'],
    price: '$14', priceETB: 'ETB 790',
    dietary: ['Vegetarian', 'Fasting option'],
    image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=1000&q=85',
    personImage: 'https://images.unsplash.com/photo-1529543544282-ea669407fca3?auto=format&fit=crop&w=600&q=80',
    bg: 'linear-gradient(135deg, #1A0A08 0%, #3D1008 60%, #1A0A08 100%)',
    glow: 'rgba(201,52,47,0.25)',
    accent: '#C9342F',
    gold: '#F4C45E',
    icon: Wheat,
    tag: '⭐ Everyday Favourite',
    tagStyle: 'bg-[#C9342F]/20 text-[#F4C45E] border-[#C9342F]/30',
  },
  {
    id: 'beyaynetu',
    nameEn: 'Beyaynetu',
    nameAm: 'በያይነቱ',
    headline: 'Made to Share.\nMade to Remember.',
    subtitle: 'Ethiopian Vegetarian Platter',
    description: 'A generous injera platter crowned with Shiro, Misir Wat, Kik Alicha, Gomen, Fosolia, and Azifa — a colourful celebration of Ethiopian fasting cuisine.',
    ingredients: ['🫓 Injera', '🫘 Shiro', '🟤 Misir Wat', '🥬 Gomen', '🫘 Fosolia', '🌿 Azifa'],
    price: '$22', priceETB: 'ETB 1,240',
    dietary: ['Vegan', 'Fasting', 'Sharing for 2–3'],
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=85',
    personImage: 'https://images.unsplash.com/photo-1529543544282-ea669407fca3?auto=format&fit=crop&w=600&q=80',
    bg: 'linear-gradient(135deg, #071A10 0%, #0D3B22 60%, #071A10 100%)',
    glow: 'rgba(23,107,80,0.3)',
    accent: '#176B50',
    gold: '#20C997',
    icon: Leaf,
    tag: '🌿 Vegan & Fasting',
    tagStyle: 'bg-[#176B50]/20 text-[#20C997] border-[#176B50]/30',
  },
  {
    id: 'shiro',
    nameEn: 'Shiro',
    nameAm: 'ሽሮ',
    headline: 'The Warmth of Home,\nElevated.',
    subtitle: 'Creamy Chickpea Stew',
    description: 'Velvety ground chickpea stew cooked with kibbeh, berbere, garlic, and aromatics. Served in a traditional clay pot with fresh injera — Ethiopia\'s ultimate comfort dish.',
    ingredients: ['🫘 Chickpea Powder', '🧈 Kibbeh', '🌶 Berbere', '🧄 Garlic', '🫙 Clay Pot'],
    price: '$16', priceETB: 'ETB 900',
    dietary: ['Vegetarian', 'Fasting option'],
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=1000&q=85',
    personImage: 'https://images.unsplash.com/photo-1529543544282-ea669407fca3?auto=format&fit=crop&w=600&q=80',
    bg: 'linear-gradient(135deg, #1A0C06 0%, #3D1E0A 60%, #1A0C06 100%)',
    glow: 'rgba(184,92,56,0.28)',
    accent: '#B85C38',
    gold: '#F6B85B',
    icon: Flame,
    tag: '🏺 Ethiopian Classic',
    tagStyle: 'bg-[#B85C38]/20 text-[#F6B85B] border-[#B85C38]/30',
  },
  {
    id: 'pasta-injera',
    nameEn: 'Pasta Be Injera',
    nameAm: 'ፓስታ በእንጀራ',
    headline: 'Two Traditions.\nOne Extraordinary Flavor.',
    subtitle: 'Ethiopian Fusion Pasta',
    description: 'Authentic Italian-inspired spaghetti with a rich Ethiopian tomato sauce, served alongside fresh hand-made injera. Where two great food cultures meet on one plate.',
    ingredients: ['🍝 Spaghetti', '🍅 Tomato Sauce', '🫓 Fresh Injera', '🧄 Garlic', '🌿 Herbs'],
    price: '$15', priceETB: 'ETB 845',
    dietary: ['Vegetarian', 'Fasting option'],
    image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=1000&q=85',
    personImage: 'https://images.unsplash.com/photo-1529543544282-ea669407fca3?auto=format&fit=crop&w=600&q=80',
    bg: 'linear-gradient(135deg, #1A0808 0%, #3D1A0A 60%, #1A0808 100%)',
    glow: 'rgba(201,52,47,0.2)',
    accent: '#C9342F',
    gold: '#D4AF76',
    icon: Wheat,
    tag: '🍝 Fusion Favourite',
    tagStyle: 'bg-[#C9342F]/15 text-[#D4AF76] border-[#C9342F]/25',
  },
  {
    id: 'tibs',
    nameEn: 'Tibs & Siga',
    nameAm: 'ጥብስ · ሥጋ',
    headline: 'The Art of\nEthiopian Siga.',
    subtitle: 'Prime Sautéed Beef',
    description: 'Tender prime beef sautéed with rosemary, jalapeño, and onion in a hot clay pan. The definitive Ethiopian meat experience — served with fresh injera and salad.',
    ingredients: ['🥩 Prime Beef', '🌿 Rosemary', '🌶 Jalapeño', '🧅 Onion', '🧈 Niter Kibbeh'],
    price: '$32', priceETB: 'ETB 1,800',
    dietary: ['Contains Meat', 'High Protein'],
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1000&q=85',
    personImage: 'https://images.unsplash.com/photo-1529543544282-ea669407fca3?auto=format&fit=crop&w=600&q=80',
    bg: 'linear-gradient(135deg, #0D0906 0%, #2A1A0A 60%, #0D0906 100%)',
    glow: 'rgba(139,69,31,0.28)',
    accent: '#8B451F',
    gold: '#F6B85B',
    icon: Flame,
    tag: '🔥 Siga & Grill',
    tagStyle: 'bg-[#8B451F]/20 text-[#F6B85B] border-[#8B451F]/30',
  },
  {
    id: 'bunna',
    nameEn: 'Ethiopian Coffee',
    nameAm: 'ቡና ሥርዓት',
    headline: 'From the Birthplace\nof Coffee.',
    subtitle: 'Traditional Jebena Ceremony',
    description: 'A three-round traditional Ethiopian coffee ceremony using freshly roasted Yirgacheffe beans, served with frankincense smoke and artisan sweets.',
    ingredients: ['☕ Yirgacheffe Beans', '🫙 Frankincense', '🏺 Jebena Pot', '🍬 Artisan Sweets'],
    price: '$18', priceETB: 'ETB 1,015',
    dietary: ['Vegan', 'Non-alcoholic'],
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=85',
    personImage: 'https://images.unsplash.com/photo-1529543544282-ea669407fca3?auto=format&fit=crop&w=600&q=80',
    bg: 'linear-gradient(135deg, #110A05 0%, #2D1A0A 60%, #110A05 100%)',
    glow: 'rgba(111,78,55,0.3)',
    accent: '#6F4E37',
    gold: '#C68B59',
    icon: Coffee,
    tag: '☕ Cultural Experience',
    tagStyle: 'bg-[#6F4E37]/20 text-[#C68B59] border-[#6F4E37]/30',
  },
];

// ── Floating ingredient pill ─────────────────────────────────────────────────
const FloatingPill: React.FC<{ text: string; delay: number; x: string; y: string; color: string; rm: boolean }> = ({ text, delay, x, y, color, rm }) => (
  <motion.div
    className="absolute glass-dark px-3 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap border pointer-events-none select-none hidden lg:flex items-center gap-1"
    style={{ left: x, top: y, color, borderColor: `${color}30`, zIndex: 20 }}
    initial={{ opacity: 0, scale: 0.5, y: 20 }}
    animate={rm ? { opacity: 0.75 } : {
      opacity: [0, 0.9, 0.9, 0],
      scale: [0.7, 1, 1, 0.8],
      y: [10, 0, -8, -20],
    }}
    transition={{ delay, duration: 5, repeat: Infinity, repeatDelay: 2 }}
  >
    {text}
  </motion.div>
);

// ── Shimmer / steam for Shiro ────────────────────────────────────────────────
const SteamLine: React.FC<{ delay: number; x: string; rm: boolean }> = ({ delay, x, rm }) => {
  if (rm) return null;
  return (
    <motion.div
      className="absolute pointer-events-none rounded-full"
      style={{ left: x, bottom: '48%', width: 4, background: 'rgba(255,255,255,0.12)', zIndex: 15 }}
      animate={{ height: [10, 50], y: [0, -60], opacity: [0.6, 0], scaleX: [1, 2.5] }}
      transition={{ delay, duration: 2.8, repeat: Infinity, ease: 'easeOut' }}
    />
  );
};

// ── Dish tab button ──────────────────────────────────────────────────────────
const DishTab: React.FC<{ dish: typeof DISHES[0]; isActive: boolean; onClick: () => void }> = ({ dish, isActive, onClick }) => {
  const Icon = dish.icon;
  return (
    <motion.button
      onClick={onClick}
      className={`group flex items-center gap-3 px-4 py-3 rounded-xl border text-left transition-all duration-300 cursor-pointer w-full ${
        isActive ? 'border-white/25 bg-white/8' : 'border-white/5 hover:border-white/12 hover:bg-white/4'
      }`}
      whileHover={{ x: 2 }}
      transition={{ duration: 0.2 }}
      aria-pressed={isActive}
    >
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300 ${
        isActive ? '' : 'bg-white/6'
      }`} style={isActive ? { background: `linear-gradient(135deg, ${dish.accent}, ${dish.gold})` } : {}}>
        <Icon className={`w-4 h-4 ${isActive ? 'text-[#101614]' : 'text-white/40'}`} />
      </div>
      <div className="min-w-0 flex-1">
        <p className={`text-sm font-semibold truncate transition-colors ${isActive ? 'text-white' : 'text-white/50 group-hover:text-white/70'}`}>
          {dish.nameEn}
        </p>
        <p className={`text-[11px] font-ethiopic mt-0.5 ${isActive ? '' : 'text-white/25'}`}
          style={{ color: isActive ? dish.gold : undefined }}>
          {dish.nameAm}
        </p>
      </div>
      <span className={`text-xs font-bold transition-colors shrink-0 ${isActive ? '' : 'text-white/25'}`}
        style={{ color: isActive ? dish.gold : undefined }}>
        {dish.price}
      </span>
      {isActive && <motion.div className="w-1 h-1 rounded-full shrink-0" style={{ background: dish.gold }} layoutId="activeTab" />}
    </motion.button>
  );
};

// ── Main component ────────────────────────────────────────────────────────────
interface Props { onReserve?: () => void }

export const SignatureEthiopianShowcase: React.FC<Props> = ({ onReserve }) => {
  const [active, setActive] = useState(0);
  const [showPerson, setShowPerson] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const rm = useReducedMotion();

  const dish = DISHES[active];

  // Auto-advance
  useEffect(() => {
    if (!autoPlay || rm) return;
    const t = setTimeout(() => setActive((p) => (p + 1) % DISHES.length), 7000);
    return () => clearTimeout(t);
  }, [active, autoPlay, rm]);

  const select = useCallback((i: number) => {
    setShowPerson(false);
    setActive(i);
    setAutoPlay(false);
  }, []);

  const goNext = () => select((active + 1) % DISHES.length);
  const goPrev = () => select((active - 1 + DISHES.length) % DISHES.length);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ background: dish.bg }}
      aria-label="Signature Ethiopian Food Showcase"
    >
      {/* Dynamic radial glow behind the food image */}
      <AnimatePresence mode="wait">
        <motion.div
          key={dish.id + '-glow'}
          className="absolute inset-0 z-0 pointer-events-none"
          style={{ background: `radial-gradient(ellipse 60% 70% at 65% 50%, ${dish.glow} 0%, transparent 70%)` }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: rm ? 0.1 : 1 }}
        />
      </AnimatePresence>

      {/* Subtle noise grain texture */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E\")" }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">

        {/* ── TOP HEADER ── */}
        <motion.div className="text-center mb-14"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}>
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-12 h-px" style={{ background: `${dish.gold}50` }} />
            <span className="text-[9px] font-bold tracking-[0.3em] uppercase" style={{ color: `${dish.gold}80` }}>
              Authentic Ethiopian Cuisine
            </span>
            <span className="w-12 h-px" style={{ background: `${dish.gold}50` }} />
          </div>
          <h2 className="font-display font-bold text-white leading-[1.05]"
            style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.8rem)' }}>
            Taste the Culture.{' '}
            <AnimatePresence mode="wait">
              <motion.em
                key={dish.id + '-headline-gold'}
                className="not-italic"
                style={{ color: dish.gold }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5 }}>
                Feel the Experience.
              </motion.em>
            </AnimatePresence>
          </h2>
          <motion.p className="mt-3 text-base font-light max-w-md mx-auto"
            style={{ color: 'rgba(232,221,203,0.6)' }}
            initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 0.3, duration: 0.7 }}>
            Authentic Ethiopian cuisine and unforgettable hospitality.
          </motion.p>
        </motion.div>

        {/* ── MAIN SPLIT LAYOUT ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

          {/* LEFT — tab list */}
          <motion.div className="lg:col-span-3 order-3 lg:order-1"
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}>
            <p className="text-[9px] font-bold tracking-widest uppercase mb-3" style={{ color: 'rgba(212,175,118,0.5)' }}>
              Choose a Dish
            </p>
            <div className="flex flex-col gap-1.5">
              {DISHES.map((d, i) => <DishTab key={d.id} dish={d} isActive={i === active} onClick={() => select(i)} />)}
            </div>
          </motion.div>

          {/* CENTER — hero image */}
          <div className="lg:col-span-5 order-1 lg:order-2 relative">
            <div className="relative mx-auto max-w-sm lg:max-w-none">

              {/* Main food plate */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={dish.id + (showPerson ? '-p' : '-f')}
                  className="relative rounded-[2rem] overflow-hidden cursor-pointer select-none"
                  style={{ boxShadow: `0 30px 80px rgba(0,0,0,0.7), 0 0 60px ${dish.glow}` }}
                  initial={{ opacity: 0, scale: rm ? 1 : 0.9, rotate: rm ? 0 : showPerson ? 3 : -3 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: rm ? 1 : 0.92, rotate: rm ? 0 : showPerson ? -3 : 3 }}
                  transition={{ duration: rm ? 0.1 : 0.65, ease: [0.34, 1.56, 0.64, 1] }}
                  onClick={() => setShowPerson((p) => !p)}
                  title={showPerson ? 'Show dish' : 'Show dining experience'}
                >
                  <motion.img
                    src={showPerson ? dish.personImage : dish.image}
                    alt={showPerson ? `Enjoying ${dish.nameEn}` : dish.nameEn}
                    className="w-full object-cover"
                    style={{ height: 'clamp(320px, 45vw, 480px)' }}
                    loading="lazy"
                    animate={rm ? {} : { scale: [1, 1.04, 1] }}
                    transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                  />

                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

                  {/* Bottom info bar */}
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <AnimatePresence mode="wait">
                      <motion.div key={dish.id + '-label'}
                        initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.4 }}>
                        <p className="text-white font-display font-bold text-xl leading-tight">{dish.nameEn}</p>
                        <p className="font-ethiopic text-sm" style={{ color: dish.gold }}>{dish.nameAm}</p>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Top tags */}
                  <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
                    <span className={`text-[9px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full border backdrop-blur-md ${dish.tagStyle}`}>
                      {dish.tag}
                    </span>
                    <button
                      className="glass-dark px-3 py-1.5 rounded-full text-[9px] font-bold tracking-wider border border-white/15 text-white/70 hover:text-white transition-colors"
                      onClick={(e) => { e.stopPropagation(); setShowPerson((p) => !p); }}
                    >
                      {showPerson ? '← Food' : 'Lifestyle →'}
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Floating ingredient pills */}
              {dish.ingredients.slice(0, 3).map((ing, i) => (
                <FloatingPill key={ing + dish.id} text={ing} delay={i * 0.7 + 0.5} rm={rm}
                  x={i === 0 ? '-8%' : i === 1 ? '75%' : '-5%'}
                  y={i === 0 ? '12%' : i === 1 ? '10%' : '62%'}
                  color={i === 0 ? dish.accent : i === 1 ? dish.gold : 'rgba(232,221,203,0.8)'}
                />
              ))}

              {/* Shiro steam */}
              {dish.id === 'shiro' && ['38%', '48%', '58%'].map((x, i) => (
                <SteamLine key={i} delay={i * 0.4} x={x} rm={rm} />
              ))}

              {/* Price chip floating top-right of image */}
              <AnimatePresence mode="wait">
                <motion.div key={dish.id + '-price-chip'}
                  className="absolute -right-3 top-10 glass-dark rounded-2xl px-4 py-2.5 border hidden lg:block"
                  style={{ borderColor: `${dish.gold}30`, zIndex: 25 }}
                  initial={{ opacity: 0, x: 20, scale: 0.8 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 20, scale: 0.8 }}
                  transition={{ duration: 0.5, delay: 0.2 }}>
                  <p className="text-[8px] text-white/35 uppercase tracking-wider">From</p>
                  <p className="font-display font-bold leading-none" style={{ color: dish.gold, fontSize: '1.5rem' }}>{dish.price}</p>
                  <p className="text-[9px] text-white/35">{dish.priceETB}</p>
                </motion.div>
              </AnimatePresence>

              {/* Nav prev/next */}
              <div className="absolute -left-4 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-2 z-30">
                <button onClick={goPrev} aria-label="Previous dish"
                  className="w-9 h-9 rounded-full glass-dark border border-white/15 text-white/60 hover:text-white hover:border-white/30 flex items-center justify-center transition-all cursor-pointer">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button onClick={goNext} aria-label="Next dish"
                  className="w-9 h-9 rounded-full glass-dark border border-white/15 text-white/60 hover:text-white hover:border-white/30 flex items-center justify-center transition-all cursor-pointer">
                  <ChevronRight className="w-4 h-4" />
                </button>
          </div>
            </div>
          </div>

          {/* RIGHT — dish info panel */}
          <div className="lg:col-span-4 order-2 lg:order-3">
            <AnimatePresence mode="wait">
              <motion.div key={dish.id + '-info'}
                initial={{ opacity: 0, x: rm ? 0 : 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: rm ? 0 : -24 }}
                transition={{ duration: 0.5 }}
              >

                {/* Dish headline */}
                <div className="mb-5">
                  <p className="font-display font-bold leading-tight text-white"
                    style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)' }}>
                    {dish.headline.split('\n')[0]}
                  </p>
                  {dish.headline.split('\n')[1] && (
                    <p className="font-display font-bold leading-tight"
                      style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)', color: dish.gold }}>
                      {dish.headline.split('\n')[1]}
                    </p>
                  )}
                </div>

                <p className="text-[9px] font-bold tracking-widest uppercase mb-3" style={{ color: dish.accent }}>
                  {dish.subtitle}
                </p>

                <p className="text-sm font-light leading-relaxed mb-5" style={{ color: 'rgba(232,221,203,0.72)' }}>
                  {dish.description}
                </p>

                {/* Key ingredients */}
                <div className="mb-5">
                  <p className="text-[9px] font-bold tracking-widest uppercase mb-2.5" style={{ color: 'rgba(212,175,118,0.5)' }}>
                    Key Ingredients
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {dish.ingredients.map((ing) => (
                      <span key={ing} className="px-2.5 py-1.5 rounded-full text-[11px] font-medium border"
                        style={{ background: `${dish.accent}10`, color: 'rgba(232,221,203,0.65)', borderColor: 'rgba(255,255,255,0.08)' }}>
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Dietary badges */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {dish.dietary.map((d) => (
                    <span key={d} className="px-2.5 py-1 rounded-full text-[10px] font-bold border"
                      style={{ background: `${dish.accent}12`, color: dish.gold, borderColor: `${dish.accent}25` }}>
                      ✓ {d}
                    </span>
                  ))}
                </div>

                {/* Social proof micro */}
                <div className="flex items-center gap-3 mb-6 pb-5 border-b border-white/8">
                  <div className="flex -space-x-1.5">
                    {[1, 2, 3].map((n) => (
                      <div key={n} className="w-6 h-6 rounded-full border border-black/20"
                        style={{ background: `linear-gradient(135deg, ${dish.accent}, ${dish.gold})` }} />
                    ))}
                  </div>
                  <div className="flex items-center gap-1">
                    {[1,2,3,4,5].map((s) => <Star key={s} className="w-3 h-3 fill-[#D4AF76] text-[#D4AF76]" />)}
                  </div>
                  <span className="text-[11px]" style={{ color: 'rgba(232,221,203,0.5)' }}>
                    <Users className="w-3 h-3 inline mr-1" />Ordered today
                  </span>
                </div>

                {/* CTA buttons */}
                <div className="flex flex-col gap-3">
                  <Link to="/dining"
                    className="flex items-center justify-center gap-2 py-3.5 rounded-xl text-xs font-bold tracking-wider uppercase group transition-all"
                    style={{ background: `linear-gradient(135deg, ${dish.accent}, ${dish.gold})`, color: '#101614' }}>
                    <span>Explore Our Menu</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button onClick={onReserve}
                      className="py-3 rounded-xl text-[11px] font-bold tracking-wider border border-white/15 text-white/80 hover:text-white hover:border-white/30 transition-all cursor-pointer">
                      Reserve a Table
                    </button>
                    <Link to="/experiences"
                      className="py-3 rounded-xl text-[11px] font-bold tracking-wider text-center border border-white/15 text-white/80 hover:text-white hover:border-white/30 transition-all">
                      Discover Experiences
                    </Link>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* ── BOTTOM DOT INDICATORS ── */}
        <div className="flex items-center justify-center gap-2 mt-12">
          {DISHES.map((d, i) => (
            <button key={d.id} onClick={() => select(i)} aria-label={`Go to ${d.nameEn}`}
              className="rounded-full transition-all duration-400 cursor-pointer"
              style={{
                width: i === active ? 28 : 8,
                height: 8,
                background: i === active ? dish.gold : 'rgba(255,255,255,0.2)',
              }}
            />
          ))}
          <button
            onClick={() => setAutoPlay((p) => !p)}
            className="ml-3 text-[9px] font-bold tracking-widest uppercase border border-white/15 px-3 py-1 rounded-full cursor-pointer transition-colors hover:border-white/30"
            style={{ color: 'rgba(255,255,255,0.4)' }}
            aria-label={autoPlay ? 'Pause autoplay' : 'Resume autoplay'}>
            {autoPlay ? '⏸ Pause' : '▶ Play'}
          </button>
        </div>

      </div>
    </section>
  );
};
