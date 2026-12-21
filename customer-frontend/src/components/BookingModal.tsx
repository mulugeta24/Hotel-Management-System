import React, { useState } from 'react';
import { X, Calendar, CheckCircle2, ShieldCheck, Users, BedDouble, Leaf } from 'lucide-react';
import type { Room } from '../data/rooms';
import { roomsData } from '../data/rooms';
import { motion, AnimatePresence } from 'framer-motion';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedRoom?: Room | null;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, selectedRoom }) => {
  const today = new Date().toISOString().split('T')[0];
  const nextThreeDays = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  const [activeRoom, setActiveRoom] = useState<Room>(selectedRoom || roomsData[0]);
  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(nextThreeDays);
  const [guestCount, setGuestCount] = useState(2);
  const [roomCount, setRoomCount] = useState(1);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [step, setStep] = useState<'details' | 'confirmed'>('details');
  const [bookingRef, setBookingRef] = useState('');

  React.useEffect(() => {
    if (selectedRoom) setActiveRoom(selectedRoom);
  }, [selectedRoom]);

  if (!isOpen) return null;

  const d1 = new Date(checkIn);
  const d2 = new Date(checkOut);
  const diffTime = Math.max(1, Math.ceil((d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24)));
  const nights = isNaN(diffTime) || diffTime < 1 ? 1 : diffTime;
  const roomTotal = activeRoom.pricePerNight * nights * roomCount;
  const taxesAndFees = Math.round(roomTotal * 0.12);
  const grandTotal = roomTotal + taxesAndFees;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingRef('LX-' + Math.floor(100000 + Math.random() * 900000));
    setStep('confirmed');
  };

  const handleReset = () => { setStep('details'); onClose(); };

  const inputClass = "w-full bg-[#FAF7F0] border border-[#E8DDCB] rounded-xl px-4 py-2.5 text-sm text-[#062D26] placeholder-[#062D26]/30 focus:outline-none focus:border-[#D4AF76] focus:ring-2 focus:ring-[#D4AF76]/15 transition-colors";

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="relative w-full max-w-4xl bg-white border border-[#E8DDCB] rounded-3xl shadow-2xl overflow-hidden my-8"
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="bg-[#062D26] px-6 py-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full gradient-golden-luxury flex items-center justify-center shadow">
                <Leaf className="w-4.5 h-4.5 text-[#062D26]" style={{ width: '18px', height: '18px' }} />
              </div>
              <div>
                <h3 className="text-base font-display font-bold text-white tracking-wide">HABESHA GRAND RESERVATIONS</h3>
                <p className="section-label text-[#D4AF76]/70">Direct Booking Engine</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full border border-white/20 text-white/60 hover:text-white hover:border-white/40 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4.5 h-4.5" style={{ width: '18px', height: '18px' }} />
            </button>
          </div>

          {step === 'details' ? (
            <form onSubmit={handleSubmit} className="p-6 sm:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* Left */}
                <div className="lg:col-span-7 space-y-6">
                  {/* Suite Selection */}
                  <div>
                    <label className="block section-label-dark mb-2">Select Suite Tier</label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {roomsData.map((room) => (
                        <button
                          type="button"
                          key={room.id}
                          onClick={() => setActiveRoom(room)}
                          className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                            activeRoom.id === room.id
                              ? 'gradient-royal-emerald border-[#D4AF76]/50 ring-1 ring-[#D4AF76]/30'
                              : 'bg-[#FAF7F0] border-[#E8DDCB] hover:border-[#D4AF76]/40'
                          }`}
                        >
                          <p className={`text-xs font-bold truncate ${activeRoom.id === room.id ? 'text-white' : 'text-[#062D26]'}`}>{room.name}</p>
                          <p className={`text-xs font-display font-bold mt-1 ${activeRoom.id === room.id ? 'text-[#D4AF76]' : 'text-[#176B50]'}`}>
                            ${room.pricePerNight}<span className="text-[10px] opacity-60 font-sans">/nt</span>
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Dates */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-[#FAF7F0] p-3.5 rounded-xl border border-[#E8DDCB] focus-within:border-[#D4AF76]">
                      <label className="flex items-center gap-1.5 text-[10px] font-bold text-[#062D26]/60 uppercase mb-1">
                        <Calendar className="w-3.5 h-3.5 text-[#B88646]" /> Check-In
                      </label>
                      <input type="date" min={today} value={checkIn} onChange={(e) => setCheckIn(e.target.value)} required
                        className="w-full bg-transparent text-sm font-semibold text-[#062D26] focus:outline-none cursor-pointer"
                      />
                    </div>
                    <div className="bg-[#FAF7F0] p-3.5 rounded-xl border border-[#E8DDCB] focus-within:border-[#D4AF76]">
                      <label className="flex items-center gap-1.5 text-[10px] font-bold text-[#062D26]/60 uppercase mb-1">
                        <Calendar className="w-3.5 h-3.5 text-[#B88646]" /> Check-Out
                      </label>
                      <input type="date" min={checkIn} value={checkOut} onChange={(e) => setCheckOut(e.target.value)} required
                        className="w-full bg-transparent text-sm font-semibold text-[#062D26] focus:outline-none cursor-pointer"
                      />
                    </div>
                  </div>

                  {/* Guests & Rooms */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-[#FAF7F0] p-3.5 rounded-xl border border-[#E8DDCB]">
                      <label className="flex items-center gap-1.5 text-[10px] font-bold text-[#062D26]/60 uppercase mb-1">
                        <Users className="w-3.5 h-3.5 text-[#B88646]" /> Guests
                      </label>
                      <select value={guestCount} onChange={(e) => setGuestCount(Number(e.target.value))}
                        className="w-full bg-transparent text-sm font-semibold text-[#062D26] focus:outline-none cursor-pointer"
                      >
                        {[1,2,3,4].map(n => <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>)}
                      </select>
                    </div>
                    <div className="bg-[#FAF7F0] p-3.5 rounded-xl border border-[#E8DDCB]">
                      <label className="flex items-center gap-1.5 text-[10px] font-bold text-[#062D26]/60 uppercase mb-1">
                        <BedDouble className="w-3.5 h-3.5 text-[#B88646]" /> Rooms
                      </label>
                      <select value={roomCount} onChange={(e) => setRoomCount(Number(e.target.value))}
                        className="w-full bg-transparent text-sm font-semibold text-[#062D26] focus:outline-none cursor-pointer"
                      >
                        {[1,2,3].map(n => <option key={n} value={n}>{n} {n === 1 ? 'Suite' : 'Suites'}</option>)}
                      </select>
                    </div>
                  </div>

                  {/* Guest Info */}
                  <div className="space-y-4 pt-2 border-t border-[#E8DDCB]">
                    <p className="section-label-dark">Lead Guest Information</p>
                    <input type="text" placeholder="Full Legal Name" value={guestName}
                      onChange={(e) => setGuestName(e.target.value)} required className={inputClass}
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input type="email" placeholder="Email Address" value={guestEmail}
                        onChange={(e) => setGuestEmail(e.target.value)} required className={inputClass}
                      />
                      <input type="tel" placeholder="Phone / WhatsApp" value={guestPhone}
                        onChange={(e) => setGuestPhone(e.target.value)} required className={inputClass}
                      />
                    </div>
                    <textarea rows={2} placeholder="Special preferences or diplomatic requests..."
                      value={specialRequests} onChange={(e) => setSpecialRequests(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Right: Summary */}
                <div className="lg:col-span-5 bg-[#FAF7F0] rounded-2xl border border-[#E8DDCB] p-6 flex flex-col justify-between">
                  <div>
                    <img src={activeRoom.image} alt={activeRoom.name}
                      className="w-full h-36 object-cover rounded-xl mb-4 border border-[#E8DDCB]"
                    />
                    <h4 className="text-xl font-display font-bold text-[#062D26] mb-1">{activeRoom.name}</h4>
                    <p className="text-xs text-[#B88646] mb-5 font-semibold">{activeRoom.capacity} · {activeRoom.bedType} · {activeRoom.size}</p>

                    <div className="space-y-3 text-xs text-[#062D26]/65 py-4 border-y border-[#E8DDCB]">
                      <div className="flex justify-between">
                        <span>${activeRoom.pricePerNight} × {nights} nts × {roomCount} rm</span>
                        <span className="font-bold text-[#062D26]">${roomTotal}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Taxes &amp; Fees (12%)</span>
                        <span className="font-bold text-[#062D26]">${taxesAndFees}</span>
                      </div>
                      <div className="flex justify-between text-[#176B50] font-semibold">
                        <span>Breakfast &amp; Wi-Fi</span>
                        <span>Included</span>
                      </div>
                    </div>

                    <div className="flex items-baseline justify-between pt-4 mb-5">
                      <span className="text-sm font-bold text-[#062D26] uppercase tracking-wider">Total</span>
                      <span className="text-3xl font-display font-bold text-[#176B50]">${grandTotal}</span>
                    </div>
                  </div>

                  <div>
                    <button type="submit"
                      className="btn-primary w-full py-4 rounded-xl text-sm font-bold tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                    >
                      <ShieldCheck className="w-4 h-4" />
                      Confirm Reservation
                    </button>
                    <p className="text-[10px] text-center text-[#062D26]/40 mt-2.5 font-light">
                      No charge now · Pay upon arrival
                    </p>
                  </div>
                </div>
              </div>
            </form>
          ) : (
            /* Confirmation */
            <div className="p-8 sm:p-12 text-center">
              <div className="w-20 h-20 rounded-full bg-[#176B50]/10 border-2 border-[#176B50]/30 flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-[#176B50]" />
              </div>
              <h3 className="text-3xl sm:text-4xl font-display font-bold text-[#062D26] mb-2">
                Reservation Confirmed
              </h3>
              <p className="section-label-dark mb-6">Reference: {bookingRef}</p>
              <p className="text-base text-[#062D26]/65 max-w-lg mx-auto mb-8 font-light leading-relaxed">
                Thank you, <strong className="text-[#062D26]">{guestName || 'Valued Guest'}</strong>. We have reserved your{' '}
                <strong>{activeRoom.name}</strong> for {guestCount} {guestCount === 1 ? 'guest' : 'guests'} from{' '}
                <strong>{checkIn}</strong> to <strong>{checkOut}</strong> ({nights} nights). A confirmation email has been sent to <em>{guestEmail || 'your email'}</em>.
              </p>
              <div className="bg-[#FAF7F0] max-w-md mx-auto p-5 rounded-2xl border border-[#E8DDCB] text-xs text-[#062D26]/65 mb-8 space-y-2 text-left">
                <p><span className="font-bold text-[#062D26]">Property:</span> Habesha Grand Hotel, Addis Ababa</p>
                <p><span className="font-bold text-[#062D26]">Total at Check-In:</span> ${grandTotal} USD</p>
                <p><span className="font-bold text-[#062D26]">VIP Concierge:</span> +251 11 667 9000</p>
              </div>
              <button onClick={handleReset}
                className="btn-primary px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Close &amp; Return Home
              </button>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
