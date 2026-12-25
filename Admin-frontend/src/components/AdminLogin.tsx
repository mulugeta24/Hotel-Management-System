import React, { useState } from 'react';
import {
  ArrowRight,
  Eye,
  EyeOff,
  KeyRound,
  Leaf,
  Lock,
  Mail,
  ShieldCheck,
} from 'lucide-react';

interface AdminLoginProps {
  onLoginSuccess: (email: string) => void;
}

export const DEFAULT_ADMIN_EMAIL = 'admin@habeshagrandhotel.com';
export const DEFAULT_ADMIN_PASSWORD = 'Admin@1234';

export const AdminLogin: React.FC<AdminLoginProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState(DEFAULT_ADMIN_EMAIL);
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    setTimeout(() => {
      if (
        email.trim().toLowerCase() === DEFAULT_ADMIN_EMAIL &&
        password === DEFAULT_ADMIN_PASSWORD
      ) {
        sessionStorage.setItem('habesha_admin_auth', 'true');
        sessionStorage.setItem('habesha_admin_email', email.trim());
        onLoginSuccess(email.trim());
      } else {
        setError(
          `Invalid credentials. Use default: ${DEFAULT_ADMIN_EMAIL} / ${DEFAULT_ADMIN_PASSWORD}`
        );
      }
      setLoading(false);
    }, 350);
  };

  const handleUseDefault = () => {
    setEmail(DEFAULT_ADMIN_EMAIL);
    setPassword(DEFAULT_ADMIN_PASSWORD);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#101614] flex flex-col lg:flex-row">
      {/* Left Brand Panel */}
      <div className="relative hidden lg:flex lg:w-[46%] flex-col justify-between bg-[#062D26] p-12 text-[#FAF7F0] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#062D26]/95 via-[#062D26]/85 to-[#176B50]/75" />

        <div className="relative z-10 flex items-center gap-3.5">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF76]/60 bg-[#062D26]/70">
            <Leaf className="h-5 w-5 text-[#D4AF76]" />
          </div>
          <div className="leading-none">
            <span className="font-brand text-xl font-bold tracking-[0.14em] text-[#D4AF76] block">
              HABESHA GRAND
            </span>
            <span className="text-[9px] tracking-[0.3em] text-[#E8DDCB]/80 uppercase">
              Hotel &amp; Resort
            </span>
          </div>
        </div>

        <div className="relative z-10 space-y-5 max-w-md">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF76]/40 bg-white/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] text-[#D4AF76] uppercase">
            <ShieldCheck className="h-3.5 w-3.5" />
            Admin Operations Suite
          </span>
          <h1 className="font-brand text-5xl font-semibold leading-[1.06] text-white">
            Executive Control.
            <span className="block text-[#D4AF76] mt-1">Effortless Grace.</span>
          </h1>
          <p className="text-sm leading-relaxed text-[#E8DDCB]/80">
            Manage reservations, housekeeping, dining POS, spa events, staff roles, and live
            revenue across Habesha Grand Addis Ababa from one unified dashboard.
          </p>
        </div>

        <div className="relative z-10 flex items-center justify-between text-xs text-[#E8DDCB]/65 border-t border-white/10 pt-5">
          <span>Bole Medhanialem · Addis Ababa</span>
          <a
            href="/"
            className="font-semibold text-[#D4AF76] hover:text-[#F5DEB3] transition-colors"
          >
            ← Back to Website
          </a>
        </div>
      </div>

      {/* Right Login Form */}
      <div className="flex flex-1 items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md">
          {/* Mobile Brand Header */}
          <div className="flex lg:hidden flex-col items-center text-center mb-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#062D26] border border-[#D4AF76]/50 shadow-md mb-3">
              <Leaf className="h-6 w-6 text-[#D4AF76]" />
            </div>
            <h1 className="font-brand text-2xl font-bold tracking-[0.14em] text-[#062D26]">
              HABESHA GRAND
            </h1>
            <p className="text-[10px] font-semibold tracking-[0.28em] text-[#B88646] uppercase mt-1">
              Admin Operations
            </p>
          </div>

          <div className="rounded-3xl border border-[#E8DDCB] bg-white p-7 sm:p-8 shadow-[0_12px_40px_rgba(6,45,38,0.08)]">
            <div className="mb-6">
              <p className="text-[11px] font-bold tracking-[0.22em] text-[#B88646] uppercase">
                Staff Sign In
              </p>
              <h2 className="font-brand text-3xl font-bold text-[#062D26] mt-1">
                Welcome Back
              </h2>
              <p className="text-xs text-[#5d6f67] mt-1">
                Sign in with your administrator credentials to access hotel operations.
              </p>
            </div>

            {/* Default Credentials Helper Card (pre-database preview) */}
            <div className="mb-5 rounded-2xl border border-[#D4AF76]/45 bg-[#FAF7F0] p-3.5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2.5">
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#062D26] text-[#D4AF76]">
                    <KeyRound className="h-3.5 w-3.5" />
                  </div>
                  <div className="text-[11.5px] leading-snug">
                    <p className="font-bold text-[#062D26]">Default Admin Login</p>
                    <p className="text-[#5a6c64] mt-0.5">
                      Email: <span className="font-mono font-semibold text-[#062D26]">{DEFAULT_ADMIN_EMAIL}</span>
                    </p>
                    <p className="text-[#5a6c64]">
                      Password: <span className="font-mono font-semibold text-[#062D26]">{DEFAULT_ADMIN_PASSWORD}</span>
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleUseDefault}
                  className="shrink-0 rounded-lg border border-[#176B50]/30 bg-white px-2.5 py-1.5 text-[11px] font-bold text-[#176B50] hover:bg-[#176B50] hover:text-white transition cursor-pointer"
                >
                  Auto-fill
                </button>
              </div>
            </div>

            {error && (
              <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#062D26]/80 mb-1.5">
                  Admin Email
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B88646]" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={DEFAULT_ADMIN_EMAIL}
                    className="w-full rounded-xl border border-[#E8DDCB] bg-[#FAF7F0]/60 py-3 pr-4 pl-10 text-sm text-[#101614] placeholder:text-[#86968f] focus:border-[#176B50] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D4AF76]/25 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#062D26]/80 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B88646]" />
                  <input
                    type={showPwd ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="w-full rounded-xl border border-[#E8DDCB] bg-[#FAF7F0]/60 py-3 pr-10 pl-10 text-sm text-[#101614] placeholder:text-[#86968f] focus:border-[#176B50] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D4AF76]/25 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwd((prev) => !prev)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#7c8c85] hover:text-[#062D26] cursor-pointer"
                    aria-label={showPwd ? 'Hide password' : 'Show password'}
                  >
                    {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#062D26] to-[#176B50] py-3.5 text-sm font-bold tracking-wide text-white shadow-md hover:shadow-lg hover:brightness-110 transition cursor-pointer disabled:opacity-60"
              >
                {loading ? (
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                ) : (
                  <>
                    Sign In to Admin Panel
                    <ArrowRight className="h-4 w-4 text-[#D4AF76]" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-5 pt-4 border-t border-[#E8DDCB] flex items-center justify-between text-xs text-[#5d6f67]">
              <a href="/" className="font-semibold text-[#176B50] hover:text-[#062D26]">
                Main Website
              </a>
              <a
                href="/customer/dashboard"
                className="font-semibold text-[#B88646] hover:text-[#062D26]"
              >
                Preview Customer Portal →
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
