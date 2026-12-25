import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Bell,
  ChevronDown,
  Globe,
  LogOut,
  Menu,
  Moon,
  Search,
  ShoppingBag,
  Sun,
  User,
} from 'lucide-react';
import { useCustomer } from '../../context/CustomerContext';

interface CustomerNavbarProps {
  onOpenMobileMenu: () => void;
}

const ROUTE_TITLES: Record<string, { en: string; am: string }> = {
  '/customer/dashboard': { en: 'Dashboard Overview', am: 'ዳሽቦርድ አጠቃላይ እይታ' },
  '/customer/reservations': { en: 'My Reservations', am: 'የእኔ ቦታ ማስያዣዎች' },
  '/customer/book-room': { en: 'Book a Room', am: 'ክፍል ይያዙ' },
  '/customer/restaurant': { en: 'Food & Drinks', am: 'ምግብ እና መጠጥ' },
  '/customer/orders': { en: 'My Orders & Tracking', am: 'የእኔ ትዕዛዞች' },
  '/customer/room-service': { en: 'Room Service', am: 'የክፍል አገልግሎት' },
  '/customer/services': { en: 'Hotel Services', am: 'የሆቴል አገልግሎቶች' },
  '/customer/favorites': { en: 'Saved Favorites', am: 'ተወዳጆች' },
  '/customer/payments': { en: 'Payments', am: 'ክፍያዎች' },
  '/customer/invoices': { en: 'Invoices', am: 'ደረሰኞች' },
  '/customer/rewards': { en: 'Loyalty & Rewards', am: 'ሽልማቶች' },
  '/customer/notifications': { en: 'Notifications', am: 'ማሳወቂያዎች' },
  '/customer/reviews': { en: 'My Reviews', am: 'ግምገማዎቼ' },
  '/customer/support': { en: 'Help & Support', am: 'እገዛ እና ድጋፍ' },
  '/customer/profile': { en: 'My Profile', am: 'መገለጫዬ' },
  '/customer/settings': { en: 'Settings & Security', am: 'ቅንብሮች' },
};

