import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { BookingWidget } from '../components/BookingWidget';
import type { BookingParams } from '../components/BookingWidget';
import { WelcomeSection } from '../components/WelcomeSection';
import { SectionHeader } from '../components/SectionHeader';
import { RoomCard } from '../components/RoomCard';
import { FacilityCard } from '../components/FacilityCard';
import { DiningSection } from '../components/DiningSection';
import { ExperienceCard } from '../components/ExperienceCard';
import { SpecialOffer } from '../components/SpecialOffer';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { TestimonialsSection } from '../components/TestimonialCard';
import { Gallery } from '../components/Gallery';
import { CTASection } from '../components/CTASection';
import { Footer } from '../components/Footer';
import { BookingModal } from '../components/BookingModal';
import { MenuModal } from '../components/MenuModal';
import { RoomDetailModal } from '../components/RoomDetailModal';
import { roomsData } from '../data/rooms';
import type { Room } from '../data/rooms';
import { facilitiesData } from '../data/facilities';
import { experiencesData } from '../data/experiences';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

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
    const section = document.getElementById('featured-rooms');
    if (section) section.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#101614] flex flex-col">
      <Navbar onOpenBooking={() => handleOpenBooking()} />

      <main className="flex-1">
        {/* 1. Cinematic Hero */}
        <Hero
          onOpenBooking={() => handleOpenBooking()}
          onExploreRooms={scrollToRooms}
        />

        {/* 2. Floating Booking Widget */}
        <BookingWidget onSearch={handleBookingSearch} />

        {/* 3. Welcome / Brand Section */}
        <WelcomeSection />

        {/* 4. Featured Rooms — bright ivory section */}
        <section id="featured-rooms" className="py-24 sm:py-32 bg-white relative overflow-hidden">
          {/* Decorative corner element */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-[#E8DDCB]/40 rounded-bl-[80px] pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <SectionHeader
              label="Curated Sanctuaries"
              title="Stay Your Way"
              subtitle="Thoughtfully designed spaces for every kind of journey — handcrafted aesthetics, sweeping panoramic views, and bespoke comforts."
              light
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-14">
              {roomsData.slice(0, 3).map((room, i) => (
                <motion.div
                  key={room.id}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, delay: i * 0.12 }}
                >
                  <RoomCard
                    room={room}
                    onBookNow={(r) => handleOpenBooking(r)}
                    onViewDetails={handleViewRoomDetails}
                  />
                </motion.div>
              ))}
            </div>

            <div className="text-center">
              <Link
                to="/rooms"
                className="btn-primary inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full text-xs font-bold tracking-wider uppercase group"
              >
                <span>View All Rooms &amp; Suites</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>

        {/* 5. Facilities — soft sand */}
        <section className="py-24 sm:py-32 bg-[#FAF7F0] relative overflow-hidden border-t border-[#E8DDCB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <SectionHeader
              label="World-Class Amenities"
              title="Everything You Need. Nothing You Don't."
              subtitle="From tranquil hydrotherapy to wellness suites and 24/7 concierge assistance — excellence at every turn."
              light
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {facilitiesData.map((facility, i) => (
                <motion.div
                  key={facility.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                >
                  <FacilityCard facility={facility} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Signature Dining — dark cinematic */}
        <DiningSection onOpenMenuModal={() => setMenuModalOpen(true)} />

        {/* 7. Experiences — emerald cinematic */}
        <section className="py-24 sm:py-32 relative overflow-hidden bg-[#062D26]">
          {/* Subtle pattern overlay */}
          <div
            className="absolute inset-0 opacity-[0.04] pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4AF76' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <SectionHeader
              label="Bespoke Itineraries"
              title="Make Your Stay Memorable"
              subtitle="Curated cultural adventures, private helicopter charters, romantic rooftop dining, and holistic wellness retreats."
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {experiencesData.map((experience, i) => (
                <motion.div
                  key={experience.id}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                >
                  <ExperienceCard
                    experience={experience}
                    onSelect={() => handleOpenBooking()}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Special Offer */}
        <SpecialOffer onClaimOffer={() => handleOpenBooking()} />

        {/* 9. Why Choose Us — dark emerald */}
        <WhyChooseUs />

        {/* 10. Testimonials — warm ivory */}
        <TestimonialsSection />

        {/* 11. Gallery — sand */}
        <Gallery />

        {/* 12. CTA — cinematic parallax */}
        <CTASection onOpenBooking={() => handleOpenBooking()} />
      </main>

      <Footer />

      {/* Modals */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        selectedRoom={selectedRoom}
      />
      <MenuModal
        isOpen={menuModalOpen}
        onClose={() => setMenuModalOpen(false)}
      />
      <RoomDetailModal
        room={selectedRoom}
        isOpen={detailModalOpen}
        onClose={() => setDetailModalOpen(false)}
        onBookNow={(r) => handleOpenBooking(r)}
      />
    </div>
  );
};
