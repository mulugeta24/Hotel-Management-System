import React, { useMemo, useState } from 'react';
import { Bell, Check, ChevronDown, Menu, Search, X } from 'lucide-react';
import type {
  NavSectionId,
  NotificationItem,
  PropertyOption,
  ReservationItem,
} from '../types/admin';

interface TopbarProps {
  properties: PropertyOption[];
  selectedProperty: PropertyOption;
  onSelectProperty: (property: PropertyOption) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  reservations: ReservationItem[];
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onNavigate: (section: NavSectionId) => void;
  onOpenMobileMenu: () => void;
}

export const Topbar: React.FC<TopbarProps> = ({
  properties,
  selectedProperty,
  onSelectProperty,
  searchQuery,
  onSearchChange,
  reservations,
  notifications,
  onMarkAllRead,
  onNavigate,
  onOpenMobileMenu,
}) => {
  const [propertyMenuOpen, setPropertyMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const unreadCount = notifications.filter((n) => n.unread).length;

  const quickResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return reservations
      .filter(
        (r) =>
          r.guestName.toLowerCase().includes(q) ||
          r.roomNumber.toLowerCase().includes(q) ||
          r.roomType.toLowerCase().includes(q) ||
          r.id.toLowerCase().includes(q)
      )
      .slice(0, 5);
  }, [searchQuery, reservations]);

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-[#e5eae5] bg-white/90 px-4 py-3 backdrop-blur-md sm:px-7">
      {/* Left: Mobile Menu + Property Switcher */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="rounded-xl border border-[#e3e8e3] p-2 text-[#183329] hover:bg-[#f2f6f3] lg:hidden"
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setPropertyMenuOpen((prev) => !prev);
              setNotifOpen(false);
            }}
            className="flex items-center gap-3 rounded-xl py-1 pr-2.5 pl-1 transition hover:bg-[#f4f7f4]"
          >
            <img
              src={selectedProperty.thumbnail}
              alt={selectedProperty.name}
              className="h-9 w-12 rounded-lg object-cover shadow-xs"
            />
            <div className="text-left">
              <div className="flex items-center gap-1.5">
                <span className="text-[14.5px] font-semibold text-[#132a21]">
                  {selectedProperty.name}
                </span>
                <ChevronDown className="h-4 w-4 text-[#5f746a]" />
              </div>
              <p className="hidden text-[11px] text-[#6d8077] sm:block">
                {selectedProperty.location}
              </p>
            </div>
          </button>

          {propertyMenuOpen && (
            <div className="absolute left-0 mt-2 w-72 rounded-2xl border border-[#e2e8e2] bg-white p-2 shadow-xl z-40">
              <p className="px-3 py-1.5 text-[11px] font-semibold tracking-wider text-[#6e8278] uppercase">
                Switch Property
              </p>
              {properties.map((prop) => {
                const selected = prop.id === selectedProperty.id;
                return (
                  <button
                    key={prop.id}
                    type="button"
                    onClick={() => {
                      onSelectProperty(prop);
                      setPropertyMenuOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left transition ${
                      selected ? 'bg-[#eaf6ef]' : 'hover:bg-[#f5f8f5]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <img
                        src={prop.thumbnail}
                        alt={prop.name}
                        className="h-8 w-10 rounded-lg object-cover"
                      />
                      <div>
                        <p className="text-[13px] font-semibold text-[#132a21]">{prop.name}</p>
                        <p className="text-[11px] text-[#6d8077]">{prop.totalRooms} rooms · {prop.occupancyPct}% occ.</p>
                      </div>
                    </div>
                    {selected && <Check className="h-4 w-4 text-[#0b6b4b]" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Center: Global Search */}
      <div className="relative hidden flex-1 max-w-md md:block">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#778b81]" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search guests, reservations, rooms..."
          className="w-full rounded-full border border-[#e3e8e3] bg-[#fafbfa] py-2 pr-9 pl-10 text-[13.5px] text-[#132a21] placeholder:text-[#7f9188] focus:border-[#0b6b4b] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0b6b4b]/15 transition"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7f9188] hover:text-[#132a21]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}

        {/* Live Search Dropdown */}
        {quickResults.length > 0 && (
          <div className="absolute left-0 right-0 mt-2 rounded-2xl border border-[#e2e8e2] bg-white p-2 shadow-xl z-40">
            <p className="px-3 py-1 text-[10.5px] font-semibold tracking-wider text-[#6e8278] uppercase">
              Matching Reservations &amp; Rooms
            </p>
            {quickResults.map((res) => (
              <button
                key={res.id}
                type="button"
                onClick={() => {
                  onNavigate('reservations');
                  onSearchChange(res.guestName);
                }}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left hover:bg-[#f4f8f5]"
              >
                <div className="flex items-center gap-2.5">
                  <img
                    src={res.guestAvatar}
                    alt={res.guestName}
                    className="h-7 w-7 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-[13px] font-semibold text-[#132a21]">{res.guestName}</p>
                    <p className="text-[11px] text-[#6d8077]">
                      Room {res.roomNumber} {res.roomType} · {res.id}
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-[#eaf6ef] px-2.5 py-0.5 text-[11px] font-semibold text-[#0b6b4b]">
                  {res.status}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Right: Notifications & Profile */}
      <div className="flex items-center gap-3">
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setNotifOpen((prev) => !prev);
              setPropertyMenuOpen(false);
            }}
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#e5eae5] bg-white text-[#233d33] transition hover:bg-[#f4f7f4]"
            aria-label="Notifications"
          >
            <Bell className="h-[18px] w-[18px]" />
            {unreadCount > 0 && (
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#f97316] ring-2 ring-white" />
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 rounded-2xl border border-[#e2e8e2] bg-white p-3 shadow-xl z-40">
              <div className="flex items-center justify-between pb-2 border-b border-[#eef2ee]">
                <span className="text-[13.5px] font-bold text-[#132a21]">
                  Notifications ({unreadCount})
                </span>
                <button
                  type="button"
                  onClick={onMarkAllRead}
                  className="text-[12px] font-semibold text-[#0b6b4b] hover:underline"
                >
                  Mark all read
                </button>
              </div>
              <div className="mt-2 space-y-1.5 max-h-64 overflow-y-auto">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className={`rounded-xl p-2.5 text-left transition ${
                      n.unread ? 'bg-[#f1f9f4]' : 'bg-white hover:bg-[#f8faf8]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[12.5px] font-semibold text-[#132a21]">{n.title}</p>
                      <span className="text-[10.5px] text-[#788a81]">{n.time}</span>
                    </div>
                    <p className="mt-0.5 text-[11.5px] text-[#5c7066]">{n.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => onNavigate('settings')}
          className="flex items-center gap-2 rounded-full p-0.5 ring-2 ring-[#e5eae5] transition hover:ring-[#0b6b4b]"
          title="Administrator Settings"
        >
          <img
            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=160&q=80"
            alt="Admin Avatar"
            className="h-9 w-9 rounded-full object-cover"
          />
        </button>
      </div>
    </header>
  );
};