export const CustomerNavbar: React.FC<CustomerNavbarProps> = ({ onOpenMobileMenu }) => {
  const {
    profile,
    language,
    setLanguage,
    theme,
    toggleTheme,
    searchQuery,
    setSearchQuery,
    notifications,
    markAllNotificationsRead,
    cart,
    setCartOpen,
    logoutCustomer,
  } = useCustomer();

  const location = useLocation();
  const navigate = useNavigate();
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const pageTitleObj = ROUTE_TITLES[location.pathname] || {
    en: 'Guest Portal',
    am: 'የእንግዳ መግቢያ',
  };
  const pageTitle = language === 'am' ? pageTitleObj.am : pageTitleObj.en;
  const unreadCount = notifications.filter((n) => !n.read).length;
  const cartCount = cart.reduce((s, c) => s + c.quantity, 0);
  const isDark = theme === 'dark';

  return (
    <header
      className={`sticky top-0 z-30 flex items-center justify-between gap-3 border-b px-4 py-3 backdrop-blur-md transition-colors sm:px-6 ${
        isDark
          ? 'border-white/10 bg-[#0b1f1a]/90 text-white'
          : 'border-[#E8DDCB] bg-white/90 text-[#101614]'
      }`}
    >
      {/* Left: Hamburger + Title + Breadcrumb */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className={`rounded-xl border p-2 lg:hidden cursor-pointer ${
            isDark
              ? 'border-white/15 text-white hover:bg-white/10'
              : 'border-[#E8DDCB] text-[#062D26] hover:bg-[#FAF7F0]'
          }`}
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#B88646]">
            <span>HABESHA GRAND</span>
            <span>/</span>
            <span className="truncate">{pageTitle}</span>
          </div>
          <h1 className="truncate font-display text-lg sm:text-xl font-bold leading-tight">
            {pageTitle}
          </h1>
        </div>
      </div>

      {/* Center: Search */}
      <div className="relative hidden md:block flex-1 max-w-sm">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B88646]" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={
            language === 'am' ? 'ክፍሎች፣ ምግብ፣ ትዕዛዞች ይፈልጉ...' : 'Search reservations, food, services...'
          }
          className={`w-full rounded-full border py-2 pr-4 pl-10 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#D4AF76]/30 ${
            isDark
              ? 'border-white/15 bg-white/5 text-white placeholder:text-white/40'
              : 'border-[#E8DDCB] bg-[#FAF7F0] text-[#062D26] placeholder:text-[#062D26]/40'
          }`}
        />
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2 sm:gap-2.5">
        {/* Language Toggle */}
        <button
          type="button"
          onClick={() => setLanguage(language === 'en' ? 'am' : 'en')}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-2 text-xs font-bold transition cursor-pointer ${
            isDark
              ? 'border-white/15 bg-white/5 text-[#D4AF76] hover:bg-white/10'
              : 'border-[#E8DDCB] bg-[#FAF7F0] text-[#062D26] hover:border-[#D4AF76]'
          }`}
          title="Switch English / Amharic"
        >
          <Globe className="h-3.5 w-3.5 text-[#B88646]" />
          <span>{language === 'en' ? 'EN' : 'አማ'}</span>
        </button>

        {/* Theme Toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          className={`flex h-9 w-9 items-center justify-center rounded-xl border transition cursor-pointer ${
            isDark
              ? 'border-white/15 bg-white/5 text-[#D4AF76] hover:bg-white/10'
              : 'border-[#E8DDCB] bg-[#FAF7F0] text-[#062D26] hover:border-[#D4AF76]'
          }`}
          aria-label="Toggle dark/light mode"
        >
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>

        {/* Shopping Cart */}
        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className={`relative flex h-9 w-9 items-center justify-center rounded-xl border transition cursor-pointer ${
            isDark
              ? 'border-white/15 bg-white/5 text-white hover:bg-white/10'
              : 'border-[#E8DDCB] bg-[#FAF7F0] text-[#062D26] hover:border-[#D4AF76]'
          }`}
          aria-label="Open shopping cart"
        >
          <ShoppingBag className="h-4 w-4" />
          {cartCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#E87532] px-1 text-[10px] font-bold text-white">
              {cartCount}
            </span>
          )}
        </button>

        {/* Notification Bell */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setNotifOpen((p) => !p);
              setProfileOpen(false);
            }}
            className={`relative flex h-9 w-9 items-center justify-center rounded-xl border transition cursor-pointer ${
              isDark
                ? 'border-white/15 bg-white/5 text-white hover:bg-white/10'
                : 'border-[#E8DDCB] bg-[#FAF7F0] text-[#062D26] hover:border-[#D4AF76]'
            }`}
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#176B50] px-1 text-[10px] font-bold text-white">
                {unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div
              className={`absolute right-0 mt-2 w-80 rounded-2xl border p-3 shadow-2xl z-50 ${
                isDark
                  ? 'border-white/15 bg-[#0f2922] text-white'
                  : 'border-[#E8DDCB] bg-white text-[#101614]'
              }`}
            >
              <div className="flex items-center justify-between pb-2 border-b border-[#E8DDCB]/40">
                <span className="text-xs font-bold uppercase tracking-wider">
                  Notifications ({unreadCount})
                </span>
                <button
                  type="button"
                  onClick={markAllNotificationsRead}
                  className="text-[11px] font-semibold text-[#176B50] hover:underline cursor-pointer"
                >
                  Mark all read
                </button>
              </div>
              <div className="mt-2 space-y-1.5 max-h-64 overflow-y-auto">
                {notifications.slice(0, 4).map((n) => (
                  <Link
                    key={n.id}
                    to={n.linkTo}
                    onClick={() => setNotifOpen(false)}
                    className={`block rounded-xl p-2.5 text-left transition ${
                      n.read
                        ? 'opacity-75 hover:bg-black/5'
                        : isDark
                        ? 'bg-white/10'
                        : 'bg-[#FAF7F0]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-bold">{n.title}</p>
                      <span className="text-[10px] opacity-60">{n.time}</span>
                    </div>
                    <p className="mt-0.5 text-[11px] opacity-75 line-clamp-2">{n.message}</p>
                  </Link>
                ))}
              </div>
              <Link
                to="/customer/notifications"
                onClick={() => setNotifOpen(false)}
                className="mt-2 block text-center text-xs font-bold text-[#B88646] hover:underline pt-1"
              >
                View all notifications
              </Link>
            </div>
          )}
        </div>

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setProfileOpen((p) => !p);
              setNotifOpen(false);
            }}
            className="flex items-center gap-2 rounded-full p-0.5 pr-2 border border-[#D4AF76]/40 hover:border-[#D4AF76] transition cursor-pointer"
          >
            <img
              src={profile.avatar}
              alt={profile.fullName}
              className="h-8 w-8 rounded-full object-cover"
            />
            <ChevronDown className="h-3.5 w-3.5 opacity-60 hidden sm:block" />
          </button>

          {profileOpen && (
            <div
              className={`absolute right-0 mt-2 w-56 rounded-2xl border p-2 shadow-2xl z-50 ${
                isDark
                  ? 'border-white/15 bg-[#0f2922] text-white'
                  : 'border-[#E8DDCB] bg-white text-[#101614]'
              }`}
            >
              <div className="px-3 py-2 border-b border-[#E8DDCB]/30">
                <p className="text-xs font-bold truncate">{profile.fullName}</p>
                <p className="text-[11px] text-[#B88646] font-semibold">
                  {profile.membershipTier} · {profile.availablePoints.toLocaleString()} pts
                </p>
              </div>
              <Link
                to="/customer/profile"
                onClick={() => setProfileOpen(false)}
                className="mt-1 flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold hover:bg-[#176B50]/10"
              >
                <User className="h-3.5 w-3.5" /> My Profile
              </Link>
              <button
                type="button"
                onClick={() => {
                  logoutCustomer();
                  navigate('/login');
                }}
                className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-[#E87532] hover:bg-[#E87532]/10 cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
