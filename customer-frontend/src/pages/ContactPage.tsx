import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { BookingModal } from '../components/BookingModal';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';

export const ContactPage: React.FC = () => {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const contactInfo = [
    {
      icon: MapPin,
      label: 'Address',
      primary: '123 Grand Avenue, Bole Diplomatic District',
      secondary: 'Addis Ababa, Ethiopia',
    },
    {
      icon: Phone,
      label: 'Telephone',
      primary: '+251 11 667 9000 (Main)',
      secondary: '+251 91 123 4567 (VIP Concierge)',
    },
    {
      icon: Mail,
      label: 'Email',
      primary: 'reservations@habeshagrandhotel.com',
      secondary: 'concierge@habeshagrandhotel.com',
    },
    {
      icon: Clock,
      label: 'Availability',
      primary: '24 Hours Daily',
      secondary: '365 Days a Year',
    },
  ];

  const inputClass = "w-full bg-[#FAF7F0] border border-[#E8DDCB] rounded-xl px-4 py-3 text-sm text-[#062D26] placeholder-[#062D26]/30 focus:outline-none focus:border-[#D4AF76] focus:ring-2 focus:ring-[#D4AF76]/15 transition-colors";

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#101614] flex flex-col">
      <Navbar onOpenBooking={() => setBookingModalOpen(true)} />

      {/* Hero */}
      <div className="relative pt-32 pb-20 bg-[#062D26] overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4AF76' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark border border-[#D4AF76]/30 text-xs font-bold text-[#D4AF76] mb-5 tracking-widest uppercase">
              <MessageSquare className="w-3.5 h-3.5" />
              24/7 VIP &amp; Diplomatic Inquiries
            </div>
            <h1
              className="font-display font-bold text-white leading-tight mb-4"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
            >
              Contact{' '}
              <em className="text-gold-gradient not-italic">Habesha Grand</em>
            </h1>
            <p className="text-base sm:text-lg text-[#E8DDCB]/65 max-w-2xl mx-auto font-light leading-relaxed">
              Our concierge and guest relations ambassadors are standing by around the clock to assist your every request.
            </p>
          </motion.div>
        </div>
      </div>

      <main className="flex-1 py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

          {/* Contact Info */}
          <motion.div
            className="lg:col-span-5 space-y-5"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="bg-white rounded-2xl border border-[#E8DDCB] shadow-sm p-8 space-y-6">
              <h3 className="text-2xl font-display font-bold text-[#062D26]">Hotel Location</h3>
              {contactInfo.map(({ icon: Icon, label, primary, secondary }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl gradient-royal-emerald flex items-center justify-center shrink-0 shadow-sm">
                    <Icon className="w-5 h-5 text-[#D4AF76]" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-[#B88646] font-bold mb-0.5">{label}</p>
                    <p className="text-sm text-[#062D26] font-semibold">{primary}</p>
                    <p className="text-xs text-[#062D26]/55 font-light">{secondary}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="rounded-2xl overflow-hidden border border-[#E8DDCB] shadow-sm bg-[#E8DDCB]/50 h-48 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-8 h-8 text-[#B88646] mx-auto mb-2" />
                <p className="text-sm text-[#062D26]/60 font-medium">Bole, Addis Ababa</p>
                <p className="text-xs text-[#062D26]/40">Ethiopia</p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="lg:col-span-7 bg-white rounded-2xl border border-[#E8DDCB] shadow-sm p-8 sm:p-10"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <h3 className="text-2xl font-display font-bold text-[#062D26] mb-2">Send an Inquiry</h3>
            <p className="text-sm text-[#062D26]/55 font-light mb-7">
              Provide your details and requirements. Our senior guest relations manager will respond promptly.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#062D26]/70 font-semibold mb-1.5">Your Name</label>
                  <input type="text" required value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Lady Victoria Bennett"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#062D26]/70 font-semibold mb-1.5">Email Address</label>
                  <input type="email" required value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="victoria@example.com"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#062D26]/70 font-semibold mb-1.5">Inquiry Subject</label>
                <input type="text" required value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Suite Booking / Private Event / Diplomatic Arrangements"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs text-[#062D26]/70 font-semibold mb-1.5">Message</label>
                <textarea rows={4} required value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Describe your requested dates, special arrangements, or inquiries..."
                  className={inputClass}
                />
              </div>

              <button
                type="submit"
                className="btn-primary w-full py-4 rounded-xl text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-lg"
              >
                <Send className="w-4 h-4" />
                Send Message
              </button>

              {submitted && (
                <div className="p-4 bg-[#062D26]/8 border border-[#176B50]/30 rounded-xl text-[#176B50] text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#20C997] shrink-0" />
                  <span>Thank you. Your message has been received. Our concierge will contact you shortly.</span>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </main>

      <Footer />
      <BookingModal isOpen={bookingModalOpen} onClose={() => setBookingModalOpen(false)} />
    </div>
  );
};
