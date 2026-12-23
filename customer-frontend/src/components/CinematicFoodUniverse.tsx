import React, { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence, useInView, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Play, Pause, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from '../hooks/useReducedMotion';

// ─────────────────────────────────────────────────────────────────────────────
// ALL food, beverages, coffee, alcohol in ONE unified data set
// ─────────────────────────────────────────────────────────────────────────────
const ALL_ITEMS = [
  // ── ETHIOPIAN FOOD ────────────────────────────────────────────────────────
  {
    id: 'beyaynetu',
    category: 'Ethiopian',
    categoryColor: '#176B50',
    nameEn: 'Beyaynetu',
    nameAm: 'በያይነቱ',
    tagline: 'Made to Share. Made to Remember.',
    desc: 'A generous injera platter with Shiro, Misir Wat, Kik Alicha, Gomen, Fosolia, and Azifa — Ethiopia\'s most celebrated sharing dish.',
    price: '$22', priceETB: 'ETB 1,240',
    dietary: ['Vegan', 'Fasting', 'Sharing for 2–3'],
    // Large, high-quality food image
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=95',
    // "Video-like" motion image — prep / action shot
    motionImage: 'https://images.unsplash.com/photo-1529543544282-ea669407fca3?auto=format&fit=crop&w=1200&q=90',
    bgGradient: 'linear-gradient(135deg, #E8F5EE 0%, #F3FAF6 100%)',
    accentColor: '#176B50',
    lightAccent: '#E8F5EE',
    floatingEmoji: ['🫓', '🥬', '🫘'],
    isAlcoholic: false,
  },
  {
    id: 'mekoreni',
    category: 'Ethiopian',
    categoryColor: '#C9342F',
    nameEn: 'Mekoreni',
    nameAm: 'መኮረኒ',
    tagline: 'Simple Pleasures. Extraordinary Taste.',
    desc: 'Ethiopian-style macaroni simmered in a rich tomato, garlic, and onion sauce — served on freshly baked injera.',
    price: '$14', priceETB: 'ETB 790',
    dietary: ['Vegetarian', 'Fasting option'],
    image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=1200&q=95',
    motionImage: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=90',
    bgGradient: 'linear-gradient(135deg, #FFF5EE 0%, #FFF8F4 100%)',
    accentColor: '#C9342F',
    lightAccent: '#FFF0E8',
    floatingEmoji: ['🍅', '🧄', '🫓'],
    isAlcoholic: false,
  },
  {
    id: 'shiro',
    category: 'Ethiopian',
    categoryColor: '#B85C38',
    nameEn: 'Shiro',
    nameAm: 'ሽሮ',
    tagline: 'The Warmth of Home, Elevated.',
    desc: 'Creamy chickpea stew cooked with kibbeh, berbere, garlic and aromatics in a traditional clay pot with fresh injera.',
    price: '$16', priceETB: 'ETB 900',
    dietary: ['Vegetarian', 'Fasting option'],
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=1200&q=95',
    motionImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=90',
    bgGradient: 'linear-gradient(135deg, #FDF5EE 0%, #FBF7F3 100%)',
    accentColor: '#B85C38',
    lightAccent: '#FAEEE5',
    floatingEmoji: ['🌶', '🧄', '🫙'],
    isAlcoholic: false,
    hasSteam: true,
  },
  {
    id: 'pasta-injera',
    category: 'Ethiopian',
    categoryColor: '#8B451F',
    nameEn: 'Pasta Be Injera',
    nameAm: 'ፓስታ በእንጀራ',
    tagline: 'Two Traditions. One Extraordinary Flavour.',
    desc: 'Italian spaghetti with a rich Ethiopian tomato sauce served alongside fresh injera — where two great cultures meet.',
    price: '$15', priceETB: 'ETB 845',
    dietary: ['Vegetarian', 'Fasting option'],
    image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=1200&q=95',
    motionImage: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&w=1200&q=90',
    bgGradient: 'linear-gradient(135deg, #FBF7F3 0%, #FFF8F4 100%)',
    accentColor: '#8B451F',
    lightAccent: '#F5EBE0',
    floatingEmoji: ['🍝', '🫓', '🌿'],
    isAlcoholic: false,
  },
  {
    id: 'tibs',
    category: 'Siga & Grill',
    categoryColor: '#8B451F',
    nameEn: 'Tibs & Siga',
    nameAm: 'ጥብስ · ሥጋ',
    tagline: 'The Art of Ethiopian Siga.',
    desc: 'Tender prime beef sautéed with rosemary, jalapeño, and onion in a hot clay pan — the definitive Ethiopian meat experience.',
    price: '$32', priceETB: 'ETB 1,800',
    dietary: ['High Protein', 'Gluten-Free'],
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1200&q=95',
    motionImage: 'https://images.unsplash.com/photo-1529543544282-ea669407fca3?auto=format&fit=crop&w=1200&q=90',
    bgGradient: 'linear-gradient(135deg, #FBF5EE 0%, #FAF3EC 100%)',
    accentColor: '#8B451F',
    lightAccent: '#F5E8D5',
    floatingEmoji: ['🥩', '🌿', '🌶'],
    isAlcoholic: false,
  },
  {
    id: 'doro-wat',
    category: 'Ethiopian',
    categoryColor: '#B83227',
    nameEn: 'Doro Wat',
    nameAm: 'ዶሮ ወጥ',
    tagline: 'Ethiopia\'s Most Celebrated Dish.',
    desc: 'Chicken slow-simmered for 12 hours in a deep berbere and niter kibbeh sauce with hand-poached eggs. Served ceremonially.',
    price: '$28', priceETB: 'ETB 1,580',
    dietary: ['Ceremonial Dish', 'Contains Chicken'],
    image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=1200&q=95',
    motionImage: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&w=1200&q=90',
    bgGradient: 'linear-gradient(135deg, #FFF3F3 0%, #FEF5F5 100%)',
    accentColor: '#B83227',
    lightAccent: '#FEE5E3',
    floatingEmoji: ['🌶', '🧅', '🥚'],
    isAlcoholic: false,
  },
  // ── COFFEE & TEA ──────────────────────────────────────────────────────────
  {
    id: 'bunna-ceremony',
    category: 'Coffee & Tea',
    categoryColor: '#6F4E37',
    nameEn: 'Ethiopian Coffee Ceremony',
    nameAm: 'ቡና ሥርዓት',
    tagline: 'From the Birthplace of Coffee.',
    desc: 'A three-round traditional ceremony using freshly roasted Yirgacheffe beans, poured from a Jebena into tiny cups with frankincense smoke.',
    price: '$18', priceETB: 'ETB 1,015',
    dietary: ['Non-Alcoholic', 'Vegan'],
    // Video-like: coffee being poured into cup
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=95',
    motionImage: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=1200&q=90',
    bgGradient: 'linear-gradient(135deg, #FBF5EC 0%, #FAF3E5 100%)',
    accentColor: '#6F4E37',
    lightAccent: '#F3E5D0',
    floatingEmoji: ['☕', '🫙', '✨'],
    isAlcoholic: false,
    hasSteam: true,
  },
  {
    id: 'macchiato',
    category: 'Coffee & Tea',
    categoryColor: '#C68B59',
    nameEn: 'Ethiopian Macchiato',
    nameAm: 'ማቺያቶ',
    tagline: 'More Than Coffee. A Moment.',
    desc: 'Single-origin Yirgacheffe espresso delicately topped with fresh milk foam — Ethiopia\'s most popular daily coffee, served in a classic glass.',
    price: '$5', priceETB: 'ETB 280',
    dietary: ['Non-Alcoholic'],
    // Coffee being added to glass — video-like
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=1200&q=95',
    motionImage: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=90',
    bgGradient: 'linear-gradient(135deg, #FBF8F2 0%, #FDF8F0 100%)',
    accentColor: '#C68B59',
    lightAccent: '#F5E8D5',
    floatingEmoji: ['☕', '🥛', '✨'],
    isAlcoholic: false,
    hasSteam: true,
  },
  // ── FRESH JUICE ───────────────────────────────────────────────────────────
  {
    id: 'avocado-juice',
    category: 'Fresh Juice',
    categoryColor: '#176B50',
    nameEn: 'Avocado Juice',
    nameAm: 'አቮካዶ ጁስ',
    tagline: 'Freshness You Can Feel.',
    desc: 'Creamy blended avocado with cold fresh milk, honey, and vanilla — Ethiopia\'s most beloved juice, thick and nourishing.',
    price: '$9', priceETB: 'ETB 505',
    dietary: ['Non-Alcoholic', 'Natural Sugars'],
    image: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&w=1200&q=95',
    motionImage: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=1200&q=90',
    bgGradient: 'linear-gradient(135deg, #EEF9F3 0%, #F3FAF7 100%)',
    accentColor: '#176B50',
    lightAccent: '#D8F0E6',
    floatingEmoji: ['🥑', '🧋', '🌿'],
    isAlcoholic: false,
  },
  {
    id: 'spris',
    category: 'Fresh Juice',
    categoryColor: '#E87532',
    nameEn: 'Ethiopian Spris',
    nameAm: 'ስፕሪስ',
    tagline: 'Three Layers. One Glass. Pure Magic.',
    desc: 'A stunning layered juice — avocado, papaya, and mango stacked in a tall glass. Ethiopia\'s most beautiful drink.',
    price: '$12', priceETB: 'ETB 675',
    dietary: ['Non-Alcoholic', 'All Natural'],
    image: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&w=1200&q=95',
    motionImage: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=1200&q=90',
    bgGradient: 'linear-gradient(135deg, #FFF5EC 0%, #FBF8EE 100%)',
    accentColor: '#E87532',
    lightAccent: '#FEEBD8',
    floatingEmoji: ['🥭', '🥑', '🍈'],
    isAlcoholic: false,
  },
  {
    id: 'mango-juice',
    category: 'Fresh Juice',
    categoryColor: '#FFC145',
    nameEn: 'Fresh Mango Juice',
    nameAm: 'ማንጎ ጁስ',
    tagline: 'Pure Ethiopian Mango.',
    desc: 'Freshly pressed ripe Ethiopian mango, served ice-cold with fresh mint. Sweet, tropical, and naturally energising.',
    price: '$8', priceETB: 'ETB 450',
    dietary: ['Non-Alcoholic', 'No Added Sugar'],
    image: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&w=1200&q=95',
    motionImage: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=1200&q=90',
    bgGradient: 'linear-gradient(135deg, #FFFBEE 0%, #FFF8E8 100%)',
    accentColor: '#E87532',
    lightAccent: '#FFF3D5',
    floatingEmoji: ['🥭', '🧊', '🌿'],
    isAlcoholic: false,
  },
  // ── DESSERTS ──────────────────────────────────────────────────────────────
  {
    id: 'chocolate-cake',
    category: 'Desserts',
    categoryColor: '#5C3317',
    nameEn: 'Signature Chocolate Cake',
    nameAm: 'ቸኮሌት ኬክ',
    tagline: 'A Sweet Ending to Every Extraordinary Moment.',
    desc: 'Rich dark chocolate layers with ganache, fresh berries, and a dusting of cocoa — crafted daily by our resident pâtissier.',
    price: '$16', priceETB: 'ETB 900',
    dietary: ['Vegetarian', 'Contains Dairy'],
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1200&q=95',
    motionImage: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=1200&q=90',
    bgGradient: 'linear-gradient(135deg, #F9F3EE 0%, #FBF7F3 100%)',
    accentColor: '#5C3317',
    lightAccent: '#F0E0D0',
    floatingEmoji: ['🍫', '🍓', '✨'],
    isAlcoholic: false,
  },
  // ── ALCOHOL ───────────────────────────────────────────────────────────────
  {
    id: 'habesha-beer',
    category: 'Beer & Bar',
    categoryColor: '#D4AF76',
    nameEn: 'Habesha Beer',
    nameAm: 'ሐበሻ ቢራ',
    tagline: 'Proudly Ethiopian. Perfectly Brewed.',
    desc: "Ethiopia's premium lager crafted with locally grown barley and pure Ethiopian water. Smooth, light, and proudly Ethiopian. Served chilled.",
    price: '$6', priceETB: 'ETB 340',
    dietary: ['Contains Alcohol', 'Age 18+'],
    image: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=1200&q=95',
    motionImage: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&w=1200&q=90',
    bgGradient: 'linear-gradient(135deg, #FBF8EE 0%, #FAF6E5 100%)',
    accentColor: '#D4AF76',
    lightAccent: '#F5EDD0',
    floatingEmoji: ['🍺', '✨', '🌾'],
    isAlcoholic: true,
    alcoholNote: 'Responsible service · 18+ only',
  },
  {
    id: 'st-george',
    category: 'Beer & Bar',
    categoryColor: '#B88646',
    nameEn: 'St. George Beer',
    nameAm: 'ቅዱስ ጊዮርጊስ',
    tagline: 'Brewed Since 1922. A Timeless Classic.',
    desc: "Ethiopia's oldest and most beloved lager, brewed since 1922. A crisp, well-balanced flavour enjoyed by generations of Ethiopians.",
    price: '$6', priceETB: 'ETB 340',
    dietary: ['Contains Alcohol', 'Age 18+'],
    image: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=1200&q=95',
    motionImage: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&w=1200&q=90',
    bgGradient: 'linear-gradient(135deg, #FBF7EE 0%, #FAF5E5 100%)',
    accentColor: '#B88646',
    lightAccent: '#F0E5C8',
    floatingEmoji: ['🍺', '🏆', '🌾'],
    isAlcoholic: true,
    alcoholNote: 'Responsible service · 18+ only',
  },
  {
    id: 'tej',
    category: 'Beer & Bar',
    categoryColor: '#C68B59',
    nameEn: 'Tej — Ethiopian Honey Wine',
    nameAm: 'ጠጅ',
    tagline: 'An Ancient Ethiopian Tradition.',
    desc: 'Traditional Ethiopian honey wine (tej) with a distinctive sweet and slightly bitter flavour from the gesho buckthorn. Served in a traditional birille flask.',
    price: '$10', priceETB: 'ETB 565',
    dietary: ['Contains Alcohol', 'Age 18+', 'Traditional'],
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1200&q=95',
    motionImage: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&w=1200&q=90',
    bgGradient: 'linear-gradient(135deg, #FBF5EC 0%, #FAF3E5 100%)',
    accentColor: '#C68B59',
    lightAccent: '#F5E0C0',
    floatingEmoji: ['🍯', '🫙', '🌿'],
    isAlcoholic: true,
    alcoholNote: 'Traditional Ethiopian wine · 18+ only',
  },
  {
    id: 'cocktails',
    category: 'Beer & Bar',
    categoryColor: '#E84062',
    nameEn: 'Signature Cocktails',
    nameAm: 'ኮክቴሎች',
    tagline: 'Crafted for the Extraordinary.',
    desc: 'Our bartenders craft bespoke cocktails using premium spirits, fresh Ethiopian fruits, and unique local ingredients. Ask for our seasonal specials.',
    price: 'From $14', priceETB: 'From ETB 790',
    dietary: ['Contains Alcohol', 'Age 18+'],
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1200&q=95',
    motionImage: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=1200&q=90',
    bgGradient: 'linear-gradient(135deg, #FFF3F7 0%, #FEF0F5 100%)',
    accentColor: '#E84062',
    lightAccent: '#FEE0EB',
    floatingEmoji: ['🍸', '🍹', '✨'],
    isAlcoholic: true,
    alcoholNote: 'Premium cocktails · 18+ only',
  },
];

const CATEGORIES = ['All', 'Ethiopian', 'Siga & Grill', 'Coffee & Tea', 'Fresh Juice', 'Desserts', 'Beer & Bar'];

// ─────────────────────────────────────────────────────────────────────────────
// Steam particle
// ─────────────────────────────────────────────────────────────────────────────
const SteamParticle: React.FC<{ delay: number; x: string }> = ({ delay, x }) => (
  <motion.div className="absolute pointer-events-none rounded-full"
    style={{ left: x, bottom: '55%', width: 4, background: 'rgba(200,150,80,0.25)', zIndex: 20 }}
    animate={{ height: [6, 45], y: [0, -60], opacity: [0.6, 0], scaleX: [1, 2.5] }}
    transition={{ delay, duration: 2.8, repeat: Infinity, ease: 'easeOut' }}
  />
);

// ─────────────────────────────────────────────────────────────────────────────
// Main component
// ─────────────────────────────────────────────────────────────────────────────
interface Props { onReserve?: () => void }

export const CinematicFoodUniverse: React.FC<Props> = ({ onReserve }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeIdx, setActiveIdx] = useState(0);
  const [showMotion, setShowMotion] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const rm = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-3%', '3%']);

  const filtered = activeCategory === 'All' ? ALL_ITEMS : ALL_ITEMS.filter(i => i.category === activeCategory);
  const item = filtered[activeIdx] ?? filtered[0];

  // Auto-advance
  useEffect(() => {
    if (!autoPlay || rm) return;
    const t = setTimeout(() => {
      setShowMotion(false);
      setActiveIdx(p => (p + 1) % filtered.length);
    }, 6000);
    return () => clearTimeout(t);
  }, [activeIdx, autoPlay, rm, filtered.length]);

  // Reset index when category changes
  useEffect(() => { setActiveIdx(0); setShowMotion(false); }, [activeCategory]);

  const select = useCallback((i: number) => {
    setActiveIdx(i);
    setShowMotion(false);
    setAutoPlay(false);
  }, []);

  const goNext = () => { setActiveIdx(p => (p + 1) % filtered.length); setShowMotion(false); setAutoPlay(false); };
  const goPrev = () => { setActiveIdx(p => (p - 1 + filtered.length) % filtered.length); setShowMotion(false); setAutoPlay(false); };

  if (!item) return null;

  return (
    <section ref={sectionRef} className="relative overflow-hidden" aria-label="Food & Beverages">

      {/* ── Full-section dynamic background ── */}
      <AnimatePresence mode="wait">
        <motion.div key={item.id + '-bg'}
          className="absolute inset-0 z-0"
          style={{ background: item.bgGradient }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: rm ? 0.1 : 0.8 }}
        />
      </AnimatePresence>

      {/* Decorative radial glow */}
      <AnimatePresence mode="wait">
        <motion.div key={item.id + '-glow'}
          className="absolute right-0 top-0 w-[600px] h-[600px] rounded-full blur-3xl pointer-events-none"
          style={{ background: `radial-gradient(circle, ${item.accentColor}18, transparent 70%)`, transform: 'translate(25%,-25%)', zIndex: 1 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        />
      </AnimatePresence>

      <div className="relative z-10 py-16 sm:py-20">

        {/* ── HEADER ── */}
        <motion.div className="text-center px-4 mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4 bg-white/80 backdrop-blur-sm shadow-sm"
            style={{ border: `1.5px solid ${item.accentColor}25` }}>
            <span className="text-sm">{item.floatingEmoji[0]}</span>
            <span className="text-[9px] font-bold tracking-[0.3em] uppercase" style={{ color: item.accentColor }}>
              Habesha Grand — Food & Beverages
            </span>
          </div>
          <h2 className="font-display font-bold text-[#101614] leading-tight"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}>
            Taste the Culture.{' '}
            <AnimatePresence mode="wait">
              <motion.span key={item.id + '-title'}
                className="italic"
                style={{ color: item.accentColor }}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4 }}>
                Feel the Experience.
              </motion.span>
            </AnimatePresence>
          </h2>
          <p className="text-sm text-[#062D26]/50 mt-2">Authentic Ethiopian cuisine, beverages, and unforgettable hospitality.</p>
        </motion.div>

        {/* ── CATEGORY TABS ── */}
        <div className="px-4 sm:px-6 lg:px-8 flex justify-center flex-wrap gap-2 mb-10">
          {CATEGORIES.map((cat) => (
            <motion.button key={cat}
              onClick={() => setActiveCategory(cat)}
              className="px-4 py-2 rounded-full text-xs font-bold tracking-wider transition-all duration-200 cursor-pointer"
              style={activeCategory === cat ? {
                background: item.accentColor,
                color: 'white',
                boxShadow: `0 4px 16px ${item.accentColor}35`,
              } : {
                background: 'rgba(255,255,255,0.8)',
                color: '#062D26',
                border: '1.5px solid rgba(0,0,0,0.08)',
              }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}>
              {cat}
              {cat === 'Beer & Bar' && <span className="ml-1 text-[8px] opacity-70">18+</span>}
            </motion.button>
          ))}
        </div>

        {/* ── MAIN SPLIT ── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">

            {/* LEFT — giant cinematic image (video-like) */}
            <div className="lg:col-span-7 relative">

              {/* Category badge */}
              <AnimatePresence mode="wait">
                <motion.span key={item.category}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase mb-4 shadow-sm"
                  style={{ background: `${item.accentColor}15`, color: item.accentColor, border: `1.5px solid ${item.accentColor}25` }}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}>
                  <span className="text-base">{item.floatingEmoji[0]}</span>
                  {item.category}
                  {item.isAlcoholic && <span className="ml-1 text-[8px] opacity-70">· 18+</span>}
                </motion.span>
              </AnimatePresence>

              {/* Giant image — with video-like motion effect */}
              <div className="relative rounded-3xl overflow-hidden"
                style={{ boxShadow: `0 32px 80px ${item.accentColor}22, 0 8px 24px rgba(0,0,0,0.1)` }}>

                <AnimatePresence mode="wait">
                  <motion.div key={item.id + (showMotion ? '-motion' : '-food')}
                    className="relative overflow-hidden"
                    style={{ height: 'clamp(380px, 48vw, 560px)' }}
                    initial={{ opacity: 0, scale: rm ? 1 : 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: rm ? 1 : 0.97 }}
                    transition={{ duration: rm ? 0.1 : 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}>

                    {/* Slow cinematic zoom on the image — simulates video */}
                    <motion.img
                      src={showMotion ? item.motionImage : item.image}
                      alt={item.nameEn}
                      className="absolute inset-0 w-full h-full object-cover"
                      style={{ y: bgY }}
                      animate={rm ? {} : {
                        scale: [1, 1.06, 1],
                        x: showMotion ? [0, 4, -4, 0] : [0, -4, 4, 0],
                      }}
                      transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
                      loading="lazy"
                    />

                    {/* Minimal light vignette — doesn't hide food */}
                    <div className="absolute inset-0 pointer-events-none"
                      style={{ background: 'radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.08) 100%)' }} />

                    {/* Bottom fade */}
                    <div className="absolute bottom-0 left-0 right-0 h-28 pointer-events-none"
                      style={{ background: `linear-gradient(to top, ${item.bgGradient.split(',')[0].replace('linear-gradient(135deg, ', '')} , transparent)` }} />

                    {/* Alcohol warning banner */}
                    {item.isAlcoholic && (
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-xl px-3 py-2 shadow-sm"
                        style={{ border: `1px solid ${item.accentColor}20` }}>
                        <p className="text-[8px] font-bold tracking-widest uppercase text-[#062D26]/50">🔞 Responsible Service</p>
                        <p className="text-[9px] text-[#062D26]/70 font-medium">{(item as any).alcoholNote}</p>
                      </div>
                    )}

                    {/* Item name overlay bottom */}
                    <div className="absolute bottom-5 left-6 right-6">
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        key={item.id + '-name'}>
                        <p className="font-display font-bold text-[#101614] text-2xl sm:text-3xl leading-tight drop-shadow-sm">{item.nameEn}</p>
                        <p className="font-ethiopic text-lg" style={{ color: item.accentColor }}>{item.nameAm}</p>
                      </motion.div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Steam for hot dishes */}
                {item.hasSteam && (
                  <>
                    <SteamParticle delay={0} x="38%" />
                    <SteamParticle delay={0.7} x="48%" />
                    <SteamParticle delay={1.3} x="56%" />
                  </>
                )}

                {/* Top right: Motion / Food toggle */}
                <button
                  onClick={() => { setShowMotion(p => !p); setAutoPlay(false); }}
                  className="absolute top-4 right-4 flex items-center gap-1.5 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-xl shadow-sm text-[9px] font-bold tracking-wider uppercase cursor-pointer transition-all hover:shadow-md"
                  style={{ color: item.accentColor, border: `1px solid ${item.accentColor}20` }}>
                  {showMotion ? (
                    <><span>🍽</span> Show Food</>
                  ) : (
                    <><Play className="w-3 h-3" /> In Action</>
                  )}
                </button>
              </div>

              {/* Thumbnail strip */}
              <div className="mt-5 grid grid-cols-6 gap-2">
                {filtered.slice(0, 6).map((it, i) => (
                  <motion.button key={it.id} onClick={() => select(i)}
                    className="relative rounded-xl overflow-hidden cursor-pointer"
                    style={{
                      height: 60,
                      border: `2px solid ${i === activeIdx ? it.accentColor : 'transparent'}`,
                      boxShadow: i === activeIdx ? `0 4px 12px ${it.accentColor}25` : 'none',
                      opacity: i === activeIdx ? 1 : 0.65,
                    }}
                    whileHover={{ opacity: 1, scale: 1.04 }}
                    transition={{ duration: 0.2 }}>
                    <img src={it.image} alt={it.nameEn} className="w-full h-full object-cover" loading="lazy" />
                    {i === activeIdx && (
                      <div className="absolute inset-0 rounded-lg" style={{ border: `2px solid ${it.accentColor}` }} />
                    )}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* RIGHT — rich info panel */}
            <div className="lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div key={item.id + '-panel'}
                  initial={{ opacity: 0, x: rm ? 0 : 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: rm ? 0 : -24 }}
                  transition={{ duration: 0.5 }}>

                  {/* Tagline */}
                  <p className="font-display italic leading-tight mb-4"
                    style={{ fontSize: 'clamp(1.3rem, 2.5vw, 2rem)', color: item.accentColor }}>
                    "{item.tagline}"
                  </p>

                  {/* Description */}
                  <p className="text-sm text-[#062D26]/65 font-light leading-relaxed mb-5 max-w-sm">
                    {item.desc}
                  </p>

                  {/* Floating emoji ingredients */}
                  <div className="flex gap-3 mb-5">
                    {item.floatingEmoji.map((e, i) => (
                      <motion.div key={e + i}
                        className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-sm"
                        style={{ background: item.lightAccent, border: `1.5px solid ${item.accentColor}20` }}
                        animate={rm ? {} : { y: [0, -6, 0] }}
                        transition={{ delay: i * 0.3, duration: 2.5 + i * 0.4, repeat: Infinity, ease: 'easeInOut' }}>
                        {e}
                      </motion.div>
                    ))}
                  </div>

                  {/* Dietary badges */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {item.dietary.map((d) => (
                      <span key={d}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold"
                        style={item.isAlcoholic && d.includes('Alcohol') ? {
                          background: '#FFF3CD', color: '#856404', border: '1px solid #856404 30',
                        } : {
                          background: '#E8F5EE', color: '#176B50', border: '1px solid #176B5020',
                        }}>
                        <Check className="w-3 h-3" />
                        {d}
                      </span>
                    ))}
                  </div>

                  {/* Price */}
                  <div className="flex items-center gap-6 p-4 rounded-2xl mb-6"
                    style={{ background: 'white', border: `1.5px solid ${item.accentColor}18`, boxShadow: `0 4px 16px ${item.accentColor}08` }}>
                    <div>
                      <p className="text-[9px] text-[#062D26]/35 uppercase tracking-widest mb-0.5">From</p>
                      <p className="font-display font-bold leading-none" style={{ color: item.accentColor, fontSize: '2.4rem' }}>
                        {item.price}
                      </p>
                      <p className="text-xs text-[#062D26]/35 mt-0.5">{item.priceETB}</p>
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-bold text-[#062D26]/70 mb-1">{item.nameEn}</p>
                      <p className="font-ethiopic text-sm" style={{ color: item.accentColor }}>{item.nameAm}</p>
                    </div>
                  </div>

                  {/* CTAs */}
                  <div className="flex flex-col gap-3">
                    <Link to="/dining"
                      className="flex items-center justify-center gap-2 py-4 rounded-xl text-sm font-bold tracking-wider uppercase text-white group transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
                      style={{ background: `linear-gradient(135deg, ${item.accentColor}, ${item.accentColor}cc)` }}>
                      Explore Our Menu
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                    <div className="grid grid-cols-2 gap-3">
                      <button onClick={onReserve}
                        className="py-3.5 rounded-xl text-xs font-bold tracking-wider uppercase text-[#062D26] border-2 border-[#E8DDCB] hover:border-[#D4AF76] hover:bg-[#FAF7F0] transition-all cursor-pointer">
                        Reserve a Table
                      </button>
                      <Link to="/experiences"
                        className="py-3.5 rounded-xl text-xs font-bold tracking-wider uppercase text-center text-[#062D26] border-2 border-[#E8DDCB] hover:border-[#D4AF76] hover:bg-[#FAF7F0] transition-all">
                        Experiences
                      </Link>
                    </div>
                  </div>

                  {/* Prev / Next */}
                  <div className="flex items-center gap-3 mt-6 pt-5 border-t border-[#E8DDCB]/60">
                    <button onClick={goPrev} aria-label="Previous"
                      className="w-10 h-10 rounded-full border-2 border-[#E8DDCB] hover:border-[#D4AF76] flex items-center justify-center text-[#062D26]/50 hover:text-[#062D26] transition-all cursor-pointer bg-white/70">
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <div className="flex gap-1.5 flex-1 justify-center flex-wrap">
                      {filtered.map((_, i) => (
                        <button key={i} onClick={() => select(i)}
                          className="rounded-full transition-all duration-300 cursor-pointer"
                          style={{
                            width: i === activeIdx ? 22 : 7,
                            height: 7,
                            background: i === activeIdx ? item.accentColor : '#D4AF76' + '40',
                          }} />
                      ))}
                    </div>
                    <button onClick={goNext} aria-label="Next"
                      className="w-10 h-10 rounded-full border-2 border-[#E8DDCB] hover:border-[#D4AF76] flex items-center justify-center text-[#062D26]/50 hover:text-[#062D26] transition-all cursor-pointer bg-white/70">
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    <button onClick={() => setAutoPlay(p => !p)} className="ml-auto cursor-pointer"
                      aria-label={autoPlay ? 'Pause' : 'Play'}>
                      {autoPlay
                        ? <Pause className="w-4 h-4 text-[#062D26]/30 hover:text-[#062D26]/60 transition-colors" />
                        : <Play className="w-4 h-4 text-[#062D26]/30 hover:text-[#062D26]/60 transition-colors" />
                      }
                    </button>
                  </div>

                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
