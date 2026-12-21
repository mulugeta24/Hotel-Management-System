import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { RoomCard } from '../components/RoomCard';
import type { Room } from '../data/rooms';
import { roomsData } from '../data/rooms';
import { BookingModal } from '../components/BookingModal';
import { RoomDetailModal } from '../components/RoomDetailModal';
import { SlidersHorizontal, BedDouble } from 'lucide-react';
import { motion } from 'framer-motion';

export const RoomsPage: React.FC = () => {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [filterCapacity, setFilterCapacity] = useState<string>('all');

  const filteredRooms = filterCapacity === 'all'
    ? roomsData
    : roomsData.filter(r => r.capacity.toLowerCase().includes(filterCapacity));

  const handleBook = (room: Room) => {
    setSelectedRoom(room);
    setBookingModalOpen(true);
  };

  const handleView = (room: Room) => {
    setSelectedRoom(room);
    setDetailModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#101614] flex flex-col">
      <Navbar onOpenBooking={() => setBookingModalOpen(true)} />

      {/* Page Hero */}
      <div className="relative pt-32 pb-20 bg-[#FAF7F0] border-b border-[#E8DDCB] overflow-hidden">
        {/* Soft warm sand shape */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[#E8DDCB]/50 pointer-events-none" style={{ clipPath: 'polygon(30% 0, 100% 0, 100% 100%, 0% 100%)' }} />
        <div className="absolute -bottom-1 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF76]/30 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#E8DDCB] shadow-sm text-xs font-bold text-[#B88646] mb-5 tracking-widest uppercase">
              <BedDouble className="w-3.5 h-3.5 text-[#B88646]" />
              Accommodations &amp; Suites
            </div>
            <h1
              className="font-display font-bold text-[#062D26] leading-tight mb-4"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
            >
              Rooms &amp;{' '}
              <em className="text-emerald-gradient not-italic">Suites</em>
            </h1>
            <p className="text-base sm:text-lg text-[#062D26]/60 max-w-2xl font-light leading-relaxed">
              Each of our 120+ rooms and signature suites is an oasis of silence, crafted with Italian marble, custom furnishings, and panoramic city vistas.
            </p>
          </motion.div>
        </div>
      </div>

      <main className="flex-1 py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Filter */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-6 border-b border-[#E8DDCB]">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B88646]">
            <SlidersHorizontal className="w-4 h-4" />
            Filter by Guests
          </div>
          <div className="flex gap-2 flex-wrap">
            {[
              { id: 'all', label: 'All Suites' },
              { id: '2', label: '2 Guests' },
              { id: '3', label: '3 Guests' },
              { id: '4', label: '4+ Guests' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setFilterCapacity(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold tracking-wider transition-all duration-200 cursor-pointer ${
                  filterCapacity === tab.id
                    ? 'gradient-royal-emerald text-[#D4AF76]'
                    : 'bg-white text-[#062D26]/70 border border-[#E8DDCB] hover:border-[#D4AF76]/50 hover:text-[#062D26]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRooms.map((room, i) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
            >
              <RoomCard room={room} onBookNow={handleBook} onViewDetails={handleView} />
            </motion.div>
          ))}
        </div>
      </main>

      <Footer />

      <BookingModal isOpen={bookingModalOpen} onClose={() => setBookingModalOpen(false)} selectedRoom={selectedRoom} />
      <RoomDetailModal room={selectedRoom} isOpen={detailModalOpen} onClose={() => setDetailModalOpen(false)} onBookNow={handleBook} />
    </div>
  );
};
