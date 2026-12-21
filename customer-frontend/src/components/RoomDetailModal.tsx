import React, { useState } from 'react';
import { X, Users, Bed, Maximize2, Check, Star, Calendar } from 'lucide-react';
import type { Room } from '../data/rooms';
import { motion, AnimatePresence } from 'framer-motion';

interface RoomDetailModalProps {
  room: Room | null;
  isOpen: boolean;
  onClose: () => void;
  onBookNow: (room: Room) => void;
}

export const RoomDetailModal: React.FC<RoomDetailModalProps> = ({ room, isOpen, onClose, onBookNow }) => {
  const [selectedImgIndex, setSelectedImgIndex] = useState(0);

  if (!isOpen || !room) return null;

  const galleryImages = room.gallery && room.gallery.length > 0 ? room.gallery : [room.image];

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="relative w-full max-w-4xl bg-white border border-[#E8DDCB] rounded-3xl shadow-2xl overflow-hidden my-8"
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full glass-pearl border border-[#E8DDCB] text-[#062D26]/60 hover:text-[#062D26] flex items-center justify-center transition-colors cursor-pointer shadow-sm"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Image */}
          <div className="relative h-64 sm:h-80 bg-[#E8DDCB] overflow-hidden">
            <motion.img
              key={selectedImgIndex}
              src={galleryImages[selectedImgIndex]}
              alt={room.name}
              className="w-full h-full object-cover"
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#062D26]/40 via-transparent to-transparent" />

            {/* Thumbs */}
            {galleryImages.length > 1 && (
              <div className="absolute bottom-4 left-5 flex gap-2 z-10">
                {galleryImages.map((img, i) => (
                  <button key={i} onClick={() => setSelectedImgIndex(i)}
                    className={`w-14 h-10 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                      selectedImgIndex === i ? 'border-[#D4AF76] scale-105' : 'border-white/50 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="thumb" className="w-full h-full object-cover" loading="lazy" />
                  </button>
                ))}
              </div>
            )}

            <div className="absolute top-4 left-5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-pearl border border-[#D4AF76]/30 text-xs font-semibold text-[#062D26]">
              <Star className="w-3.5 h-3.5 fill-[#D4AF76] text-[#D4AF76]" />
              {room.rating.toFixed(2)} ({room.reviewsCount} reviews)
            </div>
          </div>

          {/* Body */}
          <div className="p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E8DDCB]">
              <div>
                <span className="section-label-dark block mb-1">{room.tagline}</span>
                <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#062D26]">{room.name}</h3>
              </div>
              <div className="text-left sm:text-right shrink-0">
                <span className="text-xs text-[#062D26]/50 block">From</span>
                <span className="text-3xl font-display font-bold text-[#176B50]">${room.pricePerNight}</span>
                <span className="text-xs text-[#062D26]/50"> / night</span>
              </div>
            </div>

            {/* Specs */}
            <div className="grid grid-cols-3 gap-3 py-4 my-5 bg-[#FAF7F0] rounded-2xl border border-[#E8DDCB] text-center">
              {[
                { icon: Users, label: 'Capacity', val: room.capacity },
                { icon: Bed, label: 'Bedding', val: room.bedType },
                { icon: Maximize2, label: 'Room Size', val: room.size },
              ].map(({ icon: Icon, label, val }, i) => (
                <div key={label} className={i > 0 ? 'border-l border-[#E8DDCB]' : ''}>
                  <Icon className="w-4 h-4 text-[#B88646] mx-auto mb-1" />
                  <p className="text-[10px] text-[#062D26]/50 font-medium">{label}</p>
                  <p className="text-sm font-bold text-[#062D26]">{val}</p>
                </div>
              ))}
            </div>

            <div className="mb-5">
              <h4 className="section-label-dark mb-2">Description</h4>
              <p className="text-sm text-[#062D26]/65 font-light leading-relaxed">{room.description}</p>
            </div>

            <div className="mb-7">
              <h4 className="section-label-dark mb-3">Suite Privileges &amp; Amenities</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {room.amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-xs text-[#062D26]/70 bg-[#FAF7F0] p-3 rounded-xl border border-[#E8DDCB] font-medium">
                    <div className="w-5 h-5 rounded-full gradient-royal-emerald flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    {amenity}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-5 border-t border-[#E8DDCB]">
              <button
                onClick={() => { onClose(); onBookNow(room); }}
                className="btn-primary w-full py-4 rounded-xl text-sm font-bold tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer shadow-lg"
              >
                <Calendar className="w-4 h-4" />
                Book This Suite Now
              </button>
              <button
                onClick={onClose}
                className="btn-secondary-dark px-6 py-4 rounded-xl text-sm font-semibold tracking-wider cursor-pointer whitespace-nowrap"
              >
                Close
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
