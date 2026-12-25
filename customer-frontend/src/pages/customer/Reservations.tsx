import React, { useMemo, useState } from 'react';
import {
  Download,
  Edit3,
  Grid,
  List,
  QrCode,
  RefreshCw,
  Search,
  X,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCustomer } from '../../context/CustomerContext';
import type { CustomerReservation, ReservationStatus } from '../../types/customer';

const STATUS_BADGES: Record<ReservationStatus, string> = {
  Confirmed: 'bg-emerald-100 text-emerald-800',
  Pending: 'bg-orange-100 text-orange-800',
  'Checked-in': 'bg-teal-100 text-teal-800',
  Completed: 'bg-blue-100 text-blue-800',
  Cancelled: 'bg-red-100 text-red-800',
};

export const CustomerReservations: React.FC = () => {
  const {
    reservations,
    updateReservationStatus,
    modifyReservationDates,
    theme,
    showToast,
  } = useCustomer();
  const navigate = useNavigate();

  const [tab, setTab] = useState<'All' | 'Upcoming' | 'Currently Staying' | 'Completed' | 'Cancelled'>('All');
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selected, setSelected] = useState<CustomerReservation | null>(null);
  const [modifyTarget, setModifyTarget] = useState<CustomerReservation | null>(null);
  const [modCheckIn, setModCheckIn] = useState('');
  const [modCheckOut, setModCheckOut] = useState('');
  const [modGuests, setModGuests] = useState(2);

  const isDark = theme === 'dark';
  const cardBg = isDark
    ? 'bg-[#0f241f] border-white/10 text-white'
    : 'bg-white border-[#E8DDCB] text-[#101614]';

  const filtered = useMemo(() => {
    return reservations.filter((r) => {
      const matchesTab =
        tab === 'All' ||
        (tab === 'Upcoming' && (r.status === 'Confirmed' || r.status === 'Pending')) ||
        (tab === 'Currently Staying' && r.status === 'Checked-in') ||
        (tab === 'Completed' && r.status === 'Completed') ||
        (tab === 'Cancelled' && r.status === 'Cancelled');

      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        r.id.toLowerCase().includes(q) ||
        r.roomName.toLowerCase().includes(q) ||
        (r.roomNumber && r.roomNumber.toLowerCase().includes(q));

      return matchesTab && matchesSearch;
    });
  }, [reservations, tab, search]);

  const openModify = (r: CustomerReservation) => {
    setModifyTarget(r);
    setModCheckIn(r.checkIn);
    setModCheckOut(r.checkOut);
    setModGuests(r.guests);
  };

  return (
    <div className="space-y-6">
      {/* Filter Bar */}
      <div className={`rounded-2xl border p-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between ${cardBg}`}>
        <div className="flex flex-wrap gap-1.5">
          {(['All', 'Upcoming', 'Currently Staying', 'Completed', 'Cancelled'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                tab === t
                  ? 'bg-[#062D26] text-[#D4AF76]'
                  : isDark
                  ? 'bg-white/5 text-white/75 hover:bg-white/10'
                  : 'bg-[#FAF7F0] text-[#062D26] hover:bg-[#E8DDCB]/60'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <div className="relative flex-1 sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B88646]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search ID, room..."
              className={`w-full rounded-xl border py-2 pr-3 pl-9 text-xs focus:outline-none ${
                isDark ? 'border-white/15 bg-white/5 text-white' : 'border-[#E8DDCB] bg-[#FAF7F0]'
              }`}
            />
          </div>

          <div className="inline-flex rounded-xl border border-[#E8DDCB]/60 p-0.5">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`rounded-lg p-1.5 cursor-pointer ${viewMode === 'grid' ? 'bg-[#176B50] text-white' : 'opacity-60'}`}
            >
              <Grid className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`rounded-lg p-1.5 cursor-pointer ${viewMode === 'list' ? 'bg-[#176B50] text-white' : 'opacity-60'}`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Reservations Grid / List */}
      <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 gap-5' : 'space-y-4'}>
        {filtered.map((res) => (
          <div
            key={res.id}
            className={`rounded-3xl border overflow-hidden shadow-xs flex flex-col ${
              viewMode === 'list' ? 'md:flex-row' : ''
            } ${cardBg}`}
          >
            <img
              src={res.roomImage}
              alt={res.roomName}
              className={viewMode === 'list' ? 'h-48 md:h-auto md:w-64 object-cover shrink-0' : 'h-48 w-full object-cover'}
            />
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#B88646]">{res.id}</span>
                  <span className={`rounded-full px-3 py-0.5 text-[11px] font-bold ${STATUS_BADGES[res.status]}`}>
                    {res.status}
                  </span>
                </div>
                <h3 className="mt-1 font-display text-xl font-bold">{res.roomName}</h3>
                <p className="text-xs opacity-70 mt-0.5">
                  {res.roomNumber ? `Room ${res.roomNumber} · ` : ''}
                  {res.checkIn} → {res.checkOut} ({res.nights} nights · {res.guests} guests)
                </p>
                <p className="mt-2 text-base font-bold text-[#176B50]">
                  ETB {res.totalETB.toLocaleString()} ·{' '}
                  <span className="text-xs font-semibold opacity-75">{res.paymentStatus}</span>
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-[#E8DDCB]/40">
                <button
                  type="button"
                  onClick={() => setSelected(res)}
                  className="rounded-xl bg-[#062D26] px-3 py-1.5 text-xs font-bold text-[#D4AF76] cursor-pointer"
                >
                  Details &amp; QR
                </button>

                {(res.status === 'Confirmed' || res.status === 'Pending') && (
                  <>
                    <button
                      type="button"
                      onClick={() => updateReservationStatus(res.id, 'Checked-in')}
                      className="rounded-xl bg-[#176B50] px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
                    >
                      Digital Check-in
                    </button>
                    <button
                      type="button"
                      onClick={() => openModify(res)}
                      className="inline-flex items-center gap-1 rounded-xl border border-[#E8DDCB] px-3 py-1.5 text-xs font-semibold cursor-pointer"
                    >
                      <Edit3 className="h-3.5 w-3.5" /> Modify
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm(`Cancel reservation ${res.id}?`)) {
                          updateReservationStatus(res.id, 'Cancelled');
                        }
                      }}
                      className="rounded-xl border border-red-300 px-3 py-1.5 text-xs font-semibold text-red-600 cursor-pointer"
                    >
                      Cancel
                    </button>
                  </>
                )}

                {res.status === 'Checked-in' && (
                  <button
                    type="button"
                    onClick={() => updateReservationStatus(res.id, 'Completed')}
                    className="rounded-xl bg-[#E87532] px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
                  >
                    Digital Check-out
                  </button>
                )}

                {(res.status === 'Completed' || res.status === 'Cancelled') && (
                  <button
                    type="button"
                    onClick={() => navigate('/customer/book-room')}
                    className="inline-flex items-center gap-1 rounded-xl bg-[#176B50] px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
                  >
                    <RefreshCw className="h-3.5 w-3.5" /> Rebook Room
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => showToast(`Confirmation PDF downloaded for ${res.id}`)}
                  className="inline-flex items-center gap-1 rounded-xl border border-[#E8DDCB] px-3 py-1.5 text-xs font-semibold cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" /> PDF
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Details & QR Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 text-[#062D26] shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl font-bold">{selected.roomName}</h3>
              <button type="button" onClick={() => setSelected(null)} className="p-1 cursor-pointer">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mx-auto flex h-36 w-36 items-center justify-center rounded-2xl border border-[#E8DDCB] bg-[#FAF7F0]">
              <QrCode className="h-24 w-24 text-[#062D26]" />
            </div>
            <div className="space-y-1.5 text-xs bg-[#FAF7F0] p-4 rounded-2xl">
              <p><strong>Reservation:</strong> {selected.id}</p>
              <p><strong>Dates:</strong> {selected.checkIn} to {selected.checkOut}</p>
              <p><strong>Total:</strong> ETB {selected.totalETB.toLocaleString()} ({selected.paymentStatus})</p>
              {selected.specialRequests && <p><strong>Notes:</strong> {selected.specialRequests}</p>}
            </div>
          </div>
        </div>
      )}

      {/* Modify Modal */}
      {modifyTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              modifyReservationDates(modifyTarget.id, modCheckIn, modCheckOut, modGuests);
              setModifyTarget(null);
            }}
            className="w-full max-w-md rounded-3xl bg-white p-6 text-[#062D26] shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-bold">Modify {modifyTarget.id}</h3>
              <button type="button" onClick={() => setModifyTarget(null)} className="cursor-pointer">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold block mb-1">Check-in Date</label>
                <input
                  type="date"
                  value={modCheckIn}
                  onChange={(e) => setModCheckIn(e.target.value)}
                  className="w-full rounded-xl border border-[#E8DDCB] px-3 py-2"
                />
              </div>
              <div>
                <label className="font-bold block mb-1">Check-out Date</label>
                <input
                  type="date"
                  value={modCheckOut}
                  onChange={(e) => setModCheckOut(e.target.value)}
                  className="w-full rounded-xl border border-[#E8DDCB] px-3 py-2"
                />
              </div>
              <div>
                <label className="font-bold block mb-1">Guests</label>
                <input
                  type="number"
                  min={1}
                  max={6}
                  value={modGuests}
                  onChange={(e) => setModGuests(Number(e.target.value))}
                  className="w-full rounded-xl border border-[#E8DDCB] px-3 py-2"
                />
              </div>
            </div>
            <button type="submit" className="btn-primary w-full rounded-xl py-2.5 text-xs font-bold uppercase cursor-pointer">
              Save Changes
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
