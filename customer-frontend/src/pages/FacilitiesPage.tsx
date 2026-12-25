import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { FacilityCard } from '../components/FacilityCard';
import { facilitiesData } from '../data/facilities';
import { BookingModal } from '../components/BookingModal';
import { Sparkles, ArrowRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export const FacilitiesPage: React.FC = () => {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#FAFAF8' }}>
      <Navbar onOpenBooking={() => setBookingModalOpen(true)} />

      {/* Hero */}
      <div ref={heroRef} className="relative overflow-hidden" style={{ height: 'clamp(500px, 65vh, 680px)' }}>
        <motion.div className="absolute inset-0" style={{ y: bgY }}>
          <img src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1800&q=90"
            alt="" aria-hidden="true" className="w-full h-full object-cover scale-110" />
          <div className="absolute inset-0"
            style={{ background: 'linear-gradient(160deg, rgba(6,45,38,0.8) 0%, rgba(6,45,38,0.5) 60%, rgba(0,0,0,0.65) 100%)' }} />
        </motion.div>

        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full mb-6"
              style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', backdropFilter: 'blur(12px)' }}>
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF76]" />
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-white/85">World-Class Amenities</span>
            </div>
            <h1 className="font-display font-bold text-white leading-[1.0] mb-5"
              style={{ fontSize: 'clamp(3rem, 6.5vw, 6rem)', letterSpacing: '-0.02em' }}>
              Exceptional
              <br />
              <em className="not-italic text-gold-gradient">Facilities.</em>
            </h1>
            <p className="text-base sm:text-lg text-white/60 max-w-xl mx-auto font-light leading-relaxed mb-8">
              From heated infinity pools and luxury spa treatments to Technogym fitness and 24/7 royal concierge service.
            </p>
            <button onClick={() => setBookingModalOpen(true)}
              className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full text-sm font-bold tracking-wide uppercase text-[#062D26] hover:-translate-y-0.5 transition-transform"
              style={{ background: 'linear-gradient(135deg, #D4AF76, #F5DEB3)', boxShadow: '0 8px 28px rgba(212,175,118,0.4)' }}>
              Book Your Stay
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-[#062D26]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 divide-x divide-white/8 py-5">
            {[
              { value: '6+', label: 'World-Class Facilities' },
              { value: '24/7', label: 'Guest Services' },
              { value: '5★', label: 'Forbes Rated' },
            ].map((s, i) => (
              <div key={i} className="text-center py-2">
                <p className="font-display font-bold text-[#D4AF76] text-2xl">{s.value}</p>
                <p className="text-[10px] text-white/40 font-semibold tracking-wider uppercase mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <main className="flex-1 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-7 h-px bg-[#B88646]" />
              <span className="text-[9px] font-bold tracking-[0.25em] uppercase text-[#B88646]">Included with Your Stay</span>
            </div>
            <h2 className="font-display font-bold text-[#062D26] leading-tight"
              style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)' }}>
              Everything You Need. Nothing You Don't.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilitiesData.map((facility, i) => (
              <motion.div key={facility.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: i * 0.08 }}>
                <FacilityCard facility={facility} />
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div className="mt-14 rounded-3xl p-10 sm:p-14 text-center"
            style={{ background: 'linear-gradient(135deg, #062D26 0%, #176B50 100%)' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}>
            <p className="text-[9px] font-bold tracking-[0.3em] uppercase text-[#D4AF76]/60 mb-3">All Included</p>
            <h3 className="font-display font-bold text-white text-2xl sm:text-3xl mb-3">
              All Facilities Accessible to Hotel Guests.
            </h3>
            <p className="text-[#E8DDCB]/50 font-light text-sm mb-8 max-w-md mx-auto">
              Every facility is included with your stay. Our concierge will help you schedule appointments and activities.
            </p>
            <button onClick={() => setBookingModalOpen(true)}
              className="btn-luxury inline-flex items-center gap-3 px-10 py-4 rounded-full text-sm font-bold tracking-wider uppercase cursor-pointer hover:-translate-y-0.5 transition-transform">
              Reserve Your Room
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </main>

      <Footer />
      <BookingModal isOpen={bookingModalOpen} onClose={() => setBookingModalOpen(false)} />
    </div>
  );
};
