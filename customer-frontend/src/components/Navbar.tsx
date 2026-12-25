import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, User, Calendar, Leaf, ChevronDown, Utensils, Waves, Heart, ShieldCheck, Coffee, Droplets } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  onOpenBooking?: () => void;
}

// ── Mega-menu data ──────────────────────────────────────────────────────────
const DINING_MENU = {
  label: 'Dining & Bar',
  columns: [
    {
      heading: 'Ethiopian Cuisine',
      headingColor: '#E87532',
      icon: Utensils,
      items: [
        { label: 'Mekoreni — መኮረኒ', href: '/dining#mekoreni' },
        { label: 'Beyaynetu — በያይነቱ', href: '/dining#beyaynetu' },
        { label: 'Shiro — ሽሮ', href: '/dining#shiro' },
        { label: 'Pasta Be Injera', href: '/dining#pasta-injera' },
        { label: 'Doro Wat — ዶሮ ወጥ', href: '/dining#doro-wat' },
        { label: 'Tibs & Siga — ጥብስ', href: '/dining#siga' },
        { label: 'Kitfo — ክትፎ', href: '/dining#kitfo' },
        { label: 'Ethiopian Breakfast', href: '/dining#breakfast' },
      ],
    },
    {
      heading: 'Beverages',
      headingColor: '#C68B59',
      icon: Coffee,
      items: [
        { label: 'Ethiopian Coffee Ceremony', href: '/dining#bunna' },
        { label: 'Jebena Bunna — ቡና', href: '/dining#bunna' },
        { label: 'Macchiato & Espresso', href: '/dining#coffee' },
        { label: 'Fresh Mango Juice', href: '/dining#juice' },
        { label: 'Avocado Juice', href: '/dining#juice' },
        { label: 'Ethiopian Spris', href: '/dining#juice' },
        { label: 'Ambo Mineral Water', href: '/dining#water' },
        { label: 'Habesha Beer', href: '/dining#bar' },
      ],
    },
    {
      heading: 'Dining Experiences',
      headingColor: '#D4AF76',
      icon: Droplets,
      items: [
        { label: 'International Cuisine', href: '/dining#international' },
        { label: 'Desserts & Bakery', href: '/dining#desserts' },
        { label: 'Private Dining', href: '/services' },
        { label: 'Room Service', href: '/services' },
        { label: 'Restaurant Reservations', href: '/contact' },
        { label: 'View Full Menu', href: '/dining' },
      ],
    },
  ],
  featured: {
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80',
    title: 'Beyaynetu',
    titleAm: 'በያይነቱ',
    desc: 'The Ethiopian sharing platter — an abundance of flavours on one injera.',
    href: '/dining',
    badge: "Today's Special",
  },
};

const SERVICES_MENU = {
  label: 'Services',
  columns: [
    {
      heading: 'Wellness & Recreation',
      headingColor: '#27C5B8',
      icon: Waves,
      items: [
        { label: 'Swimming Pool', href: '/services#pool' },
        { label: 'Luxury Spa', href: '/services#spa' },
        { label: 'Massage Therapy', href: '/services#spa' },
        { label: 'Sauna & Steam Room', href: '/services#spa' },
        { label: 'Fitness Center', href: '/facilities' },
      ],
    },
    {
      heading: 'Events & Celebrations',
      headingColor: '#A85C72',
      icon: Heart,
      items: [
        { label: 'Weddings', href: '/events' },
        { label: 'Birthdays & Anniversaries', href: '/events' },
        { label: 'Conferences', href: '/events' },
        { label: 'Corporate Events', href: '/events' },
        { label: 'Private Dining', href: '/events' },
      ],
    },
    {
      heading: 'Guest Services',
      headingColor: '#176B50',
      icon: ShieldCheck,
      items: [
        { label: 'Airport Transfer', href: '/services#travel' },
        { label: 'Concierge', href: '/services#guest' },
        { label: 'Laundry & Dry Cleaning', href: '/services#guest' },
        { label: 'Business Center', href: '/events' },
        { label: 'All Services', href: '/services' },
      ],
    },
  ],
};

// ── Dropdown panel ──────────────────────────────────────────────────────────
interface DropdownPanelProps {
  isOpen: boolean;
  data: typeof DINING_MENU | typeof SERVICES_MENU;
  hasFeatured?: boolean;
}

