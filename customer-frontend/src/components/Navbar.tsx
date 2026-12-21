import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, User, Calendar, Leaf } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  onOpenBooking?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Rooms', href: '/rooms' },
    { name: 'Dining', href: '/dining' },
    { name: 'Services', href: '/services' },
    { name: 'Events', href: '/events' },
    { name: 'Experiences', href: '/experiences' },
    { name: 'Offers', href: '/offers' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  // Different styles for scrolled vs transparent states
  const headerBg = isScrolled
    ? 'bg-[#FAF7F0]/95 backdrop-blur-xl shadow-lg shadow-[#062D26]/8 border-b border-[#D4AF76]/20'
    : 'bg-transparent';

  const logoTextColor = isScrolled ? 'text-[#062D26]' : 'text-white';
  const logoSubColor = isScrolled ? 'text-[#B88646]' : 'text-[#D4AF76]';
  const linkColor = isScrolled
    ? 'text-[#062D26]/75 hover:text-[#062D26]'
    : 'text-white/85 hover:text-white';
  const activeLinkColor = isScrolled ? 'text-[#176B50]' : 'text-[#D4AF76]';
  const activeUnderlineColor = isScrolled
    ? 'bg-gradient-to-r from-[#176B50] to-[#D4AF76]'
    : 'bg-gradient-to-r from-[#D4AF76] to-[#F5DEB3]';

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${headerBg}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`flex items-center justify-between transition-all duration-500 ${isScrolled ? 'py-3' : 'py-5'}`}>

            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF76] rounded-lg p-1"
              aria-label="Habesha Grand Hotel"
            >
              <div className={`relative w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                isScrolled
                  ? 'bg-gradient-to-br from-[#062D26] to-[#176B50] shadow-md'
                  : 'border border-[#D4AF76]/50 bg-[#062D26]/70 backdrop-blur-sm'
              } group-hover:shadow-[0_0_20px_rgba(212,175,118,0.4)]`}>
                <Leaf className="w-5 h-5 text-[#D4AF76]" />
              </div>
              <div className="flex flex-col leading-none">
                <span className={`font-display tracking-[0.14em] text-lg font-bold transition-colors ${logoTextColor}`}>
                  HABESHA GRAND
                </span>
                <span className={`text-[9px] tracking-[0.35em] font-bold uppercase transition-colors ${logoSubColor}`}>
                  Hotel &amp; Resort
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden xl:flex items-center space-x-6" aria-label="Main Navigation">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.name}
                    to={link.href}
                    className={`relative py-1 text-sm font-medium tracking-wide transition-colors duration-200 group nav-link-underline ${
                      active ? activeLinkColor : linkColor
                    }`}
                  >
                    {link.name}
                    <span
                      className={`absolute bottom-0 left-0 h-[1.5px] transition-all duration-300 ${activeUnderlineColor} ${
                        active ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Right CTAs */}
            <div className="hidden lg:flex items-center space-x-4">
              <Link
                to="/login"
                className={`flex items-center gap-1.5 text-sm font-medium tracking-wide transition-colors duration-200 py-2 px-3 rounded-lg ${
                  isScrolled ? 'text-[#062D26]/70 hover:text-[#062D26] hover:bg-[#E8DDCB]/60' : 'text-white/80 hover:text-white hover:bg-white/8'
                }`}
              >
                <User className="w-4 h-4" />
                <span>Sign In</span>
              </Link>

              <button
                onClick={onOpenBooking}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase cursor-pointer transition-all active:scale-95 ${
                  isScrolled
                    ? 'btn-primary'
                    : 'btn-luxury'
                }`}
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Now</span>
              </button>
            </div>

            {/* Mobile toggle */}
            <div className="flex xl:hidden items-center gap-3">
              <button
                onClick={onOpenBooking}
                className="btn-luxury px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider hidden sm:flex items-center gap-1.5"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book</span>
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`p-2.5 rounded-xl transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF76] ${
                  isScrolled
                    ? 'bg-[#E8DDCB] border border-[#D4AF76]/30 text-[#062D26]'
                    : 'bg-[#062D26]/70 border border-[#D4AF76]/30 text-white backdrop-blur-sm'
                }`}
                aria-expanded={mobileMenuOpen}
                aria-label="Toggle navigation"
              >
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
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-md xl:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setMobileMenuOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-sm bg-[#FAF7F0] border-l border-[#D4AF76]/30 flex flex-col shadow-2xl xl:hidden"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between p-6 border-b border-[#D4AF76]/20">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full gradient-royal-emerald flex items-center justify-center">
                    <Leaf className="w-4 h-4 text-[#D4AF76]" />
                  </div>
                  <div>
                    <span className="font-display text-sm font-bold text-[#062D26] tracking-wide">HABESHA GRAND</span>
                    <span className="block text-[9px] text-[#B88646] uppercase tracking-widest font-bold">Hotel &amp; Resort</span>
                  </div>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-lg text-[#062D26]/60 hover:text-[#062D26] hover:bg-[#E8DDCB] transition-colors focus:outline-none"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Links */}
              <nav className="flex-1 overflow-y-auto p-6">
                <div className="flex flex-col space-y-1">
                  {navLinks.map((link, i) => {
                    const active = isActive(link.href);
                    return (
                      <motion.div
                        key={link.name}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 + 0.1 }}
                      >
                        <Link
                          to={link.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className={`flex items-center justify-between py-3 px-4 rounded-xl text-base font-semibold tracking-wide transition-colors ${
                            active
                              ? 'bg-[#062D26] text-[#D4AF76]'
                              : 'text-[#062D26]/80 hover:bg-[#E8DDCB] hover:text-[#062D26]'
                          }`}
                        >
                          {link.name}
                          {active && <span className="text-xs text-[#D4AF76]">✦</span>}
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
              </nav>

              {/* Footer CTAs */}
              <div className="p-6 border-t border-[#D4AF76]/20 space-y-3">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-[#062D26]/30 text-[#062D26] font-semibold text-sm transition-colors hover:bg-[#E8DDCB]"
                >
                  <User className="w-4 h-4" />
                  <span>Sign In / Member Portal</span>
                </Link>
                <button
                  onClick={() => { setMobileMenuOpen(false); if (onOpenBooking) onOpenBooking(); }}
                  className="btn-primary w-full py-3.5 rounded-xl text-sm font-bold tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Your Stay</span>
                </button>
                <div className="flex items-center justify-center gap-2 text-xs text-[#062D26]/50 pt-1">
                  <Phone className="w-3.5 h-3.5 text-[#B88646]" />
                  <span>24/7 Concierge: +251 11 667 9000</span>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
