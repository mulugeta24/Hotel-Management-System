import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Lock, Mail, User, Phone, ArrowRight, CheckCircle2, Leaf, Eye, EyeOff } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCustomer } from '../context/CustomerContext';

export const RegisterPage: React.FC = () => {
  const { loginCustomer } = useCustomer();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [registered, setRegistered] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      loginCustomer(form.email, form.name);
      setLoading(false);
      setRegistered(true);
      navigate('/customer/dashboard');
    }, 600);
  };

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(p => ({ ...p, [k]: e.target.value }));

  const inputClass = "w-full bg-[#FAFAF8] border border-[#EDEBE7] rounded-xl px-4 py-3.5 text-sm text-[#062D26] placeholder-[#062D26]/30 focus:outline-none focus:border-[#D4AF76] focus:ring-2 focus:ring-[#D4AF76]/12 transition-colors";

  const fields = [
    { label: 'Full Name', key: 'name', type: 'text', icon: User, placeholder: 'Your full name' },
    { label: 'Email Address', key: 'email', type: 'email', icon: Mail, placeholder: 'your@email.com' },
    { label: 'Phone / WhatsApp', key: 'phone', type: 'tel', icon: Phone, placeholder: '+251 91 123 4567' },
  ];

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#FAFAF8' }}>
      <Navbar />

      <main className="flex-1 flex items-center justify-center py-20 px-4">
        <div className="w-full max-w-sm">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>

            <div className="text-center mb-8">
              <div className="w-14 h-14 rounded-2xl gradient-royal-emerald flex items-center justify-center mx-auto mb-4 shadow-lg"
                style={{ boxShadow: '0 8px 24px rgba(23,107,80,0.3)' }}>
                <Leaf className="w-7 h-7 text-[#D4AF76]" />
              </div>
              <h1 className="font-display font-bold text-[#062D26] text-2xl mb-1">Join the Club</h1>
              <p className="text-[9px] font-bold tracking-[0.25em] uppercase text-[#B88646]">Habesha Grand Privilege Club</p>
            </div>

            {registered ? (
              <div className="bg-white rounded-2xl p-8 text-center"
                style={{ border: '1px solid #EDEBE7', boxShadow: '0 4px 24px rgba(6,45,38,0.08)' }}>
                <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ background: '#E8F5EE', border: '2px solid #176B5030' }}>
                  <CheckCircle2 className="w-7 h-7 text-[#176B50]" />
                </div>
                <h3 className="font-display font-bold text-[#062D26] text-xl mb-2">Membership Activated</h3>
                <p className="text-sm text-[#062D26]/50 mb-2 font-light">
                  Welcome to Habesha Grand Privilege Club.
                </p>
                <p className="text-xs text-[#176B50] font-semibold mb-6">Your 10% direct booking discount has been unlocked.</p>
                <Link to="/" className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider">
                  Explore the Hotel
                </Link>
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-7"
                style={{ border: '1px solid #EDEBE7', boxShadow: '0 4px 24px rgba(6,45,38,0.08)' }}>

                {/* Benefit strip */}
                <div className="rounded-xl p-3.5 mb-6 flex items-center gap-3"
                  style={{ background: '#E8F5EE', border: '1px solid #176B5020' }}>
                  <div className="w-8 h-8 rounded-lg gradient-royal-emerald flex items-center justify-center shrink-0">
                    <span className="text-xs font-bold text-[#D4AF76]">10%</span>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#176B50]">Direct Booking Discount</p>
                    <p className="text-[10px] text-[#176B50]/60 font-light">Exclusive to Privilege Club members</p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {fields.map(({ label, key, type, icon: Icon, placeholder }) => (
                    <div key={key}>
                      <label className="block text-xs font-semibold text-[#062D26]/60 mb-1.5">{label}</label>
                      <div className="relative">
                        <Icon className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#B88646]" />
                        <input type={type} required value={form[key as keyof typeof form]}
                          onChange={set(key as keyof typeof form)}
                          placeholder={placeholder}
                          className={inputClass + ' pl-10'} />
                      </div>
                    </div>
                  ))}

                  <div>
                    <label className="block text-xs font-semibold text-[#062D26]/60 mb-1.5">Password</label>
                    <div className="relative">
                      <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#B88646]" />
                      <input type={showPwd ? 'text' : 'password'} required value={form.password}
                        onChange={set('password')} placeholder="Create a strong password"
                        className={inputClass + ' pl-10 pr-10'} />
                      <button type="button" onClick={() => setShowPwd(p => !p)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#062D26]/30 hover:text-[#062D26] cursor-pointer">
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
                        Create Account
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>

                <div className="mt-5 pt-5 text-center text-xs text-[#062D26]/45"
                  style={{ borderTop: '1px solid #EDEBE7' }}>
                  Already a member?{' '}
                  <Link to="/login" className="font-bold text-[#176B50] hover:text-[#062D26] transition-colors">
                    Sign In
                  </Link>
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
