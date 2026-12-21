import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Lock, Mail, User, Phone, ArrowRight, CheckCircle2, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export const RegisterPage: React.FC = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [registered, setRegistered] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRegistered(true);
  };

  const inputClass = "w-full bg-[#FAF7F0] border border-[#E8DDCB] rounded-xl pl-10 pr-4 py-3 text-sm text-[#062D26] placeholder-[#062D26]/30 focus:outline-none focus:border-[#D4AF76] focus:ring-2 focus:ring-[#D4AF76]/15 transition-colors";

  return (
    <div className="min-h-screen bg-[#FAF7F0] flex flex-col">
      <Navbar />

      <main className="flex-1 flex items-center justify-center pt-32 pb-20 px-4">
        <motion.div
          className="w-full max-w-md"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="bg-white rounded-3xl border border-[#E8DDCB] shadow-[0_20px_60px_rgba(6,45,38,0.1)] p-8 sm:p-10">
            <div className="text-center mb-8">
              <div className="w-14 h-14 rounded-full gradient-royal-emerald flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Leaf className="w-7 h-7 text-[#D4AF76]" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-display font-bold text-[#062D26] mb-1">
                Join Privilege Club
              </h1>
              <p className="section-label-dark">Exclusive Guest Privileges &amp; Rewards</p>
            </div>

            {registered ? (
              <div className="text-center py-6">
                <div className="w-16 h-16 rounded-full bg-[#176B50]/10 border border-[#176B50]/30 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-[#176B50]" />
                </div>
                <h3 className="text-xl font-display font-bold text-[#062D26] mb-2">Membership Activated</h3>
                <p className="text-xs text-[#062D26]/55 mb-6 leading-relaxed">Welcome to Habesha Grand Privilege Club. Your 10% direct booking discount has been unlocked.</p>
                <Link to="/" className="btn-primary inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold uppercase">
                  Explore The Hotel
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {[
                  { label: 'Full Name', name: 'name', type: 'text', icon: User, placeholder: 'Baron Arthur Kensington' },
                  { label: 'Email Address', name: 'email', type: 'email', icon: Mail, placeholder: 'kensington@diplomat.com' },
                  { label: 'Phone Number', name: 'phone', type: 'tel', icon: Phone, placeholder: '+251 91 123 4567' },
                  { label: 'Password', name: 'password', type: 'password', icon: Lock, placeholder: '••••••••••••' },
                ].map(({ label, name, type, icon: Icon, placeholder }) => (
                  <div key={name}>
                    <label className="block text-xs text-[#062D26]/70 font-semibold mb-1.5">{label}</label>
                    <div className="relative">
                      <Icon className="w-4 h-4 text-[#B88646] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type={type}
                        required
                        value={form[name as keyof typeof form]}
                        onChange={(e) => setForm({ ...form, [name]: e.target.value })}
                        placeholder={placeholder}
                        className={inputClass}
                      />
                    </div>
                  </div>
                ))}

                <button
                  type="submit"
                  className="btn-primary w-full py-3.5 rounded-xl text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-lg mt-6"
                >
                  <span>Create Privilege Account</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="text-center pt-4 border-t border-[#E8DDCB] text-xs text-[#062D26]/50">
                  Already have a membership?{' '}
                  <Link to="/login" className="text-[#176B50] font-bold hover:text-[#062D26] transition-colors">
                    Sign In
                  </Link>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};
