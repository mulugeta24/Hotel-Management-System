import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { BookingModal } from '../components/BookingModal';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';

export const ContactPage: React.FC = () => {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSubmitted(true);
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 6000);
    }, 900);
  };

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(p => ({ ...p, [k]: e.target.value }));

  const inputClass = "w-full bg-[#FAFAF8] border border-[#EDEBE7] rounded-xl px-4 py-3 text-sm text-[#062D26] placeholder-[#062D26]/30 focus:outline-none focus:border-[#D4AF76] focus:ring-2 focus:ring-[#D4AF76]/12 transition-colors";

  const info = [
    { icon: MapPin, label: 'Address', primary: '123 Grand Avenue, Bole Diplomatic District', secondary: 'Addis Ababa, Ethiopia' },
    { icon: Phone, label: 'Phone', primary: '+251 11 667 9000', secondary: '+251 91 123 4567 (WhatsApp)' },
    { icon: Mail, label: 'Email', primary: 'reservations@habeshagrandhotel.com', secondary: 'concierge@habeshagrandhotel.com' },
    { icon: Clock, label: 'Hours', primary: '24 Hours Daily', secondary: '365 Days a Year' },
  ];

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#FAFAF8' }}>
      <Navbar onOpenBooking={() => setBookingModalOpen(true)} />

      {/* Hero */}
      <div className="relative pt-32 pb-20 bg-[#062D26] overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23D4AF76' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4z'/%3E%3C/g%3E%3C/svg%3E\")" }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full mb-6"
              style={{ background: 'rgba(212,175,118,0.1)', border: '1px solid rgba(212,175,118,0.25)', backdropFilter: 'blur(8px)' }}>
              <MessageSquare className="w-3.5 h-3.5 text-[#D4AF76]" />
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#D4AF76]">24/7 Concierge</span>
            </div>
            <h1 className="font-display font-bold text-white leading-[1.0] mb-5"
              style={{ fontSize: 'clamp(3rem, 6vw, 5.5rem)', letterSpacing: '-0.02em' }}>
              Get in Touch.
              <br />
              <em className="not-italic text-gold-gradient">We're Here.</em>
            </h1>
            <p className="text-base sm:text-lg text-white/55 max-w-xl mx-auto font-light leading-relaxed">
              Our concierge and guest relations team are standing by around the clock to assist your every request.
            </p>
          </motion.div>
        </div>
      </div>

      <main className="flex-1 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

            {/* Contact info */}
            <motion.div className="lg:col-span-5 space-y-5"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}>

              <div className="bg-white rounded-2xl p-7 space-y-6"
                style={{ border: '1px solid #EDEBE7', boxShadow: '0 2px 20px rgba(6,45,38,0.05)' }}>
                <div>
                  <p className="text-[9px] font-bold tracking-[0.25em] uppercase text-[#B88646] mb-1">Find Us</p>
                  <h3 className="font-display font-bold text-[#062D26] text-xl">Hotel Location</h3>
                </div>

                {info.map(({ icon: Icon, label, primary, secondary }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl gradient-royal-emerald flex items-center justify-center shrink-0">
                      <Icon className="w-4.5 h-4.5 text-[#D4AF76]" style={{ width: 18, height: 18 }} />
                    </div>
                    <div>
                      <p className="text-[9px] font-bold tracking-widest uppercase text-[#B88646] mb-0.5">{label}</p>
                      <p className="text-sm font-semibold text-[#062D26]">{primary}</p>
                      <p className="text-xs text-[#062D26]/45 font-light mt-0.5">{secondary}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Map placeholder — elegant */}
              <div className="rounded-2xl overflow-hidden h-48 relative"
                style={{ border: '1px solid #EDEBE7', background: 'linear-gradient(135deg, #E8F5EE, #F5F0E8)' }}>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="w-12 h-12 rounded-full gradient-royal-emerald flex items-center justify-center mb-3 shadow-md">
                    <MapPin className="w-6 h-6 text-[#D4AF76]" />
                  </div>
                  <p className="font-display font-bold text-[#062D26] text-sm">Bole, Addis Ababa</p>
                  <p className="text-xs text-[#062D26]/45 mt-1">Ethiopia · East Africa</p>
                </div>
              </div>
            </motion.div>

            {/* Contact form */}
            <motion.div className="lg:col-span-7"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}>
              <div className="bg-white rounded-2xl p-7 sm:p-9"
                style={{ border: '1px solid #EDEBE7', boxShadow: '0 2px 20px rgba(6,45,38,0.05)' }}>
                <div className="mb-7">
                  <p className="text-[9px] font-bold tracking-[0.25em] uppercase text-[#B88646] mb-1">Send a Message</p>
                  <h3 className="font-display font-bold text-[#062D26] text-xl">How Can We Help You?</h3>
                  <p className="text-sm text-[#062D26]/45 font-light mt-1">Our senior guest relations team will respond within 2 hours.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#062D26]/60 mb-1.5">Your Name</label>
                      <input type="text" required value={form.name} onChange={set('name')}
                        placeholder="Full name" className={inputClass} />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#062D26]/60 mb-1.5">Email Address</label>
                      <input type="email" required value={form.email} onChange={set('email')}
                        placeholder="your@email.com" className={inputClass} />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#062D26]/60 mb-1.5">Subject</label>
                    <select value={form.subject} onChange={set('subject')} required className={inputClass}>
                      <option value="">Select a topic</option>
                      <option>Room Reservation</option>
                      <option>Dining Inquiry</option>
                      <option>Weddings & Events</option>
                      <option>Business Services</option>
                      <option>Airport Transfer</option>
                      <option>Spa Appointment</option>
                      <option>General Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#062D26]/60 mb-1.5">Message</label>
                    <textarea rows={4} required value={form.message} onChange={set('message')}
                      placeholder="Tell us how we can help you..."
                      className={inputClass} />
                  </div>

                  <button type="submit" disabled={sending}
                    className="btn-primary w-full py-4 rounded-xl text-sm font-bold tracking-wider uppercase flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-60">
                    {sending ? (
                      <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </button>

                  {submitted && (
                    <motion.div className="p-4 rounded-xl flex items-center gap-3"
                      style={{ background: '#E8F5EE', border: '1px solid #176B5030' }}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}>
                      <CheckCircle2 className="w-5 h-5 text-[#176B50] shrink-0" />
                      <p className="text-sm text-[#176B50] font-medium">
                        Message received. Our concierge will contact you within 2 hours.
                      </p>
                    </motion.div>
                  )}
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
      <BookingModal isOpen={bookingModalOpen} onClose={() => setBookingModalOpen(false)} />
    </div>
  );
};
