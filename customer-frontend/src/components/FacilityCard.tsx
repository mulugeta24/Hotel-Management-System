import React from 'react';
import { Sparkles, UtensilsCrossed, Waves, Dumbbell, ShieldCheck, Wifi, Clock } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { Facility } from '../data/facilities';
import { motion } from 'framer-motion';

interface FacilityCardProps {
  facility: Facility;
}

const iconMap: Record<string, LucideIcon> = {
  Sparkles, UtensilsCrossed, Waves, Dumbbell, ShieldCheck, Wifi,
};

export const FacilityCard: React.FC<FacilityCardProps> = ({ facility }) => {
  const IconComponent = iconMap[facility.iconName] || Sparkles;

  return (
    <motion.div
      className="group relative bg-white hover:bg-[#FAF7F0] border border-[#E8DDCB] hover:border-[#D4AF76]/50 rounded-2xl p-7 transition-all duration-300 shadow-sm hover:shadow-[0_12px_40px_rgba(6,45,38,0.1)] flex flex-col overflow-hidden"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
    >
      {/* Top gold bar on hover */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#D4AF76] to-[#F5DEB3] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div>
        <div className="flex items-center justify-between mb-5">
          <div className="w-14 h-14 rounded-xl gradient-royal-emerald flex items-center justify-center text-white shadow-lg group-hover:shadow-[0_0_20px_rgba(23,107,80,0.3)] transition-shadow duration-300">
            <IconComponent className="w-7 h-7" />
          </div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#062D26]/50 bg-[#FAF7F0] px-3 py-1 rounded-full border border-[#E8DDCB]">
            <Clock className="w-3 h-3 text-[#B88646]" />
            {facility.hours}
          </span>
        </div>

        <h3 className="text-xl font-display font-bold text-[#062D26] group-hover:text-[#176B50] transition-colors mb-1.5">
          {facility.title}
        </h3>
        <p className="section-label-dark mb-3">{facility.tagline}</p>
        <p className="text-sm text-[#062D26]/60 font-light leading-relaxed mb-5">
          {facility.description}
        </p>
      </div>

      <div className="pt-4 border-t border-[#E8DDCB] flex items-center gap-2 text-xs text-[#176B50] font-semibold">
        <div className="w-1.5 h-1.5 rounded-full bg-[#20C997]" />
        {facility.highlight}
      </div>
    </motion.div>
  );
};
