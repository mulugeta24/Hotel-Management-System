import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Lock, Mail, ArrowRight, CheckCircle2, Leaf, Eye, EyeOff } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCustomer } from '../context/CustomerContext';

export const LoginPage: React.FC = () => {
  const { loginCustomer } = useCustomer();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [signedIn, setSignedIn] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      // Route admin credentials directly to the unified /admin/ portal
      if (
        email.trim().toLowerCase() === 'admin@habeshagrandhotel.com' &&
        password === 'Admin@1234'
      ) {
        sessionStorage.setItem('habesha_admin_auth', 'true');
        sessionStorage.setItem('habesha_admin_email', email.trim());
        window.location.href = '/admin/';
        return;
      }
      loginCustomer(email);
      setLoading(false);
      setSignedIn(true);
      navigate('/customer/dashboard');
    }, 500);
  };

  const inputClass = "w-full bg-[#FAFAF8] border border-[#EDEBE7] rounded-xl px-4 py-3.5 text-sm text-[#062D26] placeholder-[#062D26]/30 focus:outline-none focus:border-[#D4AF76] focus:ring-2 focus:ring-[#D4AF76]/12 transition-colors";

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#FAFAF8' }}>
      <Navbar />

      <main className="flex-1 flex items-center justify-center py-20 px-4">
        <div className="w-full max-w-sm">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}>

            {/* Logo area */}
            <div className="text-center mb-8">
              <div className="w-14 h-14 rounded-2xl gradient-royal-emerald flex items-center justify-center mx-auto mb-4 shadow-lg"
                style={{ boxShadow: '0 8px 24px rgba(23,107,80,0.3)' }}>
                <Leaf className="w-7 h-7 text-[#D4AF76]" />
              </div>
              <h1 className="font-display font-bold text-[#062D26] text-2xl mb-1">Welcome Back</h1>
              <p className="text-[9px] font-bold tracking-[0.25em] uppercase text-[#B88646]">Habesha Grand Privilege Club</p>
            </div>

            {signedIn ? (
              <div className="bg-white rounded-2xl p-8 text-center"
                style={{ border: '1px solid #EDEBE7', boxShadow: '0 4px 24px rgba(6,45,38,0.08)' }}>
                <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ background: '#E8F5EE', border: '2px solid #176B5030' }}>
                  <CheckCircle2 className="w-7 h-7 text-[#176B50]" />
                </div>
                <h3 className="font-display font-bold text-[#062D26] text-xl mb-2">Signed In</h3>
                <p className="text-sm text-[#062D26]/50 mb-6 font-light">Welcome back, {email || 'Member'}. Your privileges are ready.</p>
                <Link to="/customer/dashboard" className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider">
                  Go to Dashboard
                </Link>
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-7"
                style={{ border: '1px solid #EDEBE7', boxShadow: '0 4px 24px rgba(6,45,38,0.08)' }}>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#062D26]/60 mb-1.5">Email Address</label>
                    <div className="relative">
                      <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#B88646]" />
                      <input type="email" required value={email} onChange={e => setEmail(e.target.value)}
                        placeholder="your@email.com"
                        className={inputClass + ' pl-10'} />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-xs font-semibold text-[#062D26]/60">Password</label>
                      <a href="#forgot" className="text-[11px] font-semibold text-[#176B50] hover:text-[#062D26] transition-colors">
                        Forgot password?
                      </a>
                    </div>
                    <div className="relative">
                      <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#B88646]" />
                      <input type={showPwd ? 'text' : 'password'} required value={password}
                        onChange={e => setPassword(e.target.value)}
                        placeholder="••••••••••••"
                        className={inputClass + ' pl-10 pr-10'} />
                      <button type="button" onClick={() => setShowPwd(p => !p)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#062D26]/30 hover:text-[#062D26] cursor-pointer transition-colors">
                        {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <button type="submit" disabled={loading}
                    className="btn-primary w-full py-3.5 rounded-xl text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 mt-2">
                    {loading ? (
                      <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        Sign In to Portal
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>

                <div className="mt-5 pt-5 text-center space-y-2.5 text-xs text-[#062D26]/55"
                  style={{ borderTop: '1px solid #E8DDCB' }}>
                  <div>
                    Not a member?{' '}
                    <Link to="/register" className="font-bold text-[#176B50] hover:text-[#062D26] transition-colors">
                      Join Privilege Club
                    </Link>
                  </div>
                  <div className="flex items-center justify-center gap-3 pt-1 text-[11px]">
                    <button
                      type="button"
                      onClick={() => {
                        loginCustomer('guest@habeshagrandhotel.com');
                        navigate('/customer/dashboard');
                      }}
                      className="font-semibold text-[#176B50] hover:underline cursor-pointer"
                    >
                      Preview Guest Portal
                    </button>
                    <span className="text-[#E8DDCB]">|</span>
                    <a
                      href="/admin/"
                      className="font-semibold text-[#B88646] hover:text-[#062D26] transition-colors"
                    >
                      Admin Login →
                    </a>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
