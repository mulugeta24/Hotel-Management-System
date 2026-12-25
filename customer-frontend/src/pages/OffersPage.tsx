import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { BookingModal } from '../components/BookingModal';
import { Gift, ArrowRight, Check, Tag } from 'lucide-react';
import { motion } from 'framer-motion';

const offers = [
  {
    id: 'extended',
    badge: 'Save 25%',
    badgeBg: '#176B50',
    title: 'Extended Stay Sanctuary',
    desc: 'Reserve 3 or more consecutive nights and enjoy a complimentary suite upgrade, daily gourmet breakfast, and $100 spa & dining credit.',
    code: 'HABESHAEXTEND',
    benefits: ['Suite upgrade (subject to availability)', 'Daily gourmet breakfast for 2', '$100 spa & dining credit', 'Flexible late check-out'],
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=85',
    accent: '#176B50',
  },
  {
    id: 'romance',
    badge: 'Champagne Included',
    badgeBg: '#A85C72',
    title: 'Romance & Skyline Package',
    desc: 'Chilled Champagne, rose petal bath ritual, candlelit 5-course dinner for two, and a guaranteed late check-out for the perfect romantic escape.',
    code: 'HABESHAROMANCE',
    benefits: ['Chilled Champagne on arrival', 'Rose petal bath preparation', 'Candlelit 5-course dinner', 'Guaranteed late check-out'],
    image: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=85',
    accent: '#A85C72',
  },
  {
    id: 'executive',
    badge: 'VIP Club Lounge',
    badgeBg: '#062D26',
    title: 'Diplomatic & Executive',
    desc: 'Roundtrip luxury Mercedes S-Class airport transfer, unlimited executive club lounge access, and private boardroom hours included.',
    code: 'HABESHADIPLOMAT',
    benefits: ['Mercedes S-Class airport transfer', 'Unlimited club lounge access', 'Private boardroom (4 hours)', 'Priority concierge line'],
    image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=800&q=85',
    accent: '#062D26',
  },
];

