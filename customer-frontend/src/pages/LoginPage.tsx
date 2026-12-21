import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Lock, Mail, ArrowRight, CheckCircle2, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [signedIn, setSignedIn] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSignedIn(true);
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
                Member Sign In
              </h1>
              <p className="section-label-dark">Habesha Grand Privilege Club</p>
            </div>

            {signedIn ? (
              <div className="text-center py-6">
                <div className="w-16 h-16 rounded-full bg-[#176B50]/10 border border-[#176B50]/30 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-[#176B50]" />
                </div>
                <h3 className="text-xl font-display font-bold text-[#062D26] mb-2">Welcome Back</h3>
                <p className="text-xs text-[#062D26]/55 mb-6">Signed in as {email || 'Member'}. Accessing your personalized suite perks.</p>
                <Link to="/" className="btn-primary inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold uppercase">
                  Return to Home
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs text-[#062D26]/70 font-semibold mb-1.5">Email Address</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#B88646] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input type="email" required value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="guest@habeshagrand.com"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="text-xs text-[#062D26]/70 font-semibold">Password</label>
                    <a href="#forgot" className="text-[11px] text-[#176B50] hover:text-[#062D26] font-semibold transition-colors">Forgot password?</a>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#B88646] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input type="password" required value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className={inputClass}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-primary w-full py-3.5 rounded-xl text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-lg mt-6"
                >
                  <span>Sign In to Member Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="text-center pt-4 border-t border-[#E8DDCB] text-xs text-[#062D26]/50">
                  Not a member yet?{' '}
                  <Link to="/register" className="text-[#176B50] font-bold hover:text-[#062D26] transition-colors">
                    Join Habesha Grand Privilege Club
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
