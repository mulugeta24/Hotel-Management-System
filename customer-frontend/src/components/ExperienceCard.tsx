import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Experience } from '../data/experiences';

interface ExperienceCardProps {
  experience: Experience;
  onSelect?: (experience: Experience) => void;
}

export const ExperienceCard: React.FC<ExperienceCardProps> = ({ experience, onSelect }) => {
  return (
    <div
      onClick={() => onSelect?.(experience)}
      className="group relative h-96 sm:h-[420px] rounded-2xl overflow-hidden cursor-pointer border border-white/8 shadow-xl transition-all duration-500 hover:shadow-[0_24px_60px_rgba(6,45,38,0.5)] flex flex-col justify-end p-6"
    >
      {/* Background */}
      <img
        src={experience.image}
        alt={experience.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        loading="lazy"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#062D26] via-[#062D26]/50 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-500" />

      {/* Tag */}
      <div className="absolute top-4 left-4 z-10">
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-dark border border-[#D4AF76]/30 text-[10px] font-bold text-[#D4AF76] tracking-wider uppercase">
          {experience.tag}
        </span>
      </div>

      {/* Arrow */}
      <div className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full glass-dark border border-[#D4AF76]/25 flex items-center justify-center text-[#D4AF76]/60 group-hover:bg-[#D4AF76] group-hover:border-[#D4AF76] group-hover:text-[#062D26] transition-all duration-300">
        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>

      {/* Content */}
      <div className="relative z-10 transform transition-transform duration-500 group-hover:-translate-y-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#D4AF76]/80 uppercase tracking-wider mb-2">
          <span>{experience.category}</span>
          <span className="text-white/20">•</span>
          <span className="text-[#E8DDCB]/50 font-normal normal-case">{experience.duration}</span>
        </div>

        <h3 className="text-xl sm:text-2xl font-display font-bold text-white group-hover:text-[#D4AF76] transition-colors mb-2 leading-tight">
          {experience.title}
        </h3>

        <p className="text-sm text-[#E8DDCB]/65 font-light leading-relaxed line-clamp-2 group-hover:line-clamp-none transition-all duration-300">
          {experience.description}
        </p>

        {/* Animated gold line */}
        <div className="mt-4 h-px w-10 bg-[#D4AF76] group-hover:w-full transition-all duration-500" />
      </div>
    </div>
  );
};
