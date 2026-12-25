import React, { useState } from 'react';
import { CheckCircle2, Lock, Shield, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCustomer } from '../../context/CustomerContext';

export const CustomerSettings: React.FC = () => {
  const {
    profile,
    updateProfile,
    language,
    setLanguage,
    theme,
    toggleTheme,
    logoutCustomer,
    showToast,
  } = useCustomer();
  const navigate = useNavigate();

  const [newPwd, setNewPwd] = useState('');
  const [confirmPwd, setConfirmPwd] = useState('');

  const isDark = theme === 'dark';
  const cardBg = isDark
    ? 'bg-[#0f241f] border-white/10 text-white'
    : 'bg-white border-[#E8DDCB] text-[#101614]';

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPwd || newPwd !== confirmPwd) {
      showToast('Passwords do not match');
      return;
    }
    setNewPwd('');
    setConfirmPwd('');
    showToast('Password updated securely');
  };

  return (
    <div className="max-w-3xl space-y-6">
      {/* Security & Verification */}
      <div className={`rounded-3xl border p-6 space-y-4 shadow-xs ${cardBg}`}>
        <h3 className="font-display text-xl font-bold flex items-center gap-2">
          <Shield className="h-5 w-5 text-[#176B50]" /> Verification &amp; Two-Factor Authentication
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="rounded-2xl border border-[#E8DDCB]/50 p-3.5 flex items-center justify-between">
            <span>Email Verification</span>
            <span className="inline-flex items-center gap-1 font-bold text-[#176B50]">
              <CheckCircle2 className="h-4 w-4" /> Verified
            </span>
          </div>
          <div className="rounded-2xl border border-[#E8DDCB]/50 p-3.5 flex items-center justify-between">
            <span>Phone Verification</span>
            <span className="inline-flex items-center gap-1 font-bold text-[#176B50]">
              <CheckCircle2 className="h-4 w-4" /> Verified
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <div>
            <p className="text-sm font-bold">Two-Factor Authentication (2FA)</p>
            <p className="text-xs opacity-65">Protect logins and Telebirr/card payments</p>
          </div>
          <button
            type="button"
            onClick={() => updateProfile({ twoFactorEnabled: !profile.twoFactorEnabled })}
            className={`h-7 w-12 rounded-full p-1 transition cursor-pointer ${
              profile.twoFactorEnabled ? 'bg-[#176B50]' : 'bg-gray-300'
            }`}
          >
            <span
              className={`block h-5 w-5 rounded-full bg-white transition-transform ${
                profile.twoFactorEnabled ? 'translate-x-5' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* Password */}
      <form onSubmit={handlePasswordChange} className={`rounded-3xl border p-6 space-y-4 shadow-xs ${cardBg}`}>
        <h3 className="font-display text-xl font-bold flex items-center gap-2">
          <Lock className="h-5 w-5 text-[#B88646]" /> Change Password
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <input
            type="password"
            value={newPwd}
            onChange={(e) => setNewPwd(e.target.value)}
            placeholder="New password"
            className="w-full rounded-xl border border-[#E8DDCB] bg-[#FAF7F0] px-3.5 py-2.5 text-[#062D26]"
          />
          <input
            type="password"
            value={confirmPwd}
            onChange={(e) => setConfirmPwd(e.target.value)}
            placeholder="Confirm new password"
            className="w-full rounded-xl border border-[#E8DDCB] bg-[#FAF7F0] px-3.5 py-2.5 text-[#062D26]"
          />
        </div>
        <button type="submit" className="btn-primary rounded-xl px-5 py-2.5 text-xs font-bold uppercase cursor-pointer">
          Update Password
        </button>
      </form>

      {/* Preferences & Sessions */}
      <div className={`rounded-3xl border p-6 space-y-4 shadow-xs ${cardBg}`}>
        <h3 className="font-display text-xl font-bold">Preferences &amp; Sessions</h3>
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold">Preferred Language</span>
          <div className="inline-flex gap-2">
            {(['en', 'am'] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLanguage(l)}
                className={`rounded-xl px-3 py-1.5 font-bold cursor-pointer ${
                  language === l ? 'bg-[#062D26] text-[#D4AF76]' : 'border border-[#E8DDCB]'
                }`}
              >
                {l === 'en' ? 'English' : 'አማርኛ (Amharic)'}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold">Appearance Theme</span>
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-xl border border-[#E8DDCB] px-3.5 py-1.5 font-bold cursor-pointer"
          >
            {theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          </button>
        </div>

        <div className="flex flex-wrap gap-3 pt-3 border-t border-[#E8DDCB]/40">
          <button
            type="button"
            onClick={() => {
              logoutCustomer();
              navigate('/login');
            }}
            className="rounded-xl border border-[#E8DDCB] px-4 py-2 text-xs font-bold cursor-pointer"
          >
            Logout From All Devices
          </button>
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Are you sure you want to request account deletion?')) {
                showToast('Account deletion request sent to Privacy Officer');
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-red-300 px-4 py-2 text-xs font-bold text-red-600 cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" /> Delete Account
          </button>
        </div>
      </div>
    </div>
  );
};
