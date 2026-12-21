import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { BookingModal } from '../components/BookingModal';
import { Heart, Building2, Gift, Users, Send, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const EVENT_TYPES = [
  { id: 'wedding', label: 'Wedding', labelAm: 'ሠርግ', icon: Heart, color: '#A85C72', desc: 'Elegant wedding venues for your most important day.' },
  { id: 'conference', label: 'Conference', labelAm: 'ስብሰባ', icon: Building2, color: '#176B50', desc: 'State-of-the-art conference halls for international business.' },
  { id: 'birthday', label: 'Birthday', labelAm: 'ልደት', icon: Gift, color: '#D4AF76', desc: 'Unforgettable birthday celebrations tailored for you.' },
  { id: 'corporate', label: 'Corporate Event', labelAm: 'ኮርፖሬት', icon: Users, color: '#062D26', desc: 'Professional corporate events and gala dinners.' },
];

const EVENT_VENUES = [
  {
    name: 'Grand Ballroom',
    nameAm: 'ታላቅ አዳራሽ',
    capacity: 'Up to 500 guests',
    area: '800 m²',
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1000&q=80',
    features: ['Stage & Sound System', 'Full Catering', 'Floral Decoration', 'Lighting Packages'],
  },
  {
    name: 'Executive Conference Hall',
    nameAm: 'ስብሰባ አዳራሽ',
    capacity: 'Up to 120 delegates',
    area: '250 m²',
    image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1000&q=80',
    features: ['Projector & Screen', 'Video Conferencing', 'Business Catering', 'Stationery'],
  },
  {
    name: 'Garden Terrace',
    nameAm: 'የአትክልት ስፍራ',
    capacity: 'Up to 150 guests',
    area: '350 m²',
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1000&q=80',
    features: ['Outdoor Ambiance', 'Canopy Available', 'Garden Lighting', 'Cocktail Service'],
  },
];

interface InquiryForm {
  eventType: string; date: string; guests: string; venue: string;
  catering: string; decoration: string; name: string; email: string; phone: string; message: string;
}

export const EventsPage: React.FC = () => {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<InquiryForm>({
    eventType: '', date: '', guests: '', venue: '', catering: '', decoration: '', name: '', email: '', phone: '', message: '',
  });

  const set = (k: keyof InquiryForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((p) => ({ ...p, [k]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ eventType: '', date: '', guests: '', venue: '', catering: '', decoration: '', name: '', email: '', phone: '', message: '' });
    setTimeout(() => setSubmitted(false), 6000);
  };

  const inputClass = "w-full bg-[#FAF7F0] border border-[#E8DDCB] rounded-xl px-4 py-3 text-sm text-[#062D26] placeholder-[#062D26]/30 focus:outline-none focus:border-[#D4AF76] focus:ring-2 focus:ring-[#D4AF76]/15 transition-colors";
  const labelClass = "block text-xs text-[#062D26]/70 font-semibold mb-1.5";

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#101614] flex flex-col">
      <Navbar onOpenBooking={() => setBookingModalOpen(true)} />

      {/* Hero */}
      <div className="relative pt-32 pb-20 overflow-hidden bg-[#062D26]">
        <img src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=2000&q=80"
          alt="" aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-15" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#062D26]/70 to-[#062D26]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark border border-[#A85C72]/30 text-xs font-bold mb-5 tracking-widest uppercase" style={{ color: '#A85C72' }}>
              <Heart className="w-3.5 h-3.5" />
              Weddings &amp; Events
            </div>
            <h1 className="font-display font-bold text-white leading-tight mb-4" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}>
              Extraordinary Moments
              <br />
              <em className="not-italic" style={{ color: '#A85C72' }}>Deserve Extraordinary Places.</em>
            </h1>
            <p className="text-base sm:text-lg text-[#E8DDCB]/65 max-w-2xl mx-auto font-light">
              From intimate gatherings to grand celebrations — our events team crafts unforgettable experiences at Habesha Grand Hotel.
            </p>
          </motion.div>
        </div>
      </div>

      <main className="flex-1">
        {/* Event types */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-16">
            {EVENT_TYPES.map((et, i) => {
              const Icon = et.icon;
              return (
                <motion.div key={et.id} className="bg-white rounded-2xl border border-[#E8DDCB] p-5 text-center hover:shadow-md transition-all duration-300 group"
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} whileHover={{ y: -4 }}>
                  <div className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center"
                    style={{ background: `${et.color}15` }}>
                    <Icon className="w-6 h-6" style={{ color: et.color }} />
                  </div>
                  <h3 className="font-display font-bold text-[#062D26] text-base mb-0.5 group-hover:text-[#176B50] transition-colors">{et.label}</h3>
                  <p className="font-ethiopic text-xs text-[#062D26]/40 mb-2">{et.labelAm}</p>
                  <p className="text-xs text-[#062D26]/55 font-light">{et.desc}</p>
                </motion.div>
              );
            })}
          </div>

          {/* Venues */}
          <h2 className="font-display font-bold text-[#062D26] text-2xl mb-6">Our Event Venues</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mb-16">
            {EVENT_VENUES.map((v, i) => (
              <motion.div key={v.name} className="bg-white rounded-2xl overflow-hidden border border-[#E8DDCB] shadow-sm group hover:shadow-md transition-all duration-300"
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }} whileHover={{ y: -4 }}>
                <div className="h-52 overflow-hidden relative">
                  <img src={v.image} alt={v.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#062D26]/50 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4">
                    <span className="text-[9px] font-bold tracking-widest uppercase text-white/60">{v.capacity}</span>
                    <span className="text-[9px] text-white/40 ml-3">· {v.area}</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display font-bold text-[#062D26] text-lg mb-0.5 group-hover:text-[#176B50] transition-colors">{v.name}</h3>
                  <p className="font-ethiopic text-sm text-[#062D26]/40 mb-3">{v.nameAm}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {v.features.map((f) => (
                      <span key={f} className="text-[9px] px-2 py-0.5 rounded-full bg-[#E8DDCB]/60 text-[#062D26]/60 font-medium">{f}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Inquiry Form */}
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display font-bold text-[#062D26] text-2xl mb-2 text-center">Event Inquiry</h2>
            <p className="text-center text-[#062D26]/55 text-sm font-light mb-8">
              Tell us about your event and our dedicated coordinator will respond within 24 hours.
            </p>

            <div className="bg-white rounded-3xl border border-[#E8DDCB] shadow-sm p-8 sm:p-10">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className={labelClass}>Event Type</label>
                    <select value={form.eventType} onChange={set('eventType')} required className={inputClass}>
                      <option value="">Select event type</option>
                      {EVENT_TYPES.map((et) => <option key={et.id} value={et.id}>{et.label}</option>)}
                      <option value="anniversary">Anniversary</option>
                      <option value="graduation">Graduation</option>
                      <option value="other">Other Celebration</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Preferred Date</label>
                    <input type="date" value={form.date} onChange={set('date')} required className={inputClass} />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className={labelClass}>Estimated Guest Count</label>
                    <input type="number" placeholder="e.g. 150" value={form.guests} onChange={set('guests')} required min={1} className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Venue Preference</label>
                    <select value={form.venue} onChange={set('venue')} className={inputClass}>
                      <option value="">Select or leave flexible</option>
                      {EVENT_VENUES.map((v) => <option key={v.name} value={v.name}>{v.name}</option>)}
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className={labelClass}>Catering Requirements</label>
                    <select value={form.catering} onChange={set('catering')} className={inputClass}>
                      <option value="">Please select</option>
                      <option value="ethiopian">Ethiopian Cuisine</option>
                      <option value="international">International Cuisine</option>
                      <option value="mixed">Mixed Menu</option>
                      <option value="none">No Catering Required</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Decoration Services</label>
                    <select value={form.decoration} onChange={set('decoration')} className={inputClass}>
                      <option value="">Please select</option>
                      <option value="full">Full Decoration Package</option>
                      <option value="floral">Floral Only</option>
                      <option value="minimal">Minimal Setup</option>
                      <option value="own">Own Decorator</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className={labelClass}>Your Name</label>
                    <input type="text" placeholder="Full name" value={form.name} onChange={set('name')} required className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Email Address</label>
                    <input type="email" placeholder="your@email.com" value={form.email} onChange={set('email')} required className={inputClass} />
                  </div>
                </div>
                <div>
                  <label className={labelClass}>Phone / WhatsApp</label>
                  <input type="tel" placeholder="+251 91 123 4567" value={form.phone} onChange={set('phone')} required className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Additional Details or Special Requests</label>
                  <textarea rows={3} placeholder="Describe your vision, special requirements, or questions..."
                    value={form.message} onChange={set('message')} className={inputClass} />
                </div>

                <button type="submit"
                  className="btn-primary w-full py-4 rounded-xl text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-lg">
                  <Send className="w-4 h-4" />
                  Submit Event Inquiry
                </button>

                {submitted && (
                  <div className="p-4 bg-[#062D26]/8 border border-[#176B50]/30 rounded-xl text-[#176B50] text-xs flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#20C997] shrink-0" />
                    <span>Thank you! Your event inquiry has been received. Our coordinator will contact you within 24 hours.</span>
                  </div>
                )}

                <p className="text-[9px] text-center text-[#062D26]/35 font-light">
                  This is an inquiry only. No booking is confirmed until you receive written confirmation from our events team.
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <BookingModal isOpen={bookingModalOpen} onClose={() => setBookingModalOpen(false)} />
    </div>
  );
};
