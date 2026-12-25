import React from 'react';
import { Download, FileText, Printer } from 'lucide-react';
import { useCustomer } from '../../context/CustomerContext';

export const CustomerInvoices: React.FC = () => {
  const { invoices, profile, theme, showToast } = useCustomer();
  const isDark = theme === 'dark';
  const cardBg = isDark
    ? 'bg-[#0f241f] border-white/10 text-white'
    : 'bg-white border-[#E8DDCB] text-[#101614]';

  return (
    <div className="space-y-6">
      {invoices.map((inv) => (
        <div key={inv.id} className={`rounded-3xl border p-6 shadow-xs space-y-5 ${cardBg}`}>
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E8DDCB]/40 pb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#062D26] text-[#D4AF76]">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] font-bold tracking-widest text-[#B88646] uppercase">
                  HABESHA GRAND HOTEL &amp; RESORT · OFFICIAL INVOICE
                </p>
                <h3 className="font-display text-2xl font-bold">{inv.id}</h3>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8DDCB] px-3.5 py-2 text-xs font-semibold cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5" /> Print
              </button>
              <button
                type="button"
                onClick={() => showToast(`Invoice ${inv.id} PDF downloaded`)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#062D26] px-3.5 py-2 text-xs font-bold text-[#D4AF76] cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" /> Download PDF
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <p className="opacity-60">Billed To</p>
              <p className="font-bold">{profile.fullName}</p>
              <p className="opacity-75">{profile.email}</p>
            </div>
            <div>
              <p className="opacity-60">Booking Reference</p>
              <p className="font-bold">{inv.bookingRef}</p>
              <p className="opacity-75">Issued: {inv.issuedDate}</p>
            </div>
            <div className="sm:text-right">
              <p className="opacity-60">Status</p>
              <span className="inline-block mt-1 rounded-full bg-emerald-100 px-3 py-0.5 font-bold text-emerald-800">
                {inv.status}
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E8DDCB]/50 overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#062D26]/5">
                <tr>
                  <th className="p-3">Description</th>
                  <th className="p-3">Qty</th>
                  <th className="p-3 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8DDCB]/30">
                {inv.items.map((item) => (
                  <tr key={item.label}>
                    <td className="p-3 font-medium">{item.label}</td>
                    <td className="p-3">{item.qty}</td>
                    <td className="p-3 text-right font-bold">
                      ETB {(item.qty * item.unitETB).toLocaleString()}
                    </td>
                  </tr>
                ))}
                <tr>
                  <td className="p-3 opacity-70" colSpan={2}>Taxes &amp; Service Charge</td>
                  <td className="p-3 text-right">ETB {inv.taxETB.toLocaleString()}</td>
                </tr>
                <tr className="font-bold text-sm bg-[#176B50]/10">
                  <td className="p-3" colSpan={2}>Total Amount</td>
                  <td className="p-3 text-right text-[#176B50]">
                    ETB {inv.totalETB.toLocaleString()}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
};
