import React, { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight, Flame, Wheat, Coffee, Star, Leaf, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from '../hooks/useReducedMotion';

// ── Dishes ────────────────────────────────────────────────────────────────────
const DISHES = [
  {
    id: 'mekoreni',
    nameEn: 'Mekoreni',
    nameAm: 'መኮረኒ',
    headline: 'Simple Pleasures,',
    headlineBold: 'Extraordinary Taste.',
    subtitle: 'Ethiopian-Style Macaroni',
    description: 'Hand-crafted Ethiopian macaroni simmered in a rich tomato and garlic sauce, served on freshly baked injera — a beloved fusion of cultures on one plate.',
    ingredients: ['Tomato Sauce', 'Fresh Injera', 'Garlic', 'Basil', 'Onion'],
    price: '$14', priceETB: 'ETB 790',
    dietary: ['Vegetarian', 'Fasting option'],
    image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=900&q=90',
    bgColor: '#FFF8F3',
    accentBg: '#FFF1E6',
    accent: '#C9342F',
    gold: '#E87532',
    icon: Wheat,
    tag: 'Everyday Favourite',
    sectionBg: '#FFFBF7',
  },
  {
    id: 'beyaynetu',
    nameEn: 'Beyaynetu',
    nameAm: 'በያይነቱ',
    headline: 'Made to Share,',
    headlineBold: 'Made to Remember.',
    subtitle: 'Ethiopian Vegetarian Platter',
    description: 'A generous injera platter with Shiro, Misir Wat, Kik Alicha, Gomen, Fosolia, and Azifa — Ethiopia\'s most celebrated sharing dish, abundant and alive with flavour.',
    ingredients: ['Fresh Injera', 'Shiro', 'Misir Wat', 'Gomen', 'Fosolia', 'Azifa'],
    price: '$22', priceETB: 'ETB 1,240',
    dietary: ['Vegan', 'Fasting', 'Sharing for 2–3'],
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=90',
    bgColor: '#F3FAF6',
    accentBg: '#E8F5EE',
    accent: '#176B50',
    gold: '#20C997',
    icon: Leaf,
    tag: 'Vegan · Fasting',
    sectionBg: '#F5FBF7',
  },
  {
    id: 'shiro',
    nameEn: 'Shiro',
    nameAm: 'ሽሮ',
    headline: 'The Warmth of Home,',
    headlineBold: 'Elevated.',
    subtitle: 'Creamy Chickpea Stew',
    description: 'Velvety ground chickpea stew cooked with kibbeh, berbere, and aromatics. Served in a traditional clay pot with fresh injera — Ethiopia\'s ultimate comfort dish.',
    ingredients: ['Chickpea Powder', 'Niter Kibbeh', 'Berbere', 'Garlic', 'Green Pepper'],
    price: '$16', priceETB: 'ETB 900',
    dietary: ['Vegetarian', 'Fasting option'],
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=900&q=90',
    bgColor: '#FDF7F3',
    accentBg: '#FAEEE5',
    accent: '#B85C38',
    gold: '#E87532',
    icon: Flame,
    tag: 'Ethiopian Classic',
    sectionBg: '#FEF8F4',
  },
  {
    id: 'pasta-injera',
    nameEn: 'Pasta Be Injera',
    nameAm: 'ፓስታ በእንጀራ',
    headline: 'Two Traditions,',
    headlineBold: 'One Extraordinary Flavour.',
    subtitle: 'Ethiopian Fusion Pasta',
    description: 'Italian spaghetti with a rich Ethiopian tomato sauce, served alongside fresh hand-made injera. Where two great food cultures meet on one extraordinary plate.',
    ingredients: ['Spaghetti', 'Tomato Sauce', 'Fresh Injera', 'Garlic', 'Herbs'],
    price: '$15', priceETB: 'ETB 845',
    dietary: ['Vegetarian', 'Fasting option'],
    image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=900&q=90',
    bgColor: '#FFF8F3',
    accentBg: '#FFF0E8',
    accent: '#C9342F',
    gold: '#D4AF76',
    icon: Wheat,
    tag: 'Fusion Favourite',
    sectionBg: '#FFFAF6',
  },
  {
    id: 'tibs',
    nameEn: 'Tibs & Siga',
    nameAm: 'ጥብስ · ሥጋ',
    headline: 'The Art of',
    headlineBold: 'Ethiopian Siga.',
    subtitle: 'Prime Sautéed Beef',
    description: 'Tender prime beef sautéed with rosemary, jalapeño, and onion in a hot clay pan. The definitive Ethiopian meat experience, served with fresh injera.',
    ingredients: ['Prime Beef', 'Rosemary', 'Jalapeño', 'Onion', 'Niter Kibbeh'],
    price: '$32', priceETB: 'ETB 1,800',
    dietary: ['High Protein', 'Gluten-Free'],
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=90',
    bgColor: '#FBF7F3',
    accentBg: '#F5EDE3',
    accent: '#8B451F',
    gold: '#D4AF76',
    icon: Flame,
    tag: 'Siga & Grill',
    sectionBg: '#FCF8F4',
  },
  {
    id: 'bunna',
    nameEn: 'Ethiopian Coffee',
    nameAm: 'ቡና ሥርዓት',
    headline: 'From the Birthplace',
    headlineBold: 'of Coffee.',
    subtitle: 'Traditional Jebena Ceremony',
    description: 'A three-round traditional Ethiopian coffee ceremony using freshly roasted Yirgacheffe beans, served with frankincense smoke and artisan sweets. A cultural ritual.',
    ingredients: ['Yirgacheffe Beans', 'Frankincense', 'Jebena Pot', 'Artisan Sweets'],
    price: '$18', priceETB: 'ETB 1,015',
    dietary: ['Vegan', 'Non-Alcoholic'],
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=90',
    bgColor: '#FBF6F0',
    accentBg: '#F3E8D8',
    accent: '#6F4E37',
    gold: '#C68B59',
    icon: Coffee,
    tag: 'Cultural Experience',
    sectionBg: '#FCF7F1',
  },
];

// ── Floating ingredient tag ───────────────────────────────────────────────────
const IngredientTag: React.FC<{ text: string; delay: number; x: string; y: string; accent: string; rm: boolean }> = ({ text, delay, x, y, accent, rm }) => (
  <motion.div
    className="absolute px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg pointer-events-none select-none hidden lg:flex items-center gap-1.5 backdrop-blur-sm"
    style={{ left: x, top: y, background: 'white', color: accent, border: `1.5px solid ${accent}25`, zIndex: 20, boxShadow: `0 4px 20px ${accent}15` }}
    initial={{ opacity: 0, scale: 0.5, y: 20 }}
    animate={rm ? { opacity: 0.9 } : {
      opacity: [0, 1, 1, 0],
      y: [15, 0, -8, -20],
      scale: [0.7, 1, 1, 0.85],
    }}
    transition={{ delay, duration: 5, repeat: Infinity, repeatDelay: 3, ease: 'easeInOut' }}
  >
    <span className="w-2 h-2 rounded-full" style={{ background: accent }} />
    {text}
  </motion.div>
);

// ── Shiro steam ───────────────────────────────────────────────────────────────
const Steam: React.FC<{ delay: number; x: string; rm: boolean }> = ({ delay, x, rm }) => {
  if (rm) return null;
  return (
    <motion.div className="absolute pointer-events-none rounded-full"
      style={{ left: x, bottom: '52%', width: 3, background: 'rgba(200,150,80,0.3)', zIndex: 15 }}
      animate={{ height: [8, 40], y: [0, -50], opacity: [0.6, 0], scaleX: [1, 2] }}
      transition={{ delay, duration: 2.5, repeat: Infinity, ease: 'easeOut' }}
    />
  );
};

// ── Main component ────────────────────────────────────────────────────────────
interface Props { onReserve?: () => void }

export const SignatureEthiopianShowcase: React.FC<Props> = ({ onReserve }) => {
  const [active, setActive] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const rm = useReducedMotion();
  const dish = DISHES[active];
  const DishIcon = dish.icon;

  useEffect(() => {
    if (!autoPlay || rm) return;
    const t = setTimeout(() => setActive((p) => (p + 1) % DISHES.length), 7000);
    return () => clearTimeout(t);
  }, [active, autoPlay, rm]);

  const select = useCallback((i: number) => { setActive(i); setAutoPlay(false); }, []);
  const goNext = () => select((active + 1) % DISHES.length);
  const goPrev = () => select((active - 1 + DISHES.length) % DISHES.length);

  return (
    <section ref={sectionRef} className="relative overflow-hidden" aria-label="Signature Ethiopian Food">

      {/* ── BRIGHT background transition ── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={dish.id + '-bg'}
          className="absolute inset-0 z-0"
          style={{ background: dish.sectionBg }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: rm ? 0.1 : 0.7 }}
        />
      </AnimatePresence>

      {/* Decorative shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none opacity-30 blur-3xl"
        style={{ background: `radial-gradient(circle, ${dish.accent}18, transparent 70%)`, transform: 'translate(30%, -30%)' }} />
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full pointer-events-none opacity-20 blur-3xl"
        style={{ background: `radial-gradient(circle, ${dish.gold}20, transparent 70%)`, transform: 'translate(-20%, 20%)' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">

        {/* ── SECTION HEADER ── */}
        <motion.div className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-5"
            style={{ background: `${dish.accent}10`, border: `1px solid ${dish.accent}20` }}>
            <DishIcon className="w-3.5 h-3.5" style={{ color: dish.accent }} />
            <span className="text-[10px] font-bold tracking-[0.25em] uppercase" style={{ color: dish.accent }}>
              Authentic Ethiopian Cuisine
            </span>
          </div>
          <h2 className="font-display font-bold text-[#101614] leading-tight"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}>
            Taste the Culture.{' '}
            <AnimatePresence mode="wait">
              <motion.span key={dish.id + '-title-accent'}
                className="not-italic"
                style={{ color: dish.accent }}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4 }}>
                Feel the Experience.
              </motion.span>
            </AnimatePresence>
          </h2>
          <p className="mt-3 text-base text-[#062D26]/55 font-light max-w-md mx-auto">
            Authentic Ethiopian cuisine and unforgettable hospitality.
          </p>
        </motion.div>

        {/* ── MAIN LAYOUT ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">

          {/* LEFT — text */}
          <motion.div className="lg:col-span-5 order-2 lg:order-1"
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}>
            <AnimatePresence mode="wait">
              <motion.div key={dish.id + '-text'}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.45 }}>

                {/* Tag pill */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full mb-5"
                  style={{ background: `${dish.accentBg}`, border: `1px solid ${dish.accent}25` }}>
                  <DishIcon className="w-3.5 h-3.5" style={{ color: dish.accent }} />
                  <span className="text-[10px] font-bold tracking-widest uppercase" style={{ color: dish.accent }}>
                    {dish.tag}
                  </span>
                </div>

                {/* Dish name */}
                <h3 className="font-display font-bold text-[#101614] leading-tight mb-1"
                  style={{ fontSize: 'clamp(2.2rem, 3.5vw, 3.2rem)' }}>
                  {dish.nameEn}
                </h3>
                <p className="font-ethiopic text-xl mb-1" style={{ color: dish.accent }}>{dish.nameAm}</p>
                <p className="text-xs font-semibold tracking-widest uppercase text-[#062D26]/40 mb-5">{dish.subtitle}</p>

                {/* Headline lines */}
                <div className="mb-5">
                  <p className="font-display text-[#062D26]/70 leading-tight" style={{ fontSize: 'clamp(1.1rem, 2vw, 1.4rem)' }}>
                    {dish.headline}
                  </p>
                  <p className="font-display font-bold italic leading-tight" style={{ fontSize: 'clamp(1.1rem, 2vw, 1.4rem)', color: dish.accent }}>
                    {dish.headlineBold}
                  </p>
                </div>

                <p className="text-sm text-[#062D26]/60 font-light leading-relaxed mb-6 max-w-sm">
                  {dish.description}
                </p>

                {/* Ingredients */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {dish.ingredients.map((ing) => (
                    <span key={ing}
                      className="px-3 py-1.5 rounded-full text-xs font-medium"
                      style={{ background: dish.accentBg, color: dish.accent, border: `1px solid ${dish.accent}20` }}>
                      {ing}
                    </span>
                  ))}
                </div>

                {/* Dietary */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {dish.dietary.map((d) => (
                    <span key={d} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold"
                      style={{ background: '#E8F5EE', color: '#176B50', border: '1px solid #176B5025' }}>
                      <Check className="w-3 h-3" />
                      {d}
                    </span>
                  ))}
                </div>

                {/* Price + Stars */}
                <div className="flex items-center gap-6 mb-7 pb-6 border-b border-[#E8DDCB]">
                  <div>
                    <p className="text-[9px] text-[#062D26]/35 uppercase tracking-widest mb-0.5">From</p>
                    <p className="font-display font-bold text-[#062D26]" style={{ fontSize: '2rem' }}>{dish.price}</p>
                    <p className="text-xs text-[#062D26]/35 font-medium">{dish.priceETB}</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-1 mb-1">
                      {[1,2,3,4,5].map((s) => <Star key={s} className="w-3.5 h-3.5 fill-[#D4AF76] text-[#D4AF76]" />)}
                    </div>
                    <p className="text-xs text-[#062D26]/45 font-light">Guest favourite dish</p>
                  </div>
                </div>

                {/* CTA buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link to="/dining"
                    className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-xs font-bold tracking-wider uppercase text-white group transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
                    style={{ background: `linear-gradient(135deg, ${dish.accent}, ${dish.gold})` }}>
                    Explore Our Menu
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <button onClick={onReserve}
                    className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-xs font-bold tracking-wider uppercase text-[#062D26] border-2 border-[#E8DDCB] hover:border-[#D4AF76] hover:bg-[#FAF7F0] transition-all cursor-pointer">
                    Reserve a Table
                  </button>
                </div>

                {/* Dish navigation */}
                <div className="flex items-center gap-3 mt-8">
                  <button onClick={goPrev} aria-label="Previous"
                    className="w-9 h-9 rounded-full border-2 border-[#E8DDCB] hover:border-[#D4AF76] flex items-center justify-center text-[#062D26]/50 hover:text-[#062D26] transition-all cursor-pointer">
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <div className="flex gap-1.5">
                    {DISHES.map((_, i) => (
                      <button key={i} onClick={() => select(i)}
                        className="rounded-full transition-all duration-300 cursor-pointer"
                        style={{
                          width: i === active ? 24 : 7,
                          height: 7,
                          background: i === active ? dish.accent : '#E8DDCB',
                        }} />
                    ))}
                  </div>
                  <button onClick={goNext} aria-label="Next"
                    className="w-9 h-9 rounded-full border-2 border-[#E8DDCB] hover:border-[#D4AF76] flex items-center justify-center text-[#062D26]/50 hover:text-[#062D26] transition-all cursor-pointer">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <span className="text-xs text-[#062D26]/30 ml-1">{active + 1}/{DISHES.length}</span>
                  <button onClick={() => setAutoPlay(p => !p)}
                    className="ml-auto text-[9px] font-bold tracking-widest uppercase text-[#062D26]/30 hover:text-[#062D26]/60 transition-colors cursor-pointer">
                    {autoPlay ? '⏸' : '▶'}
                  </button>
                </div>

              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* RIGHT — large image */}
          <div className="lg:col-span-7 order-1 lg:order-2 relative">
            <div className="relative">

              {/* Main food image — no dark overlay, clean and bright */}
              <AnimatePresence mode="wait">
                <motion.div key={dish.id + '-img'}
                  className="relative rounded-3xl overflow-hidden"
                  style={{ boxShadow: `0 24px 80px ${dish.accent}20, 0 8px 32px rgba(0,0,0,0.12)` }}
                  initial={{ opacity: 0, scale: rm ? 1 : 0.94, x: rm ? 0 : 20 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: rm ? 1 : 0.94, x: rm ? 0 : -20 }}
                  transition={{ duration: rm ? 0.1 : 0.6, ease: [0.34, 1.56, 0.64, 1] }}>

                  <motion.img
                    src={dish.image}
                    alt={dish.nameEn}
                    className="w-full object-cover"
                    style={{ height: 'clamp(340px, 44vw, 520px)' }}
                    loading="lazy"
                    animate={rm ? {} : { scale: [1, 1.03, 1] }}
                    transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                  />

                  {/* Minimal bottom fade — light not dark */}
                  <div className="absolute bottom-0 left-0 right-0 h-32"
                    style={{ background: `linear-gradient(to top, ${dish.sectionBg}90, transparent)` }} />

                  {/* Bottom left dish label */}
                  <div className="absolute bottom-5 left-6">
                    <p className="font-display font-bold text-[#101614] text-2xl">{dish.nameEn}</p>
                    <p className="font-ethiopic text-sm" style={{ color: dish.accent }}>{dish.nameAm}</p>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Floating ingredient tags */}
              {dish.ingredients.slice(0, 2).map((ing, i) => (
                <IngredientTag key={ing + dish.id} text={ing} delay={i * 0.8 + 0.4} rm={rm}
                  x={i === 0 ? '-4%' : '72%'}
                  y={i === 0 ? '12%' : '8%'}
                  accent={dish.accent}
                />
              ))}

              {/* Shiro steam */}
              {dish.id === 'shiro' && (
                <>
                  <Steam delay={0} x="40%" rm={rm} />
                  <Steam delay={0.6} x="48%" rm={rm} />
                  <Steam delay={1.1} x="55%" rm={rm} />
                </>
              )}

              {/* Floating price badge */}
              <AnimatePresence mode="wait">
                <motion.div key={dish.id + '-badge'}
                  className="absolute -right-4 top-16 hidden lg:block"
                  initial={{ opacity: 0, x: 16, scale: 0.85 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 16 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  style={{ zIndex: 25 }}>
                  <div className="bg-white rounded-2xl px-4 py-3 shadow-xl"
                    style={{ border: `2px solid ${dish.accent}20` }}>
                    <p className="text-[8px] text-[#062D26]/35 uppercase tracking-wider">Starting from</p>
                    <p className="font-display font-bold text-[#062D26]" style={{ fontSize: '1.6rem', color: dish.accent }}>{dish.price}</p>
                    <p className="text-[9px] text-[#062D26]/35">{dish.priceETB}</p>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Dish quick-select row below image */}
              <div className="mt-5 grid grid-cols-6 gap-2">
                {DISHES.map((d, i) => {
                  const Icon = d.icon;
                  const isAct = i === active;
                  return (
                    <button key={d.id} onClick={() => select(i)}
                      className="flex flex-col items-center gap-1.5 p-2.5 rounded-xl transition-all duration-200 cursor-pointer border-2"
                      style={{
                        background: isAct ? d.accentBg : 'white',
                        borderColor: isAct ? `${d.accent}40` : '#E8DDCB',
                        boxShadow: isAct ? `0 4px 16px ${d.accent}15` : 'none',
                      }}>
                      <Icon className="w-4 h-4" style={{ color: isAct ? d.accent : '#062D26' + '50' }} />
                      <p className="text-[9px] font-bold leading-tight text-center"
                        style={{ color: isAct ? d.accent : '#062D26', opacity: isAct ? 1 : 0.5 }}>
                        {d.nameEn.split(' ')[0]}
                      </p>
                    </button>
                  );
                })}
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
