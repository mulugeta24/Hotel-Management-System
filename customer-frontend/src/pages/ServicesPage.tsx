import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { BookingModal } from '../components/BookingModal';
import { ServiceExplorerSection } from '../components/ServiceExplorerSection';
import { motion } from 'framer-motion';
import { Layers } from 'lucide-react';

export const ServicesPage: React.FC = () => {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#101614] flex flex-col">
      <Navbar onOpenBooking={() => setBookingModalOpen(true)} />

      {/* Hero */}
      <div className="relative pt-32 pb-20 bg-[#062D26] overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4AF76' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark border border-[#D4AF76]/30 text-xs font-bold text-[#D4AF76] mb-5 tracking-widest uppercase">
              <Layers className="w-3.5 h-3.5" />
              Hotel Services
            </div>
            <h1 className="font-display font-bold text-white leading-tight mb-4"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}>
              Everything You Need.
              <br />
              <em className="text-gold-gradient not-italic">Everything You Deserve.</em>
            </h1>
            <p className="text-base sm:text-lg text-[#E8DDCB]/65 max-w-2xl font-light leading-relaxed">
              Discover a complete world of comfort, authentic flavors, relaxation, celebration, and exceptional hospitality at Habesha Grand Hotel.
            </p>
          </motion.div>
        </div>
      </div>

      <main className="flex-1">
        <ServiceExplorerSection />
      </main>

      <Footer />
      <BookingModal isOpen={bookingModalOpen} onClose={() => setBookingModalOpen(false)} />
    </div>
  );
};
