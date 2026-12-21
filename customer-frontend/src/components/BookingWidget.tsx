import React, { useState } from 'react';
import { Calendar, Users, Search, ChevronDown, CheckCircle2, Tag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export interface BookingParams {
  checkIn: string;
  checkOut: string;
  guests: number;
  rooms: number;
  roomType?: string;
  promoCode?: string;
}

interface BookingWidgetProps {
  onSearch?: (params: BookingParams) => void;
}

export const BookingWidget: React.FC<BookingWidgetProps> = ({ onSearch }) => {
  const today = new Date().toISOString().split('T')[0];
  const nextThreeDays = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(nextThreeDays);
  const [guests, setGuests] = useState(2);
  const [rooms, setRooms] = useState(1);
  const [guestDropdownOpen, setGuestDropdownOpen] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [showPromoInput, setShowPromoInput] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [searchSuccess, setSearchSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearching(true);
    setSearchSuccess(false);
    setTimeout(() => {
      setIsSearching(false);
      setSearchSuccess(true);
      onSearch?.({ checkIn, checkOut, guests, rooms, promoCode });
      setTimeout(() => setSearchSuccess(false), 4000);
    }, 700);
  };

  return (
    <div id="booking-widget-section" className="relative z-30 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-14 sm:-mt-20">
      <motion.div
        className="glass-pearl rounded-2xl shadow-[0_24px_60px_rgba(6,45,38,0.18)] border border-[#D4AF76]/30 p-5 sm:p-6 lg:p-7"
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
      >
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center">

            {/* CHECK-IN */}
            <div className="lg:col-span-3 bg-[#FAF7F0] hover:bg-[#F5F0E8] transition-colors p-3.5 rounded-xl border border-[#E8DDCB] focus-within:border-[#D4AF76] focus-within:ring-2 focus-within:ring-[#D4AF76]/20">
              <label htmlFor="check-in-date" className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.2em] text-[#062D26] uppercase mb-1">
                <Calendar className="w-3.5 h-3.5 text-[#B88646]" />
                Check-In
              </label>
              <input
                id="check-in-date"
                type="date"
                min={today}
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                required
                className="w-full bg-transparent text-sm font-semibold text-[#062D26] focus:outline-none cursor-pointer"
              />
            </div>

            {/* CHECK-OUT */}
            <div className="lg:col-span-3 bg-[#FAF7F0] hover:bg-[#F5F0E8] transition-colors p-3.5 rounded-xl border border-[#E8DDCB] focus-within:border-[#D4AF76] focus-within:ring-2 focus-within:ring-[#D4AF76]/20">
              <label htmlFor="check-out-date" className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.2em] text-[#062D26] uppercase mb-1">
                <Calendar className="w-3.5 h-3.5 text-[#B88646]" />
                Check-Out
              </label>
              <input
                id="check-out-date"
                type="date"
                min={checkIn || today}
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                required
                className="w-full bg-transparent text-sm font-semibold text-[#062D26] focus:outline-none cursor-pointer"
              />
            </div>

            {/* GUESTS */}
            <div className="relative lg:col-span-3 bg-[#FAF7F0] hover:bg-[#F5F0E8] transition-colors p-3.5 rounded-xl border border-[#E8DDCB]">
              <label className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.2em] text-[#062D26] uppercase mb-1">
                <Users className="w-3.5 h-3.5 text-[#B88646]" />
                Guests &amp; Rooms
              </label>
              <button
                type="button"
                onClick={() => setGuestDropdownOpen(!guestDropdownOpen)}
                className="w-full flex items-center justify-between text-sm font-semibold text-[#062D26] focus:outline-none"
              >
                <span>{guests} {guests === 1 ? 'Guest' : 'Guests'}, {rooms} {rooms === 1 ? 'Room' : 'Rooms'}</span>
                <ChevronDown className={`w-4 h-4 text-[#B88646] transition-transform duration-200 ${guestDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {guestDropdownOpen && (
                  <motion.div
                    className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border border-[#D4AF76]/30 p-4 z-50"
                    initial={{ opacity: 0, y: -8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.97 }}
                    transition={{ duration: 0.2 }}
                  >
                    {[
                      { label: 'Guests', sub: 'Adults & Children', val: guests, min: 1, max: 8, set: setGuests },
                      { label: 'Rooms', sub: 'Number of suites', val: rooms, min: 1, max: 4, set: setRooms },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center justify-between py-3 border-b last:border-b-0 border-slate-100">
                        <div>
                          <p className="text-xs font-bold text-[#062D26]">{item.label}</p>
                          <p className="text-[11px] text-slate-500">{item.sub}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <button type="button" disabled={item.val <= item.min}
                            onClick={() => item.set(Math.max(item.min, item.val - 1))}
                            className="w-7 h-7 rounded-full border border-slate-300 flex items-center justify-center text-slate-700 hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed text-sm font-bold"
                          >−</button>
                          <span className="text-sm font-bold text-[#062D26] w-4 text-center">{item.val}</span>
                          <button type="button" disabled={item.val >= item.max}
                            onClick={() => item.set(Math.min(item.max, item.val + 1))}
                            className="w-7 h-7 rounded-full border border-[#D4AF76] text-[#062D26] flex items-center justify-center hover:bg-[#FAF7F0] font-bold text-sm"
                          >+</button>
                        </div>
                      </div>
                    ))}
                    <button type="button" onClick={() => setGuestDropdownOpen(false)}
                      className="w-full mt-3 py-2 bg-[#062D26] text-[#D4AF76] rounded-lg text-xs font-bold hover:bg-[#176B50] transition-colors tracking-wider uppercase"
                    >
                      Apply
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* CTA */}
            <div className="lg:col-span-3">
              <button
                type="submit"
                disabled={isSearching}
                className="btn-primary w-full h-[58px] rounded-xl text-sm font-bold tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
              >
                {isSearching ? (
                  <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Search className="w-4 h-4" />
                    Check Availability
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Sub-bar */}
          <div className="mt-4 pt-3 border-t border-[#E8DDCB] flex flex-wrap items-center justify-between gap-3 text-xs text-[#062D26]/60">
            <div className="flex items-center gap-4">
              <button type="button" onClick={() => setShowPromoInput(!showPromoInput)}
                className="text-xs font-semibold text-[#B88646] hover:text-[#D4AF76] flex items-center gap-1 cursor-pointer transition-colors"
              >
                <Tag className="w-3.5 h-3.5" />
                {showPromoInput ? 'Hide Promo Code' : 'Have a Promo Code?'}
              </button>
              <AnimatePresence>
                {showPromoInput && (
                  <motion.input
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: 'auto' }}
                    exit={{ opacity: 0, width: 0 }}
                    type="text"
                    placeholder="e.g. HABESHA2026"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                    className="px-3 py-1.5 text-xs border border-[#E8DDCB] rounded-lg focus:outline-none focus:border-[#D4AF76] bg-[#FAF7F0] text-[#062D26]"
                  />
                )}
              </AnimatePresence>
            </div>
            <div className="flex items-center gap-4 text-[11px]">
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#176B50]" />
                Best Rate Direct
              </span>
              <span className="hidden sm:flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#176B50]" />
                Free Cancellation
              </span>
            </div>
          </div>

          <AnimatePresence>
            {searchSuccess && (
              <motion.div
                className="mt-3 p-3 rounded-xl bg-[#062D26] text-[#FAF7F0] text-xs flex items-center justify-between"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#20C997] shrink-0" />
                  <span>
                    <strong>Suites Available!</strong> Rooms open for {checkIn} → {checkOut}.
                  </span>
                </div>
                <a href="#featured-rooms" className="font-bold underline text-[#D4AF76] ml-3 shrink-0">
                  View Rooms ↓
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </motion.div>
    </div>
  );
};
