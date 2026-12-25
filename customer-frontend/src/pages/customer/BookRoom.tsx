import React, { useMemo, useState } from 'react';
import { Check, Heart, ShieldCheck, SlidersHorizontal, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCustomer } from '../../context/CustomerContext';
import { roomsData, type Room } from '../../data/rooms';
import type { SupportedPaymentMethod } from '../../types/customer';

const USD_TO_ETB = 125;

export const BookRoom: React.FC = () => {
  const { addReservation, toggleFavorite, isFavorite, theme, profile } = useCustomer();
  const navigate = useNavigate();

  const [checkIn, setCheckIn] = useState('2026-12-27');
  const [checkOut, setCheckOut] = useState('2026-12-30');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [roomsCount, setRoomsCount] = useState(1);
  const [maxPriceETB, setMaxPriceETB] = useState(80000);
  const [sortBy, setSortBy] = useState<'recommended' | 'price-asc' | 'price-desc'>('recommended');
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [bookingRoom, setBookingRoom] = useState<Room | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<SupportedPaymentMethod>('Telebirr');

  const isDark = theme === 'dark';
  const cardBg = isDark
    ? 'bg-[#0f241f] border-white/10 text-white'
    : 'bg-white border-[#E8DDCB] text-[#101614]';

  const nights = Math.max(
    1,
    Math.ceil((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24)) || 1
  );

  const filteredRooms = useMemo(() => {
    const list = roomsData.filter((r) => r.pricePerNight * USD_TO_ETB <= maxPriceETB);
    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.pricePerNight - b.pricePerNight);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.pricePerNight - a.pricePerNight);
    return list;
  }, [maxPriceETB, sortBy]);

  const toggleCompare = (id: string) => {
    setCompareIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < 2 ? [...prev, id] : prev
    );
  };

  const handleConfirmBooking = async () => {
    if (!bookingRoom) return;
    const totalETB = bookingRoom.pricePerNight * USD_TO_ETB * nights * roomsCount;
    await addReservation({
      id: `RES-${Math.floor(9500 + Math.random() * 450)}`,
      roomId: bookingRoom.id,
      roomName: bookingRoom.name,
      roomType: bookingRoom.bedType,
      roomImage: bookingRoom.image,
      checkIn,
      checkOut,
      nights,
      guests: adults + children,
      totalETB,
      paymentStatus: paymentMethod === 'Pay at Hotel' ? 'Pending' : 'Paid',
      status: 'Confirmed',
      qrPayload: `HABESHA:${bookingRoom.id}:${profile.fullName}`,
    });
    setBookingRoom(null);
    navigate('/customer/reservations');
  };

  return (
    <div className="space-y-6">
      {/* Search & Filters */}
      <div className={`rounded-3xl border p-5 shadow-xs grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 items-end ${cardBg}`}>
        <div>
          <label className="text-[11px] font-bold uppercase opacity-65 block mb-1">Check-In</label>
          <input
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="w-full rounded-xl border border-[#E8DDCB] bg-[#FAF7F0] px-3 py-2 text-xs font-semibold text-[#062D26]"
          />
        </div>
        <div>
          <label className="text-[11px] font-bold uppercase opacity-65 block mb-1">Check-Out</label>
          <input
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="w-full rounded-xl border border-[#E8DDCB] bg-[#FAF7F0] px-3 py-2 text-xs font-semibold text-[#062D26]"
          />
        </div>
        <div>
          <label className="text-[11px] font-bold uppercase opacity-65 block mb-1">Adults / Children</label>
          <div className="flex gap-2">
            <select
              value={adults}
              onChange={(e) => setAdults(Number(e.target.value))}
              className="w-full rounded-xl border border-[#E8DDCB] bg-[#FAF7F0] px-2 py-2 text-xs font-semibold text-[#062D26]"
            >
              {[1, 2, 3, 4].map((n) => (
                <option key={n} value={n}>{n} Adt</option>
              ))}
            </select>
            <select
              value={children}
              onChange={(e) => setChildren(Number(e.target.value))}
              className="w-full rounded-xl border border-[#E8DDCB] bg-[#FAF7F0] px-2 py-2 text-xs font-semibold text-[#062D26]"
            >
              {[0, 1, 2, 3].map((n) => (
                <option key={n} value={n}>{n} Chd</option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label className="text-[11px] font-bold uppercase opacity-65 block mb-1">
            Max Nightly (ETB {maxPriceETB.toLocaleString()})
          </label>
          <input
            type="range"
            min={20000}
            max={120000}
            step={5000}
            value={maxPriceETB}
            onChange={(e) => setMaxPriceETB(Number(e.target.value))}
            className="w-full accent-[#176B50]"
          />
        </div>
        <div>
          <label className="text-[11px] font-bold uppercase opacity-65 block mb-1">Sort By</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="w-full rounded-xl border border-[#E8DDCB] bg-[#FAF7F0] px-3 py-2 text-xs font-semibold text-[#062D26]"
          >
            <option value="recommended">Recommended</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
        <div>
          <label className="text-[11px] font-bold uppercase opacity-65 block mb-1">Rooms</label>
          <select
            value={roomsCount}
            onChange={(e) => setRoomsCount(Number(e.target.value))}
            className="w-full rounded-xl border border-[#E8DDCB] bg-[#FAF7F0] px-3 py-2 text-xs font-semibold text-[#062D26]"
          >
            {[1, 2, 3].map((n) => (
              <option key={n} value={n}>{n} Room{n > 1 ? 's' : ''}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Room Comparison Strip */}
      {compareIds.length === 2 && (
        <div className={`rounded-2xl border p-4 ${cardBg}`}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#B88646] flex items-center gap-1.5">
              <SlidersHorizontal className="h-4 w-4" /> Room Comparison
            </span>
            <button type="button" onClick={() => setCompareIds([])} className="text-xs underline cursor-pointer">
              Clear
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4 text-xs">
            {compareIds.map((id) => {
              const rm = roomsData.find((r) => r.id === id);
              if (!rm) return null;
              return (
                <div key={id} className="rounded-xl border border-[#E8DDCB]/50 p-3 space-y-1">
                  <p className="font-display text-base font-bold">{rm.name}</p>
                  <p>ETB {(rm.pricePerNight * USD_TO_ETB).toLocaleString()} / night</p>
                  <p>{rm.size} · {rm.bedType} · {rm.capacity}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Room Inventory Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredRooms.map((room) => {
          const nightlyETB = room.pricePerNight * USD_TO_ETB;
          const fav = isFavorite(room.id);
          const compared = compareIds.includes(room.id);

          return (
            <div key={room.id} className={`rounded-3xl border overflow-hidden shadow-xs flex flex-col justify-between ${cardBg}`}>
              <div>
                <div className="relative h-52">
                  <img src={room.image} alt={room.name} className="h-full w-full object-cover" />
                  <button
                    type="button"
                    onClick={() =>
                      toggleFavorite({
                        id: room.id,
                        kind: 'room',
                        name: room.name,
                        subtitle: `${room.size} · ${room.bedType}`,
                        priceETB: nightlyETB,
                        image: room.image,
                        available: true,
                        route: '/customer/book-room',
                      })
                    }
                    className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#062D26] shadow cursor-pointer"
                  >
                    <Heart className={`h-4 w-4 ${fav ? 'fill-[#E87532] text-[#E87532]' : ''}`} />
                  </button>
                  <span className="absolute bottom-3 left-3 rounded-full bg-[#062D26]/90 px-3 py-1 text-xs font-bold text-[#D4AF76]">
                    ETB {nightlyETB.toLocaleString()} / night
                  </span>
                </div>

                <div className="p-5 space-y-3">
                  <div>
                    <h3 className="font-display text-xl font-bold">{room.name}</h3>
                    <p className="text-xs opacity-65 mt-0.5">
                      {room.size} · {room.bedType} · <Users className="inline h-3 w-3" /> {room.capacity}
                    </p>
                  </div>
                  <p className="text-xs opacity-75 line-clamp-2">{room.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {room.amenities.slice(0, 3).map((a) => (
                      <span key={a} className="rounded-lg bg-[#176B50]/10 px-2 py-0.5 text-[10.5px] font-semibold text-[#176B50]">
                        {a}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-5 pb-5 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setBookingRoom(room)}
                  className="btn-primary flex-1 rounded-xl py-2.5 text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Select &amp; Book
                </button>
                <button
                  type="button"
                  onClick={() => toggleCompare(room.id)}
                  className={`rounded-xl border px-3 py-2.5 text-xs font-bold cursor-pointer ${
                    compared ? 'bg-[#062D26] text-[#D4AF76] border-[#062D26]' : 'border-[#E8DDCB]'
                  }`}
                >
                  {compared ? <Check className="h-4 w-4" /> : 'Compare'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Booking Summary & Payment Modal */}
      {bookingRoom && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 text-[#062D26] shadow-2xl space-y-4">
            <h3 className="font-display text-2xl font-bold">Confirm {bookingRoom.name}</h3>
            <div className="rounded-2xl bg-[#FAF7F0] p-4 text-xs space-y-1.5 border border-[#E8DDCB]">
              <p><strong>Dates:</strong> {checkIn} → {checkOut} ({nights} nights)</p>
              <p><strong>Guests:</strong> {adults} Adults, {children} Children · {roomsCount} Room(s)</p>
              <p className="text-base font-bold text-[#176B50] pt-1">
                Total: ETB {(bookingRoom.pricePerNight * USD_TO_ETB * nights * roomsCount).toLocaleString()}
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase mb-1.5">Payment Method</label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value as SupportedPaymentMethod)}
                className="w-full rounded-xl border border-[#E8DDCB] bg-[#FAF7F0] px-3 py-2.5 text-xs font-semibold"
              >
                <option value="Telebirr">Telebirr (Instant)</option>
                <option value="Chapa">Chapa</option>
                <option value="CBE">CBE Birr</option>
                <option value="Visa/Mastercard">Visa / Mastercard</option>
                <option value="Pay at Hotel">Pay at Hotel</option>
              </select>
            </div>

            <div className="flex gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setBookingRoom(null)}
                className="flex-1 rounded-xl border border-[#E8DDCB] py-2.5 text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmBooking}
                className="btn-primary flex-1 rounded-xl py-2.5 text-xs font-bold uppercase flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <ShieldCheck className="h-4 w-4" /> Confirm Booking
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
