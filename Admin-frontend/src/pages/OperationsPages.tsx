import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Filter,
  Mail,
  Phone,
  Plus,
  Search,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import type {
  GuestProfile,
  MaintenanceTicket,
  ReservationItem,
  ReservationStatus,
  RoomRecord,
} from '../types/admin';

/* ─────────────────────────── RESERVATIONS PAGE ─────────────────────────── */

interface ReservationsPageProps {
  reservations: ReservationItem[];
  searchQuery: string;
  onUpdateStatus: (id: string, status: ReservationStatus) => void;
  onOpenNewBooking: () => void;
}

export const ReservationsPage: React.FC<ReservationsPageProps> = ({
  reservations,
  searchQuery,
  onUpdateStatus,
  onOpenNewBooking,
}) => {
  const [statusFilter, setStatusFilter] = useState<'All' | ReservationStatus>('All');
  const [localSearch, setLocalSearch] = useState('');
  const [selectedRes, setSelectedRes] = useState<ReservationItem | null>(null);

  const combinedQuery = (localSearch || searchQuery).trim().toLowerCase();

  const filtered = useMemo(() => {
    return reservations.filter((r) => {
      const matchesStatus = statusFilter === 'All' || r.status === statusFilter;
      const matchesQuery =
        !combinedQuery ||
        r.guestName.toLowerCase().includes(combinedQuery) ||
        r.roomNumber.toLowerCase().includes(combinedQuery) ||
        r.roomType.toLowerCase().includes(combinedQuery) ||
        r.id.toLowerCase().includes(combinedQuery);
      return matchesStatus && matchesQuery;
    });
  }, [reservations, statusFilter, combinedQuery]);

  const tabs: Array<'All' | ReservationStatus> = [
    'All',
    'Confirmed',
    'Checked In',
    'Pending',
    'Checked Out',
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-[24px] font-bold text-[#12261e]">Reservations</h1>
          <p className="text-[13.5px] text-[#5e7369]">
            Manage arrivals, in-house stays, room assignments, and instant check-ins.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenNewBooking}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0b6b4b] px-4 py-2.5 text-[13.5px] font-semibold text-white shadow-sm hover:bg-[#08543a] transition cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>New booking</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#e4eae4] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`rounded-xl px-3.5 py-1.5 text-[13px] font-semibold transition cursor-pointer ${
                statusFilter === tab
                  ? 'bg-[#053225] text-white'
                  : 'bg-[#f4f7f4] text-[#455e52] hover:bg-[#e6efe9]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#778b81]" />
          <input
            type="text"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder="Filter by guest or room..."
            className="w-full rounded-xl border border-[#dfe6df] bg-[#fafbfa] py-1.5 pr-3 pl-9 text-[13px] focus:border-[#0b6b4b] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-[#e4eae4] bg-white p-5 shadow-2xs overflow-x-auto">
        <table className="w-full min-w-[780px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#edf1ed] text-[12px] font-semibold text-[#687d72]">
              <th className="pb-3">Booking ID</th>
              <th className="pb-3">Guest</th>
              <th className="pb-3">Room</th>
              <th className="pb-3">Stay Dates</th>
              <th className="pb-3">Total (ETB)</th>
              <th className="pb-3">Status</th>
              <th className="pb-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f0f3f0] text-[13.5px]">
            {filtered.map((res) => (
              <tr
                key={res.id}
                onClick={() => setSelectedRes(res)}
                className="hover:bg-[#f8fbf9] cursor-pointer transition"
              >
                <td className="py-3.5 font-semibold text-[#0b6b4b]">{res.id}</td>
                <td className="py-3.5">
                  <div className="flex items-center gap-3">
                    <img
                      src={res.guestAvatar}
                      alt={res.guestName}
                      className="h-9 w-9 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-semibold text-[#132a21]">{res.guestName}</p>
                      <p className="text-[11.5px] text-[#6a7f75]">{res.guestEmail}</p>
                    </div>
                  </div>
                </td>
                <td className="py-3.5">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={res.roomImage}
                      alt={res.roomType}
                      className="h-8 w-14 rounded-lg object-cover"
                    />
                    <span className="font-medium text-[#273f34]">
                      {res.roomNumber} {res.roomType}
                    </span>
                  </div>
                </td>
                <td className="py-3.5 text-[#3b5247]">
                  {res.checkInDate} → {res.checkOutDate}
                  <span className="block text-[11px] text-[#758a7f]">
                    {res.nights} nights · {res.guestsCount} guests
                  </span>
                </td>
                <td className="py-3.5 font-bold text-[#132a21]">
                  ETB {res.totalAmountETB.toLocaleString()}
                </td>
                <td className="py-3.5">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-[12px] font-semibold ${
                      res.status === 'Confirmed'
                        ? 'bg-[#d8f3e5] text-[#096141]'
                        : res.status === 'Checked In'
                        ? 'bg-[#0b6b4b] text-white'
                        : res.status === 'Pending'
                        ? 'bg-[#fde5d2] text-[#a34d14]'
                        : 'bg-[#eceff1] text-[#455a64]'
                    }`}
                  >
                    {res.status}
                  </span>
                </td>
                <td className="py-3.5 text-right" onClick={(e) => e.stopPropagation()}>
                  {res.status === 'Confirmed' || res.status === 'Pending' ? (
                    <button
                      type="button"
                      onClick={() => onUpdateStatus(res.id, 'Checked In')}
                      className="rounded-lg bg-[#eaf6ef] px-3 py-1 text-[12px] font-semibold text-[#0b6b4b] hover:bg-[#0b6b4b] hover:text-white transition cursor-pointer"
                    >
                      Check in
                    </button>
                  ) : res.status === 'Checked In' ? (
                    <button
                      type="button"
                      onClick={() => onUpdateStatus(res.id, 'Checked Out')}
                      className="rounded-lg bg-[#f3f4f6] px-3 py-1 text-[12px] font-semibold text-[#374151] hover:bg-[#1f2937] hover:text-white transition cursor-pointer"
                    >
                      Check out
                    </button>
                  ) : (
                    <span className="text-[12px] text-[#7c9086]">Completed</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Reservation Detail Drawer */}
      {selectedRes && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/35 backdrop-blur-xs">
          <div className="h-full w-full max-w-md bg-white p-6 shadow-2xl overflow-y-auto flex flex-col justify-between">
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-[#edf1ed] pb-4">
                <div>
                  <span className="text-[11px] font-bold tracking-wider text-[#0b6b4b] uppercase">
                    {selectedRes.id}
                  </span>
                  <h2 className="text-[20px] font-bold text-[#132a21]">{selectedRes.guestName}</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedRes(null)}
                  className="rounded-lg p-1.5 text-[#5f7369] hover:bg-[#f2f6f3]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <img
                src={selectedRes.roomImage}
                alt={selectedRes.roomType}
                className="h-44 w-full rounded-2xl object-cover"
              />

              <div className="grid grid-cols-2 gap-3 rounded-2xl bg-[#f6f9f7] p-4 text-[13px]">
                <div>
                  <p className="text-[#687d72]">Room</p>
                  <p className="font-bold text-[#132a21]">
                    {selectedRes.roomNumber} {selectedRes.roomType}
                  </p>
                </div>
                <div>
                  <p className="text-[#687d72]">Arrival Time</p>
                  <p className="font-bold text-[#132a21]">{selectedRes.arrivalTime}</p>
                </div>
                <div>
                  <p className="text-[#687d72]">Stay Duration</p>
                  <p className="font-bold text-[#132a21]">{selectedRes.nights} Nights</p>
                </div>
                <div>
                  <p className="text-[#687d72]">Total Folio</p>
                  <p className="font-bold text-[#0b6b4b]">
                    ETB {selectedRes.totalAmountETB.toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="space-y-2 text-[13.5px]">
                <p className="flex items-center gap-2 text-[#324a3f]">
                  <Mail className="h-4 w-4 text-[#0b6b4b]" />
                  {selectedRes.guestEmail}
                </p>
                <p className="flex items-center gap-2 text-[#324a3f]">
                  <Phone className="h-4 w-4 text-[#0b6b4b]" />
                  {selectedRes.guestPhone}
                </p>
              </div>

              {selectedRes.specialRequest && (
                <div className="rounded-xl border border-[#e6decb] bg-[#fcf9f2] p-3.5 text-[13px] text-[#5e4720]">
                  <p className="font-semibold mb-1">Special Request</p>
                  <p>{selectedRes.specialRequest}</p>
                </div>
              )}
            </div>

            <div className="mt-6 flex gap-3 pt-4 border-t border-[#edf1ed]">
              <button
                type="button"
                onClick={() => {
                  onUpdateStatus(selectedRes.id, 'Checked In');
                  setSelectedRes(null);
                }}
                className="flex-1 rounded-xl bg-[#0b6b4b] py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#08543a]"
              >
                Check In Guest
              </button>
              <button
                type="button"
                onClick={() => setSelectedRes(null)}
                className="rounded-xl border border-[#dce4dc] px-4 py-2.5 text-[13.5px] font-semibold text-[#3c5449]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ─────────────────────────── ROOM CALENDAR PAGE ─────────────────────────── */

export const RoomCalendarPage: React.FC<{
  rooms: RoomRecord[];
  reservations: ReservationItem[];
}> = ({ rooms, reservations }) => {
  const days = ['24 Dec', '25 Dec', '26 Dec', '27 Dec', '28 Dec', '29 Dec', '30 Dec'];

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-[24px] font-bold text-[#12261e]">Room calendar</h1>
        <p className="text-[13.5px] text-[#5e7369]">
          7-day live occupancy timeline across suites, deluxe, and twin units.
        </p>
      </div>

      <div className="rounded-2xl border border-[#e4eae4] bg-white p-5 shadow-2xs overflow-x-auto">
        <table className="w-full min-w-[820px] border-collapse">
          <thead>
            <tr className="border-b border-[#edf1ed] text-left text-[12px] font-semibold text-[#687d72]">
              <th className="py-3 pr-4 w-48">Room</th>
              {days.map((d) => (
                <th key={d} className="py-3 px-2 text-center">
                  {d}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f0f3f0] text-[13px]">
            {rooms.map((room, rIdx) => {
              const matchingRes = reservations.find((r) => r.roomNumber === room.number);
              return (
                <tr key={room.number} className="hover:bg-[#fafcfa]">
                  <td className="py-3 pr-4">
                    <p className="font-bold text-[#132a21]">
                      Room {room.number} · {room.type}
                    </p>
                    <p className="text-[11px] text-[#6d8077]">
                      Floor {room.floor} · ETB {room.rateETB.toLocaleString()}/night
                    </p>
                  </td>
                  {days.map((day, dIdx) => {
                    const isBooked =
                      matchingRes && dIdx >= 1 && dIdx <= Math.min(5, matchingRes.nights);
                    const isRepair = room.status === 'Repairs' && dIdx <= 2;

                    return (
                      <td key={day} className="p-1.5">
                        {isRepair ? (
                          <div className="rounded-lg bg-[#ede9fe] px-2 py-2 text-center text-[11px] font-semibold text-[#5b21b6]">
                            Maintenance
                          </div>
                        ) : isBooked ? (
                          <div className="rounded-lg bg-[#0b6b4b] px-2 py-2 text-center text-[11px] font-semibold text-white truncate">
                            {matchingRes.guestName.split(' ')[0]}
                          </div>
                        ) : rIdx % 3 === 0 && dIdx === 0 ? (
                          <div className="rounded-lg bg-[#d8f3e5] px-2 py-2 text-center text-[11px] font-semibold text-[#096141]">
                            Checkout
                          </div>
                        ) : (
                          <div className="rounded-lg border border-dashed border-[#e4eae4] py-2 text-center text-[11px] text-[#9ab0a5]">
                            Open
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

/* ─────────────────────────── GUESTS DIRECTORY ─────────────────────────── */

export const GuestsPage: React.FC<{ guests: GuestProfile[] }> = ({ guests }) => {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-[24px] font-bold text-[#12261e]">Guests &amp; VIP Directory</h1>
        <p className="text-[13.5px] text-[#5e7369]">
          Loyalty tiers, stay history, lifetime spend, and personalized room preferences.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {guests.map((guest) => (
          <div
            key={guest.id}
            className="rounded-2xl border border-[#e4eae4] bg-white p-5 shadow-2xs flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src={guest.avatar}
                    alt={guest.name}
                    className="h-12 w-12 rounded-full object-cover ring-2 ring-[#e4eae4]"
                  />
                  <div>
                    <h3 className="font-bold text-[15.5px] text-[#132a21]">{guest.name}</h3>
                    <p className="text-[12px] text-[#6d8077]">{guest.nationality}</p>
                  </div>
                </div>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    guest.vipTier === 'Platinum'
                      ? 'bg-[#053225] text-[#e5c782]'
                      : guest.vipTier === 'Gold'
                      ? 'bg-[#fef3c7] text-[#92400e]'
                      : 'bg-[#f1f5f9] text-[#475569]'
                  }`}
                >
                  <Sparkles className="h-3 w-3" />
                  {guest.vipTier}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-[#f7faf8] p-3 text-[12.5px]">
                <div>
                  <p className="text-[#6d8077]">Total Stays</p>
                  <p className="font-bold text-[#132a21]">{guest.staysCount} stays</p>
                </div>
                <div>
                  <p className="text-[#6d8077]">Lifetime Spend</p>
                  <p className="font-bold text-[#0b6b4b]">
                    ETB {guest.totalSpentETB.toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {guest.preferences.map((pref) => (
                  <span
                    key={pref}
                    className="rounded-lg bg-[#eef6f1] px-2.5 py-1 text-[11px] font-medium text-[#244c3c]"
                  >
                    {pref}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#edf1ed] flex items-center justify-between text-[12px] text-[#6d8077]">
              <span>Last stay: {guest.lastStay}</span>
              <span className="font-semibold text-[#0b6b4b]">{guest.phone}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ─────────────────────────── HOUSEKEEPING PAGE ─────────────────────────── */

export const HousekeepingPage: React.FC<{
  rooms: RoomRecord[];
  onCycleHousekeeping: (roomNumber: string) => void;
}> = ({ rooms, onCycleHousekeeping }) => {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[24px] font-bold text-[#12261e]">Housekeeping</h1>
          <p className="text-[13.5px] text-[#5e7369]">
            Click any room status pill to advance cleaning workflow (Dirty → In Progress → Clean → Inspected).
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {rooms.map((room) => {
          const badgeStyle =
            room.housekeeping === 'Inspected'
              ? 'bg-[#0b6b4b] text-white'
              : room.housekeeping === 'Clean'
              ? 'bg-[#d8f3e5] text-[#096141]'
              : room.housekeeping === 'In Progress'
              ? 'bg-[#fef3c7] text-[#92400e]'
              : 'bg-[#fee2e2] text-[#991b1b]';

          return (
            <div
              key={room.number}
              className="rounded-2xl border border-[#e4eae4] bg-white overflow-hidden shadow-2xs"
            >
              <img src={room.image} alt={room.type} className="h-32 w-full object-cover" />
              <div className="p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-[#132a21]">
                    Room {room.number} · {room.type}
                  </h3>
                  <span className="text-[11.5px] text-[#6d8077]">Fl {room.floor}</span>
                </div>

                <p className="text-[12.5px] text-[#5e7369]">
                  Attendant: <strong className="text-[#132a21]">{room.attendant}</strong>
                </p>

                <button
                  type="button"
                  onClick={() => onCycleHousekeeping(room.number)}
                  className={`w-full rounded-xl py-2 text-[12.5px] font-semibold transition cursor-pointer ${badgeStyle}`}
                >
                  {room.housekeeping}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ─────────────────────────── MAINTENANCE PAGE ─────────────────────────── */

export const MaintenancePage: React.FC<{
  tickets: MaintenanceTicket[];
  onToggleTicketStatus: (id: string) => void;
}> = ({ tickets, onToggleTicketStatus }) => {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-[24px] font-bold text-[#12261e]">Maintenance &amp; Engineering</h1>
        <p className="text-[13.5px] text-[#5e7369]">
          Track room repairs, HVAC alerts, and facility work orders.
        </p>
      </div>

      <div className="space-y-3">
        {tickets.map((t) => (
          <div
            key={t.id}
            className="flex flex-col gap-3 rounded-2xl border border-[#e4eae4] bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f3f0ff] text-[#6d28d9]">
                <Wrench className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[12px] font-bold text-[#0b6b4b]">{t.id}</span>
                  <span className="rounded-md bg-[#f4f7f4] px-2 py-0.5 text-[11px] font-semibold text-[#314b3f]">
                    Room {t.roomNumber} · {t.category}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10.5px] font-bold ${
                      t.priority === 'Urgent'
                        ? 'bg-[#fee2e2] text-[#991b1b]'
                        : t.priority === 'High'
                        ? 'bg-[#fef3c7] text-[#92400e]'
                        : 'bg-[#e0f2fe] text-[#075985]'
                    }`}
                  >
                    {t.priority}
                  </span>
                </div>
                <p className="mt-1 font-semibold text-[#132a21]">{t.issue}</p>
                <p className="text-[12px] text-[#6d8077] flex items-center gap-2 mt-0.5">
                  <Clock className="h-3.5 w-3.5" /> Reported {t.reportedAt} · Assigned to {t.assignedTo}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onToggleTicketStatus(t.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-[12.5px] font-semibold transition cursor-pointer ${
                t.status === 'Resolved'
                  ? 'bg-[#d8f3e5] text-[#096141]'
                  : t.status === 'In Progress'
                  ? 'bg-[#fef3c7] text-[#92400e]'
                  : 'bg-[#f3f4f6] text-[#374151]'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>{t.status}</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
