import React, { useState } from 'react';
import { Bell, Check, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCustomer } from '../../context/CustomerContext';

export const CustomerNotifications: React.FC = () => {
  const {
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    deleteNotification,
    theme,
  } = useCustomer();
  const navigate = useNavigate();
  const [catFilter, setCatFilter] = useState<string>('All');

  const isDark = theme === 'dark';
  const cardBg = isDark
    ? 'bg-[#0f241f] border-white/10 text-white'
    : 'bg-white border-[#E8DDCB] text-[#101614]';

  const visible =
    catFilter === 'All'
      ? notifications
      : notifications.filter((n) => n.category === catFilter);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {['All', 'Reservation', 'Check-in', 'Food Order', 'Loyalty', 'Offer'].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCatFilter(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold cursor-pointer ${
                catFilter === cat
                  ? 'bg-[#062D26] text-[#D4AF76]'
                  : isDark
                  ? 'bg-white/5 text-white/80'
                  : 'bg-white border border-[#E8DDCB] text-[#062D26]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={markAllNotificationsRead}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#176B50] px-4 py-2 text-xs font-bold text-white cursor-pointer"
        >
          <Check className="h-3.5 w-3.5" /> Mark all as read
        </button>
      </div>

      <div className="space-y-3">
        {visible.map((n) => (
          <div
            key={n.id}
            onClick={() => {
              markNotificationRead(n.id);
              navigate(n.linkTo);
            }}
            className={`rounded-2xl border p-4 flex items-start justify-between gap-4 cursor-pointer transition hover:shadow-md ${cardBg} ${
              !n.read ? 'ring-2 ring-[#176B50]/25' : 'opacity-80'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#062D26] text-[#D4AF76]">
                <Bell className="h-4 w-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-[#176B50]/12 px-2 py-0.5 text-[10px] font-bold text-[#176B50]">
                    {n.category}
                  </span>
                  <span className="text-[11px] opacity-60">{n.time}</span>
                </div>
                <p className="mt-1 text-sm font-bold">{n.title}</p>
                <p className="text-xs opacity-75">{n.message}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                deleteNotification(n.id);
              }}
              className="rounded-lg p-1.5 text-red-500 hover:bg-red-50 cursor-pointer"
              aria-label="Delete notification"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
