import React from 'react';
import { CreditCard, Download, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCustomer } from '../../context/CustomerContext';

export const CustomerPayments: React.FC = () => {
  const { transactions, theme, showToast } = useCustomer();
  const isDark = theme === 'dark';
  const cardBg = isDark
    ? 'bg-[#0f241f] border-white/10 text-white'
    : 'bg-white border-[#E8DDCB] text-[#101614]';

  const totalPaid = transactions
    .filter((t) => t.status === 'Paid')
    .reduce((s, t) => s + t.amountETB, 0);
  const pending = transactions
    .filter((t) => t.status === 'Pending')
    .reduce((s, t) => s + t.amountETB, 0);
  const refunded = transactions
    .filter((t) => t.status === 'Refunded')
    .reduce((s, t) => s + t.amountETB, 0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { label: 'Total Paid', val: `ETB ${totalPaid.toLocaleString()}`, accent: 'text-[#176B50]' },
          { label: 'Outstanding Balance', val: `ETB ${pending.toLocaleString()}`, accent: 'text-[#E87532]' },
          { label: 'Pending Payments', val: `${transactions.filter((t) => t.status === 'Pending').length}`, accent: 'text-[#B88646]' },
          { label: 'Refunds', val: `ETB ${refunded.toLocaleString()}`, accent: 'text-blue-600' },
        ].map((s) => (
          <div key={s.label} className={`rounded-2xl border p-5 shadow-xs ${cardBg}`}>
            <p className="text-xs opacity-65 font-semibold">{s.label}</p>
            <p className={`mt-2 font-display text-2xl font-bold ${s.accent}`}>{s.val}</p>
          </div>
        ))}
      </div>

      {/* Supported Methods Notice */}
      <div className={`rounded-2xl border p-4 flex flex-wrap items-center justify-between gap-3 ${cardBg}`}>
        <div className="flex items-center gap-2.5 text-xs">
          <ShieldCheck className="h-5 w-5 text-[#176B50]" />
          <span>
            Verified providers: <strong>Chapa</strong>, <strong>Telebirr</strong>, <strong>CBE</strong>,{' '}
            <strong>Bank Transfer</strong>, <strong>Visa/Mastercard</strong>, <strong>Pay at Hotel</strong>
          </span>
        </div>
        <Link
          to="/payments"
          className="rounded-xl bg-[#062D26] px-4 py-2 text-xs font-bold text-[#D4AF76] hover:bg-[#176B50] hover:text-white transition"
        >
          Make a Payment
        </Link>
      </div>

      {/* Transaction Table */}
      <div className={`rounded-3xl border p-5 overflow-x-auto shadow-xs ${cardBg}`}>
        <h3 className="font-display text-xl font-bold mb-4">Transaction History</h3>
        <table className="w-full min-w-[680px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-[#E8DDCB]/40 opacity-65">
              <th className="pb-3">Transaction ID</th>
              <th className="pb-3">Description</th>
              <th className="pb-3">Date</th>
              <th className="pb-3">Method</th>
              <th className="pb-3">Amount (ETB)</th>
              <th className="pb-3">Status</th>
              <th className="pb-3 text-right">Receipt</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E8DDCB]/25">
            {transactions.map((t) => (
              <tr key={t.id}>
                <td className="py-3.5 font-bold text-[#B88646]">{t.id}</td>
                <td className="py-3.5 font-medium">{t.description}</td>
                <td className="py-3.5 opacity-70">{t.date}</td>
                <td className="py-3.5">
                  <span className="inline-flex items-center gap-1.5">
                    <CreditCard className="h-3.5 w-3.5 text-[#176B50]" />
                    {t.method}
                  </span>
                </td>
                <td className="py-3.5 font-bold">ETB {t.amountETB.toLocaleString()}</td>
                <td className="py-3.5">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      t.status === 'Paid'
                        ? 'bg-emerald-100 text-emerald-800'
                        : t.status === 'Pending'
                        ? 'bg-orange-100 text-orange-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}
                  >
                    {t.status}
                  </span>
                </td>
                <td className="py-3.5 text-right">
                  <button
                    type="button"
                    onClick={() => showToast(`Downloaded receipt for ${t.id}`)}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#E8DDCB] px-2.5 py-1 font-semibold cursor-pointer"
                  >
                    <Download className="h-3 w-3" /> PDF
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
