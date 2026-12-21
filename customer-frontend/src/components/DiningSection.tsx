import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ChevronRight, Flame, Leaf, Beef, Coffee, Cake } from 'lucide-react';
import { Link } from 'react-router-dom';

interface DiningSectionProps {
  onOpenMenuModal?: () => void;
}

const dishes = [
  {
    id: 'doro-wat',
    name: 'Doro Wat',
    subtitle: 'Spiced Ethiopian Chicken Stew',
    description: 'A ceremonial masterpiece slow-cooked for 12 hours with berbere, clarified spiced butter, and slow-poached eggs. The heartbeat of Ethiopian cuisine.',
    price: '$38',
    ingredients: ['Berbere Spice', 'Clarified Butter', 'Free-Range Chicken', 'Hand-Ground Spices'],
    image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=900&q=85',
    bgAccent: 'from-[#B85C38]/20 to-[#E87532]/8',
    bgDark: '#B85C38',
    labelColor: 'text-[#E87532]',
    icon: Flame,
    tag: 'Signature Dish',
    tagColor: 'bg-[#E87532]/15 text-[#E87532] border-[#E87532]/30',
  },
  {
    id: 'veg-platter',
    name: 'Ethiopian Vegetarian Platter',
    subtitle: 'Garden-to-Table Feast',
    description: 'A vibrant canvas of seasonal vegetables: misir alicha, tikil gomen, fosolia, and gomen on hand-made injera. Vegan, abundant, alive with flavor.',
    price: '$28',
    ingredients: ['Fresh Injera', 'Lentils', 'Seasonal Greens', 'Organic Vegetables'],
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85',
    bgAccent: 'from-[#176B50]/20 to-[#20C997]/8',
    bgDark: '#176B50',
    labelColor: 'text-[#176B50]',
    icon: Leaf,
    tag: 'Vegan',
    tagColor: 'bg-[#176B50]/12 text-[#176B50] border-[#176B50]/30',
  },
  {
    id: 'premium-steak',
    name: 'Prime Ethiopian Steak',
    subtitle: 'Grass-Fed, Chef-Finished',
    description: 'Hand-selected highland grass-fed beef, dry-aged 28 days, finished with aged mitmita butter. Served with roasted root vegetables and bone marrow jus.',
    price: '$62',
    ingredients: ['28-Day Dry-Aged Beef', 'Mitmita Butter', 'Roasted Roots', 'Bone Marrow Jus'],
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=85',
    bgAccent: 'from-[#101614]/30 to-[#3D1F0A]/15',
    bgDark: '#101614',
    labelColor: 'text-[#D4AF76]',
    icon: Beef,
    tag: 'Chef\'s Selection',
    tagColor: 'bg-[#D4AF76]/12 text-[#B88646] border-[#D4AF76]/30',
  },
  {
    id: 'coffee-ceremony',
    name: 'Ethiopian Coffee Ceremony',
    subtitle: 'Single-Origin Yirgacheffe',
    description: 'A multi-roast ceremonial coffee experience using freshly roasted single-origin Yirgacheffe beans. Served with frankincense, popcorn, and niter kibbeh sweets.',
    price: '$18',
    ingredients: ['Yirgacheffe Beans', 'Frankincense Smoke', 'Traditional Jebena', 'Artisan Sweets'],
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85',
    bgAccent: 'from-[#5C3317]/25 to-[#B88646]/12',
    bgDark: '#5C3317',
    labelColor: 'text-[#D4AF76]',
    icon: Coffee,
    tag: 'Cultural Experience',
    tagColor: 'bg-[#B88646]/12 text-[#B88646] border-[#B88646]/30',
  },
  {
    id: 'dessert',
    name: 'Gourmet Dessert Selection',
    subtitle: 'Champagne & Cream',
    description: 'Handcrafted confections by our pâtissier: injera crêpes with honey mascarpone, tej-poached pear mille-feuille, and Ethiopian honey cake with cardamom cream.',
    price: '$24',
    ingredients: ['Ethiopian Honey', 'Tej Wine', 'Mascarpone', 'Cardamom'],
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=85',
    bgAccent: 'from-[#D4AF76]/20 to-[#FAF7F0]/30',
    bgDark: '#B88646',
    labelColor: 'text-[#B88646]',
    icon: Cake,
    tag: 'Desserts',
    tagColor: 'bg-[#D4AF76]/15 text-[#B88646] border-[#D4AF76]/40',
  },
];

