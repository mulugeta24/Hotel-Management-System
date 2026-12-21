import React, { useState, useRef } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import type { Testimonial } from '../data/testimonials';
import { testimonialsData } from '../data/testimonials';
import { SectionHeader } from './SectionHeader';
import { motion, AnimatePresence, useInView } from 'framer-motion';

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);

  return (
    <section
      ref={ref}
      className="py-24 sm:py-32 relative overflow-hidden bg-[#FAF7F0]"
    >
      {/* Sand diagonal background */}
      <div
        className="absolute inset-0 opacity-50 pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, #E8DDCB 0%, #FAF7F0 60%, #FFFFFF 100%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          label="Real Guest Experiences"
          title="What Our Guests Say"
          subtitle="Honest impressions from travelers, dignitaries, and global connoisseurs who have made Habesha Grand their home away from home."
          light
        />

        {/* Desktop grid */}
        <div className="hidden lg:grid grid-cols-3 gap-8">
          {testimonialsData.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 32 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.12 + 0.2 }}
            >
              <TestimonialCardItem item={item} />
            </motion.div>
          ))}
        </div>

        {/* Mobile/tablet carousel */}
        <div className="lg:hidden max-w-xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4 }}
            >
              <TestimonialCardItem item={testimonialsData[currentIndex]} />
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-between mt-6">
            <div className="flex gap-2">
              {testimonialsData.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === currentIndex ? 'w-8 bg-[#176B50]' : 'w-1.5 bg-[#B88646]/30 hover:bg-[#B88646]/60'
                  }`}
                  aria-label={`Slide ${idx + 1}`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full border border-[#D4AF76]/40 bg-white text-[#062D26] hover:bg-[#062D26] hover:text-white flex items-center justify-center transition-colors cursor-pointer shadow-sm"
                aria-label="Previous"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={next}
                className="w-10 h-10 rounded-full border border-[#D4AF76]/40 bg-white text-[#062D26] hover:bg-[#062D26] hover:text-white flex items-center justify-center transition-colors cursor-pointer shadow-sm"
                aria-label="Next"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const TestimonialCardItem: React.FC<{ item: Testimonial }> = ({ item }) => (
  <div className="bg-white rounded-2xl p-7 border border-[#E8DDCB] shadow-[0_4px_24px_rgba(6,45,38,0.07)] hover:shadow-[0_12px_40px_rgba(6,45,38,0.12)] hover:border-[#D4AF76]/50 transition-all duration-300 relative group flex flex-col h-full">
    {/* Large quote mark */}
    <Quote className="absolute top-5 right-5 w-10 h-10 text-[#E8DDCB] group-hover:text-[#D4AF76]/30 transition-colors pointer-events-none" />

    {/* Stars */}
    <div className="flex items-center gap-1 mb-5">
      {[...Array(item.rating)].map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-[#D4AF76] text-[#D4AF76]" />
      ))}
      <span className="text-xs font-semibold text-[#062D26]/50 ml-2">5.0</span>
    </div>

    {/* Quote */}
    <p className="text-base text-[#062D26]/70 font-light italic leading-relaxed mb-6 flex-1">
      "{item.quote}"
    </p>

    {/* Guest */}
    <div className="pt-5 border-t border-[#E8DDCB] flex items-center gap-3.5">
      <img
        src={item.avatar}
        alt={item.name}
        className="w-12 h-12 rounded-full object-cover border-2 border-[#D4AF76]/40"
        loading="lazy"
      />
      <div>
        <div className="flex items-center gap-1.5">
          <h4 className="text-sm font-bold text-[#062D26]">{item.name}</h4>
          <CheckCircle2 className="w-3.5 h-3.5 text-[#20C997]" />
        </div>
        <p className="text-xs text-[#B88646] font-semibold">{item.location}</p>
        <p className="text-[11px] text-[#062D26]/45 font-light mt-0.5">{item.stayType}</p>
      </div>
    </div>
  </div>
);
