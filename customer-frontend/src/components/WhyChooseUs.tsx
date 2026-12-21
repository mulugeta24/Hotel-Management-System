import React, { useRef } from 'react';
import { HeartHandshake, MapPin, BedDouble, ShieldCheck } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { motion, useInView } from 'framer-motion';

const pillars = [
  {
    icon: HeartHandshake,
    title: 'Personalized Service',
    description: 'Thoughtful hospitality designed around you — tailored itineraries and dedicated personal ambassador care.',
    badge: 'Bespoke Care',
    accent: 'bg-[#176B50]',
  },
  {
    icon: MapPin,
    title: 'Prime Location',
    description: 'Stay in the heart of Addis Ababa, steps from the most important diplomatic, cultural, and entertainment destinations.',
    badge: 'Heart of Addis',
    accent: 'bg-[#E87532]',
  },
  {
    icon: BedDouble,
    title: 'Exceptional Comfort',
    description: 'Every room is designed for restful slumber — soundproof, premium Italian linens, and bespoke pillow menus.',
    badge: 'Soundproof Serenity',
    accent: 'bg-[#D4AF76]',
  },
  {
    icon: ShieldCheck,
    title: 'Trusted Hospitality',
    description: 'Professional, secure, and world-certified five-star service from arrival to seamless departure.',
    badge: 'Five-Star Standard',
    accent: 'bg-[#176B50]',
  },
];

export const WhyChooseUs: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section className="py-24 sm:py-32 relative overflow-hidden bg-[#062D26]">
      {/* Decorative pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4AF76' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          label="The Habesha Grand Distinction"
          title="Why Discerning Travelers Choose Us"
          subtitle="A philosophy rooted in authentic human connection, understated elegance, and precision hospitality."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={idx}
                className="group relative bg-white/5 hover:bg-white/8 border border-white/8 hover:border-[#D4AF76]/40 rounded-2xl p-7 transition-all duration-400 flex flex-col overflow-hidden"
                initial={{ opacity: 0, y: 32 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: idx * 0.1 + 0.2, ease: [0.4, 0, 0.2, 1] }}
                whileHover={{ y: -4 }}
              >
                {/* Accent bar top */}
                <div className={`absolute top-0 left-0 right-0 h-0.5 ${pillar.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                {/* Icon */}
                <div className={`w-13 h-13 rounded-xl ${pillar.accent} flex items-center justify-center mb-6 shadow-lg`} style={{ width: '52px', height: '52px' }}>
                  <Icon className="w-6 h-6 text-white" />
                </div>

                <span className="section-label text-[#D4AF76]/60 mb-2">{pillar.badge}</span>

                <h3 className="text-lg font-display font-bold text-white group-hover:text-[#D4AF76] transition-colors mb-3">
                  {pillar.title}
                </h3>

                <p className="text-sm text-[#E8DDCB]/55 font-light leading-relaxed flex-1">
                  {pillar.description}
                </p>

                <div className="mt-5 pt-4 border-t border-white/8 flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#20C997]" />
                  <span className="text-[11px] text-[#20C997]/80 font-semibold">Guaranteed Excellence</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