const DropdownPanel: React.FC<DropdownPanelProps> = ({ isOpen, data, hasFeatured }) => {
  const dining = data as typeof DINING_MENU;
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="absolute top-full left-1/2 -translate-x-1/2 z-50 mt-1"
          initial={{ opacity: 0, y: -10, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.97 }}
          transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
          role="menu"
        >
          {/* Arrow */}
          <div className="w-3 h-3 bg-white border-l border-t border-[#E8DDCB] rotate-45 mx-auto -mb-1.5 relative z-10" />

          <div className={`bg-white rounded-2xl shadow-[0_20px_60px_rgba(6,45,38,0.18)] border border-[#E8DDCB] overflow-hidden ${hasFeatured ? 'flex gap-0' : ''}`}
            style={{ minWidth: hasFeatured ? 760 : 560 }}>

            {/* Columns */}
            <div className={`grid gap-0 flex-1 ${data.columns.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
              {data.columns.map((col, ci) => {
                const Icon = col.icon;
                return (
                  <div key={col.heading} className={`p-5 ${ci > 0 ? 'border-l border-[#E8DDCB]/60' : ''}`}>
                    <div className="flex items-center gap-2 mb-3 pb-2 border-b border-[#E8DDCB]/60">
                      <Icon className="w-3.5 h-3.5" style={{ color: col.headingColor }} />
                      <span className="text-[9px] font-bold tracking-widest uppercase" style={{ color: col.headingColor }}>
                        {col.heading}
                      </span>
                    </div>
                    <ul className="space-y-0.5">
                      {col.items.map((item) => (
                        <li key={item.label}>
                          <Link
                            to={item.href}
                            className="block px-2 py-1.5 rounded-lg text-xs text-[#062D26]/70 hover:text-[#062D26] hover:bg-[#FAF7F0] font-medium transition-colors leading-snug"
                            role="menuitem"
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            {/* Featured card (Dining only) */}
            {hasFeatured && dining.featured && (
              <div className="w-48 shrink-0 border-l border-[#E8DDCB]/60 overflow-hidden flex flex-col">
                <div className="relative h-32 overflow-hidden">
                  <img src={dining.featured.image} alt={dining.featured.title}
                    className="w-full h-full object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#062D26]/70 to-transparent" />
                  <span className="absolute top-2 left-2 text-[8px] font-bold tracking-widest uppercase text-[#E87532] bg-white/90 px-2 py-0.5 rounded-full">
                    {dining.featured.badge}
                  </span>
                </div>
                <div className="p-3.5 flex-1 flex flex-col">
                  <p className="font-display font-bold text-[#062D26] text-sm">{dining.featured.title}</p>
                  <p className="text-[#B88646] font-ethiopic text-xs mb-1">{dining.featured.titleAm}</p>
                  <p className="text-xs text-[#062D26]/55 font-light leading-snug mb-3 flex-1">{dining.featured.desc}</p>
                  <Link to={dining.featured.href}
                    className="btn-culinary py-2 px-3 rounded-lg text-[9px] font-bold tracking-wider text-center block">
                    View Menu
                  </Link>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// ── Main Navbar ─────────────────────────────────────────────────────────────
export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const dropdownTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  const openMenu = (name: string) => {
    if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
    setOpenDropdown(name);
  };

  const closeMenu = () => {
    dropdownTimeout.current = setTimeout(() => setOpenDropdown(null), 180);
  };

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  const headerBg = isScrolled
    ? 'bg-white/96 backdrop-blur-xl shadow-[0_2px_24px_rgba(6,45,38,0.1)] border-b border-[#E8DDCB]'
    : 'bg-transparent';

  const logoTextColor = isScrolled ? 'text-[#062D26]' : 'text-white';
  const logoSubColor = isScrolled ? 'text-[#B88646]' : 'text-[#D4AF76]';
  const linkColor = isScrolled ? 'text-[#062D26]/70 hover:text-[#062D26]' : 'text-white/85 hover:text-white';
  const activeLinkColor = isScrolled ? 'text-[#176B50]' : 'text-[#D4AF76]';
  const chevronColor = isScrolled ? 'text-[#062D26]/40' : 'text-white/40';

  // All mobile links flat
  const allMobileLinks = [
    { name: 'Home', href: '/' },
    { name: 'Rooms & Suites', href: '/rooms' },
    { name: 'Dining & Beverages', href: '/dining', accent: '#E87532' },
    { name: 'Mekoreni — መኮረኒ', href: '/dining#mekoreni', indent: true, accent: '#E87532' },
    { name: 'Beyaynetu — በያይነቱ', href: '/dining#beyaynetu', indent: true, accent: '#E87532' },
    { name: 'Coffee & Juice Bar', href: '/dining#bunna', indent: true, accent: '#C68B59' },
    { name: 'Beer & Bar', href: '/dining#bar', indent: true, accent: '#D4AF76' },
    { name: 'Hotel Services', href: '/services' },
    { name: 'Events & Weddings', href: '/events' },
    { name: 'Pay & Checkout', href: '/payments' },
    { name: 'Experiences', href: '/experiences' },
    { name: 'Offers', href: '/offers' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${headerBg}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`flex items-center justify-between transition-all duration-500 ${isScrolled ? 'py-2.5' : 'py-5'}`}>

            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group focus:outline-none shrink-0" aria-label="Habesha Grand Hotel">
              <div className={`relative w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                isScrolled ? 'gradient-royal-emerald shadow-sm' : 'border border-[#D4AF76]/50 bg-[#062D26]/70 backdrop-blur-sm'
              }`}>
                <Leaf className="w-4.5 h-4.5 text-[#D4AF76]" style={{ width: 18, height: 18 }} />
              </div>
              <div className="flex flex-col leading-none">
                <span className={`font-display tracking-[0.14em] text-base font-bold transition-colors ${logoTextColor}`}>
                  HABESHA GRAND
                </span>
                <span className={`text-[8px] tracking-[0.35em] font-bold uppercase transition-colors ${logoSubColor}`}>
                  Hotel &amp; Resort
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden xl:flex items-center gap-1" aria-label="Main Navigation">
              {/* Home */}
              <Link to="/" className={`relative px-3 py-2 text-sm font-semibold tracking-wide rounded-lg transition-colors duration-200 ${
                isActive('/') ? activeLinkColor : linkColor
              }`}>
                Home
              </Link>

              {/* Rooms */}
              <Link to="/rooms" className={`relative px-3 py-2 text-sm font-semibold tracking-wide rounded-lg transition-colors duration-200 ${
                isActive('/rooms') ? activeLinkColor : linkColor
              }`}>
                Rooms
              </Link>

              {/* Dining dropdown */}
              <div className="relative" onMouseEnter={() => openMenu('dining')} onMouseLeave={closeMenu}>
                <button className={`flex items-center gap-1 px-3 py-2 text-sm font-semibold tracking-wide rounded-lg transition-colors duration-200 cursor-pointer ${
                  isActive('/dining') ? activeLinkColor : linkColor
                }`}>
                  <span>Dining & Bar</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${chevronColor} ${openDropdown === 'dining' ? 'rotate-180' : ''}`} />
                </button>
                <DropdownPanel isOpen={openDropdown === 'dining'} data={DINING_MENU} hasFeatured />
              </div>

              {/* Services dropdown */}
              <div className="relative" onMouseEnter={() => openMenu('services')} onMouseLeave={closeMenu}>
                <button className={`flex items-center gap-1 px-3 py-2 text-sm font-semibold tracking-wide rounded-lg transition-colors duration-200 cursor-pointer ${
                  isActive('/services') ? activeLinkColor : linkColor
                }`}>
                  <span>Services</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${chevronColor} ${openDropdown === 'services' ? 'rotate-180' : ''}`} />
                </button>
                <DropdownPanel isOpen={openDropdown === 'services'} data={SERVICES_MENU} />
              </div>

              {/* Events */}
              <Link to="/events" className={`relative px-3 py-2 text-sm font-semibold tracking-wide rounded-lg transition-colors duration-200 ${
                isActive('/events') ? activeLinkColor : linkColor
              }`}>
                Events
              </Link>

              {/* Experiences */}
              <Link to="/experiences" className={`relative px-3 py-2 text-sm font-semibold tracking-wide rounded-lg transition-colors duration-200 ${
                isActive('/experiences') ? activeLinkColor : linkColor
              }`}>
                Experiences
              </Link>

              {/* Pay & Folio */}
              <Link to="/payments" className={`relative px-3 py-2 text-sm font-semibold tracking-wide rounded-lg transition-colors duration-200 ${
                isActive('/payments') ? activeLinkColor : linkColor
              }`}>
                Pay
              </Link>

              {/* About */}
              <Link to="/about" className={`relative px-3 py-2 text-sm font-semibold tracking-wide rounded-lg transition-colors duration-200 ${
                isActive('/about') ? activeLinkColor : linkColor
              }`}>
                About
              </Link>
            </nav>

            {/* Right CTAs */}
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              <Link to="/login" className={`flex items-center gap-1.5 text-xs font-semibold tracking-wide transition-colors duration-200 py-2 px-3 rounded-lg ${
                isScrolled ? 'text-[#062D26]/65 hover:text-[#062D26] hover:bg-[#E8DDCB]/60' : 'text-white/75 hover:text-white hover:bg-white/8'
              }`}>
                <User className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </Link>
              <button onClick={onOpenBooking}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase cursor-pointer transition-all active:scale-95 ${
                  isScrolled ? 'btn-primary' : 'btn-luxury'
                }`}>
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Now</span>
              </button>
            </div>

            {/* Mobile toggle */}
            <div className="flex xl:hidden items-center gap-3">
              <button onClick={onOpenBooking}
                className="btn-luxury px-3 py-1.5 rounded-full text-xs font-bold tracking-wider hidden sm:flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                <span>Book</span>
              </button>
              <button type="button" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`p-2.5 rounded-xl transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF76] ${
                  isScrolled ? 'bg-[#E8DDCB] border border-[#D4AF76]/30 text-[#062D26]'
                    : 'bg-[#062D26]/70 border border-[#D4AF76]/30 text-white backdrop-blur-sm'
                }`}
                aria-expanded={mobileMenuOpen} aria-label="Toggle navigation">
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-md xl:hidden"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)} />

            <motion.div
              className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-sm bg-[#FAF7F0] border-l border-[#D4AF76]/30 flex flex-col shadow-2xl xl:hidden overflow-y-auto"
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.35, ease: [0.76, 0, 0.24, 1] }}>

              {/* Header */}
              <div className="flex items-center justify-between p-5 border-b border-[#D4AF76]/20 shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full gradient-royal-emerald flex items-center justify-center">
                    <Leaf className="w-4 h-4 text-[#D4AF76]" />
                  </div>
                  <div>
                    <span className="font-display text-sm font-bold text-[#062D26]">HABESHA GRAND</span>
                    <span className="block text-[8px] text-[#B88646] uppercase tracking-widest font-bold">Hotel &amp; Resort</span>
                  </div>
                </div>
                <button onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-lg text-[#062D26]/60 hover:text-[#062D26] hover:bg-[#E8DDCB] transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Dining highlight card */}
              <div className="mx-5 mt-5 rounded-2xl overflow-hidden border border-[#E87532]/30 bg-gradient-to-r from-[#B85C38]/12 to-[#FFC145]/8">
                <div className="p-4 flex gap-3 items-center">
                  <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0">
                    <img src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=200&q=80"
                      alt="Ethiopian Food" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="text-[9px] font-bold tracking-widest uppercase text-[#E87532] mb-0.5">Ethiopian Dining</p>
                    <p className="font-display font-bold text-[#062D26] text-sm">Authentic Ethiopian Cuisine</p>
                    <p className="text-xs text-[#062D26]/55 font-light">Mekoreni · Beyaynetu · Shiro · Bunna</p>
                  </div>
                </div>
                <div className="px-4 pb-4 flex gap-2">
                  <Link to="/dining" onClick={() => setMobileMenuOpen(false)}
                    className="flex-1 py-2 rounded-lg text-[9px] font-bold tracking-wider text-center text-white"
                    style={{ background: 'linear-gradient(135deg, #B85C38, #FFAB52)' }}>
                    View Menu
                  </Link>
                  <Link to="/dining#bunna" onClick={() => setMobileMenuOpen(false)}
                    className="flex-1 py-2 rounded-lg text-[9px] font-bold tracking-wider text-center text-white"
                    style={{ background: 'linear-gradient(135deg, #291C17, #6F4E37)' }}>
                    Coffee & Bar
                  </Link>
                </div>
              </div>

              {/* Links */}
              <nav className="flex-1 p-5">
                <div className="flex flex-col gap-1">
                  {allMobileLinks.map((link, i) => {
                    const active = isActive(link.href);
                    return (
                      <motion.div key={link.name + i}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.03 + 0.1 }}>
                        <Link to={link.href} onClick={() => setMobileMenuOpen(false)}
                          className={`flex items-center justify-between py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                            (link as any).indent ? 'pl-7 pr-3' : 'px-4'
                          } ${active ? 'bg-[#062D26] text-[#D4AF76]' : 'text-[#062D26]/75 hover:bg-[#E8DDCB] hover:text-[#062D26]'}`}>
                          <span style={(link as any).indent && !active ? { color: (link as any).accent } : undefined}>
                            {link.name}
                          </span>
                          {active && <span className="text-xs text-[#D4AF76]">✦</span>}
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
              </nav>

              {/* Footer */}
              <div className="p-5 border-t border-[#D4AF76]/20 space-y-3 shrink-0">
                <Link to="/login" onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-[#062D26]/30 text-[#062D26] font-semibold text-sm hover:bg-[#E8DDCB] transition-colors">
                  <User className="w-4 h-4" />
                  Sign In / Member Portal
                </Link>
                <button onClick={() => { setMobileMenuOpen(false); if (onOpenBooking) onOpenBooking(); }}
                  className="btn-primary w-full py-3.5 rounded-xl text-sm font-bold tracking-wider flex items-center justify-center gap-2 cursor-pointer">
                  <Calendar className="w-4 h-4" />
                  Book Your Stay
                </button>
                <div className="flex items-center justify-center gap-2 text-xs text-[#062D26]/45 pt-1">
                  <Phone className="w-3.5 h-3.5 text-[#B88646]" />
                  +251 11 667 9000 — 24/7 Concierge
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
