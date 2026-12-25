import React, { useState } from 'react';
import { X, Calendar, CheckCircle2, ShieldCheck, Users, BedDouble, Leaf, Wine, UtensilsCrossed, Car, Sparkles } from 'lucide-react';
import type { Room } from '../data/rooms';
import { roomsData } from '../data/rooms';
import { motion, AnimatePresence } from 'framer-motion';
import { PAYMENT_METHODS, PaymentMethodSelector, type PaymentMethodId } from './PaymentMethodSelector';

const STAY_ADDONS = [
  { id: 'champagne-tej', label: 'Welcome Champagne & Royal Tej', category: 'Alcohol & Bar', priceUSD: 55, icon: Wine },
  { id: 'royal-dinner', label: 'In-Suite Royal Beyaynetu Dinner', category: 'Food', priceUSD: 32, icon: UtensilsCrossed },
  { id: 'airport-chauffeur', label: 'ADD Airport Executive Chauffeur', category: 'Service', priceUSD: 40, icon: Car },
  { id: 'spa-ritual', label: 'Abyssinian Hammam & Massage', category: 'Service', priceUSD: 85, icon: Sparkles },
];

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
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>('telebirr');
  const [telebirrPhone, setTelebirrPhone] = useState('+251 911 248 910');

  React.useEffect(() => {
    if (selectedRoom) setActiveRoom(selectedRoom);
  }, [selectedRoom]);

  if (!isOpen) return null;

  const d1 = new Date(checkIn);
  const d2 = new Date(checkOut);
  const diffTime = Math.max(1, Math.ceil((d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24)));
  const nights = isNaN(diffTime) || diffTime < 1 ? 1 : diffTime;
  const roomTotal = activeRoom.pricePerNight * nights * roomCount;
  const addonsTotal = STAY_ADDONS.filter((a) => selectedAddons.includes(a.id)).reduce(
    (sum, a) => sum + a.priceUSD,
    0
  );
  const taxesAndFees = Math.round((roomTotal + addonsTotal) * 0.12);
  const grandTotal = roomTotal + addonsTotal + taxesAndFees;
  const grandTotalETB = grandTotal * 125;

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const chosenPaymentLabel =
    PAYMENT_METHODS.find((m) => m.id === paymentMethod)?.name ?? 'Telebirr';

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

                  {/* Food, Alcohol & Service Add-ons */}
                  <div className="space-y-2.5 pt-2 border-t border-[#E8DDCB]">
                    <p className="section-label-dark">Enhance Your Stay (Food, Alcohol &amp; Services)</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {STAY_ADDONS.map((addon) => {
                        const Icon = addon.icon;
                        const active = selectedAddons.includes(addon.id);
                        return (
                          <button
                            key={addon.id}
                            type="button"
                            onClick={() => toggleAddon(addon.id)}
                            className={`flex items-center justify-between rounded-xl border p-2.5 text-left transition cursor-pointer ${
                              active
                                ? 'border-[#176B50] bg-[#eaf8f1]'
                                : 'border-[#E8DDCB] bg-[#FAF7F0] hover:border-[#D4AF76]'
                            }`}
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <Icon className="h-4 w-4 shrink-0 text-[#B88646]" />
                              <div className="min-w-0">
                                <p className="truncate text-xs font-semibold text-[#062D26]">
                                  {addon.label}
                                </p>
                                <p className="text-[10px] text-[#062D26]/55">{addon.category}</p>
                              </div>
                            </div>
                            <span className="ml-2 shrink-0 text-xs font-bold text-[#176B50]">
                              +${addon.priceUSD}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Right: Summary & Payment Method */}
                <div className="lg:col-span-5 bg-[#FAF7F0] rounded-2xl border border-[#E8DDCB] p-6 flex flex-col justify-between space-y-5">
                  <div>
                    <img src={activeRoom.image} alt={activeRoom.name}
                      className="w-full h-32 object-cover rounded-xl mb-4 border border-[#E8DDCB]"
                    />
                    <h4 className="text-xl font-display font-bold text-[#062D26] mb-1">{activeRoom.name}</h4>
                    <p className="text-xs text-[#B88646] mb-4 font-semibold">{activeRoom.capacity} · {activeRoom.bedType} · {activeRoom.size}</p>

                    <div className="space-y-2.5 text-xs text-[#062D26]/65 py-3.5 border-y border-[#E8DDCB]">
                      <div className="flex justify-between">
                        <span>${activeRoom.pricePerNight} × {nights} nts × {roomCount} rm</span>
                        <span className="font-bold text-[#062D26]">${roomTotal}</span>
                      </div>
                      {addonsTotal > 0 && (
                        <div className="flex justify-between text-[#B88646] font-semibold">
                          <span>Food, Alcohol &amp; Services ({selectedAddons.length})</span>
                          <span>+${addonsTotal}</span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span>Taxes &amp; Fees (12%)</span>
                        <span className="font-bold text-[#062D26]">${taxesAndFees}</span>
                      </div>
                    </div>

                    <div className="flex items-baseline justify-between pt-3 mb-4">
                      <div>
                        <span className="text-sm font-bold text-[#062D26] uppercase tracking-wider block">Total</span>
                        <span className="text-[11px] font-semibold text-[#176B50]">
                          ETB {grandTotalETB.toLocaleString()}
                        </span>
                      </div>
                      <span className="text-3xl font-display font-bold text-[#176B50]">${grandTotal}</span>
                    </div>

                    <PaymentMethodSelector
                      selectedMethod={paymentMethod}
                      onSelectMethod={setPaymentMethod}
                      telebirrPhone={telebirrPhone}
                      onTelebirrPhoneChange={setTelebirrPhone}
                    />
                  </div>

                  <div>
                    <button type="submit"
                      className="btn-primary w-full py-4 rounded-xl text-sm font-bold tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                    >
                      <ShieldCheck className="w-4 h-4" />
                      {paymentMethod === 'hotel'
                        ? `Confirm Reservation ($${grandTotal})`
                        : `Pay $${grandTotal} via ${chosenPaymentLabel.split(' ')[0]}`}
                    </button>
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
                <p><span className="font-bold text-[#062D26]">Payment Method:</span> {chosenPaymentLabel}</p>
                <p><span className="font-bold text-[#062D26]">Total Amount:</span> ${grandTotal} USD (ETB {grandTotalETB.toLocaleString()})</p>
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
