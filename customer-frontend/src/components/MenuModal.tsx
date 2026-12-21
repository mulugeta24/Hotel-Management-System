import React, { useState } from 'react';
import { X, Utensils } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface MenuModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuItems = {
  starters: [
    { name: 'Beluga Caviar Imperial', desc: 'Warm blinis, crème fraîche, organic egg yolk emulsion, chives', price: '$95' },
    { name: 'Hokkaido Scallop Crudo', desc: 'Compressed yuzu melon, finger lime, white truffle essence', price: '$38' },
    { name: 'Heirloom Foie Gras Terrine', desc: 'Spiced fig jam, brioche toast, aged balsamic glaze', price: '$42' },
    { name: 'Highland Wild Mushroom Velouté', desc: 'Crispy sage, aged parmesan foam, black summer truffle', price: '$28' },
  ],
  mains: [
    { name: 'A5 Miyazaki Wagyu Tenderloin', desc: 'Parsnip mousseline, bone marrow glaze, glazed morels', price: '$135' },
    { name: 'Pan-Seared Chilean Sea Bass', desc: 'Saffron champagne reduction, baby leeks, caviar pearls', price: '$68' },
    { name: 'Roasted Bresse Duck Breast', desc: 'Blood orange reduction, spiced parsnip, confit leg tartlet', price: '$58' },
    { name: 'Truffle & Forest Herb Risotto', desc: 'Acquerello rice, 36-month Parmigiano-Reggiano, fresh herbs', price: '$46' },
  ],
  desserts: [
    { name: 'Grand Cru Dark Chocolate Sphere', desc: 'Hot salted gold caramel drizzle, hazelnut praline gelato', price: '$26' },
    { name: 'Madagascar Vanilla Bean Soufflé', desc: 'Grand Marnier crème anglaise, raspberry coulis', price: '$24' },
    { name: 'Ethiopian Coffee Tiramisu', desc: 'Single-origin Yirgacheffe espresso, mascarpone mousse', price: '$22' },
  ],
  wines: [
    { name: 'Château Margaux Premier Grand Cru 2015', desc: 'Silky tannins, blackberry, violet, cedarwood', price: '$480' },
    { name: 'Dom Pérignon Vintage Champagne 2013', desc: 'Crisp minerality, toasted brioche, white flowers', price: '$340' },
    { name: 'Opus One Napa Valley 2018', desc: 'Cassis, dark plum, graphite, velvety finish', price: '$520' },
  ],
};

export const MenuModal: React.FC<MenuModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'starters' | 'mains' | 'desserts' | 'wines'>('starters');

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="relative w-full max-w-3xl bg-[#101614] border border-[#D4AF76]/20 rounded-3xl shadow-2xl overflow-hidden my-8"
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="bg-[#062D26] px-6 py-5 flex items-center justify-between border-b border-[#D4AF76]/15">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full gradient-golden-luxury flex items-center justify-center">
                <Utensils className="w-5 h-5 text-[#062D26]" />
              </div>
              <div>
                {/* JSX text — curly apostrophe is fine here */}
                <h3 className="text-xl font-display font-bold text-white">L&#39;ÉTOILE GASTRONOMY</h3>
                <p className="section-label text-[#D4AF76]/70">Chef&#39;s Signature Tasting Menu</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full border border-white/20 text-white/60 hover:text-white hover:border-white/40 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4.5 h-4.5" style={{ width: '18px', height: '18px' }} />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-[#D4AF76]/12 bg-[#062D26]/30 px-6 pt-4 gap-6 overflow-x-auto">
            {(['starters', 'mains', 'desserts', 'wines'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 text-xs uppercase tracking-[0.2em] font-bold transition-colors relative cursor-pointer whitespace-nowrap ${
                  activeTab === tab ? 'text-[#D4AF76]' : 'text-white/40 hover:text-white/70'
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 gradient-golden-luxury rounded-full" />
                )}
              </button>
            ))}
          </div>

          {/* Items */}
          <div className="p-6 sm:p-8 space-y-5 max-h-[55vh] overflow-y-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-5"
              >
                {menuItems[activeTab].map((item, idx) => (
                  <div key={idx} className="flex justify-between items-start gap-4 pb-4 border-b border-white/5 last:border-0">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-base font-display font-bold text-white">{item.name}</h4>
                        {idx === 0 && (
                          <span className="text-[9px] uppercase font-bold bg-[#D4AF76]/15 text-[#D4AF76] px-2 py-0.5 rounded border border-[#D4AF76]/30 tracking-wider">
                            Signature
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#E8DDCB]/50 font-light leading-relaxed">{item.desc}</p>
                    </div>
                    <span className="text-base font-display font-bold text-[#D4AF76] shrink-0">{item.price}</span>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 bg-[#062D26]/30 border-t border-[#D4AF76]/10 text-center text-xs text-[#E8DDCB]/40 font-light">
            Dietary &amp; Halal preferences accommodated upon request · Sommelier on duty
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
