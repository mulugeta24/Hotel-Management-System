import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';

const InstagramIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const FacebookIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const YoutubeIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/>
    <path d="m10 15 5-3-5-3z"/>
  </svg>
);

const LinkedinIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect width="4" height="12" x="2" y="9"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

export const Footer: React.FC = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setSubscribed(true);
      setNewsletterEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const socialLinks = [
    { Icon: InstagramIcon, label: 'Instagram', href: 'https://instagram.com' },
    { Icon: FacebookIcon, label: 'Facebook', href: 'https://facebook.com' },
    { Icon: YoutubeIcon, label: 'YouTube', href: 'https://youtube.com' },
    { Icon: LinkedinIcon, label: 'LinkedIn', href: 'https://linkedin.com' },
  ];

  return (
    <footer className="bg-[#062D26] text-[#E8DDCB]/70 pt-20 pb-10 border-t border-[#D4AF76]/15 relative overflow-hidden">
      {/* Subtle pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23D4AF76' fill-opacity='1'%3E%3Cpath d='M0 0h4v4H0V0zm10 10h4v4h-4v-4zm10-10h4v4h-4V0zm10 10h4v4h-4v-4z'/%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-16 border-b border-[#D4AF76]/12">

          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3 mb-5 group">
              <div className="w-10 h-10 rounded-full gradient-golden-luxury flex items-center justify-center shadow-md">
                <Leaf className="w-5 h-5 text-[#062D26]" />
              </div>
              <div>
                <span className="font-display tracking-[0.14em] text-lg font-bold text-white block">HABESHA GRAND</span>
                <span className="text-[9px] tracking-[0.35em] text-[#D4AF76] uppercase font-bold">Hotel &amp; Resort</span>
              </div>
            </Link>

            <p className="text-sm text-[#E8DDCB]/55 font-light leading-relaxed mb-6 max-w-xs">
              Exceptional hospitality. Unforgettable stays. Where Ethiopian warmth and contemporary luxury redefine the art of grand living.
            </p>

            {/* Newsletter */}
            <div className="bg-[#176B50]/20 p-4 rounded-2xl border border-[#D4AF76]/15">
              <p className="text-xs font-bold text-[#D4AF76] uppercase tracking-wider mb-3">
                Privilege Club Newsletter
              </p>
              <form onSubmit={handleNewsletter} className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email address"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  required
                  aria-label="Email for newsletter"
                  className="bg-[#062D26]/60 text-xs text-[#E8DDCB] placeholder-[#E8DDCB]/30 px-3.5 py-2.5 rounded-xl border border-[#D4AF76]/15 focus:outline-none focus:border-[#D4AF76]/50 w-full"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="btn-luxury px-3.5 py-2.5 rounded-xl flex items-center justify-center shrink-0"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
              {subscribed && (
                <p className="text-[11px] text-[#20C997] mt-2 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Thank you for subscribing.
                </p>
              )}
            </div>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2">
            <h4 className="section-label text-[#D4AF76] mb-5">Explore</h4>
            <ul className="space-y-3 text-sm">
              {[
                { label: 'Rooms & Suites', href: '/rooms' },
                { label: 'Dining & Beverages', href: '/dining' },
                { label: 'Hotel Services', href: '/services' },
                { label: 'Weddings & Events', href: '/events' },
                { label: 'Curated Experiences', href: '/experiences' },
                { label: 'Special Offers', href: '/offers' },
              ].map((l) => (
                <li key={l.href}>
                  <Link to={l.href} className="text-[#E8DDCB]/55 hover:text-[#D4AF76] transition-colors font-light">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hotel */}
          <div className="lg:col-span-2">
            <h4 className="section-label text-[#D4AF76] mb-5">Hotel</h4>
            <ul className="space-y-3 text-sm">
              {[
                { label: 'About Us', href: '/about' },
                { label: 'Contact & Location', href: '/contact' },
                { label: 'Book a Room', href: '/booking' },
                { label: 'Privacy Policy', href: '/privacy' },
                { label: 'Terms & Conditions', href: '/terms' },
              ].map((l) => (
                <li key={l.href}>
                  <Link to={l.href} className="text-[#E8DDCB]/55 hover:text-[#D4AF76] transition-colors font-light">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-4">
            <h4 className="section-label text-[#D4AF76] mb-5">Contact &amp; Location</h4>
            <ul className="space-y-4 text-sm text-[#E8DDCB]/55 mb-7">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D4AF76] shrink-0 mt-0.5" />
                <span className="font-light">123 Grand Avenue, Bole Diplomatic District, Addis Ababa, Ethiopia</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#D4AF76] shrink-0" />
                <a href="tel:+251116679000" className="hover:text-white transition-colors">+251 11 667 9000 / +251 91 123 4567</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#D4AF76] shrink-0" />
                <a href="mailto:info@habeshagrandhotel.com" className="hover:text-white transition-colors">info@habeshagrandhotel.com</a>
              </li>
            </ul>

            {/* Socials */}
            <div className="flex items-center gap-2.5">
              {socialLinks.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-full border border-[#D4AF76]/20 bg-[#176B50]/20 flex items-center justify-center text-[#E8DDCB]/55 hover:text-[#D4AF76] hover:border-[#D4AF76]/50 hover:bg-[#176B50]/40 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E8DDCB]/30">
          <p>© 2026 Habesha Grand Hotel &amp; Resort. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Designed with World-Class Hospitality Standards</span>
            <span className="text-[#D4AF76]/30">•</span>
            <span className="text-[#D4AF76]/60">Five-Star Luxury Resort</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
