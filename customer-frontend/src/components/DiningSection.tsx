import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ChevronRight, Flame, Leaf, Beef, Coffee, Cake, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

interface DiningSectionProps {
  onOpenMenuModal?: () => void;
}

const dishes = [
  {
    id: 'doro-wat',
    name: 'Doro Wat',
    nameAm: 'ዶሮ ወጥ',
    subtitle: 'Spiced Ethiopian Chicken Stew',
    description: 'Ethiopia\'s most celebrated dish — chicken slow-simmered for 12 hours in a deep berbere and niter kibbeh sauce with hand-poached eggs.',
    price: '$28', priceETB: 'ETB 1,580',
    ingredients: ['Berbere Spice', 'Niter Kibbeh', 'Free-Range Chicken', 'Hand-Poached Eggs'],
    image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=900&q=90',
    accent: '#B83227',
    bg: '#FFF5F5',
    iconBg: '#FEE8E8',
    icon: Flame,
    tag: 'Signature Dish',
    dietary: ['Ceremonial Dish', 'Contains Chicken'],
  },
  {
    id: 'beyaynetu',
    name: 'Beyaynetu',
    nameAm: 'በያይነቱ',
    subtitle: 'Ethiopian Vegetarian Sharing Platter',
    description: 'A generous injera platter with an assortment of vegetarian stews: shiro, misir, kik alicha, gomen, fosolia, and azifa.',
    price: '$22', priceETB: 'ETB 1,240',
    ingredients: ['Fresh Injera', 'Shiro', 'Misir Wat', 'Gomen', 'Fosolia', 'Azifa'],
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=90',
    accent: '#176B50',
    bg: '#F3FAF6',
    iconBg: '#E0F2EC',
    icon: Leaf,
    tag: 'Vegan · Fasting',
    dietary: ['Vegan', 'Fasting', 'Sharing for 2–3'],
  },
  {
    id: 'tibs',
    name: 'Tibs',
    nameAm: 'ጥብስ',
    subtitle: 'Prime Sautéed Ethiopian Beef',
    description: 'Tender prime beef sautéed with rosemary, jalapeño, and onion in a hot clay pan. Served with fresh injera and a side salad.',
    price: '$32', priceETB: 'ETB 1,800',
    ingredients: ['Prime Beef', 'Rosemary', 'Jalapeño', 'Onion', 'Niter Kibbeh'],
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=90',
    accent: '#8B451F',
    bg: '#FBF7F3',
    iconBg: '#F5EBE0',
    icon: Beef,
    tag: 'Siga & Grill',
    dietary: ['Contains Meat', 'High Protein'],
  },
  {
    id: 'bunna',
    name: 'Ethiopian Coffee',
    nameAm: 'ቡና ሥርዓት',
    subtitle: 'Traditional Jebena Ceremony',
    description: 'A three-round traditional Ethiopian coffee ceremony using freshly roasted Yirgacheffe beans, frankincense, and artisan sweets.',
    price: '$18', priceETB: 'ETB 1,015',
    ingredients: ['Yirgacheffe Beans', 'Frankincense', 'Traditional Jebena', 'Artisan Sweets'],
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=90',
    accent: '#6F4E37',
    bg: '#FBF6F0',
    iconBg: '#F3E8D8',
    icon: Coffee,
    tag: 'Cultural Experience',
    dietary: ['Vegan', 'Non-Alcoholic'],
  },
  {
    id: 'dessert',
    name: 'Signature Desserts',
    nameAm: 'ዳሰርት',
    subtitle: 'Pastry Chef\'s Daily Selection',
    description: 'Handcrafted confections: injera crêpes with honey mascarpone, tej-poached pear mille-feuille, and Ethiopian honey cake.',
    price: '$14', priceETB: 'ETB 790',
    ingredients: ['Ethiopian Honey', 'Tej Wine', 'Mascarpone', 'Cardamom'],
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=90',
    accent: '#B88646',
    bg: '#FBF8F0',
    iconBg: '#F5EDD8',
    icon: Cake,
    tag: 'Pastry Chef Special',
    dietary: ['Vegetarian', 'Contains Dairy'],
  },
];