export const OffersPage: React.FC = () => {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code).catch(() => {});
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#FAFAF8' }}>
      <Navbar onOpenBooking={() => setBookingModalOpen(true)} />

      {/* Hero */}
      <div className="relative pt-32 pb-20 overflow-hidden bg-[#FAF7F0]">
        <div className="absolute top-0 right-0 h-full pointer-events-none opacity-50"
          style={{ width: '45%', background: 'linear-gradient(to left, #E8DDCB60, transparent)' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-5 bg-white shadow-sm"
              style={{ border: '1px solid #EDEBE7' }}>
              <Gift className="w-3.5 h-3.5 text-[#B88646]" />
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#B88646]">Exclusive Privileges</span>
            </div>
            <h1 className="font-display font-bold text-[#062D26] leading-[1.0] mb-4"
              style={{ fontSize: 'clamp(3rem, 6vw, 5.5rem)', letterSpacing: '-0.02em' }}>
              Extraordinary
              <br />
              <em className="not-italic text-gold-gradient">Offers.</em>
            </h1>
            <p className="text-base sm:text-lg text-[#062D26]/55 max-w-lg font-light leading-relaxed">
              Curated seasonal packages and exclusive member privileges — available only through direct booking at Habesha Grand.
            </p>
          </motion.div>
        </div>
      </div>

      <main className="flex-1 py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">

          {/* Featured offer — wide card */}
          <motion.div
            className="relative rounded-3xl overflow-hidden"
            style={{ boxShadow: '0 20px 60px rgba(6,45,38,0.15)' }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}>
            <img
              src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1600&q=85"
              alt="Special Offer"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0"
              style={{ background: 'linear-gradient(135deg, rgba(6,45,38,0.92) 0%, rgba(6,45,38,0.75) 50%, rgba(6,45,38,0.5) 100%)' }} />

            <div className="relative z-10 p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-5"
                  style={{ background: 'rgba(212,175,118,0.15)', border: '1px solid rgba(212,175,118,0.3)' }}>
                  <Tag className="w-3.5 h-3.5 text-[#D4AF76]" />
                  <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#D4AF76]">Seasonal Privilege</span>
                </div>
                <h2 className="font-display font-bold text-white leading-tight mb-4"
                  style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}>
                  Stay Longer.
                  <br />
                  <em className="not-italic text-gold-gradient">Experience More.</em>
                </h2>
                <p className="text-[#E8DDCB]/65 font-light leading-relaxed mb-6 max-w-md text-sm sm:text-base">
                  Book 3 or more nights and unlock exclusive benefits including suite upgrades, daily breakfast, and $100 in spa and dining credits.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {['Complimentary suite upgrade', 'Daily gourmet breakfast', '$100 spa & dining credit', 'Flexible cancellation'].map((b) => (
                    <div key={b} className="flex items-center gap-2.5">
                      <div className="w-5 h-5 rounded-full gradient-royal-emerald flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-sm text-[#E8DDCB]/75 font-light">{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-center lg:justify-end">
                <div className="bg-white/8 backdrop-blur-xl rounded-2xl p-7 w-full max-w-sm"
                  style={{ border: '1px solid rgba(212,175,118,0.25)' }}>
                  <p className="text-[9px] font-bold tracking-[0.3em] uppercase text-[#D4AF76]/70 mb-2">Limited Time</p>
                  <p className="font-display font-bold text-white mb-1" style={{ fontSize: '2.4rem' }}>
                    Save 25%
                  </p>
                  <p className="text-[#E8DDCB]/40 text-xs mb-5">Valid for direct bookings only</p>

                  <div className="rounded-xl p-3.5 mb-5 flex items-center justify-between"
                    style={{ background: 'rgba(6,45,38,0.6)', border: '1px dashed rgba(212,175,118,0.4)' }}>
                    <div>
                      <p className="text-[9px] text-[#D4AF76]/50 uppercase tracking-widest">Promo Code</p>
                      <p className="font-mono font-bold text-[#D4AF76] text-sm mt-0.5">HABESHAEXTEND</p>
                    </div>
                    <button onClick={() => handleCopy('HABESHAEXTEND')}
                      className="text-[9px] font-bold tracking-wider uppercase px-3 py-1.5 rounded-lg cursor-pointer transition-all"
                      style={copiedCode === 'HABESHAEXTEND' ? { background: '#176B50', color: 'white' } : { background: 'rgba(212,175,118,0.15)', color: '#D4AF76' }}>
                      {copiedCode === 'HABESHAEXTEND' ? 'Copied!' : 'Copy'}
                    </button>
                  </div>

                  <button onClick={() => setBookingModalOpen(true)}
                    className="btn-luxury w-full py-3.5 rounded-xl text-sm font-bold tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer">
                    Claim This Offer
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Three offer cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {offers.map((offer, i) => (
              <motion.div key={offer.id}
                className="bg-white rounded-2xl overflow-hidden flex flex-col"
                style={{ border: '1px solid #EDEBE7', boxShadow: '0 2px 12px rgba(6,45,38,0.05)' }}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ y: -5, boxShadow: '0 20px 50px rgba(6,45,38,0.12)', transition: { duration: 0.3 } }}>

                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <motion.img src={offer.image} alt={offer.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.06 }}
                    transition={{ duration: 0.6 }}
                    loading="lazy" />
                  <div className="absolute inset-0"
                    style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)' }} />
                  <span className="absolute top-3 left-3 text-[9px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full text-white"
                    style={{ background: offer.badgeBg }}>
                    {offer.badge}
                  </span>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-display font-bold text-[#062D26] text-xl mb-2 leading-tight">{offer.title}</h3>
                  <p className="text-sm text-[#062D26]/55 font-light leading-relaxed mb-4 flex-1">{offer.desc}</p>

                  <div className="space-y-2 mb-5">
                    {offer.benefits.map(b => (
                      <div key={b} className="flex items-center gap-2.5 text-xs text-[#062D26]/65">
                        <div className="w-4 h-4 rounded-full flex items-center justify-center shrink-0"
                          style={{ background: `${offer.accent}18` }}>
                          <Check className="w-2.5 h-2.5" style={{ color: offer.accent }} />
                        </div>
                        {b}
                      </div>
                    ))}
                  </div>

                  {/* Promo code */}
                  <div className="rounded-xl p-3 mb-4 flex items-center justify-between"
                    style={{ background: '#F5F2EE', border: '1px dashed #EDEBE7' }}>
                    <div>
                      <p className="text-[8px] text-[#062D26]/35 uppercase tracking-widest">Code</p>
                      <p className="font-mono font-bold text-[#B88646] text-sm">{offer.code}</p>
                    </div>
                    <button onClick={() => handleCopy(offer.code)}
                      className="text-[9px] font-bold tracking-wider uppercase px-2.5 py-1.5 rounded-lg cursor-pointer transition-all"
                      style={copiedCode === offer.code ? { background: '#176B50', color: 'white' } : { background: `${offer.accent}10`, color: offer.accent }}>
                      {copiedCode === offer.code ? 'Copied!' : 'Copy'}
                    </button>
                  </div>

                  <button onClick={() => setBookingModalOpen(true)}
                    className="w-full py-3 rounded-xl text-xs font-bold tracking-wider uppercase text-white cursor-pointer hover:-translate-y-0.5 transition-transform"
                    style={{ background: `linear-gradient(135deg, ${offer.accent}, ${offer.accent}bb)` }}>
                    Book With Code
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Terms note */}
          <p className="text-center text-xs text-[#062D26]/35 font-light pb-4">
            All offers are subject to availability and valid for direct bookings only.
            Promo codes must be applied at the time of reservation. Valid through December 2026.
          </p>

        </div>
      </main>

      <Footer />
      <BookingModal isOpen={bookingModalOpen} onClose={() => setBookingModalOpen(false)} />
    </div>
  );
};
