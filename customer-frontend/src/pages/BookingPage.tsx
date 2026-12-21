import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { BookingWidget } from '../components/BookingWidget';
import { roomsData } from '../data/rooms';
import type { Room } from '../data/rooms';
import { BookingModal } from '../components/BookingModal';
import { RoomCard } from '../components/RoomCard';
import { RoomDetailModal } from '../components/RoomDetailModal';
import { Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

export const BookingPage: React.FC = () => {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [detailModalOpen, setDetailModalOpen] = useState(false);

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

      {/* Hero */}
      <div className="relative pt-32 pb-24 bg-[#062D26] overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4AF76' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark border border-[#D4AF76]/30 text-xs font-bold text-[#D4AF76] mb-5 tracking-widest uppercase">
              <Calendar className="w-3.5 h-3.5" />
              Direct Reservation Portal
            </div>
            <h1
              className="font-display font-bold text-white leading-tight mb-4"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
            >
              Book Your{' '}
              <em className="text-gold-gradient not-italic">Stay</em>
            </h1>
            <p className="text-base sm:text-lg text-[#E8DDCB]/65 max-w-2xl mx-auto font-light leading-relaxed">
              Select your preferred dates and explore our available luxury suites with best rate guarantees.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Booking Widget */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 mb-16">
        <BookingWidget onSearch={() => setBookingModalOpen(true)} />
      </div>

      <main className="flex-1 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <h2 className="text-2xl font-display font-bold text-[#062D26] mb-8 text-center">
          Available Suites for Selection
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {roomsData.map((room, i) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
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
