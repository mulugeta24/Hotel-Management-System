import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { BookingWidget } from '../components/BookingWidget';
import type { BookingParams } from '../components/BookingWidget';
import { WelcomeSection } from '../components/WelcomeSection';
import { SectionHeader } from '../components/SectionHeader';
import { RoomCard } from '../components/RoomCard';
import { DiningSection } from '../components/DiningSection';
import { SignatureEthiopianShowcase } from '../components/SignatureEthiopianShowcase';
import { CoffeeCeremonySection } from '../components/CoffeeCeremonySection';
import { BeverageShowcase } from '../components/BeverageShowcase';
import { ServiceExplorerSection } from '../components/ServiceExplorerSection';
import { FoodTeaser } from '../components/FoodTeaser';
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
import { experiencesData } from '../data/experiences';
import { ArrowRight, Heart, Building2, Waves } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

// Quick service highlights for homepage
const SERVICE_HIGHLIGHTS = [
  {
    icon: Waves,
    title: 'Swimming Pool',
    titleAm: 'መዋኛ',
    desc: 'Year-round heated pool, poolside cabanas, and fresh juice service.',
    image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=600&q=80',
    href: '/services',
    color: '#27C5B8',
    bg: 'from-[#123B56] to-[#27C5B8]',
  },
  {
    icon: Heart,
    title: 'Weddings & Events',
    titleAm: 'ሠርግ',
    desc: 'Elegant venues for weddings, birthdays, and corporate events.',
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=600&q=80',
    href: '/events',
    color: '#A85C72',
    bg: 'from-[#A85C72] to-[#D4AF76]',
  },
  {
    icon: Building2,
    title: 'Conferences',
    titleAm: 'ስብሰባ',
    desc: 'Modern conference halls equipped for international business.',
    image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=600&q=80',
    href: '/events',
    color: '#D4AF76',
    bg: 'from-[#062D26] to-[#176B50]',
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
        {/* 1. Cinematic Hero */}
        <Hero onOpenBooking={() => handleOpenBooking()} onExploreRooms={scrollToRooms} />

        {/* 2. Floating Booking Widget */}
        <BookingWidget onSearch={handleBookingSearch} />

        {/* 3. FOOD TEASER — immediately visible food hook */}
        <FoodTeaser />

        {/* 4. Welcome / Brand Introduction */}
        <WelcomeSection />

        {/* 4. Signature Ethiopian Food Showcase — moved HIGH, right after booking widget */}
        <SignatureEthiopianShowcase onReserve={() => setMenuModalOpen(true)} />

        {/* 5. Featured Rooms — bright ivory */}
        <section id="featured-rooms" className="py-24 sm:py-32 bg-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-72 h-72 bg-[#E8DDCB]/40 rounded-bl-[80px] pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <SectionHeader label="Curated Sanctuaries" title="Stay Your Way"
              subtitle="Thoughtfully designed spaces for every kind of journey — handcrafted aesthetics, sweeping views, and bespoke comforts." light />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-14">
              {roomsData.slice(0, 3).map((room, i) => (
                <motion.div key={room.id} initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, delay: i * 0.12 }}>
                  <RoomCard room={room} onBookNow={(r) => handleOpenBooking(r)} onViewDetails={handleViewRoomDetails} />
                </motion.div>
              ))}
            </div>
            <div className="text-center">
              <Link to="/rooms" className="btn-primary inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full text-xs font-bold tracking-wider uppercase group">
                <span>View All Rooms &amp; Suites</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>

        {/* 6. Existing DiningSection (dark cinematic, "Every Flavor Tells a Story") */}
        <DiningSection onOpenMenuModal={() => setMenuModalOpen(true)} />

        {/* 7. Ethiopian Coffee Ceremony */}
        <CoffeeCeremonySection />

        {/* 8. Fresh Juice & Mineral Water */}
        <BeverageShowcase />

        {/* 9. Interactive Service Explorer */}
        <ServiceExplorerSection />

        {/* 10. Service Highlights — Pool, Weddings, Conferences */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader label="Complete Hospitality" title="Beyond the Room" light
              subtitle="A complete world of relaxation, celebration, and extraordinary services at your fingertips." />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {SERVICE_HIGHLIGHTS.map((s, i) => {
                const Icon = s.icon;
                return (
                  <motion.div key={s.title} className="group relative rounded-2xl overflow-hidden border border-[#E8DDCB] shadow-sm hover:shadow-md transition-all duration-300"
                    initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.6, delay: i * 0.12 }}
                    whileHover={{ y: -4 }}>
                    <div className="relative h-52 overflow-hidden">
                      <img src={s.image} alt={s.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108" loading="lazy" />
                      <div className={`absolute inset-0 bg-gradient-to-t from-[#062D26]/80 via-[#062D26]/30 to-transparent`} />
                      <div className="absolute bottom-4 left-4">
                        <p className="font-display font-bold text-white text-xl">{s.title}</p>
                        <p className="font-ethiopic text-sm" style={{ color: s.color }}>{s.titleAm}</p>
                      </div>
                    </div>
                    <div className="p-5 bg-white">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                          style={{ background: `${s.color}15` }}>
                          <Icon className="w-4 h-4" style={{ color: s.color }} />
                        </div>
                        <p className="text-sm text-[#062D26]/65 font-light leading-relaxed">{s.desc}</p>
                      </div>
                      <Link to={s.href} className="mt-4 text-xs font-bold tracking-wider flex items-center gap-1.5 group/btn transition-colors"
                        style={{ color: s.color }}>
                        <span>Discover More</span>
                        <ArrowRight className="w-3 h-3 transition-transform group-hover/btn:translate-x-1" />
                      </Link>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 11. Experiences — dark emerald */}
        <section className="py-24 sm:py-32 relative overflow-hidden bg-[#062D26]">
          <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4AF76' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <SectionHeader label="Bespoke Itineraries" title="Make Your Stay Memorable"
              subtitle="Curated cultural adventures, private helicopter charters, romantic rooftop dining, and holistic wellness retreats." />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {experiencesData.map((experience, i) => (
                <motion.div key={experience.id} initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}>
                  <ExperienceCard experience={experience} onSelect={() => handleOpenBooking()} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 12. Special Offer */}
        <SpecialOffer onClaimOffer={() => handleOpenBooking()} />

        {/* 13. Why Choose Us */}
        <WhyChooseUs />

        {/* 14. Testimonials */}
        <TestimonialsSection />

        {/* 15. Gallery */}
        <Gallery />

        {/* 16. CTA */}
        <CTASection onOpenBooking={() => handleOpenBooking()} />
      </main>

      <Footer />

      <BookingModal isOpen={bookingModalOpen} onClose={() => setBookingModalOpen(false)} selectedRoom={selectedRoom} />
      <MenuModal isOpen={menuModalOpen} onClose={() => setMenuModalOpen(false)} />
      <RoomDetailModal room={selectedRoom} isOpen={detailModalOpen} onClose={() => setDetailModalOpen(false)} onBookNow={(r) => handleOpenBooking(r)} />
    </div>
  );
};
