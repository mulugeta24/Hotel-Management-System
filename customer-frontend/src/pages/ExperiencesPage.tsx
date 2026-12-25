import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { ExperienceCard } from '../components/ExperienceCard';
import { experiencesData } from '../data/experiences';
import { BookingModal } from '../components/BookingModal';
import { Compass, ArrowRight, Clock, Star } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export const ExperiencesPage: React.FC = () => {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#FAF7F0' }}>
      <Navbar onOpenBooking={() => setBookingModalOpen(true)} />

      {/* Hero */}
      <div ref={heroRef} className="relative overflow-hidden" style={{ height: 'clamp(520px, 70vh, 720px)' }}>
        <motion.div className="absolute inset-0" style={{ y: bgY }}>
          <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1800&q=90"
            alt="" aria-hidden="true"
            className="w-full h-full object-cover scale-110" />
          <div className="absolute inset-0"
            style={{ background: 'linear-gradient(160deg, rgba(6,45,38,0.75) 0%, rgba(6,45,38,0.5) 50%, rgba(0,0,0,0.65) 100%)' }} />
        </motion.div>

        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full mb-6"
              style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', backdropFilter: 'blur(12px)' }}>
              <Compass className="w-3.5 h-3.5 text-[#D4AF76]" />
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-white/85">Curated Journeys</span>
            </div>
            <h1 className="font-display font-bold text-white leading-[1.0] mb-5"
              style={{ fontSize: 'clamp(3rem, 6.5vw, 6rem)', letterSpacing: '-0.02em' }}>
              Bespoke
              <br />
              <em className="not-italic text-gold-gradient">Experiences.</em>
            </h1>
            <p className="text-base sm:text-lg text-white/60 max-w-xl mx-auto font-light leading-relaxed mb-8">
              Private guides, helicopter excursions, rooftop dinners and cultural immersions — crafted exclusively for you.
            </p>
            <button onClick={() => setBookingModalOpen(true)}
              className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full text-sm font-bold tracking-wide uppercase text-[#062D26] hover:-translate-y-0.5 transition-transform"
              style={{ background: 'linear-gradient(135deg, #D4AF76, #F5DEB3)', boxShadow: '0 8px 28px rgba(212,175,118,0.4)' }}>
              Book an Experience
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Stats strip */}
      <div className="bg-[#062D26]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 divide-x divide-white/8 py-5">
            {[
              { value: '4+', label: 'Signature Experiences' },
              { value: '24/7', label: 'Private Concierge' },
              { value: '100%', label: 'Custom Itineraries' },
            ].map((s, i) => (
              <div key={i} className="text-center py-2">
                <p className="font-display font-bold text-[#D4AF76] text-2xl">{s.value}</p>
                <p className="text-[10px] text-white/40 font-semibold tracking-wider uppercase mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Experiences grid */}
      <main className="flex-1 py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="mb-10">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="w-7 h-px bg-[#B88646]" />
            <span className="text-[9px] font-bold tracking-[0.25em] uppercase text-[#B88646]">Our Offerings</span>
          </div>
          <h2 className="font-display font-bold text-[#062D26] leading-tight"
            style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)' }}>
            Handcrafted for the Extraordinary.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {experiencesData.map((exp, i) => (
            <motion.div key={exp.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}>
              <ExperienceCard experience={exp} onSelect={() => setBookingModalOpen(true)} />
            </motion.div>
          ))}
        </div>

        {/* Additional info cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-14">
          {[
            { icon: Clock, title: 'Available 24/7', desc: 'Our concierge team is always on hand to arrange your perfect experience at any hour.' },
            { icon: Star, title: 'Fully Customised', desc: 'Every experience is tailored precisely to your preferences, pace and personal vision.' },
            { icon: Compass, title: 'Private & Exclusive', desc: 'All experiences are exclusively private — your journey, your way, your time.' },
          ].map(({ icon: Icon, title, desc }, i) => (
            <motion.div key={title}
              className="bg-white rounded-2xl p-6"
              style={{ border: '1px solid #EDEBE7' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}>
              <div className="w-10 h-10 rounded-xl gradient-royal-emerald flex items-center justify-center mb-4">
                <Icon className="w-5 h-5 text-[#D4AF76]" />
              </div>
              <p className="font-display font-bold text-[#062D26] text-lg mb-2">{title}</p>
              <p className="text-sm text-[#062D26]/55 font-light leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-14 rounded-3xl overflow-hidden relative"
          style={{ background: 'linear-gradient(135deg, #062D26 0%, #176B50 100%)' }}>
          <div className="absolute inset-0 opacity-10"
            style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23D4AF76' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4z'/%3E%3C/g%3E%3C/svg%3E\")" }} />
          <div className="relative z-10 p-10 sm:p-14 flex flex-col sm:flex-row items-center justify-between gap-8">
            <div>
              <p className="text-[9px] font-bold tracking-[0.3em] uppercase text-[#D4AF76]/60 mb-2">Your Story Awaits</p>
              <h3 className="font-display font-bold text-white text-2xl sm:text-3xl leading-tight">
                Design Your Perfect Experience.
              </h3>
              <p className="text-[#E8DDCB]/55 text-sm font-light mt-2 max-w-sm">
                Speak to our concierge and we will craft a bespoke journey just for you.
              </p>
            </div>
            <button onClick={() => setBookingModalOpen(true)}
              className="btn-luxury px-8 py-4 rounded-full text-sm font-bold tracking-wider uppercase inline-flex items-center gap-3 cursor-pointer shrink-0 hover:-translate-y-0.5 transition-transform">
              Contact Concierge
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </main>

      <Footer />
      <BookingModal isOpen={bookingModalOpen} onClose={() => setBookingModalOpen(false)} />
    </div>
  );
};
