import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { SpecialOffer } from '../components/SpecialOffer';
import { BookingModal } from '../components/BookingModal';
import { Gift } from 'lucide-react';
import { motion } from 'framer-motion';

const seasonalOffers = [
  {
    title: 'Extended Stay Luxury Sanctuary',
    badge: 'Save 25%',
    desc: 'Reserve 3 or more consecutive nights and enjoy complimentary suite upgrade, daily breakfast, and $100 spa credit.',
    code: 'HABESHAEXTEND',
    accent: 'bg-[#176B50]',
  },
  {
    title: 'Romance & Skyline Package',
    badge: 'Champagne Included',
    desc: 'Chilled Dom Pérignon, bespoke rose petal bath ritual, candlelit 5-course dinner, and guaranteed late check-out.',
    code: 'HABESHAROMANCE',
    accent: 'bg-[#D4AF76]',
  },
  {
    title: 'Diplomatic & Executive Package',
    badge: 'VIP Club Lounge',
    desc: 'Roundtrip luxury Mercedes S-Class transfer, unlimited club lounge access, and private boardroom hours included.',
    code: 'HABESHADIPLOMAT',
    accent: 'bg-[#062D26]',
  },
];

export const OffersPage: React.FC = () => {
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
              <Gift className="w-3.5 h-3.5" />
              Exclusive Privileges
            </div>
            <h1
              className="font-display font-bold text-[#062D26] leading-tight mb-4"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
            >
              Special{' '}
              <em className="text-gold-gradient not-italic">Offers</em>
            </h1>
            <p className="text-base sm:text-lg text-[#062D26]/60 max-w-2xl font-light leading-relaxed">
              Elevate your stay with curated seasonal packages and exclusive member direct booking privileges.
            </p>
          </motion.div>
        </div>
      </div>

      <main className="flex-1 py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-14">
        <SpecialOffer onClaimOffer={() => setBookingModalOpen(true)} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {seasonalOffers.map((offer, idx) => (
            <motion.div
              key={idx}
              className="bg-white rounded-2xl border border-[#E8DDCB] shadow-sm hover:shadow-[0_16px_48px_rgba(6,45,38,0.1)] transition-all duration-300 overflow-hidden group"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              whileHover={{ y: -4 }}
            >
              {/* Accent bar */}
              <div className={`h-1 w-full ${offer.accent}`} />
              <div className="p-7 flex flex-col h-full">
                <div className="flex-1">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#FAF7F0] bg-[#062D26] px-3 py-1.5 rounded-full inline-block mb-4">
                    {offer.badge}
                  </span>
                  <h3 className="text-xl font-display font-bold text-[#062D26] mb-3 group-hover:text-[#176B50] transition-colors">
                    {offer.title}
                  </h3>
                  <p className="text-sm text-[#062D26]/60 font-light leading-relaxed mb-5">{offer.desc}</p>
                </div>

                <div className="mt-auto">
                  <div className="p-3 bg-[#FAF7F0] rounded-xl border border-dashed border-[#D4AF76]/50 mb-4 flex justify-between items-center text-xs">
                    <span className="text-[#062D26]/50 font-medium">Promo Code:</span>
                    <span className="font-mono font-bold text-[#B88646]">{offer.code}</span>
                  </div>
                  <button
                    onClick={() => setBookingModalOpen(true)}
                    className="btn-primary w-full py-3 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    Book With Code
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      <Footer />
      <BookingModal isOpen={bookingModalOpen} onClose={() => setBookingModalOpen(false)} />
    </div>
  );
};
