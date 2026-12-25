import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { BookingWidget } from '../components/BookingWidget';
import type { BookingParams } from '../components/BookingWidget';
import { WelcomeSection } from '../components/WelcomeSection';
import { SectionHeader } from '../components/SectionHeader';
import { RoomCard } from '../components/RoomCard';
import { CinematicFoodUniverse } from '../components/CinematicFoodUniverse';
import { ServiceExplorerSection } from '../components/ServiceExplorerSection';
import { ExperienceCard } from '../components/ExperienceCard';
import { SpecialOffer } from '../components/SpecialOffer';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { TestimonialsSection } from '../components/TestimonialCard';
import { Gallery } from '../components/Gallery';
import { CTASection } from '../components/CTASection';
import { LuxuryBentoHighlights } from '../components/LuxuryBentoHighlights';
import { Footer } from '../components/Footer';
import { BookingModal } from '../components/BookingModal';
import { MenuModal } from '../components/MenuModal';
import { RoomDetailModal } from '../components/RoomDetailModal';
import { roomsData } from '../data/rooms';
import type { Room } from '../data/rooms';
import { experiencesData } from '../data/experiences';
import { ArrowRight, Heart, Building2, Waves } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const SERVICE_HIGHLIGHTS = [
  {
    icon: Waves,
    title: 'Swimming Pool',
    titleAm: 'መዋኛ',
    desc: 'Year-round heated pool, poolside cabanas, and fresh juice service.',
    image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=600&q=80',
    href: '/services',
    color: '#27C5B8',
  },
  {
    icon: Heart,
    title: 'Weddings & Events',
    titleAm: 'ሠርግ',
    desc: 'Elegant venues for weddings, birthdays, and corporate events.',
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=600&q=80',
    href: '/events',
    color: '#A85C72',
  },
  {
    icon: Building2,
    title: 'Conferences',
    titleAm: 'ስብሰባ',
    desc: 'Modern conference halls equipped for international business.',
    image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=600&q=80',
    href: '/events',
    color: '#D4AF76',
  },
];

export const Home: React.FC = () => {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [menuModalOpen, setMenuModalOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [detailModalOpen, setDetailModalOpen] = useState(false);

  const handleOpenBooking = (room?: Room) => {
    if (room) setSelectedRoom(room);
    setBookingModalOpen(true);
  };

  const handleViewRoomDetails = (room: Room) => {
    setSelectedRoom(room);
    setDetailModalOpen(true);
  };

  const handleBookingSearch = (_params: BookingParams) => {
    setBookingModalOpen(true);
  };

  const scrollToRooms = () => {
    document.getElementById('featured-rooms')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#101614] flex flex-col">
      <Navbar onOpenBooking={() => handleOpenBooking()} />

      <main className="flex-1">
        {/* 1. Hero */}
        <Hero onOpenBooking={() => handleOpenBooking()} onExploreRooms={scrollToRooms} />

        {/* 2. Booking Widget */}
        <BookingWidget onSearch={handleBookingSearch} />

        {/* 3. Welcome */}
        <WelcomeSection />

        {/* 4. ── UNIFIED FOOD & BEVERAGE UNIVERSE (all in one) ── */}
        <CinematicFoodUniverse onReserve={() => setMenuModalOpen(true)} />

        {/* 5. Rooms */}
        <section id="featured-rooms" className="py-24 sm:py-28 bg-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-72 h-72 bg-[#E8DDCB]/40 rounded-bl-[80px] pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <SectionHeader label="Curated Sanctuaries" title="Stay Your Way"
              subtitle="Thoughtfully designed spaces — handcrafted aesthetics, sweeping panoramic views, and bespoke comforts." light />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-14">
              {roomsData.slice(0, 3).map((room, i) => (
                <motion.div key={room.id}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, delay: i * 0.12 }}>
                  <RoomCard room={room} onBookNow={(r) => handleOpenBooking(r)} onViewDetails={handleViewRoomDetails} />
                </motion.div>
              ))}
            </div>
            <div className="text-center">
              <Link to="/rooms" className="btn-primary inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full text-xs font-bold tracking-wider uppercase group">
                View All Rooms &amp; Suites
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>

        {/* 6. Service Explorer */}
        <ServiceExplorerSection />

        {/* 7. Service highlights */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader label="Complete Hospitality" title="Beyond the Room" light
              subtitle="A complete world of relaxation, celebration, and extraordinary services." />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {SERVICE_HIGHLIGHTS.map((s, i) => {
                const Icon = s.icon;
                return (
                  <motion.div key={s.title}
                    className="group relative rounded-2xl overflow-hidden border border-[#E8DDCB] shadow-sm hover:shadow-md transition-all duration-300"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.6, delay: i * 0.12 }}
                    whileHover={{ y: -4 }}>
                    <div className="relative h-52 overflow-hidden">
                      <img src={s.image} alt={s.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#062D26]/70 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-4">
                        <p className="font-display font-bold text-white text-xl">{s.title}</p>
                        <p className="font-ethiopic text-sm" style={{ color: s.color }}>{s.titleAm}</p>
                      </div>
                    </div>
                    <div className="p-5 bg-white">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: `${s.color}15` }}>
                          <Icon className="w-4 h-4" style={{ color: s.color }} />
                        </div>
                        <p className="text-sm text-[#062D26]/65 font-light leading-relaxed">{s.desc}</p>
                      </div>
                      <Link to={s.href} className="mt-4 text-xs font-bold tracking-wider flex items-center gap-1.5 group/btn transition-colors"
                        style={{ color: s.color }}>
                        Discover More
                        <ArrowRight className="w-3 h-3 transition-transform group-hover/btn:translate-x-1" />
                      </Link>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 8. Experiences */}
        <section className="py-24 sm:py-28 relative overflow-hidden bg-[#062D26]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <SectionHeader label="Bespoke Itineraries" title="Make Your Stay Memorable"
              subtitle="Curated cultural adventures, helicopter charters, romantic rooftop dining, and holistic wellness retreats." />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {experiencesData.map((experience, i) => (
                <motion.div key={experience.id}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}>
                  <ExperienceCard experience={experience} onSelect={() => handleOpenBooking()} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Special Offer */}
        <SpecialOffer onClaimOffer={() => handleOpenBooking()} />

        {/* 10. Why Choose Us */}
        <WhyChooseUs />

        {/* 10b. Modern Luxury Bento Highlights (Bar, Cellar, Chauffeur & Metrics) */}
        <LuxuryBentoHighlights />

        {/* 11. Testimonials */}
        <TestimonialsSection />

        {/* 12. Gallery */}
        <Gallery />

        {/* 13. CTA */}
        <CTASection onOpenBooking={() => handleOpenBooking()} />
      </main>

      <Footer />

      <BookingModal isOpen={bookingModalOpen} onClose={() => setBookingModalOpen(false)} selectedRoom={selectedRoom} />
      <MenuModal isOpen={menuModalOpen} onClose={() => setMenuModalOpen(false)} />
      <RoomDetailModal room={selectedRoom} isOpen={detailModalOpen} onClose={() => setDetailModalOpen(false)} onBookNow={(r) => handleOpenBooking(r)} />
    </div>
  );
};
