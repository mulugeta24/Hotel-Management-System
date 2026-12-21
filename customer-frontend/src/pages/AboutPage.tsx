import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { WelcomeSection } from '../components/WelcomeSection';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { BookingModal } from '../components/BookingModal';
import { Leaf } from 'lucide-react';
import { motion } from 'framer-motion';

export const AboutPage: React.FC = () => {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#101614] flex flex-col">
      <Navbar onOpenBooking={() => setBookingModalOpen(true)} />

      {/* Hero */}
      <div className="relative pt-32 pb-20 bg-[#FAF7F0] border-b border-[#E8DDCB] overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#E8DDCB]/40 pointer-events-none" style={{ clipPath: 'polygon(25% 0, 100% 0, 100% 100%, 0% 100%)' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#E8DDCB] shadow-sm text-xs font-bold text-[#B88646] mb-5 tracking-widest uppercase">
              <Leaf className="w-3.5 h-3.5" />
              Heritage &amp; Vision
            </div>
            <h1
              className="font-display font-bold text-[#062D26] leading-tight mb-4"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
            >
              About{' '}
              <em className="text-emerald-gradient not-italic">Habesha Grand</em>
            </h1>
            <p className="text-base sm:text-lg text-[#062D26]/60 max-w-2xl font-light leading-relaxed">
              Founded with a passion for timeless sophistication, Habesha Grand Hotel stands as a beacon of world-class luxury hospitality in East Africa.
            </p>
          </motion.div>
        </div>
      </div>

      <main className="flex-1">
        <WelcomeSection />
        <WhyChooseUs />
      </main>

      <Footer />
      <BookingModal isOpen={bookingModalOpen} onClose={() => setBookingModalOpen(false)} />
    </div>
  );
};