export const DiningSection: React.FC<DiningSectionProps> = ({ onOpenMenuModal }) => {
  const [activeDish, setActiveDish] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-60px' });

  const dish = dishes[activeDish];
  const DishIcon = dish.icon;

  return (
    <section
      ref={sectionRef}
      className="py-24 sm:py-32 relative overflow-hidden bg-[#101614]"
      aria-label="Dining Section"
    >
      {/* Background gradient that shifts per dish */}
      <AnimatePresence mode="wait">
        <motion.div
          key={dish.id + '-bg'}
          className={`absolute inset-0 bg-gradient-to-br ${dish.bgAccent} pointer-events-none`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        />
      </AnimatePresence>

      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#D4AF76]/4 rounded-full blur-[80px]" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-[#176B50]/6 rounded-full blur-[60px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-10 h-px bg-[#D4AF76]/50" />
            <span className="section-label text-[#D4AF76]/80">Culinary Artistry</span>
            <span className="w-10 h-px bg-[#D4AF76]/50" />
          </div>
          <h2
            className="font-display font-bold text-white leading-tight"
            style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)' }}
          >
            Every Flavor <em className="text-tangerine-gradient not-italic">Tells a Story.</em>
          </h2>
          <p className="mt-3 text-[#E8DDCB]/60 text-base max-w-xl mx-auto font-light leading-relaxed">
            Discover the soul of Ethiopia through our culinary artisans — where ancient recipes meet modern gastronomy.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">

          {/* Left: Dish Selector */}
          <motion.div
            className="lg:col-span-4"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <p className="section-label text-[#D4AF76]/60 mb-4">Choose a Dish</p>
            <div className="flex flex-col gap-2">
              {dishes.map((d, i) => {
                const Icon = d.icon;
                const isActive = i === activeDish;
                return (
                  <button
                    key={d.id}
                    onClick={() => setActiveDish(i)}
                    className={`group flex items-center gap-3.5 px-4 py-3.5 rounded-xl border text-left transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'bg-white/8 border-[#D4AF76]/50 shadow-[0_0_20px_rgba(212,175,118,0.12)]'
                        : 'border-white/5 hover:border-white/15 hover:bg-white/4'
                    }`}
                    aria-pressed={isActive}
                  >
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isActive ? 'bg-gradient-to-br from-[#D4AF76] to-[#B88646]' : 'bg-white/6 group-hover:bg-white/10'
                    }`}>
                      <Icon className={`w-4.5 h-4.5 ${isActive ? 'text-[#062D26]' : 'text-[#D4AF76]/70'}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-semibold truncate transition-colors ${isActive ? 'text-white' : 'text-white/60 group-hover:text-white/80'}`}>
                        {d.name}
                      </p>
                      <p className={`text-[11px] transition-colors ${isActive ? 'text-[#D4AF76]' : 'text-white/35'}`}>
                        {d.price}
                      </p>
                    </div>
                    {isActive && (
                      <motion.div
                        className="w-1.5 h-1.5 rounded-full bg-[#D4AF76] shrink-0"
                        layoutId="dishDot"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Action buttons */}
            <div className="flex flex-col gap-3 mt-8">
              <Link
                to="/dining"
                className="btn-culinary px-6 py-3.5 rounded-full text-xs flex items-center justify-center gap-2 group"
              >
                <span>Explore Full Menu</span>
                <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <button
                onClick={onOpenMenuModal}
                className="btn-secondary px-6 py-3.5 rounded-full text-xs flex items-center justify-center gap-2"
              >
                Reserve a Table
              </button>
            </div>
          </motion.div>

          {/* Center + Right: Featured Dish Display */}
          <div className="lg:col-span-8 relative">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-start">

              {/* Large Plate */}
              <div className="md:col-span-3 relative">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={dish.id}
                    className="relative rounded-3xl overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.6)] border border-white/8 group"
                    initial={{ opacity: 0, scale: 0.94, rotate: -4 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.94, rotate: 4 }}
                    transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
                  >
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-[340px] sm:h-[400px] object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#101614]/90 via-[#101614]/20 to-transparent" />

                    {/* Floating label overlay */}
                    <div className="absolute bottom-5 left-5 right-5">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[10px] font-bold tracking-wider uppercase backdrop-blur-md ${dish.tagColor} mb-2`}>
                        <DishIcon className="w-3 h-3" />
                        {dish.tag}
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Floating ingredients */}
                <div className="absolute -top-4 -right-4 hidden md:flex flex-col gap-2">
                  {dish.ingredients.slice(0, 2).map((ing, i) => (
                    <motion.div
                      key={ing}
                      className="glass-dark px-3 py-1.5 rounded-lg border border-[#D4AF76]/20 text-[10px] font-semibold text-[#D4AF76] whitespace-nowrap"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 + 0.3 }}
                      style={{ animationDelay: `${i * 0.5}s` }}
                    >
                      ✦ {ing}
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Dish Details Card */}
              <div className="md:col-span-2">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={dish.id + '-info'}
                    className="glass-dark rounded-2xl p-6 border border-white/8 h-full"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.5 }}
                  >
                    <p className={`text-xs font-bold tracking-widest uppercase mb-2 ${dish.labelColor}`}>
                      {dish.subtitle}
                    </p>
                    <h3 className="font-display font-bold text-white text-2xl sm:text-3xl mb-3 leading-tight">
                      {dish.name}
                    </h3>
                    <p className="text-[#E8DDCB]/65 text-sm font-light leading-relaxed mb-5">
                      {dish.description}
                    </p>

                    {/* Ingredients */}
                    <div className="mb-5">
                      <p className="section-label text-[#D4AF76]/50 mb-2.5">Key Ingredients</p>
                      <div className="flex flex-wrap gap-2">
                        {dish.ingredients.map((ing) => (
                          <span
                            key={ing}
                            className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] text-white/60 font-medium"
                          >
                            {ing}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Price */}
                    <div className="flex items-center justify-between pt-4 border-t border-white/8">
                      <div>
                        <p className="text-[10px] text-white/40 uppercase tracking-wider">From</p>
                        <p className="font-display font-bold text-[#D4AF76] text-2xl">{dish.price}</p>
                      </div>
                      <button
                        onClick={onOpenMenuModal}
                        className="btn-luxury px-4 py-2.5 rounded-full text-xs"
                      >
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
