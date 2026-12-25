import React, { useMemo, useState } from 'react';
import { Clock, Heart, Plus, ShoppingBag, Star, X } from 'lucide-react';
import { useCustomer } from '../../context/CustomerContext';
import { ethiopianFoodData, type FoodItem } from '../../data/ethiopianFood';

const CATEGORIES = [
  'All',
  'Ethiopian Traditional Food',
  'Breakfast',
  'International Cuisine',
  'Coffee',
  'Fresh Juice',
  'Mineral Water & Drinks',
  'Desserts',
] as const;

function mapCategory(item: FoodItem): string {
  if (item.category === 'breakfast') return 'Breakfast';
  if (item.category === 'international') return 'International Cuisine';
  if (item.category === 'coffee') return 'Coffee';
  if (item.category === 'juice') return 'Fresh Juice';
  if (item.category === 'water' || item.category === 'beverages') return 'Mineral Water & Drinks';
  if (item.category === 'dessert') return 'Desserts';
  return 'Ethiopian Traditional Food';
}

function getPriceETB(item: FoodItem): number {
  if (item.priceETB) {
    const num = Number(item.priceETB.replace(/[^0-9]/g, ''));
    if (num > 0) return num;
  }
  const usd = Number(item.price.replace(/[^0-9.]/g, '')) || 14;
  return Math.round(usd * 125);
}

export const CustomerRestaurant: React.FC = () => {
  const { addToCart, toggleFavorite, isFavorite, setCartOpen, theme, searchQuery } = useCustomer();
  const [selectedCat, setSelectedCat] = useState<string>('All');
  const [detailItem, setDetailItem] = useState<FoodItem | null>(null);
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const isDark = theme === 'dark';
  const cardBg = isDark
    ? 'bg-[#0f241f] border-white/10 text-white'
    : 'bg-white border-[#E8DDCB] text-[#101614]';

  const items = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ethiopianFoodData.filter((item) => {
      const catMatch = selectedCat === 'All' || mapCategory(item) === selectedCat;
      const queryMatch =
        !q ||
        item.nameEn.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return catMatch && queryMatch;
    });
  }, [selectedCat, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Category Pills + Cart CTA */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCat(cat)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer ${
                selectedCat === cat
                  ? 'bg-[#062D26] text-[#D4AF76]'
                  : isDark
                  ? 'bg-white/5 text-white/80 hover:bg-white/10'
                  : 'bg-white border border-[#E8DDCB] text-[#062D26] hover:border-[#D4AF76]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-[#176B50] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow cursor-pointer self-start"
        >
          <ShoppingBag className="h-4 w-4" /> Open Cart
        </button>
      </div>

      {/* Menu Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {items.slice(0, 24).map((item) => {
          const priceETB = getPriceETB(item);
          const qty = quantities[item.id] ?? 1;
          const fav = isFavorite(item.id);

          return (
            <div
              key={item.id}
              className={`group rounded-3xl border overflow-hidden shadow-xs flex flex-col justify-between transition hover:-translate-y-1 hover:shadow-lg ${cardBg}`}
            >
              <div>
                <div
                  className="relative h-44 overflow-hidden cursor-pointer"
                  onClick={() => setDetailItem(item)}
                >
                  <img
                    src={item.image}
                    alt={item.nameEn}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite({
                        id: item.id,
                        kind: item.category === 'coffee' || item.category === 'juice' ? 'beverage' : 'meal',
                        name: item.nameEn,
                        subtitle: mapCategory(item),
                        priceETB,
                        image: item.image,
                        available: item.isAvailable,
                        route: '/customer/restaurant',
                      });
                    }}
                    className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#062D26] shadow cursor-pointer"
                  >
                    <Heart className={`h-4 w-4 ${fav ? 'fill-[#E87532] text-[#E87532]' : ''}`} />
                  </button>
                  <span className="absolute bottom-2.5 left-2.5 rounded-full bg-[#062D26]/90 px-2.5 py-0.5 text-[10px] font-bold text-[#D4AF76]">
                    {item.tag}
                  </span>
                </div>

                <div className="p-4 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h3
                      onClick={() => setDetailItem(item)}
                      className="font-display text-lg font-bold leading-snug cursor-pointer hover:text-[#176B50]"
                    >
                      {item.nameEn}
                    </h3>
                    <span className="inline-flex items-center gap-0.5 text-xs font-bold text-[#D4AF76] shrink-0">
                      <Star className="h-3.5 w-3.5 fill-[#D4AF76]" /> 4.9
                    </span>
                  </div>
                  <p className="text-xs opacity-65 line-clamp-2">{item.description}</p>
                  <div className="flex items-center justify-between text-[11px] opacity-70 pt-1">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3 text-[#176B50]" /> 15–20 mins
                    </span>
                    <span className={item.isAvailable ? 'text-[#176B50] font-semibold' : 'text-red-500'}>
                      {item.isAvailable ? 'Available' : 'Sold Out'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="px-4 pb-4 pt-2 flex items-center justify-between gap-2 border-t border-[#E8DDCB]/30">
                <span className="text-sm font-bold text-[#176B50]">
                  ETB {priceETB.toLocaleString()}
                </span>

                <div className="flex items-center gap-1.5">
                  <select
                    value={qty}
                    onChange={(e) =>
                      setQuantities((prev) => ({ ...prev, [item.id]: Number(e.target.value) }))
                    }
                    className="rounded-lg border border-[#E8DDCB] bg-[#FAF7F0] px-1.5 py-1 text-xs font-bold text-[#062D26]"
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                  <button
                    type="button"
                    disabled={!item.isAvailable}
                    onClick={() =>
                      addToCart(
                        {
                          id: item.id,
                          name: item.nameEn,
                          priceETB,
                          image: item.image,
                          category: mapCategory(item),
                        },
                        qty
                      )
                    }
                    className="inline-flex items-center gap-1 rounded-xl bg-[#062D26] px-3 py-1.5 text-xs font-bold text-[#D4AF76] hover:bg-[#176B50] hover:text-white transition cursor-pointer disabled:opacity-40"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Food Detail Modal */}
      {detailItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl bg-white overflow-hidden text-[#062D26] shadow-2xl">
            <div className="relative h-56">
              <img src={detailItem.image} alt={detailItem.nameEn} className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={() => setDetailItem(null)}
                className="absolute top-3 right-3 rounded-full bg-white/90 p-1.5 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-6 space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-display text-2xl font-bold">{detailItem.nameEn}</h3>
                  <p className="text-xs font-semibold text-[#B88646]">{detailItem.nameAm}</p>
                </div>
                <span className="text-lg font-bold text-[#176B50]">
                  ETB {getPriceETB(detailItem).toLocaleString()}
                </span>
              </div>
              <p className="text-sm text-[#062D26]/75">{detailItem.description}</p>
              <div className="text-xs">
                <strong>Ingredients:</strong> {detailItem.ingredients.join(', ')}
              </div>
              {detailItem.allergens && detailItem.allergens.length > 0 && (
                <div className="text-xs text-[#E87532]">
                  <strong>Allergens:</strong> {detailItem.allergens.join(', ')}
                </div>
              )}
              <button
                type="button"
                onClick={() => {
                  addToCart({
                    id: detailItem.id,
                    name: detailItem.nameEn,
                    priceETB: getPriceETB(detailItem),
                    image: detailItem.image,
                    category: mapCategory(detailItem),
                  });
                  setDetailItem(null);
                }}
                className="btn-primary w-full rounded-xl py-3 text-xs font-bold uppercase tracking-wider cursor-pointer mt-2"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
