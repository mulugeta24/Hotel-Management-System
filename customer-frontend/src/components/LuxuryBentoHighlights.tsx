import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Award, Car, Sparkles, Wine } from 'lucide-react';
import { Link } from 'react-router-dom';

export const LuxuryBentoHighlights: React.FC = () => {
  return (
    <section className="py-20 sm:py-24 bg-[#062D26] text-white relative overflow-hidden">
      {/* Subtle Ambient Glows */}
      <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#176B50]/25 blur-[90px] pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#D4AF76]/15 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.22em] text-[#D4AF76] uppercase mb-3">
              <Sparkles className="h-3.5 w-3.5" />
              The Habesha Grand Standard
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight">
              Beyond a Stay — A Complete Sanctuary
            </h2>
          </div>
          <p className="max-w-md text-sm text-white/70 font-light leading-relaxed">
            From rooftop mixology and rare vintage cellars to private diplomatic transfers, every detail is choreographed around your comfort.
          </p>
        </div>

        {/* Modern Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Card 1: Rooftop Bar & Wine Cellar */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-7 group relative overflow-hidden rounded-3xl border border-white/10 bg-[#0A382E] min-h-[300px] flex flex-col justify-end p-7"
          >
            <img
              src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=80"
              alt="Zuri Rooftop Bar & Wine Cellar"
              className="absolute inset-0 h-full w-full object-cover opacity-50 transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#041F1A] via-[#062D26]/60 to-transparent" />
            <div className="relative z-10">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF76]/20 border border-[#D4AF76]/40 px-3 py-1 text-[10.5px] font-bold tracking-wider text-[#F5DEB3] uppercase mb-3">
                <Wine className="h-3.5 w-3.5" />
                Zuri Rooftop Bar &amp; Cellar
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2">
                Fine Wines, Single Malts &amp; Royal Tej
              </h3>
              <p className="text-sm text-white/75 max-w-lg mb-4">
                Savor aged Macallan, Rift Valley Reserve vintages, and artisanal honey tej under the Addis Ababa skyline.
              </p>
              <Link
                to="/dining#bar"
                className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-[#D4AF76] hover:text-white transition"
              >
                Explore Bar &amp; Cellar <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>

          {/* Card 2: Private Chauffeur & Concierge */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-5 group relative overflow-hidden rounded-3xl border border-white/10 bg-[#0D3F34] min-h-[300px] flex flex-col justify-between p-7"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D4AF76]/15 text-[#D4AF76] border border-[#D4AF76]/30">
                <Car className="h-6 w-6" />
              </div>
              <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-[#20C997]">
                15 mins from ADD
              </span>
            </div>

            <div className="mt-8">
              <h3 className="font-display text-2xl font-bold text-white mb-2">
                Diplomatic Chauffeur &amp; Fast-Track
              </h3>
              <p className="text-sm text-white/70 leading-relaxed mb-5">
                Seamless VIP arrivals from Bole International Airport with our private executive fleet and in-vehicle check-in.
              </p>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-[#D4AF76] hover:text-white transition"
              >
                View Guest Services <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>

          {/* Card 3: Stats Strip */}
          <div className="md:col-span-12 grid grid-cols-2 lg:grid-cols-4 gap-4 pt-1">
            {[
              { value: '4.96 ★', label: 'Guest Rating', sub: 'Verified luxury stays' },
              { value: '100+', label: 'Suites & Villas', sub: 'Panoramic city views' },
              { value: '36+', label: 'Signature Dishes', sub: 'Ethiopian & global cuisine' },
              { value: '24/7', label: 'Butler & Concierge', sub: 'Instant digital service' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 backdrop-blur-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl sm:text-3xl font-bold text-[#D4AF76]">
                    {stat.value}
                  </span>
                  <Award className="h-4 w-4 text-[#20C997]/70" />
                </div>
                <p className="mt-1 text-xs font-bold tracking-wider uppercase text-white">
                  {stat.label}
                </p>
                <p className="text-[11px] text-white/55">{stat.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
