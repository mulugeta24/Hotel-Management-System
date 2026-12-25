import React from 'react';
import { NavLink } from 'react-router-dom';
import { CalendarDays, Home, Sparkles, User, UtensilsCrossed } from 'lucide-react';
import { useCustomer } from '../../context/CustomerContext';

export const MobileNavigation: React.FC = () => {
  const { theme, language } = useCustomer();
  const isDark = theme === 'dark';

  const items = [
    { to: '/customer/dashboard', label: language === 'am' ? 'ዋና' : 'Home', icon: Home },
    { to: '/customer/reservations', label: language === 'am' ? 'ቦታዎች' : 'Bookings', icon: CalendarDays },
    { to: '/customer/restaurant', label: language === 'am' ? 'ምግብ' : 'Food', icon: UtensilsCrossed },
    { to: '/customer/services', label: language === 'am' ? 'አገልግሎት' : 'Services', icon: Sparkles },
    { to: '/customer/profile', label: language === 'am' ? 'መገለጫ' : 'Profile', icon: User },
  ];

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className={`fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around border-t py-2 px-2 lg:hidden backdrop-blur-lg ${
        isDark
          ? 'border-white/10 bg-[#062D26]/95 text-white'
          : 'border-[#E8DDCB] bg-white/95 text-[#062D26]'
      }`}
    >
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 rounded-xl px-3 py-1 text-[10.5px] font-semibold transition ${
                isActive ? 'text-[#176B50] font-bold' : 'opacity-65'
              }`
            }
          >
            <Icon className="h-5 w-5" />
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
};
