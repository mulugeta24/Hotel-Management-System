import React from 'react';
import {
  Building2,
  CheckCircle2,
  CreditCard,
  Landmark,
  Lock,
  Smartphone,
  Sparkles,
  Wallet,
} from 'lucide-react';

export type PaymentMethodId = 'telebirr' | 'chapa' | 'card' | 'express' | 'hotel';

export interface PaymentMethodOption {
  id: PaymentMethodId;
  name: string;
  subtitle: string;
  badge?: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const PAYMENT_METHODS: PaymentMethodOption[] = [
  {
    id: 'telebirr',
    name: 'Telebirr',
    subtitle: 'Instant Ethiopian mobile wallet · Zero fees',
    badge: 'Best Local',
    icon: Smartphone,
  },
  {
    id: 'card',
    name: 'Visa / Mastercard / Amex',
    subtitle: 'International credit & debit · 3D Secure',
    badge: 'Best Global',
    icon: CreditCard,
  },
  {
    id: 'chapa',
    name: 'Chapa / CBE Birr',
    subtitle: 'Commercial Bank of Ethiopia & local banks',
    icon: Landmark,
  },
  {
    id: 'express',
    name: 'Apple Pay / Google Pay',
    subtitle: 'One-tap encrypted digital wallet',
    icon: Wallet,
  },
  {
    id: 'hotel',
    name: 'Pay at Hotel / Corporate Folio',
    subtitle: 'Settle at reception or charge to company account',
    icon: Building2,
  },
];

interface PaymentMethodSelectorProps {
  selectedMethod: PaymentMethodId;
  onSelectMethod: (method: PaymentMethodId) => void;
  telebirrPhone?: string;
  onTelebirrPhoneChange?: (val: string) => void;
  cardLast4?: string;
  onCardNumberChange?: (val: string) => void;
  cardExpiry?: string;
  onCardExpiryChange?: (val: string) => void;
  cardCvv?: string;
  onCardCvvChange?: (val: string) => void;
}

export const PaymentMethodSelector: React.FC<PaymentMethodSelectorProps> = ({
  selectedMethod,
  onSelectMethod,
  telebirrPhone = '+251 911 248 910',
  onTelebirrPhoneChange,
  cardLast4 = '4532 •••• •••• 8891',
  onCardNumberChange,
  cardExpiry = '08/29',
  onCardExpiryChange,
  cardCvv = '***',
  onCardCvvChange,
}) => {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-bold tracking-[0.18em] text-[#062D26] uppercase flex items-center gap-1.5">
          <Lock className="w-3.5 h-3.5 text-[#176B50]" />
          Select Payment Method
        </span>
        <span className="text-[11px] font-semibold text-[#176B50] flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-[#D4AF76]" />
          256-bit Encrypted
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2">
        {PAYMENT_METHODS.map((method) => {
          const Icon = method.icon;
          const active = selectedMethod === method.id;
          return (
            <button
              key={method.id}
              type="button"
              onClick={() => onSelectMethod(method.id)}
              className={`flex items-center justify-between rounded-xl border p-3 text-left transition cursor-pointer ${
                active
                  ? 'border-[#176B50] bg-[#eaf8f1]/70 ring-2 ring-[#176B50]/15'
                  : 'border-[#E8DDCB] bg-[#FAF7F0]/60 hover:border-[#D4AF76]'
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                    active ? 'bg-[#062D26] text-[#D4AF76]' : 'bg-white text-[#062D26] border border-[#E8DDCB]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs sm:text-sm font-bold text-[#062D26]">
                      {method.name}
                    </span>
                    {method.badge && (
                      <span className="rounded-full bg-[#062D26] px-2 py-0.5 text-[9.5px] font-bold tracking-wider text-[#D4AF76] uppercase">
                        {method.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-[#062D26]/60">{method.subtitle}</p>
                </div>
              </div>

              {active && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#176B50]" />}
            </button>
          );
        })}
      </div>

      {/* Contextual Payment Input */}
      {selectedMethod === 'telebirr' && (
        <div className="rounded-xl border border-[#cde9d9] bg-[#f3fbf6] p-3 space-y-1.5">
          <label className="block text-[10.5px] font-bold uppercase tracking-wider text-[#062D26]">
            Telebirr Mobile Number
          </label>
          <input
            type="tel"
            value={telebirrPhone}
            onChange={(e) => onTelebirrPhoneChange?.(e.target.value)}
            placeholder="+251 9XX XXX XXX"
            className="w-full rounded-lg border border-[#cfe3d7] bg-white px-3 py-2 text-xs font-semibold text-[#062D26] focus:border-[#176B50] focus:outline-none"
          />
          <p className="text-[10.5px] text-[#176B50]">
            You will receive an instant Telebirr USSD/App push prompt to authorize payment.
          </p>
        </div>
      )}

      {selectedMethod === 'card' && (
        <div className="rounded-xl border border-[#E8DDCB] bg-[#FAF7F0] p-3 space-y-2.5">
          <div>
            <label className="block text-[10.5px] font-bold uppercase tracking-wider text-[#062D26] mb-1">
              Card Number
            </label>
            <input
              type="text"
              value={cardLast4}
              onChange={(e) => onCardNumberChange?.(e.target.value)}
              placeholder="4532 •••• •••• 8891"
              className="w-full rounded-lg border border-[#E8DDCB] bg-white px-3 py-2 text-xs font-semibold text-[#062D26] focus:border-[#D4AF76] focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-[10.5px] font-bold uppercase tracking-wider text-[#062D26] mb-1">
                Expiry
              </label>
              <input
                type="text"
                value={cardExpiry}
                onChange={(e) => onCardExpiryChange?.(e.target.value)}
                placeholder="MM/YY"
                className="w-full rounded-lg border border-[#E8DDCB] bg-white px-3 py-2 text-xs font-semibold text-[#062D26] focus:border-[#D4AF76] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10.5px] font-bold uppercase tracking-wider text-[#062D26] mb-1">
                CVV
              </label>
              <input
                type="password"
                value={cardCvv}
                onChange={(e) => onCardCvvChange?.(e.target.value)}
                placeholder="•••"
                maxLength={4}
                className="w-full rounded-lg border border-[#E8DDCB] bg-white px-3 py-2 text-xs font-semibold text-[#062D26] focus:border-[#D4AF76] focus:outline-none"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
