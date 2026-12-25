import React, { useState } from 'react';
import { HelpCircle, LifeBuoy, PhoneCall, Send } from 'lucide-react';
import { useCustomer } from '../../context/CustomerContext';
import type { SupportTicket } from '../../types/customer';

const FAQS = [
  {
    q: 'What time is check-in and check-out?',
    a: 'Standard check-in is 14:00 (Africa/Addis_Ababa) and check-out is 12:00. Platinum & Diamond members enjoy complimentary 14:00 late checkout.',
  },
  {
    q: 'How do I pay using Telebirr or Chapa?',
    a: 'Visit Payments or Checkout, choose Telebirr or Chapa, and authorize the instant prompt on your mobile phone.',
  },
  {
    q: 'Can I order Ethiopian food directly to my room?',
    a: 'Yes! Open Food & Drinks in your dashboard, add dishes to your cart, and select Room Delivery.',
  },
];

export const CustomerSupport: React.FC = () => {
  const { supportTickets, createSupportTicket, theme } = useCustomer();
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState<SupportTicket['category']>('Concierge');
  const [message, setMessage] = useState('');

  const isDark = theme === 'dark';
  const cardBg = isDark
    ? 'bg-[#0f241f] border-white/10 text-white'
    : 'bg-white border-[#E8DDCB] text-[#101614]';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) return;
    await createSupportTicket({ subject: subject.trim(), category, message: message.trim() });
    setSubject('');
    setMessage('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: Submit Ticket + Emergency */}
      <div className="lg:col-span-6 space-y-5">
        <div className="rounded-3xl bg-[#062D26] p-6 text-white shadow-lg flex items-center justify-between gap-4">
          <div>
            <p className="text-[10.5px] font-bold tracking-[0.2em] text-[#D4AF76] uppercase">
              24/7 Front Desk &amp; Emergency
            </p>
            <h3 className="font-display text-2xl font-bold mt-1">+251 11 667 9000</h3>
            <p className="text-xs text-white/75">Bole Medhanialem · Addis Ababa, Ethiopia</p>
          </div>
          <a
            href="tel:+251116679000"
            className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D4AF76] text-[#062D26] shadow"
          >
            <PhoneCall className="h-5 w-5" />
          </a>
        </div>

        <form onSubmit={handleSubmit} className={`rounded-3xl border p-6 space-y-4 shadow-xs ${cardBg}`}>
          <h3 className="font-display text-xl font-bold flex items-center gap-2">
            <LifeBuoy className="h-5 w-5 text-[#176B50]" /> Submit Support Ticket
          </h3>
          <div className="space-y-3 text-xs">
            <input
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Subject (e.g. Airport transfer update)"
              className="w-full rounded-xl border border-[#E8DDCB] bg-[#FAF7F0] px-3 py-2.5 text-[#062D26]"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as SupportTicket['category'])}
              className="w-full rounded-xl border border-[#E8DDCB] bg-[#FAF7F0] px-3 py-2.5 text-[#062D26] font-semibold"
            >
              <option value="Concierge">Concierge</option>
              <option value="Reservation">Reservation</option>
              <option value="Billing">Billing &amp; Payments</option>
              <option value="Room Issue">Room Issue</option>
              <option value="Technical">Technical / Wi-Fi</option>
            </select>
            <textarea
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Describe how our team can assist you..."
              className="w-full rounded-xl border border-[#E8DDCB] bg-[#FAF7F0] p-3 text-[#062D26]"
            />
          </div>
          <button type="submit" className="btn-primary w-full rounded-xl py-3 text-xs font-bold uppercase flex items-center justify-center gap-2 cursor-pointer">
            <Send className="h-3.5 w-3.5" /> Send to Reception
          </button>
        </form>
      </div>

      {/* Right: Ticket History & FAQs */}
      <div className="lg:col-span-6 space-y-5">
        <div className={`rounded-3xl border p-6 space-y-3 shadow-xs ${cardBg}`}>
          <h3 className="font-display text-xl font-bold">Support Ticket History</h3>
          {supportTickets.map((t) => (
            <div
              key={t.id}
              className={`rounded-2xl border p-4 space-y-1.5 text-xs ${
                isDark ? 'border-white/10 bg-white/5' : 'border-[#E8DDCB] bg-[#FAF7F0]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#B88646]">{t.id} · {t.category}</span>
                <span className="rounded-full bg-[#176B50]/15 px-2.5 py-0.5 font-bold text-[#176B50]">
                  {t.status}
                </span>
              </div>
              <p className="font-bold text-sm">{t.subject}</p>
              <p className="opacity-75">{t.message}</p>
              {t.lastReply && (
                <p className="pt-1 text-[#176B50] font-semibold">{t.lastReply}</p>
              )}
            </div>
          ))}
        </div>

        <div className={`rounded-3xl border p-6 space-y-3 shadow-xs ${cardBg}`}>
          <h3 className="font-display text-xl font-bold flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-[#D4AF76]" /> Frequently Asked Questions
          </h3>
          {FAQS.map((f) => (
            <div key={f.q} className="border-b border-[#E8DDCB]/40 pb-3 last:border-0 last:pb-0">
              <p className="text-sm font-bold">{f.q}</p>
              <p className="text-xs opacity-75 mt-1">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
