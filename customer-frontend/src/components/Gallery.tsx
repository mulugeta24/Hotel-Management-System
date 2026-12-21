import React, { useState, useRef } from 'react';
import { Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { GalleryItem } from '../data/gallery';
import { galleryData } from '../data/gallery';
import { SectionHeader } from './SectionHeader';
import { motion, AnimatePresence, useInView } from 'framer-motion';

export const Gallery: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  const categories = ['All', 'Exterior', 'Lobby', 'Rooms', 'Restaurant', 'Pool', 'Spa', 'Events', 'Ethiopian Food', 'Coffee', 'Beverages', 'Weddings', 'People & Lifestyle'];

  const filteredItems = selectedFilter === 'All'
    ? galleryData
    : galleryData.filter((item) => item.category === selectedFilter);

  const openLightbox = (item: GalleryItem) => {
    const index = galleryData.findIndex((g) => g.id === item.id);
    if (index !== -1) setActiveLightboxIndex(index);
  };

  const closeLightbox = () => setActiveLightboxIndex(null);

  const nextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (activeLightboxIndex !== null)
      setActiveLightboxIndex((activeLightboxIndex + 1) % galleryData.length);
  };

  const prevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (activeLightboxIndex !== null)
      setActiveLightboxIndex((activeLightboxIndex - 1 + galleryData.length) % galleryData.length);
  };

  return (
    <section ref={ref} className="py-24 bg-[#E8DDCB]/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Curated Perspectives"
          title="Visual Moments of Habesha Grand"
          subtitle="A glimpse into the architectural majesty, tranquil sanctuaries, and world-class atmosphere awaiting your visit."
          light
        />

        {/* Category Filters */}
        <div className="flex items-center justify-center flex-wrap gap-2 sm:gap-2.5 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedFilter(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold tracking-wider transition-all duration-300 cursor-pointer ${
                selectedFilter === cat
                  ? 'gradient-royal-emerald text-[#D4AF76] shadow-[0_0_20px_rgba(23,107,80,0.3)]'
                  : 'bg-white text-[#062D26]/70 hover:text-[#062D26] border border-[#E8DDCB] hover:border-[#D4AF76]/50 shadow-sm'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-12 gap-3 sm:gap-4 auto-rows-[220px] sm:auto-rows-[260px]">
          <AnimatePresence>
            {filteredItems.map((item, i) => (
              <motion.div
                key={item.id}
                onClick={() => openLightbox(item)}
                className={`group relative rounded-2xl overflow-hidden cursor-pointer border border-[#E8DDCB] hover:border-[#D4AF76]/50 shadow-md hover:shadow-xl ${
                  selectedFilter === 'All' ? item.spanClass : 'col-span-12 sm:col-span-6 md:col-span-4'
                }`}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: Math.min(i * 0.06, 0.4) }}
                layout
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  loading="lazy"
                />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-[#062D26]/75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5 sm:p-6">
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-[#D4AF76] glass-dark px-3 py-1.5 rounded-full border border-[#D4AF76]/30">
                      {item.category}
                    </span>
                    <div className="w-9 h-9 rounded-full gradient-golden-luxury text-[#062D26] flex items-center justify-center shadow-lg">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-base font-display font-bold text-white mb-1">{item.title}</h3>
                    <p className="text-xs text-[#E8DDCB]/70 font-light line-clamp-2">{item.caption}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {activeLightboxIndex !== null && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-5 right-5 w-11 h-11 rounded-full glass-dark border border-[#D4AF76]/40 text-white hover:text-[#D4AF76] flex items-center justify-center transition-colors z-50 cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              onClick={prevImage}
              className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full glass-dark border border-[#D4AF76]/30 text-white hover:text-[#D4AF76] flex items-center justify-center transition-colors z-50 cursor-pointer"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full glass-dark border border-[#D4AF76]/30 text-white hover:text-[#D4AF76] flex items-center justify-center transition-colors z-50 cursor-pointer"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <motion.div
              className="max-w-4xl w-full bg-[#101614] border border-[#D4AF76]/25 rounded-2xl overflow-hidden shadow-2xl"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="max-h-[65vh] overflow-hidden bg-black flex items-center justify-center">
                <img
                  src={galleryData[activeLightboxIndex].image}
                  alt={galleryData[activeLightboxIndex].title}
                  className="w-full h-auto max-h-[65vh] object-contain"
                />
              </div>

              <div className="p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-[#D4AF76]/15">
                <div>
                  <span className="section-label text-[#D4AF76]/70 block mb-1">
                    {galleryData[activeLightboxIndex].category} · {activeLightboxIndex + 1} of {galleryData.length}
                  </span>
                  <h3 className="text-xl font-display font-bold text-white">
                    {galleryData[activeLightboxIndex].title}
                  </h3>
                  <p className="text-sm text-[#E8DDCB]/55 font-light mt-1">
                    {galleryData[activeLightboxIndex].caption}
                  </p>
                </div>
                <a
                  href="#booking-widget-section"
                  onClick={closeLightbox}
                  className="btn-luxury px-5 py-2.5 rounded-full text-xs font-bold shrink-0 cursor-pointer"
                >
                  Book This Experience
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
