import React, { useState } from 'react';
import { Calendar, Sparkles, User, X } from 'lucide-react';
import type { ReservationItem } from '../types/admin';

interface NewBookingModalProps {
  open: boolean;
  onClose: () => void;
  onCreateBooking: (booking: ReservationItem) => void;
}

const roomPresets = [
  {
    type: 'Deluxe',
    number: '308',
    rate: 21600,
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=300&q=80',
  },
  {
    type: 'Suite',
    number: '506',
    rate: 37000,
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=300&q=80',
  },
  {
    type: 'Twin',
    number: '212',
    rate: 19200,
    image: 'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=300&q=80',
  },
  {
    type: 'Presidential',
    number: '602',
    rate: 88300,
    image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=300&q=80',
  },
];

export const NewBookingModal: React.FC<NewBookingModalProps> = ({
  open,
  onClose,
  onCreateBooking,
}) => {
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('+251 911 ');
  const [selectedRoomIdx, setSelectedRoomIdx] = useState(0);
  const [arrivalTime, setArrivalTime] = useState('15:30');
  const [nights, setNights] = useState(3);
  const [guestsCount, setGuestsCount] = useState(2);
  const [status, setStatus] = useState<'Confirmed' | 'Pending'>('Confirmed');
  const [specialRequest, setSpecialRequest] = useState('');

  if (!open) return null;

  const chosenRoom = roomPresets[selectedRoomIdx];
  const estimatedTotal = chosenRoom.rate * nights;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;

    const newRes: ReservationItem = {
      id: `RES-${Math.floor(9410 + Math.random() * 580)}`,
      guestName: guestName.trim(),
      guestEmail: guestEmail.trim() || 'guest@habeshagrandhotel.com',
      guestPhone: guestPhone.trim() || '+251 911 000 000',
      guestAvatar:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80',
      roomNumber: chosenRoom.number,
      roomType: chosenRoom.type,
      roomImage: chosenRoom.image,
      arrivalTime,
      checkInDate: '2026-12-25',
      checkOutDate: `2026-12-${25 + nights}`,
      nights,
      guestsCount,
      totalAmountETB: estimatedTotal,
      status,
      paymentStatus: status === 'Confirmed' ? 'Paid' : 'Deposit',
      specialRequest: specialRequest.trim() || undefined,
      vipTier: chosenRoom.type === 'Presidential' || chosenRoom.type === 'Suite' ? 'Gold' : 'Standard',
    };

    onCreateBooking(newRes);
    setGuestName('');
    setGuestEmail('');
    setSpecialRequest('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs">
      <div className="w-full max-w-xl rounded-3xl border border-[#e2e8e2] bg-white shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between bg-[#053225] px-6 py-5 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#e5c782]">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-[18px] font-bold">New Reservation</h2>
              <p className="text-[12px] text-[#b4c8bc]">Habesha Grand Addis Ababa · Instant Room Assignment</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#b4c8bc] hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-[12px] font-semibold text-[#3c5449] mb-1.5">
                Guest Full Name *
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7c9086]" />
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="e.g. Abebe Kebede"
                  className="w-full rounded-xl border border-[#dce4dc] py-2.5 pr-3 pl-9 text-[13.5px] focus:border-[#0b6b4b] focus:outline-none focus:ring-2 focus:ring-[#0b6b4b]/15"
                />
              </div>
            </div>

            <div>
              <label className="block text-[12px] font-semibold text-[#3c5449] mb-1.5">
                Guest Email
              </label>
              <input
                type="email"
                value={guestEmail}
                onChange={(e) => setGuestEmail(e.target.value)}
                placeholder="abebe@example.com"
                className="w-full rounded-xl border border-[#dce4dc] px-3.5 py-2.5 text-[13.5px] focus:border-[#0b6b4b] focus:outline-none focus:ring-2 focus:ring-[#0b6b4b]/15"
              />
            </div>

            <div>
              <label className="block text-[12px] font-semibold text-[#3c5449] mb-1.5">
                Room Category &amp; Unit
              </label>
              <select
                value={selectedRoomIdx}
                onChange={(e) => setSelectedRoomIdx(Number(e.target.value))}
                className="w-full rounded-xl border border-[#dce4dc] bg-white px-3.5 py-2.5 text-[13.5px] focus:border-[#0b6b4b] focus:outline-none"
              >
                {roomPresets.map((room, idx) => (
                  <option key={room.number} value={idx}>
                    Room {room.number} {room.type} — ETB {room.rate.toLocaleString()}/night
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[12px] font-semibold text-[#3c5449] mb-1.5">
                Phone Number
              </label>
              <input
                type="text"
                value={guestPhone}
                onChange={(e) => setGuestPhone(e.target.value)}
                className="w-full rounded-xl border border-[#dce4dc] px-3.5 py-2.5 text-[13.5px] focus:border-[#0b6b4b] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-[12px] font-semibold text-[#3c5449] mb-1.5">
                Arrival Time
              </label>
              <input
                type="time"
                value={arrivalTime}
                onChange={(e) => setArrivalTime(e.target.value)}
                className="w-full rounded-xl border border-[#dce4dc] px-3 py-2 text-[13.5px] focus:border-[#0b6b4b] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-[#3c5449] mb-1.5">
                Nights
              </label>
              <input
                type="number"
                min={1}
                max={30}
                value={nights}
                onChange={(e) => setNights(Math.max(1, Number(e.target.value)))}
                className="w-full rounded-xl border border-[#dce4dc] px-3 py-2 text-[13.5px] focus:border-[#0b6b4b] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-[#3c5449] mb-1.5">
                Guests
              </label>
              <input
                type="number"
                min={1}
                max={6}
                value={guestsCount}
                onChange={(e) => setGuestsCount(Math.max(1, Number(e.target.value)))}
                className="w-full rounded-xl border border-[#dce4dc] px-3 py-2 text-[13.5px] focus:border-[#0b6b4b] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-[12px] font-semibold text-[#3c5449] mb-1.5">
                Booking Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as 'Confirmed' | 'Pending')}
                className="w-full rounded-xl border border-[#dce4dc] bg-white px-3.5 py-2.5 text-[13.5px] focus:border-[#0b6b4b] focus:outline-none"
              >
                <option value="Confirmed">Confirmed (Paid)</option>
                <option value="Pending">Pending (Deposit)</option>
              </select>
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-[#3c5449] mb-1.5">
                Special Request
              </label>
              <input
                type="text"
                value={specialRequest}
                onChange={(e) => setSpecialRequest(e.target.value)}
                placeholder="Airport pickup, high floor..."
                className="w-full rounded-xl border border-[#dce4dc] px-3.5 py-2.5 text-[13.5px] focus:border-[#0b6b4b] focus:outline-none"
              />
            </div>
          </div>

          {/* Summary Bar */}
          <div className="flex items-center justify-between rounded-2xl bg-[#f3f8f5] px-4 py-3 border border-[#deebe3]">
            <div className="flex items-center gap-2 text-[13px] text-[#335244]">
              <Calendar className="h-4 w-4 text-[#0b6b4b]" />
              <span>
                {nights} night{nights > 1 ? 's' : ''} · {chosenRoom.type} Room {chosenRoom.number}
              </span>
            </div>
            <div className="text-right">
              <span className="text-[11px] uppercase tracking-wider text-[#627d70] block">Total</span>
              <span className="text-[16px] font-bold text-[#053225]">
                ETB {estimatedTotal.toLocaleString()}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#dce4dc] px-4 py-2.5 text-[13.5px] font-semibold text-[#3c5449] hover:bg-[#f6f8f6]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-[#0b6b4b] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-sm hover:bg-[#08543a] transition"
            >
              Create reservation
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
