import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { WelcomeSection } from '../components/WelcomeSection';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { BookingModal } from '../components/BookingModal';
import { Leaf, Award, Users, ArrowRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const milestones = [
  { year: '2010', event: 'Habesha Grand Hotel founded in Bole, Addis Ababa.' },
  { year: '2015', event: 'Expanded to 120+ luxury rooms. Forbes 4-Star recognition.' },
  { year: '2019', event: 'Launched Ethiopian Coffee Ceremony experience and expanded dining venues.' },
  { year: '2022', event: 'Achieved Forbes 5-Star rating. Opened the Luxury Spa & Wellness Centre.' },
  { year: '2025', event: 'Recognised as the leading luxury hotel in East Africa.' },
];

export const AboutPage: React.FC = () => {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#FAFAF8' }}>
      <Navbar onOpenBooking={() => setBookingModalOpen(true)} />

      {/* Cinematic Hero */}
      <div ref={heroRef} className="relative overflow-hidden" style={{ height: 'clamp(520px, 68vh, 700px)' }}>
        <motion.div className="absolute inset-0" style={{ y: bgY }}>
          <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1800&q=90"
            alt="" aria-hidden="true" className="w-full h-full object-cover scale-110" />
          <div className="absolute inset-0"
            style={{ background: 'linear-gradient(160deg, rgba(6,45,38,0.8) 0%, rgba(6,45,38,0.5) 60%, rgba(0,0,0,0.6) 100%)' }} />
        </motion.div>

        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full mb-6"
              style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', backdropFilter: 'blur(12px)' }}>
              <Leaf className="w-3.5 h-3.5 text-[#D4AF76]" />
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-white/85">Heritage & Vision</span>
            </div>
            <h1 className="font-display font-bold text-white leading-[1.0] mb-5"
              style={{ fontSize: 'clamp(3rem, 6.5vw, 6rem)', letterSpacing: '-0.02em' }}>
              Our Story.
              <br />
              <em className="not-italic text-gold-gradient">Our Legacy.</em>
            </h1>
            <p className="text-base sm:text-lg text-white/60 max-w-xl mx-auto font-light leading-relaxed">
              Founded with a passion for timeless Ethiopian hospitality — Habesha Grand stands as a beacon of world-class luxury in East Africa.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Stats strip */}
      <div className="bg-[#062D26]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 divide-x divide-white/8 py-5">
            {[
              { value: '15+', label: 'Years of Hospitality' },
              { value: '120+', label: 'Luxury Rooms' },
              { value: '50K+', label: 'Happy Guests' },
            ].map((s, i) => (
              <div key={i} className="text-center py-2">
                <p className="font-display font-bold text-[#D4AF76] text-2xl">{s.value}</p>
                <p className="text-[10px] text-white/40 font-semibold tracking-wider uppercase mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <main className="flex-1">
        <WelcomeSection />

        {/* Timeline */}
        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-2.5 mb-4">
                <span className="w-7 h-px bg-[#B88646]" />
                <span className="text-[9px] font-bold tracking-[0.25em] uppercase text-[#B88646]">Our Journey</span>
                <span className="w-7 h-px bg-[#B88646]" />
              </div>
              <h2 className="font-display font-bold text-[#062D26]" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)' }}>
                Milestones of Excellence
              </h2>
            </div>

            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-px bg-[#E8DDCB]" />
              <div className="space-y-8">
                {milestones.map((m, i) => (
                  <motion.div key={m.year}
                    className="flex items-start gap-6 pl-20 relative"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}>
                    <div className="absolute left-4 top-1 w-9 h-9 rounded-full gradient-royal-emerald flex items-center justify-center shrink-0 shadow-sm">
                      <span className="text-[9px] font-bold text-[#D4AF76]">{m.year.slice(2)}</span>
                    </div>
                    <div className="bg-[#FAFAF8] rounded-2xl p-5 flex-1" style={{ border: '1px solid #EDEBE7' }}>
                      <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#B88646] mb-1">{m.year}</p>
                      <p className="text-sm text-[#062D26]/70 font-light leading-relaxed">{m.event}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Awards */}
        <section className="py-16 sm:py-20" style={{ background: '#FAFAF8' }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <div className="flex items-center justify-center gap-2.5 mb-4">
                <span className="w-7 h-px bg-[#B88646]" />
                <span className="text-[9px] font-bold tracking-[0.25em] uppercase text-[#B88646]">Recognition</span>
                <span className="w-7 h-px bg-[#B88646]" />
              </div>
              <h2 className="font-display font-bold text-[#062D26]" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)' }}>
                Awards & Accreditations
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {[
                { icon: Award, title: 'Forbes 5-Star', sub: 'Forbes Travel Guide 2025', desc: 'Recognised for unparalleled personalised guest experience and bespoke hospitality.' },
                { icon: Users, title: '50,000+ Guests', sub: 'Since 2010', desc: 'Over fifty thousand satisfied guests from across the globe have made us their Ethiopian home.' },
                { icon: Leaf, title: 'Green Hotel', sub: 'Sustainable Hospitality Award', desc: 'Committed to sustainable practices, local sourcing and reducing our environmental footprint.' },
              ].map(({ icon: Icon, title, sub, desc }) => (
                <div key={title} className="bg-white rounded-2xl p-6" style={{ border: '1px solid #EDEBE7' }}>
                  <div className="w-11 h-11 rounded-xl gradient-royal-emerald flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-[#D4AF76]" />
                  </div>
                  <p className="font-display font-bold text-[#062D26] text-lg mb-0.5">{title}</p>
                  <p className="text-[9px] font-bold tracking-widest uppercase text-[#B88646] mb-3">{sub}</p>
                  <p className="text-sm text-[#062D26]/55 font-light leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <WhyChooseUs />

        {/* CTA */}
        <section className="py-16 text-center bg-[#FAF7F0] border-t border-[#E8DDCB]">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <p className="text-[9px] font-bold tracking-[0.3em] uppercase text-[#B88646] mb-3">Begin Your Journey</p>
            <h2 className="font-display font-bold text-[#062D26] mb-4" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)' }}>
              Experience Ethiopian Luxury.
            </h2>
            <button onClick={() => setBookingModalOpen(true)}
              className="btn-primary inline-flex items-center gap-3 px-10 py-4 rounded-full text-sm font-bold tracking-wider uppercase cursor-pointer hover:-translate-y-0.5 transition-transform">
              Reserve Your Stay
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </section>
      </main>

      <Footer />
      <BookingModal isOpen={bookingModalOpen} onClose={() => setBookingModalOpen(false)} />
    </div>
  );
};
