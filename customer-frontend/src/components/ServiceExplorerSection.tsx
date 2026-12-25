import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, BedDouble, Utensils, Coffee, Waves, Heart, Building2, Car, ShieldCheck } from 'lucide-react';
import { hotelServicesData, serviceCategoryMeta, type ServiceCategory } from '../data/services';
import { useReducedMotion } from '../hooks/useReducedMotion';

const CATEGORY_ICONS: Record<ServiceCategory, React.ElementType> = {
  stay: BedDouble,
  dine: Utensils,
  drink: Coffee,
  relax: Waves,
  celebrate: Heart,
  meet: Building2,
  travel: Car,
  guest: ShieldCheck,
};

export const ServiceExplorerSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('stay');
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const rm = useReducedMotion();

  const meta = serviceCategoryMeta[activeCategory];
  const services = hotelServicesData.filter((s) => s.category === activeCategory && s.isAvailable);
  const featured = services.find((s) => s.isFeatured) || services[0];

  const categories = Object.keys(serviceCategoryMeta) as ServiceCategory[];

  return (
    <section ref={ref} className="relative py-24 sm:py-32 overflow-hidden" style={{ background: '#FAFAF8' }} aria-label="Hotel Service Explorer">
      {/* Soft background accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full pointer-events-none opacity-40"
        style={{ background: 'linear-gradient(to left, #E8DDCB, transparent)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <motion.div
          className="mb-14"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-2.5 mb-4">
            <span className="w-7 h-px bg-[#B88646]" />
            <span className="section-label-dark">Complete Hotel Services</span>
          </div>
          <h2 className="font-display font-bold text-[#062D26] leading-tight mb-3"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}>
            Everything You Need.{' '}
            <em className="text-emerald-gradient not-italic">Everything You Deserve.</em>
          </h2>
          <p className="text-[#062D26]/55 text-base font-light max-w-xl leading-relaxed">
            Discover a complete world of comfort, authentic flavors, relaxation, celebration, and exceptional hospitality.
          </p>
        </motion.div>

        {/* Category tabs */}
        <motion.div
          className="flex flex-wrap gap-2 mb-10"
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {categories.map((cat) => {
            const m = serviceCategoryMeta[cat];
            const Icon = CATEGORY_ICONS[cat];
            const isActive = cat === activeCategory;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold tracking-wide transition-all duration-300 cursor-pointer border ${
                  isActive
                    ? 'text-white border-transparent shadow-md'
                    : 'bg-white text-[#062D26]/65 border-[#E8DDCB] hover:border-[#D4AF76]/40'
                }`}
                style={isActive ? { background: `linear-gradient(135deg, #062D26, #176B50)`, borderColor: 'transparent' } : {}}
              >
                <Icon className="w-3.5 h-3.5" />
                {m.label}
              </button>
            );
          })}
        </motion.div>

        {/* Main explorer layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left: featured service large card */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {featured && (
                <motion.div
                  key={featured.id}
                  className="relative rounded-3xl overflow-hidden border border-[#E8DDCB] shadow-[0_8px_40px_rgba(6,45,38,0.1)] group"
                  initial={{ opacity: 0, scale: rm ? 1 : 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: rm ? 1 : 0.97 }}
                  transition={{ duration: 0.55 }}
                >
                  <div className="relative h-72 sm:h-96 overflow-hidden">
                    <img
                      src={featured.image}
                      alt={featured.nameEn}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#062D26]/75 via-transparent to-transparent" />

                    <div className="absolute top-4 left-4">
                      <span className="text-[9px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full"
                        style={{ background: `${meta.color}20`, color: meta.color, border: `1px solid ${meta.color}30` }}>
                        {meta.label}
                      </span>
                    </div>

                    <div className="absolute bottom-5 left-5 right-5">
                      <h3 className="font-display font-bold text-white text-2xl mb-1">{featured.nameEn}</h3>
                      <p className="font-ethiopic text-sm mb-2" style={{ color: meta.color }}>{featured.nameAm}</p>
                      {featured.hours && (
                        <span className="text-[9px] text-white/50 font-medium tracking-wider uppercase">
                          Hours: {featured.hours}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-6 bg-white">
                    <p className="text-[#062D26]/65 text-sm font-light leading-relaxed mb-4">{featured.description}</p>

                    <div className="grid grid-cols-2 gap-2 mb-5">
                      {featured.features.slice(0, 4).map((f) => (
                        <div key={f} className="flex items-center gap-2 text-xs text-[#062D26]/65 font-medium">
                          <div className="w-1.5 h-1.5 rounded-full gradient-royal-emerald shrink-0" />
                          {f}
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      {featured.priceFrom && (
                        <div>
                          <p className="text-[9px] text-[#062D26]/40 uppercase tracking-wider">From</p>
                          <p className="font-display font-bold text-[#176B50] text-xl">{featured.priceFrom}</p>
                          {featured.priceFromETB && <p className="text-[10px] text-[#062D26]/40">{featured.priceFromETB}</p>}
                        </div>
                      )}
                      <Link
                        to={featured.ctaLink}
                        className="btn-primary px-5 py-2.5 rounded-full text-xs font-bold tracking-wider flex items-center gap-2 group/btn ml-auto"
                      >
                        {featured.cta}
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right: service list */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory + '-list'}
                className="space-y-3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.45 }}
              >
                <div className="mb-5">
                  <h4 className="font-display font-bold text-[#062D26] text-xl mb-1">{meta.label} Services</h4>
                  <p className="text-[#062D26]/55 text-sm font-light">{meta.description}</p>
                </div>

                {services.map((svc, i) => {
                  const Icon = CATEGORY_ICONS[svc.category];
                  return (
                    <motion.div
                      key={svc.id}
                      className="bg-white rounded-xl border border-[#E8DDCB] hover:border-[#D4AF76]/50 p-4 hover:shadow-sm transition-all duration-300 group flex items-start gap-3"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: i * 0.07 }}
                      whileHover={rm ? {} : { x: 3 }}
                    >
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                        style={{ background: `${meta.color}15` }}>
                        <Icon className="w-4 h-4" style={{ color: meta.color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-sm font-bold text-[#062D26] group-hover:text-[#176B50] transition-colors">{svc.nameEn}</p>
                            <p className="text-[10px] font-ethiopic text-[#062D26]/45 mt-0.5">{svc.nameAm}</p>
                          </div>
                          {svc.priceFrom && (
                            <span className="text-xs font-bold shrink-0" style={{ color: meta.color }}>{svc.priceFrom}</span>
                          )}
                        </div>
                        <p className="text-xs text-[#062D26]/55 font-light mt-1 line-clamp-2">{svc.description}</p>
                      </div>
                    </motion.div>
                  );
                })}

                {services.length === 0 && (
                  <div className="text-center py-8 text-[#062D26]/40 text-sm">
                    Contact our concierge for personalised assistance.
                  </div>
                )}

                <Link to="/services" className="btn-secondary-dark w-full py-3 rounded-xl text-xs font-bold tracking-wider flex items-center justify-center gap-2 group mt-2">
                  <span>Explore All {meta.label} Services</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};
