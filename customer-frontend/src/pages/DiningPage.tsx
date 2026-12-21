import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { DiningSection } from '../components/DiningSection';
import { MenuModal } from '../components/MenuModal';
import { BookingModal } from '../components/BookingModal';
import { Utensils, Clock, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const venues = [
  {
    title: "L\u2019\u00C9toile Fine Dining",
    cuisine: 'Modern French & Ethiopian Fusion',
    hours: '06:30 PM – 11:30 PM',
    desc: 'Our flagship Michelin-starred concept presenting multi-course tasting menus with rare grand cru pairings.',
    image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=800&q=80',
    accent: 'bg-[#062D26]',
  },
  {
    title: 'The Azure Rooftop Lounge',
    cuisine: 'Artisan Tapas & Craft Cocktails',
    hours: '04:00 PM – 01:00 AM',
    desc: 'Skyline sunset views, live ambient jazz, and bespoke mixology overlooking the city lights.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    accent: 'bg-[#176B50]',
  },
  {
    title: 'Botanica Garden Tea Pavilion',
    cuisine: 'High Tea & Artisan Pastries',
    hours: '08:00 AM – 07:00 PM',
    desc: 'Traditional ceremonial Ethiopian single-origin coffees, British high tea, and organic botanical infusions.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    accent: 'bg-[#B85C38]',
  },
];

export const DiningPage: React.FC = () => {
  const [menuModalOpen, setMenuModalOpen] = useState(false);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#101614] flex flex-col">
      <Navbar onOpenBooking={() => setBookingModalOpen(true)} />

      {/* Page Hero */}
      <div className="relative pt-32 pb-20 overflow-hidden bg-[#062D26]">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=2000&q=80"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#062D26]/80 via-[#062D26]/70 to-[#062D26]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark border border-[#D4AF76]/30 text-xs font-bold text-[#D4AF76] mb-5">
              <Utensils className="w-3.5 h-3.5" />
              <span className="tracking-widest uppercase">Gastronomy &amp; Cellar</span>
            </div>
            <h1
              className="font-display font-bold text-white leading-tight mb-4"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
            >
              Culinary{' '}
              <em className="text-tangerine-gradient not-italic">Artistry</em>
            </h1>
            <p className="text-base sm:text-lg text-[#E8DDCB]/65 max-w-2xl mx-auto font-light leading-relaxed">
              Savor unforgettable gastronomic creations crafted by internationally acclaimed chefs using the finest seasonal harvest.
            </p>
          </motion.div>
        </div>
      </div>

      <main className="flex-1">
        {/* Venue Cards */}
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {venues.map((venue, idx) => (
              <motion.div
                key={idx}
                className="bg-white rounded-2xl overflow-hidden border border-[#E8DDCB] shadow-sm hover:shadow-[0_16px_48px_rgba(6,45,38,0.12)] transition-all duration-400 group"
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                whileHover={{ y: -4 }}
              >
                <div className="h-56 overflow-hidden relative">
                  <img
                    src={venue.image}
                    alt={venue.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                    loading="lazy"
                  />
                  <div className={`absolute inset-0 ${venue.accent} opacity-20`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#062D26]/60 via-transparent to-transparent" />
                </div>
                <div className="p-6">
                  <span className="section-label-dark mb-1 block">{venue.cuisine}</span>
                  <h3 className="text-xl font-display font-bold text-[#062D26] group-hover:text-[#176B50] transition-colors mb-2">
                    {venue.title}
                  </h3>
                  <p className="text-sm text-[#062D26]/60 font-light leading-relaxed mb-5">{venue.desc}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-[#E8DDCB]">
                    <span className="text-xs text-[#062D26]/50 flex items-center gap-1.5 font-medium">
                      <Clock className="w-3.5 h-3.5 text-[#B88646]" />
                      {venue.hours}
                    </span>
                    <button
                      onClick={() => setMenuModalOpen(true)}
                      className="flex items-center gap-1 text-xs text-[#176B50] font-bold hover:text-[#062D26] transition-colors cursor-pointer group/btn"
                    >
                      View Menu
                      <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Signature Interactive Dining Section */}
        <DiningSection onOpenMenuModal={() => setMenuModalOpen(true)} />
      </main>

      <Footer />
      <MenuModal isOpen={menuModalOpen} onClose={() => setMenuModalOpen(false)} />
      <BookingModal isOpen={bookingModalOpen} onClose={() => setBookingModalOpen(false)} />
    </div>
  );
};