export const DiningSection: React.FC<DiningSectionProps> = ({ onOpenMenuModal }) => {
  const [activeDish, setActiveDish] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-60px' });
  const dish = dishes[activeDish];
  const DishIcon = dish.icon;

  return (
    <section ref={sectionRef} className="relative overflow-hidden py-20 sm:py-28"
      style={{ background: dish.bg }}
      aria-label="Dining Section">

      {/* Smooth background transition */}
      <AnimatePresence mode="wait">
        <motion.div key={dish.id + '-bg'} className="absolute inset-0"
          style={{ background: dish.bg }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }} />
      </AnimatePresence>

      {/* Decorative accent circle */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none opacity-20 blur-3xl"
        style={{ background: `radial-gradient(circle, ${dish.accent}30, transparent 70%)`, transform: 'translate(25%, -25%)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section header */}
        <motion.div className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-5"
            style={{ background: `${dish.accent}12`, border: `1px solid ${dish.accent}20` }}>
            <DishIcon className="w-3.5 h-3.5" style={{ color: dish.accent }} />
            <span className="text-[10px] font-bold tracking-[0.25em] uppercase" style={{ color: dish.accent }}>Culinary Artistry</span>
          </div>
          <h2 className="font-display font-bold text-[#101614] leading-tight"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}>
            Every Flavor{' '}
            <AnimatePresence mode="wait">
              <motion.span key={dish.id + '-s'}
                className="italic"
                style={{ color: dish.accent }}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35 }}>
                Tells a Story.
              </motion.span>
            </AnimatePresence>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

          {/* Left: dish selector */}
          <motion.div className="lg:col-span-4"
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}>

            <p className="text-[9px] font-bold tracking-[0.25em] uppercase text-[#062D26]/40 mb-4">Choose a Dish</p>
            <div className="flex flex-col gap-2">
              {dishes.map((d, i) => {
                const Icon = d.icon;
                const isAct = i === activeDish;
                return (
                  <button key={d.id} onClick={() => setActiveDish(i)}
                    className="flex items-center gap-3.5 px-4 py-3.5 rounded-xl border text-left transition-all duration-250 cursor-pointer group"
                    style={{
                      background: isAct ? 'white' : 'transparent',
                      borderColor: isAct ? `${d.accent}30` : 'transparent',
                      boxShadow: isAct ? `0 4px 20px ${d.accent}12` : 'none',
                    }}
                    aria-pressed={isAct}>
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all duration-200"
                      style={{ background: isAct ? d.iconBg : `${d.accent}08` }}>
                      <Icon className="w-4 h-4" style={{ color: isAct ? d.accent : '#062D26', opacity: isAct ? 1 : 0.4 }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold truncate transition-colors"
                        style={{ color: isAct ? '#101614' : '#062D26', opacity: isAct ? 1 : 0.55 }}>
                        {d.name}
                      </p>
                      <p className="font-ethiopic text-[11px] mt-0.5" style={{ color: isAct ? d.accent : '#062D26', opacity: isAct ? 1 : 0.35 }}>
                        {d.nameAm}
                      </p>
                    </div>
                    <span className="text-sm font-bold shrink-0 transition-colors"
                      style={{ color: isAct ? d.accent : '#062D26', opacity: isAct ? 1 : 0.4 }}>
                      {d.price}
                    </span>
                    {isAct && (
                      <motion.div className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ background: d.accent }}
                        layoutId="dishDot" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-3 mt-8">
              <Link to="/dining"
                className="flex items-center justify-center gap-2 py-3.5 rounded-xl text-xs font-bold tracking-wider uppercase text-white group transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5"
                style={{ background: `linear-gradient(135deg, ${dish.accent}, ${dish.accent}bb)` }}>
                Explore Full Menu
                <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <button onClick={onOpenMenuModal}
                className="flex items-center justify-center gap-2 py-3.5 rounded-xl text-xs font-bold tracking-wider uppercase text-[#062D26] border-2 border-[#E8DDCB] hover:border-[#D4AF76] hover:bg-[#FAF7F0] transition-all cursor-pointer">
                Reserve a Table
              </button>
            </div>
          </motion.div>

          {/* Right: food display */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-start">

              {/* Large food image */}
              <div className="md:col-span-3">
                <AnimatePresence mode="wait">
                  <motion.div key={dish.id + '-img'}
                    className="relative rounded-2xl overflow-hidden group"
                    style={{ boxShadow: `0 20px 60px ${dish.accent}18, 0 4px 16px rgba(0,0,0,0.08)` }}
                    initial={{ opacity: 0, scale: 0.96, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: -12 }}
                    transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}>
                    <img src={dish.image} alt={dish.name}
                      className="w-full h-[340px] sm:h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy" />
                    {/* Light bottom fade */}
                    <div className="absolute bottom-0 left-0 right-0 h-24"
                      style={{ background: `linear-gradient(to top, ${dish.bg}, transparent)` }} />
                    <div className="absolute bottom-4 left-4">
                      <span className="text-[9px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full"
                        style={{ background: dish.iconBg, color: dish.accent, border: `1px solid ${dish.accent}25` }}>
                        {dish.tag}
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Dish details card */}
              <div className="md:col-span-2">
                <AnimatePresence mode="wait">
                  <motion.div key={dish.id + '-info'}
                    className="bg-white rounded-2xl p-6 h-full"
                    style={{ boxShadow: `0 4px 24px rgba(0,0,0,0.06)`, border: `1px solid ${dish.accent}15` }}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.4 }}>

                    <p className="text-[9px] font-bold tracking-widest uppercase mb-2" style={{ color: dish.accent }}>
                      {dish.subtitle}
                    </p>
                    <h3 className="font-display font-bold text-[#101614] mb-0.5"
                      style={{ fontSize: 'clamp(1.4rem, 2.5vw, 1.9rem)' }}>
                      {dish.name}
                    </h3>
                    <p className="font-ethiopic mb-3" style={{ color: dish.accent }}>{dish.nameAm}</p>
                    <p className="text-xs text-[#062D26]/60 font-light leading-relaxed mb-4">{dish.description}</p>

                    <div className="mb-4">
                      <p className="text-[9px] font-bold tracking-widest uppercase text-[#062D26]/35 mb-2">Ingredients</p>
                      <div className="flex flex-wrap gap-1.5">
                        {dish.ingredients.map((ing) => (
                          <span key={ing} className="px-2 py-1 rounded-full text-[10px] font-medium"
                            style={{ background: dish.iconBg, color: dish.accent }}>
                            {ing}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {dish.dietary.map((d) => (
                        <span key={d} className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold"
                          style={{ background: '#E8F5EE', color: '#176B50', border: '1px solid #176B5020' }}>
                          <Check className="w-2.5 h-2.5" />{d}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t"
                      style={{ borderColor: `${dish.accent}15` }}>
                      <div>
                        <p className="text-[8px] text-[#062D26]/35 uppercase tracking-wider">From</p>
                        <p className="font-display font-bold" style={{ color: dish.accent, fontSize: '1.5rem' }}>{dish.price}</p>
                      </div>
                      <button onClick={onOpenMenuModal}
                        className="px-4 py-2.5 rounded-xl text-xs font-bold tracking-wider text-white cursor-pointer transition-all hover:-translate-y-0.5"
                        style={{ background: `linear-gradient(135deg, ${dish.accent}, ${dish.accent}bb)` }}>
                        Reserve
                      </button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
