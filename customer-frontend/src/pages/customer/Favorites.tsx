import React, { useState } from 'react';
import { Heart, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCustomer } from '../../context/CustomerContext';

export const CustomerFavorites: React.FC = () => {
  const { favorites, toggleFavorite, addToCart, theme } = useCustomer();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<'all' | 'room' | 'meal' | 'beverage' | 'service'>('all');

  const isDark = theme === 'dark';
  const cardBg = isDark
    ? 'bg-[#0f241f] border-white/10 text-white'
    : 'bg-white border-[#E8DDCB] text-[#101614]';

  const visible =
    filter === 'all' ? favorites : favorites.filter((f) => f.kind === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: 'all', label: 'All Saved' },
            { id: 'room', label: 'Favorite Rooms' },
            { id: 'meal', label: 'Favorite Meals' },
            { id: 'beverage', label: 'Beverages' },
            { id: 'service', label: 'Services' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer ${
              filter === tab.id
                ? 'bg-[#062D26] text-[#D4AF76]'
                : isDark
                ? 'bg-white/5 text-white/80'
                : 'bg-white border border-[#E8DDCB] text-[#062D26]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className={`rounded-3xl border p-12 text-center space-y-3 ${cardBg}`}>
          <Heart className="mx-auto h-10 w-10 text-[#D4AF76]" />
          <h3 className="font-display text-2xl font-bold">No Saved Favorites Yet</h3>
          <p className="text-xs opacity-65">Tap the heart icon on rooms, meals, or services to save them here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visible.map((fav) => (
            <div key={fav.id} className={`rounded-3xl border overflow-hidden shadow-xs flex flex-col justify-between ${cardBg}`}>
              <div>
                <img src={fav.image} alt={fav.name} className="h-40 w-full object-cover" />
                <div className="p-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#B88646]">
                    {fav.kind} · {fav.available ? 'Available' : 'Unavailable'}
                  </span>
                  <h4 className="font-display text-lg font-bold mt-0.5">{fav.name}</h4>
                  <p className="text-xs opacity-65">{fav.subtitle}</p>
                  <p className="mt-2 text-sm font-bold text-[#176B50]">
                    ETB {fav.priceETB.toLocaleString()}
                  </p>
                </div>
              </div>
              <div className="px-4 pb-4 flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (fav.kind === 'meal' || fav.kind === 'beverage') {
                      addToCart({
                        id: fav.id,
                        name: fav.name,
                        priceETB: fav.priceETB,
                        image: fav.image,
                        category: fav.kind,
                      });
                    } else {
                      navigate(fav.route);
                    }
                  }}
                  className="btn-primary flex-1 rounded-xl py-2 text-xs font-bold uppercase cursor-pointer"
                >
                  {fav.kind === 'meal' || fav.kind === 'beverage' ? 'Add to Cart' : 'Book Now'}
                </button>
                <button
                  type="button"
                  onClick={() => toggleFavorite(fav)}
                  className="rounded-xl border border-red-200 p-2 text-red-500 hover:bg-red-50 cursor-pointer"
                  aria-label="Remove favorite"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
