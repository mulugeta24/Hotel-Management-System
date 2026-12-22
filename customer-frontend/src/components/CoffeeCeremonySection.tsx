import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Coffee } from 'lucide-react';

const coffeeItems = [
  { nameEn: 'Jebena Bunna', nameAm: 'ጀበና ቡና', price: '$18', priceETB: 'ETB 1,015', desc: 'Full traditional 3-round ceremony', featured: true },
  { nameEn: 'Ethiopian Espresso', nameAm: 'ቡና (ኤስፕሬሶ)', price: '$6', priceETB: 'ETB 340', desc: 'Single-origin Yirgacheffe', featured: false },
  { nameEn: 'Macchiato', nameAm: 'ማቺያቶ', price: '$5', priceETB: 'ETB 280', desc: "Ethiopia's most popular coffee", featured: true },
  { nameEn: 'Cappuccino', nameAm: 'ካፑቺኖ', price: '$7', priceETB: 'ETB 395', desc: 'Double espresso, steamed milk', featured: false },
  { nameEn: 'Ethiopian Tea', nameAm: 'ሻይ', price: '$4', priceETB: 'ETB 225', desc: 'Spiced ginger or cinnamon', featured: false },
  { nameEn: 'Hot Chocolate', nameAm: 'ሆት ቸኮሌት', price: '$8', priceETB: 'ETB 450', desc: 'Dark cocoa with fresh cream', featured: false },
];

export const CoffeeCeremonySection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="relative py-20 sm:py-28 bg-[#FBF6F0] overflow-hidden" aria-label="Ethiopian Coffee">

      {/* Warm decorative background */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl opacity-30 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #C68B5930, transparent 70%)', transform: 'translate(30%, -30%)' }} />
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #6F4E3720, transparent 70%)', transform: 'translate(-20%, 20%)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* Left: hero coffee image + headline */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}>

            <div className="relative rounded-3xl overflow-hidden mb-8"
              style={{ boxShadow: '0 24px 60px rgba(111,78,55,0.2)' }}>
              <img
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85"
                alt="Ethiopian Coffee Ceremony"
                className="w-full h-72 sm:h-80 object-cover"
                loading="lazy"
              />
              {/* Warm light overlay — not dark */}
              <div className="absolute inset-0"
                style={{ background: 'linear-gradient(to top, rgba(251,246,240,0.7) 0%, transparent 60%)' }} />

              <div className="absolute bottom-5 left-6">
                <p className="font-display font-bold text-[#101614] text-2xl">Jebena Bunna</p>
                <p className="font-ethiopic text-sm" style={{ color: '#C68B59' }}>ቡና ሥርዓት</p>
              </div>

              {/* Floating badge */}
              <div className="absolute top-5 right-5 bg-white rounded-2xl px-4 py-2.5 shadow-lg"
                style={{ border: '1.5px solid #C68B5925' }}>
                <p className="text-[8px] font-bold tracking-widest uppercase text-[#6F4E37]/60">From</p>
                <p className="font-display font-bold text-[#C68B59]" style={{ fontSize: '1.4rem' }}>$18</p>
              </div>
            </div>

            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: '#F3E8D8' }}>
                <Coffee className="w-4.5 h-4.5 text-[#6F4E37]" style={{ width: 18, height: 18 }} />
              </div>
              <div>
                <p className="text-[9px] font-bold tracking-[0.25em] uppercase text-[#C68B59]">Ethiopian Coffee Experience</p>
              </div>
            </div>

            <h2 className="font-display font-bold text-[#101614] leading-tight mb-3"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}>
              From the Birthplace
              <br />
              <span className="italic" style={{ color: '#C68B59' }}>of Coffee.</span>
            </h2>

            <p className="text-sm text-[#062D26]/55 font-light leading-relaxed mb-3 max-w-md">
              <em style={{ color: '#C68B59' }} className="not-italic font-medium">More Than Coffee. A Moment of Connection.</em>
            </p>
            <p className="text-sm text-[#062D26]/55 font-light leading-relaxed mb-7 max-w-md">
              Ethiopia is the birthplace of coffee. Our traditional Jebena Bunna ceremony transforms the act of drinking coffee into a cultural ritual — roasting, grinding, and pouring three ceremonial rounds with frankincense.
            </p>

            <div className="flex gap-3">
              <Link to="/dining"
                className="flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-bold tracking-wider uppercase text-white group transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5"
                style={{ background: 'linear-gradient(135deg, #6F4E37, #C68B59)' }}>
                View Coffee Menu
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link to="/contact"
                className="flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-bold tracking-wider uppercase text-[#6F4E37] border-2 hover:bg-[#F3E8D8] transition-all"
                style={{ borderColor: '#6F4E3730' }}>
                Book Ceremony
              </Link>
            </div>
          </motion.div>

          {/* Right: coffee menu grid */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}>
            <p className="text-[9px] font-bold tracking-[0.25em] uppercase text-[#C68B59] mb-5">Our Coffee Menu</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {coffeeItems.map((item, i) => (
                <motion.div key={item.nameEn}
                  className="bg-white rounded-2xl p-4 group cursor-pointer transition-all hover:shadow-md hover:-translate-y-0.5"
                  style={{ border: `1.5px solid ${item.featured ? '#C68B5930' : '#F0EDE8'}`, boxShadow: item.featured ? '0 4px 16px #C68B5912' : 'none' }}
                  initial={{ opacity: 0, y: 16 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: i * 0.08 + 0.3 }}>
                  {item.featured && (
                    <span className="text-[8px] font-bold tracking-widest uppercase px-2 py-1 rounded-full mb-2 inline-block"
                      style={{ background: '#F3E8D8', color: '#C68B59' }}>
                      Popular
                    </span>
                  )}
                  <p className="font-display font-bold text-[#101614] text-base mb-0.5 group-hover:text-[#6F4E37] transition-colors">
                    {item.nameEn}
                  </p>
                  <p className="font-ethiopic text-xs text-[#C68B59] mb-1.5">{item.nameAm}</p>
                  <p className="text-xs text-[#062D26]/45 font-light mb-2">{item.desc}</p>
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-sm text-[#C68B59]">{item.price}</p>
                    <p className="text-[9px] text-[#062D26]/30">{item.priceETB}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-4 p-3.5 rounded-xl"
              style={{ background: '#F3E8D8', border: '1px solid #C68B5920' }}>
              <p className="text-[9px] text-[#6F4E37]/60 font-medium tracking-wider uppercase text-center">
                All beverages non-alcoholic · Served daily 06:00 AM – 10:00 PM
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
