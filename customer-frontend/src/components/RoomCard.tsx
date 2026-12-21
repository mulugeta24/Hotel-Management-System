import React from 'react';
import { Users, Bed, Maximize2, ArrowUpRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Room } from '../data/rooms';

interface RoomCardProps {
  room: Room;
  onBookNow: (room: Room) => void;
  onViewDetails?: (room: Room) => void;
}

export const RoomCard: React.FC<RoomCardProps> = ({ room, onBookNow, onViewDetails }) => {
  return (
    <motion.div
      className="group relative bg-white rounded-2xl overflow-hidden border border-[#E8DDCB] hover:border-[#D4AF76]/60 shadow-[0_4px_24px_rgba(6,45,38,0.08)] hover:shadow-[0_16px_48px_rgba(6,45,38,0.16)] transition-all duration-500 flex flex-col"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
    >
      {/* Image */}
      <div className="relative h-60 sm:h-72 overflow-hidden">
        <img
          src={room.image}
          alt={room.name}
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
          style={{ transform: 'scale(1)' }}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#062D26]/60 via-transparent to-transparent" />

        {/* Rating */}
        <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-pearl border border-[#D4AF76]/30 text-xs font-semibold text-[#062D26]">
          <Star className="w-3.5 h-3.5 fill-[#D4AF76] text-[#D4AF76]" />
          <span>{room.rating.toFixed(2)}</span>
          <span className="text-[#062D26]/50 font-normal">({room.reviewsCount})</span>
        </div>

        {/* Price */}
        <div className="absolute bottom-4 right-4 glass-dark px-3.5 py-2 rounded-xl border border-[#D4AF76]/30 text-right">
          <span className="text-[9px] uppercase tracking-wider text-[#D4AF76]/70 block">From</span>
          <span className="text-xl font-display font-bold text-[#D4AF76]">${room.pricePerNight}</span>
          <span className="text-xs text-white/50 font-light"> / night</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex-1">
          <h3 className="text-xl font-display font-bold text-[#062D26] group-hover:text-[#176B50] transition-colors mb-1.5">
            {room.name}
          </h3>
          <p className="text-xs font-bold text-[#B88646] tracking-wider uppercase mb-3">
            {room.tagline}
          </p>
          <p className="text-sm text-[#062D26]/60 font-light line-clamp-2 mb-5">
            {room.description}
          </p>

          {/* Specs */}
          <div className="grid grid-cols-3 gap-2 py-3 px-3 bg-[#FAF7F0] rounded-xl border border-[#E8DDCB] mb-5 text-center">
            {[
              { Icon: Users, label: room.capacity },
              { Icon: Bed, label: room.bedType },
              { Icon: Maximize2, label: room.size },
            ].map(({ Icon, label }, i) => (
              <div key={i} className={`flex flex-col items-center ${i > 0 ? 'border-l border-[#E8DDCB]' : ''}`}>
                <Icon className="w-4 h-4 text-[#B88646] mb-1" />
                <span className="text-[11px] font-semibold text-[#062D26]/70 leading-tight">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[#E8DDCB]">
          <Link
            to={`/rooms/${room.id}`}
            onClick={(e) => {
              if (onViewDetails) { e.preventDefault(); onViewDetails(room); }
            }}
            className="btn-secondary-dark py-2.5 px-3 rounded-xl text-xs font-bold tracking-wider flex items-center justify-center gap-1.5"
          >
            <span>View Room</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <button
            onClick={() => onBookNow(room)}
            className="btn-primary py-2.5 px-3 rounded-xl text-xs font-bold tracking-wider flex items-center justify-center cursor-pointer"
          >
            Book Now
          </button>
        </div>
      </div>
    </motion.div>
  );
};
