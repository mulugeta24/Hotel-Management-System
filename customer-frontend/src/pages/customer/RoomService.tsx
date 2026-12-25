import React, { useState } from 'react';
import {
  AlarmClock,
  BedDouble,
  Droplets,
  Luggage,
  Shirt,
  Sparkles,
  Wifi,
  Wrench,
} from 'lucide-react';
import { useCustomer } from '../../context/CustomerContext';

const ROOM_SERVICE_CATALOG = [
  { name: 'Room cleaning', desc: 'Full housekeeping refresh & fresh linens', eta: '25 mins', priceETB: 0, icon: Sparkles },
  { name: 'Extra towels', desc: 'Egyptian cotton bath & pool towels', eta: '10 mins', priceETB: 0, icon: BedDouble },
  { name: 'Extra pillows', desc: 'Feather-free or memory foam pillows', eta: '10 mins', priceETB: 0, icon: BedDouble },
  { name: 'Laundry', desc: 'Same-day express pressing & dry cleaning', eta: '3 hours', priceETB: 1200, icon: Shirt },
  { name: 'Drinking water', desc: 'Chilled Ambo sparkling or still spring water', eta: '10 mins', priceETB: 0, icon: Droplets },
  { name: 'Toiletries', desc: 'Botanical bergamot bath & dental kit', eta: '12 mins', priceETB: 0, icon: Sparkles },
  { name: 'Maintenance', desc: 'HVAC, lighting, or smart TV engineering support', eta: '20 mins', priceETB: 0, icon: Wrench },
  { name: 'Wi-Fi assistance', desc: 'High-speed private VLAN pairing support', eta: '10 mins', priceETB: 0, icon: Wifi },
  { name: 'Luggage assistance', desc: 'Bellhop pickup or storage service', eta: '10 mins', priceETB: 0, icon: Luggage },
  { name: 'Wake-up call', desc: 'Personal concierge call + morning coffee option', eta: 'Scheduled', priceETB: 0, icon: AlarmClock },
];

export const CustomerRoomService: React.FC = () => {
  const { reservations, roomServiceRequests, createRoomServiceRequest, theme } = useCustomer();
  const checkedInRoom =
    reservations.find((r) => r.status === 'Checked-in')?.roomNumber || '304';

  const [serviceType, setServiceType] = useState(ROOM_SERVICE_CATALOG[0].name);
  const [quantity, setQuantity] = useState(1);
  const [preferredTime, setPreferredTime] = useState('Now');
  const [notes, setNotes] = useState('');

  const isDark = theme === 'dark';
  const cardBg = isDark
    ? 'bg-[#0f241f] border-white/10 text-white'
    : 'bg-white border-[#E8DDCB] text-[#101614]';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = ROOM_SERVICE_CATALOG.find((s) => s.name === serviceType);
    await createRoomServiceRequest({
      roomNumber: checkedInRoom,
      serviceType,
      quantity,
      preferredTime,
      notes: notes.trim() || undefined,
      priceETB: (found?.priceETB ?? 0) * quantity,
      isComplimentary: (found?.priceETB ?? 0) === 0,
    });
    setNotes('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: Catalog + Request Form */}
      <div className="lg:col-span-7 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {ROOM_SERVICE_CATALOG.map((srv) => {
            const Icon = srv.icon;
            const selected = serviceType === srv.name;
            return (
              <button
                key={srv.name}
                type="button"
                onClick={() => setServiceType(srv.name)}
                className={`rounded-2xl border p-4 text-left transition cursor-pointer ${
                  selected
                    ? 'border-[#176B50] bg-[#176B50]/10 ring-2 ring-[#176B50]/20'
                    : cardBg
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#062D26] text-[#D4AF76]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold">{srv.name}</p>
                      <p className="text-[11px] opacity-65">{srv.eta}</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-bold text-[#176B50]">
                    {srv.priceETB === 0 ? 'Complimentary' : `ETB ${srv.priceETB}`}
                  </span>
                </div>
                <p className="mt-2 text-xs opacity-70">{srv.desc}</p>
              </button>
            );
          })}
        </div>

        <form onSubmit={handleSubmit} className={`rounded-3xl border p-6 space-y-4 shadow-xs ${cardBg}`}>
          <h3 className="font-display text-xl font-bold">Submit Room Service Request</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div>
              <label className="font-bold block mb-1">Verified Room</label>
              <input
                type="text"
                readOnly
                value={`Room ${checkedInRoom}`}
                className="w-full rounded-xl border border-[#E8DDCB] bg-[#FAF7F0] px-3 py-2 font-bold text-[#062D26]"
              />
            </div>
            <div>
              <label className="font-bold block mb-1">Quantity</label>
              <input
                type="number"
                min={1}
                max={10}
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                className="w-full rounded-xl border border-[#E8DDCB] bg-[#FAF7F0] px-3 py-2 text-[#062D26]"
              />
            </div>
            <div>
              <label className="font-bold block mb-1">Preferred Time</label>
              <input
                type="text"
                value={preferredTime}
                onChange={(e) => setPreferredTime(e.target.value)}
                className="w-full rounded-xl border border-[#E8DDCB] bg-[#FAF7F0] px-3 py-2 text-[#062D26]"
              />
            </div>
          </div>
          <textarea
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Special instructions for housekeeping or engineering..."
            className="w-full rounded-xl border border-[#E8DDCB] bg-[#FAF7F0] p-3 text-xs text-[#062D26]"
          />
          <button
            type="submit"
            className="btn-primary w-full rounded-xl py-3 text-xs font-bold uppercase tracking-wider cursor-pointer"
          >
            Request {serviceType}
          </button>
        </form>
      </div>

      {/* Right: Live Service Tracking */}
      <div className={`lg:col-span-5 rounded-3xl border p-6 space-y-4 shadow-xs ${cardBg}`}>
        <h3 className="font-display text-xl font-bold">Active &amp; Recent Requests</h3>
        <div className="space-y-3">
          {roomServiceRequests.map((req) => (
            <div
              key={req.id}
              className={`rounded-2xl border p-4 space-y-1.5 ${
                isDark ? 'border-white/10 bg-white/5' : 'border-[#E8DDCB] bg-[#FAF7F0]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#B88646]">
                  {req.id} · Room {req.roomNumber}
                </span>
                <span className="rounded-full bg-[#176B50]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#176B50]">
                  {req.status}
                </span>
              </div>
              <p className="text-sm font-bold">
                {req.serviceType} (×{req.quantity})
              </p>
              <p className="text-xs opacity-65">
                {req.createdAt} · Preferred: {req.preferredTime}
              </p>
              {req.notes && <p className="text-xs italic opacity-75">“{req.notes}”</p>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
