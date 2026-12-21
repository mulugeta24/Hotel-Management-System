import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface SectionHeaderProps {
  label: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  label,
  title,
  subtitle,
  align = 'center',
  light = false,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const isCenter = align === 'center';

  return (
    <motion.div
      ref={ref}
      className={`mb-12 sm:mb-16 ${isCenter ? 'text-center mx-auto max-w-3xl' : 'max-w-2xl'}`}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
    >
      {/* Label */}
      <div className={`inline-flex items-center gap-2.5 mb-4 ${isCenter ? 'justify-center' : ''}`}>
        <span className={`w-7 h-px ${light ? 'bg-[#B88646]' : 'bg-[#D4AF76]'}`} />
        <span className={light ? 'section-label-dark' : 'section-label'}>{label}</span>
        <span className={`w-7 h-px ${light ? 'bg-[#B88646]' : 'bg-[#D4AF76]'}`} />
      </div>

      {/* Heading */}
      <h2
        className={`font-display font-bold tracking-tight leading-tight mb-4 ${
          light ? 'text-[#062D26]' : 'text-white'
        }`}
        style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)' }}
      >
        {title}
      </h2>

      {/* Gold accent line */}
      <motion.div
        className={`h-px w-16 ${isCenter ? 'mx-auto' : ''} mb-5 ${light ? 'bg-[#D4AF76]' : 'bg-[#D4AF76]/50'}`}
        initial={{ width: 0 }}
        animate={isInView ? { width: 64 } : {}}
        transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
      />

      {/* Subtitle */}
      {subtitle && (
        <p className={`text-base sm:text-lg font-light leading-relaxed ${light ? 'text-[#062D26]/65' : 'text-[#E8DDCB]/75'}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
