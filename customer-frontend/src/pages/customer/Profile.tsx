import React, { useState } from 'react';
import { Camera, CheckCircle2 } from 'lucide-react';
import { useCustomer } from '../../context/CustomerContext';

export const CustomerProfilePage: React.FC = () => {
  const { profile, updateProfile, theme } = useCustomer();
  const [form, setForm] = useState({
    fullName: profile.fullName,
    email: profile.email,
    phone: profile.phone,
    country: profile.country,
    city: profile.city,
    address: profile.address,
  });

  const isDark = theme === 'dark';
  const cardBg = isDark
    ? 'bg-[#0f241f] border-white/10 text-white'
    : 'bg-white border-[#E8DDCB] text-[#101614]';

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(form);
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div className={`rounded-3xl border p-6 flex flex-col sm:flex-row items-center gap-5 shadow-xs ${cardBg}`}>
        <div className="relative">
          <img
            src={profile.avatar}
            alt={profile.fullName}
            className="h-24 w-24 rounded-full object-cover ring-4 ring-[#D4AF76]/40"
          />
          <label className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full bg-[#062D26] text-[#D4AF76] shadow cursor-pointer">
            <Camera className="h-4 w-4" />
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) updateProfile({ avatar: URL.createObjectURL(file) });
              }}
            />
          </label>
        </div>

        <div className="text-center sm:text-left">
          <h2 className="font-display text-2xl font-bold">{profile.fullName}</h2>
          <p className="text-xs font-bold text-[#B88646]">
            {profile.membershipTier} Member · {profile.membershipId}
          </p>
          <p className="text-xs opacity-65 mt-1">Member since {profile.createdAt} · Timezone: Africa/Addis_Ababa</p>
        </div>
      </div>

      <form onSubmit={handleSave} className={`rounded-3xl border p-6 space-y-4 shadow-xs ${cardBg}`}>
        <h3 className="font-display text-xl font-bold">Personal Information</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          {(
            [
              { label: 'Full Name', key: 'fullName' },
              { label: 'Email Address', key: 'email' },
              { label: 'Phone Number', key: 'phone' },
              { label: 'Country', key: 'country' },
              { label: 'City', key: 'city' },
              { label: 'Address', key: 'address' },
            ] as const
          ).map((f) => (
            <div key={f.key}>
              <label className="font-bold block mb-1">{f.label}</label>
              <input
                type="text"
                value={form[f.key]}
                onChange={(e) => setForm((prev) => ({ ...prev, [f.key]: e.target.value }))}
                className="w-full rounded-xl border border-[#E8DDCB] bg-[#FAF7F0] px-3.5 py-2.5 text-[#062D26] font-medium"
              />
            </div>
          ))}
        </div>

        <div className="pt-2 flex flex-wrap gap-2">
          {profile.preferences.map((pref) => (
            <span
              key={pref}
              className="inline-flex items-center gap-1 rounded-full bg-[#176B50]/12 px-3 py-1 text-xs font-semibold text-[#176B50]"
            >
              <CheckCircle2 className="h-3.5 w-3.5" /> {pref}
            </span>
          ))}
        </div>

        <button type="submit" className="btn-primary rounded-xl px-6 py-3 text-xs font-bold uppercase cursor-pointer">
          Save Profile
        </button>
      </form>
    </div>
  );
};
