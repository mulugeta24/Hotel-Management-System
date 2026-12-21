import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const TEASERS = [
  {
    nameEn: 'Beyaynetu',
    nameAm: 'በያይነቱ',
    emoji: '🫓',
    color: '#176B50',
    bg: 'from-[#062D26] to-[#176B50]',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80',
    tag: 'Vegan · Fasting',
    price: '$22',
  },
  {
    nameEn: 'Mekoreni',
    nameAm: 'መኮረኒ',
    emoji: '🍝',
    color: '#C9342F',
    bg: 'from-[#2A0A06] to-[#C9342F]',
    image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=400&q=80',
    tag: 'Everyday Favourite',
    price: '$14',
  },
  {
    nameEn: 'Tibs & Siga',
    nameAm: 'ጥብስ · ሥጋ',
    emoji: '🥩',
    color: '#F6B85B',
    bg: 'from-[#1A0C06] to-[#8B451F]',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=400&q=80',
    tag: 'Siga & Grill',
    price: '$32',
  },
  {
    nameEn: 'Jebena Bunna',
    nameAm: 'ቡና ሥርዓት',
    emoji: '☕',
    color: '#C68B59',
    bg: 'from-[#110A05] to-[#6F4E37]',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=400&q=80',
    tag: 'Cultural Experience',
    price: '$18',
  },
  {
    nameEn: 'Avocado Juice',
    nameAm: 'አቮካዶ ጁስ',
    emoji: '🥑',
    color: '#20C997',
    bg: 'from-[#061A10] to-[#176B50]',
    image: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&w=400&q=80',
    tag: 'Fresh Pressed',
    price: '$9',
  },
  {
    nameEn: 'Shiro',
    nameAm: 'ሽሮ',
    emoji: '🏺',
    color: '#F6B85B',
    bg: 'from-[#1A0C06] to-[#B85C38]',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=400&q=80',
    tag: 'Ethiopian Classic',
    price: '$16',
  },
];

export const FoodTeaser: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <section ref={ref} className="py-10 bg-[#101614] overflow-hidden" aria-label="Food & Beverages Overview">

      {/* Heading strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-7 flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}>
          <p className="text-[9px] font-bold tracking-[0.3em] uppercase text-[#D4AF76]/50 mb-1">Ethiopian Cuisine & Bar</p>
          <h2 className="font-display font-bold text-white leading-tight" style={{ fontSize: 'clamp(1.3rem, 2.5vw, 1.9rem)' }}>
            Authentic Flavors.{' '}
            <span className="text-[#D4AF76]">Explore the Menu.</span>
          </h2>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}>
          <Link to="/dining"
            className="hidden sm:flex items-center gap-2 text-xs font-bold tracking-wider text-[#D4AF76]/70 hover:text-[#D4AF76] transition-colors group">
            View Full Menu
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>

      {/* Horizontal scroll food cards */}
      <div className="pl-4 sm:pl-6 lg:pl-8 overflow-x-auto pb-3 hide-scrollbar">
        <div className="flex gap-4" style={{ width: 'max-content', paddingRight: '2rem' }}>
          {TEASERS.map((item, i) => (
            <motion.div
              key={item.nameEn}
              className="relative rounded-2xl overflow-hidden cursor-pointer group shrink-0"
              style={{ width: 180, height: 230 }}
              initial={{ opacity: 0, y: 24, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              whileHover={{ y: -6, scale: 1.02 }}
            >
              <Link to="/dining" className="block w-full h-full">
                {/* Background image */}
                <img src={item.image} alt={item.nameEn}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                  loading="lazy" />

                {/* Gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent`} />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-500"
                  style={{ background: `linear-gradient(135deg, ${item.color}, transparent)` }} />

                {/* Content */}
                <div className="absolute inset-0 p-4 flex flex-col justify-between">
                  {/* Top */}
                  <div className="flex items-start justify-between">
                    <span className="text-xl">{item.emoji}</span>
                    <span className="text-[8px] font-bold tracking-widest uppercase px-2 py-1 rounded-full"
                      style={{ background: `${item.color}25`, color: item.color, border: `1px solid ${item.color}30` }}>
                      {item.tag}
                    </span>
                  </div>

                  {/* Bottom */}
                  <div>
                    <p className="font-display font-bold text-white text-base leading-tight">{item.nameEn}</p>
                    <p className="font-ethiopic text-sm mb-1" style={{ color: item.color }}>{item.nameAm}</p>
                    <div className="flex items-center justify-between">
                      <span className="font-display font-bold text-sm" style={{ color: item.color }}>{item.price}</span>
                      <span className="text-[9px] text-white/40 font-medium tracking-wider uppercase">View →</span>
                    </div>
                  </div>
                </div>

                {/* Hover border glow */}
                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-opacity-100 transition-all duration-300"
                  style={{ borderColor: `${item.color}50` }} />
              </Link>
            </motion.div>
          ))}

          {/* View all card */}
          <motion.div
            className="relative rounded-2xl overflow-hidden cursor-pointer shrink-0 flex items-center justify-center"
            style={{ width: 140, height: 230, background: 'linear-gradient(135deg, rgba(212,175,118,0.08), rgba(212,175,118,0.03))', border: '1px dashed rgba(212,175,118,0.25)' }}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.6 }}>
            <Link to="/dining" className="flex flex-col items-center gap-3 p-6 text-center">
              <div className="w-12 h-12 rounded-full border border-[#D4AF76]/30 flex items-center justify-center">
                <ArrowRight className="w-5 h-5 text-[#D4AF76]/60" />
              </div>
              <p className="text-xs font-bold text-[#D4AF76]/60 tracking-wider">Full Menu</p>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Mobile CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-5 sm:hidden">
        <Link to="/dining"
          className="flex items-center justify-center gap-2 py-3 rounded-xl border border-[#D4AF76]/25 text-xs font-bold text-[#D4AF76]/70 hover:text-[#D4AF76] transition-colors tracking-wider">
          View Full Ethiopian Menu
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Hide scrollbar CSS injection */}
      <style>{`.hide-scrollbar::-webkit-scrollbar { display: none; } .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }`}</style>
    </section>
  );
};
