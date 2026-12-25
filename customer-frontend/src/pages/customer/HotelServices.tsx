import React, { useState } from 'react';
import { Calendar, Heart, Sparkles, Users, X } from 'lucide-react';
import { useCustomer } from '../../context/CustomerContext';
import type { HotelFacilityService } from '../../types/customer';

export const CustomerHotelServices: React.FC = () => {
  const {
    hotelServices,
    serviceBookings,
    bookHotelService,
    toggleFavorite,
    isFavorite,
    theme,
  } = useCustomer();

  const [selectedService, setSelectedService] = useState<HotelFacilityService | null>(null);
  const [date, setDate] = useState('2026-12-27');
  const [time, setTime] = useState('15:00');
  const [participants, setParticipants] = useState(2);

  const isDark = theme === 'dark';
  const cardBg = isDark
    ? 'bg-[#0f241f] border-white/10 text-white'
    : 'bg-white border-[#E8DDCB] text-[#101614]';

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedService) return;
    await bookHotelService({
      serviceId: selectedService.id,
      serviceName: selectedService.name,
      date,
      time,
      participants,
      totalETB: selectedService.priceETB * participants,
    });
    setSelectedService(null);
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {hotelServices.map((srv) => {
          const fav = isFavorite(srv.id);
          return (
            <div key={srv.id} className={`rounded-3xl border overflow-hidden shadow-xs flex flex-col justify-between ${cardBg}`}>
              <div>
                <div className="relative h-48">
                  <img src={srv.image} alt={srv.name} className="h-full w-full object-cover" />
                  <button
                    type="button"
                    onClick={() =>
                      toggleFavorite({
                        id: srv.id,
                        kind: 'service',
                        name: srv.name,
                        subtitle: srv.category,
                        priceETB: srv.priceETB,
                        image: srv.image,
                        available: srv.available,
                        route: '/customer/services',
                      })
                    }
                    className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#062D26] shadow cursor-pointer"
                  >
                    <Heart className={`h-4 w-4 ${fav ? 'fill-[#E87532] text-[#E87532]' : ''}`} />
                  </button>
                  <span className="absolute bottom-3 left-3 rounded-full bg-[#062D26]/90 px-3 py-1 text-[10.5px] font-bold text-[#D4AF76]">
                    {srv.category}
                  </span>
                </div>
                <div className="p-5 space-y-2">
                  <h3 className="font-display text-xl font-bold">{srv.name}</h3>
                  <p className="text-xs opacity-70">{srv.description}</p>
                  <p className="text-sm font-bold text-[#176B50] pt-1">
                    ETB {srv.priceETB.toLocaleString()} · <span className="text-xs opacity-70">{srv.durationLabel}</span>
                  </p>
                </div>
              </div>
              <div className="px-5 pb-5">
                <button
                  type="button"
                  onClick={() => setSelectedService(srv)}
                  className="btn-primary w-full rounded-xl py-2.5 text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Reserve Service
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Reservation History */}
      <div className={`rounded-3xl border p-6 shadow-xs ${cardBg}`}>
        <h3 className="font-display text-xl font-bold mb-4 flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-[#D4AF76]" /> My Service Reservations
        </h3>
        <div className="space-y-3">
          {serviceBookings.map((sb) => (
            <div
              key={sb.id}
              className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 text-xs ${
                isDark ? 'border-white/10 bg-white/5' : 'border-[#E8DDCB] bg-[#FAF7F0]'
              }`}
            >
              <div>
                <p className="font-bold text-sm">{sb.serviceName}</p>
                <p className="opacity-70">
                  {sb.id} · {sb.date} at {sb.time} · {sb.participants} participant(s)
                </p>
              </div>
              <div className="text-right">
                <p className="font-bold text-[#176B50]">ETB {sb.totalETB.toLocaleString()}</p>
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10.5px] font-bold text-emerald-800">
                  {sb.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Booking Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs">
          <form onSubmit={handleBook} className="w-full max-w-md rounded-3xl bg-white p-6 text-[#062D26] shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-bold">{selectedService.name}</h3>
              <button type="button" onClick={() => setSelectedService(null)} className="cursor-pointer">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold block mb-1"><Calendar className="inline h-3.5 w-3.5 mr-1" />Date</label>
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full rounded-xl border border-[#E8DDCB] px-3 py-2" />
              </div>
              <div>
                <label className="font-bold block mb-1">Time</label>
                <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className="w-full rounded-xl border border-[#E8DDCB] px-3 py-2" />
              </div>
              <div>
                <label className="font-bold block mb-1"><Users className="inline h-3.5 w-3.5 mr-1" />Participants</label>
                <input type="number" min={1} max={20} value={participants} onChange={(e) => setParticipants(Math.max(1, Number(e.target.value)))} className="w-full rounded-xl border border-[#E8DDCB] px-3 py-2" />
              </div>
            </div>
            <div className="rounded-xl bg-[#FAF7F0] p-3 text-xs font-bold flex justify-between">
              <span>Total</span>
              <span className="text-[#176B50]">ETB {(selectedService.priceETB * participants).toLocaleString()}</span>
            </div>
            <button type="submit" className="btn-primary w-full rounded-xl py-3 text-xs font-bold uppercase cursor-pointer">
              Confirm Service Booking
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
