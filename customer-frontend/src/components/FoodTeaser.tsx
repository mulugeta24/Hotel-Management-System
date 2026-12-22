import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Utensils, Coffee, Droplets } from 'lucide-react';

const CATEGORIES = [
  {
    label: 'Ethiopian Cuisine',
    labelAm: 'ኢትዮጵያ ምግብ',
    icon: Utensils,
    color: '#E87532',
    bg: '#FFF4EC',
    items: [
      { name: 'Beyaynetu', am: 'በያይነቱ', price: '$22', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=85' },
      { name: 'Mekoreni', am: 'መኮረኒ', price: '$14', image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=400&q=85' },
      { name: 'Shiro', am: 'ሽሮ', price: '$16', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=400&q=85' },
      { name: 'Tibs & Siga', am: 'ጥብስ · ሥጋ', price: '$32', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=400&q=85' },
    ],
  },
  {
    label: 'Coffee & Tea',
    labelAm: 'ቡና · ሻይ',
    icon: Coffee,
    color: '#6F4E37',
    bg: '#FBF5ED',
    items: [
      { name: 'Jebena Bunna', am: 'ቡና ሥርዓት', price: '$18', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=400&q=85' },
      { name: 'Macchiato', am: 'ማቺያቶ', price: '$5', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=400&q=85' },
      { name: 'Cappuccino', am: 'ካፑቺኖ', price: '$7', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=400&q=85' },
      { name: 'Ethiopian Tea', am: 'ሻይ', price: '$4', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=400&q=85' },
    ],
  },
  {
    label: 'Fresh Juices',
    labelAm: 'ጁስ · ውሃ',
    icon: Droplets,
    color: '#176B50',
    bg: '#EEF8F3',
    items: [
      { name: 'Avocado Juice', am: 'አቮካዶ', price: '$9', image: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&w=400&q=85' },
      { name: 'Mango Juice', am: 'ማንጎ', price: '$8', image: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&w=400&q=85' },
      { name: 'Ethiopian Spris', am: 'ስፕሪስ', price: '$12', image: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&w=400&q=85' },
      { name: 'Ambo Water', am: 'አምቦ ውሃ', price: '$4', image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=400&q=85' },
    ],
  },
];

export const FoodTeaser: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <section ref={ref} className="bg-white py-14 overflow-hidden border-t border-b border-[#F0EDE8]" aria-label="Food & Drinks">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          className="flex items-end justify-between mb-10"
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}>
          <div>
            <p className="text-[9px] font-bold tracking-[0.3em] uppercase text-[#E87532] mb-2">Our Menu</p>
            <h2 className="font-display font-bold text-[#101614] leading-tight"
              style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)' }}>
              Authentic Flavours,{' '}
              <span style={{ color: '#176B50' }}>Extraordinary Taste.</span>
            </h2>
          </div>
          <Link to="/dining"
            className="hidden sm:flex items-center gap-2 text-sm font-bold text-[#062D26]/60 hover:text-[#062D26] transition-colors group shrink-0 ml-6">
            Full Menu
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {/* Three category columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CATEGORIES.map((cat, ci) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.label}
                className="rounded-2xl overflow-hidden border border-[#F0EDE8]"
                style={{ background: cat.bg }}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: ci * 0.1 }}>

                {/* Category header */}
                <div className="px-5 pt-5 pb-4 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ background: `${cat.color}15` }}>
                    <Icon className="w-4.5 h-4.5" style={{ color: cat.color, width: 18, height: 18 }} />
                  </div>
                  <div>
                    <p className="font-bold text-[#101614] text-sm">{cat.label}</p>
                    <p className="font-ethiopic text-xs" style={{ color: cat.color }}>{cat.labelAm}</p>
                  </div>
                  <Link to="/dining" className="ml-auto text-[9px] font-bold tracking-widest uppercase"
                    style={{ color: cat.color }}>
                    View All →
                  </Link>
                </div>

                {/* Food items */}
                <div className="px-3 pb-4 space-y-2">
                  {cat.items.map((item, ii) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: -12 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.4, delay: ci * 0.1 + ii * 0.07 + 0.2 }}>
                      <Link to="/dining"
                        className="flex items-center gap-3 p-3 rounded-xl bg-white hover:shadow-sm transition-all duration-200 group border border-transparent hover:border-[#E8DDCB]">
                        <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0">
                          <img src={item.image} alt={item.name}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            loading="lazy" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-bold text-[#101614] group-hover:text-[#062D26] transition-colors truncate">{item.name}</p>
                          <p className="font-ethiopic text-xs" style={{ color: cat.color }}>{item.am}</p>
                        </div>
                        <span className="text-sm font-bold shrink-0" style={{ color: cat.color }}>{item.price}</span>
                      </Link>
                    </motion.div>
                  ))}
                </div>

                {/* CTA footer */}
                <div className="px-5 pb-5">
                  <Link to="/dining"
                    className="flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold tracking-wider border-2 transition-all group"
                    style={{ borderColor: `${cat.color}25`, color: cat.color, background: `${cat.color}08` }}>
                    See All {cat.label}
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
