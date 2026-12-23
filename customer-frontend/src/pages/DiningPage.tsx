import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { BookingModal } from '../components/BookingModal';
import { motion, AnimatePresence, useInView, useScroll, useTransform } from 'framer-motion';
import {
  Search, X, Utensils, Coffee, Droplets, Wine, Cake, Flame,
  Check, Clock, ChevronRight, ArrowRight, Star, Pause, Play, ChevronDown
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from '../hooks/useReducedMotion';

// ─────────────────────────────────────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────────────────────────────────────
const MENU_ITEMS = [
  { id: 'beyaynetu', category: 'Ethiopian', nameEn: 'Beyaynetu', nameAm: 'በያይነቱ', price: 22, priceETB: 'ETB 1,240', desc: 'Generous injera platter with Shiro, Misir Wat, Kik Alicha, Gomen, Fosolia and Azifa — the ultimate Ethiopian sharing feast.', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=90', tags: ['Vegan', 'Fasting', 'Sharing for 2–3'], accent: '#176B50', featured: true, isAlcoholic: false, hasSteam: false },
  { id: 'mekoreni', category: 'Ethiopian', nameEn: 'Mekoreni', nameAm: 'መኮረኒ', price: 14, priceETB: 'ETB 790', desc: 'Ethiopian-style macaroni simmered in rich tomato, garlic and onion sauce — served on freshly baked injera.', image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=800&q=90', tags: ['Vegetarian', 'Fasting option'], accent: '#C9342F', featured: true, isAlcoholic: false, hasSteam: false },
  { id: 'shiro', category: 'Ethiopian', nameEn: 'Shiro', nameAm: 'ሽሮ', price: 16, priceETB: 'ETB 900', desc: 'Creamy chickpea stew with kibbeh and berbere served sizzling in a traditional clay pot with fresh injera.', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=90', tags: ['Vegetarian', 'Fasting option'], accent: '#B85C38', featured: true, isAlcoholic: false, hasSteam: true },
  { id: 'pasta-injera', category: 'Ethiopian', nameEn: 'Pasta Be Injera', nameAm: 'ፓስታ በእንጀራ', price: 15, priceETB: 'ETB 845', desc: 'Italian spaghetti with Ethiopian tomato sauce served alongside fresh injera — two cultures, one extraordinary plate.', image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=800&q=90', tags: ['Vegetarian', 'Fasting option'], accent: '#C9342F', featured: false, isAlcoholic: false, hasSteam: false },
  { id: 'doro-wat', category: 'Ethiopian', nameEn: 'Doro Wat', nameAm: 'ዶሮ ወጥ', price: 28, priceETB: 'ETB 1,580', desc: "Ethiopia's most celebrated dish — chicken slow-simmered 12 hours in berbere and niter kibbeh with hand-poached eggs.", image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=800&q=90', tags: ['Ceremonial', 'Chicken'], accent: '#B83227', featured: true, isAlcoholic: false, hasSteam: false },
  { id: 'firfir', category: 'Ethiopian', nameEn: 'Firfir', nameAm: 'ፍርፍር', price: 12, priceETB: 'ETB 675', desc: 'Torn injera pieces sautéed with berbere, niter kibbeh and fresh tomato. A beloved everyday Ethiopian classic.', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=90', tags: ['Can be vegan', 'Breakfast option'], accent: '#B85C38', featured: false, isAlcoholic: false, hasSteam: false },
  { id: 'misir-wat', category: 'Ethiopian', nameEn: 'Misir Wat', nameAm: 'ምስር ወጥ', price: 14, priceETB: 'ETB 790', desc: 'Red lentils simmered in spiced berbere and onion sauce. Naturally vegan, perfect for fasting days.', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=90', tags: ['Vegan', 'Fasting'], accent: '#B83227', featured: false, isAlcoholic: false, hasSteam: false },
  { id: 'gomen', category: 'Ethiopian', nameEn: 'Gomen', nameAm: 'ጎመን', price: 10, priceETB: 'ETB 565', desc: 'Finely chopped collard greens sautéed with garlic, ginger, onion and spiced kibbeh. Nutritious and full of flavour.', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=90', tags: ['Vegan', 'Fasting'], accent: '#287D46', featured: false, isAlcoholic: false, hasSteam: false },
  { id: 'chechebsa', category: 'Breakfast', nameEn: 'Chechebsa', nameAm: 'ጨጨብሳ', price: 11, priceETB: 'ETB 620', desc: 'Crispy flatbread torn and mixed with spiced kibbeh, berbere and honey. A beloved traditional Oromo breakfast.', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=90', tags: ['Breakfast', 'Vegetarian'], accent: '#F6B85B', featured: true, isAlcoholic: false, hasSteam: false },
  { id: 'ful', category: 'Breakfast', nameEn: 'Ful', nameAm: 'ፉል', price: 10, priceETB: 'ETB 565', desc: 'Slow-cooked fava beans with lemon, garlic, olive oil and chili. A hearty protein-rich breakfast with fresh bread.', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=90', tags: ['Vegan', 'Fasting', 'Breakfast'], accent: '#8B451F', featured: false, isAlcoholic: false, hasSteam: false },
  { id: 'egg-firfir', category: 'Breakfast', nameEn: 'Egg Firfir', nameAm: 'እንቁላል ፍርፍር', price: 13, priceETB: 'ETB 735', desc: 'Scrambled eggs mixed with torn injera, berbere, tomato and onion. A satisfying and flavourful Ethiopian breakfast.', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=90', tags: ['Breakfast', 'Contains Eggs'], accent: '#F6B85B', featured: false, isAlcoholic: false, hasSteam: true },
  { id: 'tibs', category: 'Siga & Grill', nameEn: 'Tibs', nameAm: 'ጥብስ', price: 32, priceETB: 'ETB 1,800', desc: 'Tender prime beef or lamb sautéed with rosemary, jalapeño and onion in a hot clay pan. The definitive Ethiopian meat dish.', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=90', tags: ['Beef', 'High Protein'], accent: '#8B451F', featured: true, isAlcoholic: false, hasSteam: false },
  { id: 'shekla-tibs', category: 'Siga & Grill', nameEn: 'Shekla Tibs', nameAm: 'ሸክላ ጥብስ', price: 36, priceETB: 'ETB 2,030', desc: 'Premium beef tibs served sizzling in a traditional clay pot, keeping every bite perfectly hot and flavourful throughout the meal.', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=90', tags: ['Clay Pot Special', 'Beef'], accent: '#8B451F', featured: true, isAlcoholic: false, hasSteam: true },
  { id: 'kitfo', category: 'Siga & Grill', nameEn: 'Kitfo', nameAm: 'ክትፎ', price: 34, priceETB: 'ETB 1,920', desc: 'Finely minced lean beef seasoned with mitmita and niter kibbeh. Available raw, lightly warmed, or fully cooked. ⚠️ Raw option available on request.', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=90', tags: ['Ethiopian Speciality', 'Beef'], accent: '#6B1A1A', featured: true, isAlcoholic: false, hasSteam: false },
  { id: 'grilled-steak', category: 'Siga & Grill', nameEn: 'Premium Grilled Steak', nameAm: 'ስቴክ', price: 42, priceETB: 'ETB 2,370', desc: 'Grass-fed highland beef sirloin grilled to your preference with garlic butter and hand-cut fries.', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=90', tags: ['International', 'Beef'], accent: '#5C3317', featured: false, isAlcoholic: false, hasSteam: false },
  { id: 'pizza', category: 'International', nameEn: 'Wood-Fired Pizza', nameAm: 'ፒዛ', price: 18, priceETB: 'ETB 1,015', desc: 'Hand-stretched dough with premium toppings, baked in a traditional wood-fired oven. Margherita, Pepperoni or Vegetarian.', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=90', tags: ['Vegetarian option', 'International'], accent: '#C9342F', featured: true, isAlcoholic: false, hasSteam: false },
  { id: 'pasta-int', category: 'International', nameEn: 'Spaghetti Carbonara', nameAm: 'ፓስታ', price: 22, priceETB: 'ETB 1,240', desc: 'Classic Italian spaghetti with crispy pancetta, Parmigiano-Reggiano, egg yolk and cracked black pepper.', image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=800&q=90', tags: ['International', 'Contains Pork'], accent: '#D4AF76', featured: false, isAlcoholic: false, hasSteam: false },
  { id: 'grilled-chicken', category: 'International', nameEn: 'Grilled Chicken', nameAm: 'የተጠበሰ ዶሮ', price: 26, priceETB: 'ETB 1,465', desc: 'Herb-marinated free-range chicken breast grilled over charcoal with roasted vegetables and garlic sauce.', image: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&w=800&q=90', tags: ['International', 'High Protein'], accent: '#E87532', featured: false, isAlcoholic: false, hasSteam: false },
  { id: 'bunna', category: 'Coffee & Tea', nameEn: 'Ethiopian Coffee Ceremony', nameAm: 'ቡና ሥርዓት', price: 18, priceETB: 'ETB 1,015', desc: 'Full three-round traditional ceremony — freshly roasted Yirgacheffe, poured from Jebena into tiny cups with frankincense and artisan sweets.', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=90', tags: ['Cultural Experience', 'Non-Alcoholic'], accent: '#6F4E37', featured: true, isAlcoholic: false, hasSteam: true },
  { id: 'macchiato', category: 'Coffee & Tea', nameEn: 'Ethiopian Macchiato', nameAm: 'ማቺያቶ', price: 5, priceETB: 'ETB 280', desc: 'Single-origin Yirgacheffe espresso in a glass with a touch of milk foam. The most popular daily coffee in Ethiopia.', image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=90', tags: ['Coffee', 'Non-Alcoholic'], accent: '#C68B59', featured: true, isAlcoholic: false, hasSteam: true },
  { id: 'cappuccino', category: 'Coffee & Tea', nameEn: 'Cappuccino', nameAm: 'ካፑቺኖ', price: 7, priceETB: 'ETB 395', desc: 'Double espresso with steamed milk and a thick layer of milk foam. Rich, creamy and warming.', image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=90', tags: ['Coffee', 'Non-Alcoholic'], accent: '#C68B59', featured: false, isAlcoholic: false, hasSteam: true },
  { id: 'espresso', category: 'Coffee & Tea', nameEn: 'Ethiopian Espresso', nameAm: 'ቡና (ኤስፕሬሶ)', price: 6, priceETB: 'ETB 340', desc: 'Single-origin Yirgacheffe or Sidama espresso — rich, complex, with distinctive floral and citrus notes.', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=90', tags: ['Coffee', 'Non-Alcoholic'], accent: '#291C17', featured: false, isAlcoholic: false, hasSteam: true },
  { id: 'tea', category: 'Coffee & Tea', nameEn: 'Ethiopian Spiced Tea', nameAm: 'ሻይ', price: 4, priceETB: 'ETB 225', desc: 'Aromatic tea with fresh ginger, cardamom, cinnamon and cloves. Warming, comforting and naturally soothing.', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=90', tags: ['Tea', 'Non-Alcoholic', 'Fasting'], accent: '#287D46', featured: false, isAlcoholic: false, hasSteam: true },
  { id: 'avocado-juice', category: 'Fresh Juice', nameEn: 'Avocado Juice', nameAm: 'አቮካዶ ጁስ', price: 9, priceETB: 'ETB 505', desc: "Creamy blended avocado with cold fresh milk, honey and vanilla. Ethiopia's most beloved juice — thick and nourishing.", image: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&w=800&q=90', tags: ['Fresh', 'Non-Alcoholic'], accent: '#176B50', featured: true, isAlcoholic: false, hasSteam: false },
  { id: 'mango-juice', category: 'Fresh Juice', nameEn: 'Fresh Mango Juice', nameAm: 'ማንጎ ጁስ', price: 8, priceETB: 'ETB 450', desc: 'Freshly pressed ripe Ethiopian mango, served chilled with fresh mint. Sweet, tropical and naturally energising.', image: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&w=800&q=90', tags: ['Fresh', 'Non-Alcoholic'], accent: '#FFC145', featured: false, isAlcoholic: false, hasSteam: false },
  { id: 'spris', category: 'Fresh Juice', nameEn: 'Ethiopian Spris', nameAm: 'ስፕሪስ', price: 12, priceETB: 'ETB 675', desc: "A stunning tri-layered juice — avocado, papaya and mango stacked in a tall glass. Ethiopia's most beautiful drink.", image: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&w=800&q=90', tags: ['Ethiopian Special', 'Non-Alcoholic'], accent: '#E87532', featured: true, isAlcoholic: false, hasSteam: false },
  { id: 'watermelon', category: 'Fresh Juice', nameEn: 'Watermelon Juice', nameAm: 'ሐብሐብ ጁስ', price: 7, priceETB: 'ETB 395', desc: 'Freshly pressed watermelon served ice cold. Light, hydrating and naturally sweet — perfect poolside.', image: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&w=800&q=90', tags: ['Fresh', 'Non-Alcoholic'], accent: '#E84062', featured: false, isAlcoholic: false, hasSteam: false },
  { id: 'ambo', category: 'Fresh Juice', nameEn: 'Ambo Mineral Water', nameAm: 'አምቦ ውሃ', price: 4, priceETB: 'ETB 225', desc: "Ethiopia's iconic sparkling mineral water from the natural springs of Ambo. Crisp and naturally carbonated.", image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=800&q=90', tags: ['Sparkling Water', 'Non-Alcoholic'], accent: '#27C5B8', featured: false, isAlcoholic: false, hasSteam: false },
  { id: 'choc-cake', category: 'Desserts', nameEn: 'Signature Chocolate Cake', nameAm: 'ቸኮሌት ኬክ', price: 16, priceETB: 'ETB 900', desc: 'Rich dark chocolate layers with ganache, fresh berries and dusted cocoa — crafted daily by our resident pâtissier.', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=90', tags: ['Vegetarian', 'Contains Dairy'], accent: '#5C3317', featured: true, isAlcoholic: false, hasSteam: false },
  { id: 'tiramisu', category: 'Desserts', nameEn: 'Yirgacheffe Tiramisu', nameAm: 'ቲራሚሱ', price: 14, priceETB: 'ETB 790', desc: 'Classic tiramisu reimagined with single-origin Yirgacheffe espresso and Ethiopian tej wine.', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=90', tags: ['Vegetarian', 'Contains Coffee'], accent: '#6F4E37', featured: false, isAlcoholic: false, hasSteam: false },
  { id: 'ice-cream', category: 'Desserts', nameEn: 'Artisan Ice Cream', nameAm: 'አይስ ክሬም', price: 10, priceETB: 'ETB 565', desc: 'House-churned artisan ice cream in seasonal Ethiopian flavours — honey, tej wine and cardamom.', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=90', tags: ['Vegetarian', 'Cold & Refreshing'], accent: '#D4AF76', featured: false, isAlcoholic: false, hasSteam: false },
  { id: 'habesha-beer', category: 'Beer & Bar', nameEn: 'Habesha Beer', nameAm: 'ሐበሻ ቢራ', price: 6, priceETB: 'ETB 340', desc: "Ethiopia's premium lager crafted with locally grown barley and pure Ethiopian water. Smooth, light and proudly Ethiopian.", image: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=800&q=90', tags: ['Ethiopian Brand'], accent: '#D4AF76', featured: true, isAlcoholic: true, hasSteam: false },
  { id: 'st-george', category: 'Beer & Bar', nameEn: 'St. George Beer', nameAm: 'ቅዱስ ጊዮርጊስ', price: 6, priceETB: 'ETB 340', desc: "Ethiopia's oldest lager, brewed since 1922. Crisp, balanced, enjoyed by generations of Ethiopians.", image: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=800&q=90', tags: ['Since 1922', 'Classic'], accent: '#B88646', featured: true, isAlcoholic: true, hasSteam: false },
  { id: 'dashen', category: 'Beer & Bar', nameEn: 'Dashen Beer', nameAm: 'ዳሽን ቢራ', price: 6, priceETB: 'ETB 340', desc: 'Smooth Ethiopian lager with a clean, refreshing taste. Named after the highest peak in Ethiopia.', image: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=800&q=90', tags: ['Ethiopian Brand'], accent: '#176B50', featured: false, isAlcoholic: true, hasSteam: false },
  { id: 'tej', category: 'Beer & Bar', nameEn: 'Tej — Honey Wine', nameAm: 'ጠጅ', price: 10, priceETB: 'ETB 565', desc: 'Traditional Ethiopian honey wine with a distinctive sweet flavour from gesho buckthorn. Served in a traditional birille flask.', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=90', tags: ['Traditional', 'Cultural'], accent: '#C68B59', featured: true, isAlcoholic: true, hasSteam: false },
  { id: 'cocktails', category: 'Beer & Bar', nameEn: 'Signature Cocktails', nameAm: 'ኮክቴሎች', price: 14, priceETB: 'ETB 790', desc: 'Bespoke cocktails crafted with premium spirits and fresh Ethiopian fruits. Ask our bartenders for seasonal specials.', image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=90', tags: ['Artisan Craft'], accent: '#E84062', featured: true, isAlcoholic: true, hasSteam: false },
  { id: 'wine', category: 'Beer & Bar', nameEn: 'Ethiopian & International Wine', nameAm: 'ወይን', price: 12, priceETB: 'ETB 675', desc: 'A curated selection of Ethiopian Rift Valley wines and international varietals by our sommelier.', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=90', tags: ['Sommelier Selected'], accent: '#722F37', featured: false, isAlcoholic: true, hasSteam: false },
];

const CATEGORIES = [
  { id: 'All', label: 'All', icon: Utensils, color: '#062D26' },
  { id: 'Ethiopian', label: 'Ethiopian', icon: Flame, color: '#B85C38' },
  { id: 'Siga & Grill', label: 'Siga & Grill', icon: Flame, color: '#8B451F' },
  { id: 'International', label: 'International', icon: Utensils, color: '#176B50' },
  { id: 'Breakfast', label: 'Breakfast', icon: Utensils, color: '#F6B85B' },
  { id: 'Coffee & Tea', label: 'Coffee & Tea', icon: Coffee, color: '#6F4E37' },
  { id: 'Fresh Juice', label: 'Fresh Juice', icon: Droplets, color: '#176B50' },
  { id: 'Desserts', label: 'Desserts', icon: Cake, color: '#5C3317' },
  { id: 'Beer & Bar', label: 'Beer & Bar', icon: Wine, color: '#B88646' },
];

// Hero scenes — clean, no emojis
const HERO_SCENES = [
  { id: 'h1', title: 'Ethiopian Cuisine', subtitle: 'Authentic flavours of Ethiopia', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1800&q=90', accent: '#176B50' },
  { id: 'h2', title: 'Siga & Grill', subtitle: 'Prime cuts, perfectly prepared', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1800&q=90', accent: '#8B451F' },
  { id: 'h3', title: 'Ethiopian Coffee', subtitle: 'From the birthplace of coffee', image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=1800&q=90', accent: '#C68B59' },
  { id: 'h4', title: 'Fresh Juice Bar', subtitle: 'Pressed daily, served fresh', image: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&w=1800&q=90', accent: '#E87532' },
  { id: 'h5', title: 'Premium Bar', subtitle: 'Ethiopian & international selections', image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1800&q=90', accent: '#D4AF76' },
];

// ─────────────────────────────────────────────────────────────────────────────
// Steam particle
// ─────────────────────────────────────────────────────────────────────────────
const Steam: React.FC<{ delay: number; x: string; rm: boolean }> = ({ delay, x, rm }) => {
  if (rm) return null;
  return (
    <motion.div className="absolute rounded-full pointer-events-none"
      style={{ left: x, bottom: '52%', width: 3, background: 'rgba(255,255,255,0.25)', zIndex: 15 }}
      animate={{ height: [3, 36], y: [0, -48], opacity: [0.6, 0], scaleX: [1, 2.5] }}
      transition={{ delay, duration: 2.8, repeat: Infinity, ease: 'easeOut' }}
    />
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Food card — editorial premium design
// ─────────────────────────────────────────────────────────────────────────────
const FoodCard: React.FC<{
  item: typeof MENU_ITEMS[0];
  delay?: number;
  onOpen: (item: typeof MENU_ITEMS[0]) => void;
}> = ({ item, delay = 0, onOpen }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-24px' });
  const rm = useReducedMotion();

  return (
    <motion.article
      ref={ref}
      className="group bg-white rounded-2xl overflow-hidden cursor-pointer"
      style={{ border: '1px solid #F0EDE8', boxShadow: '0 2px 12px rgba(6,45,38,0.05)' }}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{ y: -6, boxShadow: `0 20px 50px ${item.accent}18, 0 4px 16px rgba(0,0,0,0.08)`, transition: { duration: 0.3 } }}
      onClick={() => onOpen(item)}>

      {/* Image */}
      <div className="relative overflow-hidden" style={{ height: 220 }}>
        <motion.img
          src={item.image}
          alt={item.nameEn}
          className="w-full h-full object-cover"
          loading="lazy"
          whileHover={rm ? {} : { scale: 1.07 }}
          transition={{ duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] }}
        />

        {/* Gradient — restrained */}
        <div className="absolute inset-0"
          style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.1) 55%, transparent 100%)' }} />

        {/* Alcohol badge — elegant */}
        {item.isAlcoholic && (
          <div className="absolute top-3 left-3">
            <span className="text-[9px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full"
              style={{ background: 'rgba(255,255,255,0.92)', color: '#856404', backdropFilter: 'blur(8px)' }}>
              Adults 18+
            </span>
          </div>
        )}

        {/* Featured */}
        {item.featured && (
          <div className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(8px)' }}>
            <Star className="w-3.5 h-3.5 fill-[#D4AF76] text-[#D4AF76]" />
          </div>
        )}

        {/* Steam */}
        {item.hasSteam && (
          <div className="absolute opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ inset: 0 }}>
            <Steam delay={0} x="40%" rm={rm} />
            <Steam delay={0.6} x="49%" rm={rm} />
            <Steam delay={1.1} x="57%" rm={rm} />
          </div>
        )}

        {/* Name on image bottom */}
        <div className="absolute bottom-4 left-4 right-4">
          <p className="font-display font-bold text-white leading-tight"
            style={{ fontSize: 'clamp(1rem, 1.8vw, 1.2rem)', textShadow: '0 1px 8px rgba(0,0,0,0.5)' }}>
            {item.nameEn}
          </p>
          <p className="font-ethiopic text-sm mt-0.5"
            style={{ color: 'rgba(255,255,255,0.7)' }}>
            {item.nameAm}
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="p-4">
        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {item.tags.slice(0, 2).map(tag => (
            <span key={tag}
              className="px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wide"
              style={{ background: `${item.accent}10`, color: item.accent, border: `1px solid ${item.accent}18` }}>
              {tag}
            </span>
          ))}
        </div>

        <p className="text-xs text-[#062D26]/55 leading-relaxed mb-4 line-clamp-2 font-light">
          {item.desc}
        </p>

        <div className="flex items-center justify-between pt-3.5"
          style={{ borderTop: '1px solid #F5F0EB' }}>
          <div>
            <span className="text-[9px] text-[#062D26]/30 uppercase tracking-wider block mb-0.5">From</span>
            <span className="font-display font-bold leading-none"
              style={{ color: item.accent, fontSize: '1.4rem' }}>
              ${item.price}
            </span>
          </div>

          <motion.div
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold tracking-wide text-white"
            style={{ background: `linear-gradient(135deg, ${item.accent}, ${item.accent}bb)` }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}>
            Details <ChevronRight className="w-3.5 h-3.5" />
          </motion.div>
        </div>
      </div>
    </motion.article>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Detail modal — premium
// ─────────────────────────────────────────────────────────────────────────────
const DetailModal: React.FC<{
  item: typeof MENU_ITEMS[0] | null;
  onClose: () => void;
  onReserve: () => void;
}> = ({ item, onClose, onReserve }) => {
  const rm = useReducedMotion();
  if (!item) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
        style={{ background: 'rgba(10,20,16,0.7)', backdropFilter: 'blur(16px)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}>
        <motion.div
          className="relative w-full sm:max-w-lg bg-white sm:rounded-3xl overflow-hidden"
          style={{ maxHeight: '92vh', overflowY: 'auto', borderRadius: '24px 24px 0 0' }}
          initial={rm ? { opacity: 0 } : { y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={rm ? { opacity: 0 } : { y: '100%', opacity: 0 }}
          transition={{ type: 'spring', damping: 32, stiffness: 300 }}
          onClick={e => e.stopPropagation()}>

          {/* Drag handle */}
          <div className="sm:hidden flex justify-center pt-3 pb-1">
            <div className="w-10 h-1 rounded-full bg-[#E8DDCB]" />
          </div>

          {/* Close button */}
          <button onClick={onClose}
            className="absolute top-4 right-4 z-30 w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center cursor-pointer"
            style={{ border: '1px solid #F0EDE8' }}>
            <X className="w-4 h-4 text-[#062D26]" />
          </button>

          {/* Image */}
          <div className="relative overflow-hidden" style={{ height: 280 }}>
            <motion.img src={item.image} alt={item.nameEn}
              className="w-full h-full object-cover"
              initial={{ scale: rm ? 1 : 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.6 }} />
            <div className="absolute inset-0"
              style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 55%)' }} />

            {/* Steam on hot */}
            {item.hasSteam && (
              <>
                <Steam delay={0} x="40%" rm={rm} />
                <Steam delay={0.5} x="49%" rm={rm} />
                <Steam delay={1.0} x="58%" rm={rm} />
              </>
            )}

            {/* Alcohol warning */}
            {item.isAlcoholic && (
              <div className="absolute top-4 left-4 px-3 py-1.5 rounded-xl"
                style={{ background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(8px)' }}>
                <p className="text-xs font-bold text-amber-700">Adults 18+ · Responsible service</p>
              </div>
            )}

            <div className="absolute bottom-5 left-5">
              <p className="font-display font-bold text-white leading-tight" style={{ fontSize: '1.9rem', textShadow: '0 2px 12px rgba(0,0,0,0.5)' }}>
                {item.nameEn}
              </p>
              <p className="font-ethiopic text-lg mt-0.5" style={{ color: 'rgba(255,255,255,0.75)' }}>
                {item.nameAm}
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              {item.tags.map(tag => (
                <span key={tag}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold"
                  style={{ background: `${item.accent}10`, color: item.accent, border: `1px solid ${item.accent}18` }}>
                  <Check className="w-3 h-3" />{tag}
                </span>
              ))}
            </div>

            <p className="text-sm text-[#062D26]/60 font-light leading-relaxed mb-5">{item.desc}</p>

            {/* Price row */}
            <div className="flex items-center justify-between p-4 rounded-2xl mb-5"
              style={{ background: `${item.accent}08`, border: `1.5px solid ${item.accent}15` }}>
              <div>
                <span className="text-[9px] text-[#062D26]/30 uppercase tracking-widest block">From</span>
                <span className="font-display font-bold leading-none" style={{ color: item.accent, fontSize: '2.4rem' }}>
                  ${item.price}
                </span>
                <span className="text-xs text-[#062D26]/30 block mt-0.5">{item.priceETB}</span>
              </div>
              <div className="text-right">
                <p className="text-xs text-[#062D26]/45 flex items-center gap-1.5 justify-end">
                  <Clock className="w-3.5 h-3.5" style={{ color: item.accent }} />
                  06:30 AM – 11:00 PM
                </p>
                <p className="text-[9px] text-[#062D26]/30 mt-1">Available daily</p>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex gap-3">
              <motion.button onClick={onReserve}
                className="flex-1 py-3.5 rounded-xl text-sm font-bold tracking-wider uppercase text-white cursor-pointer"
                style={{ background: `linear-gradient(135deg, ${item.accent}, ${item.accent}cc)` }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}>
                Reserve a Table
              </motion.button>
              <Link to="/contact" onClick={onClose}
                className="px-5 py-3.5 rounded-xl text-sm font-semibold text-[#062D26] transition-colors text-center"
                style={{ border: '1.5px solid #E8DDCB' }}>
                Contact
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Main Page
// ─────────────────────────────────────────────────────────────────────────────
export const DiningPage: React.FC = () => {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<typeof MENU_ITEMS[0] | null>(null);
  const [showFeaturedOnly, setShowFeaturedOnly] = useState(false);
  const [heroIdx, setHeroIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const catRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const rm = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  useEffect(() => {
    if (heroPaused || rm) return;
    const t = setInterval(() => setHeroIdx(p => (p + 1) % HERO_SCENES.length), 5500);
    return () => clearInterval(t);
  }, [heroPaused, rm]);

  const scene = HERO_SCENES[heroIdx];

  const filtered = MENU_ITEMS.filter(item => {
    const matchCat = activeCategory === 'All' || item.category === activeCategory;
    const q = searchQuery.toLowerCase();
    const matchSearch = !q || item.nameEn.toLowerCase().includes(q) || item.nameAm.includes(q) || item.desc.toLowerCase().includes(q);
    const matchFeatured = !showFeaturedOnly || item.featured;
    return matchCat && matchSearch && matchFeatured;
  });

  const scrollToMenu = useCallback(() => {
    catRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#FAFAF8' }}>
      <Navbar onOpenBooking={() => setBookingModalOpen(true)} />

      {/* ── HERO — CLEAN, CINEMATIC, EDITORIAL ── */}
      <div ref={heroRef}
        className="relative overflow-hidden"
        style={{ height: 'clamp(580px, 85vh, 820px)' }}>

        {/* Background with parallax */}
        <AnimatePresence mode="wait">
          <motion.div key={scene.id}
            className="absolute inset-0 z-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: rm ? 0.1 : 1.0, ease: 'easeInOut' }}>
            <motion.img
              src={scene.image}
              alt={scene.title}
              className="absolute inset-0 w-full h-full object-cover"
              style={{ scale: rm ? 1 : heroScale }}
              loading="eager"
            />
            {/* Professional cinematic overlay — not greenish */}
            <div className="absolute inset-0"
              style={{ background: 'linear-gradient(160deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.25) 50%, rgba(0,0,0,0.65) 100%)' }} />
            {/* Very subtle warm accent */}
            <div className="absolute inset-0 pointer-events-none"
              style={{ background: `radial-gradient(ellipse 55% 60% at 65% 45%, ${scene.accent}12, transparent 70%)` }} />
          </motion.div>
        </AnimatePresence>

        {/* Main content */}
        <motion.div
          className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6"
          style={{ opacity: rm ? 1 : heroOpacity }}>

          {/* Category chip — clean white pill */}
          <AnimatePresence mode="wait">
            <motion.div key={scene.id + '-chip'}
              className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full mb-8"
              style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.22)', backdropFilter: 'blur(12px)' }}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}>
              <span className="w-2 h-2 rounded-full" style={{ background: scene.accent }} />
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-white/85">
                {scene.title}
              </span>
              <span className="text-[11px] text-white/50">·</span>
              <span className="text-[11px] text-white/60">{scene.subtitle}</span>
            </motion.div>
          </AnimatePresence>

          {/* Headline — editorial scale, NO emojis */}
          <motion.h1
            className="font-display font-bold text-white leading-[1.0] mb-6"
            style={{ fontSize: 'clamp(3rem, 7vw, 6.5rem)', letterSpacing: '-0.02em' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}>
            Every Flavour
            <br />
            <AnimatePresence mode="wait">
              <motion.span key={scene.accent}
                className="italic"
                style={{ color: scene.accent === '#D4AF76' ? '#F5DEB3' : scene.accent === '#C68B59' ? '#E8B07A' : scene.accent }}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.45 }}>
                Tells a Story.
              </motion.span>
            </AnimatePresence>
          </motion.h1>

          {/* Sub */}
          <motion.p
            className="text-base sm:text-lg text-white/65 font-light max-w-lg mx-auto mb-10 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}>
            Authentic Ethiopian cuisine, traditional coffee, freshly pressed juices and premium beverages — {MENU_ITEMS.length}+ items.
          </motion.p>

          {/* CTAs — refined */}
          <motion.div className="flex flex-col sm:flex-row gap-3 items-center"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}>
            <button onClick={scrollToMenu}
              className="flex items-center gap-2.5 px-8 py-3.5 rounded-full text-sm font-bold tracking-wide uppercase text-[#062D26] hover:-translate-y-0.5 transition-transform"
              style={{ background: 'linear-gradient(135deg, #D4AF76, #F5DEB3)', boxShadow: '0 8px 30px rgba(212,175,118,0.4)' }}>
              Explore the Menu
              <ArrowRight className="w-4 h-4" />
            </button>
            <button onClick={() => setBookingModalOpen(true)}
              className="flex items-center gap-2.5 px-8 py-3.5 rounded-full text-sm font-bold tracking-wide uppercase text-white hover:bg-white/15 transition-colors"
              style={{ border: '1.5px solid rgba(255,255,255,0.3)', backdropFilter: 'blur(8px)' }}>
              Reserve a Table
            </button>
          </motion.div>

          {/* Scroll cue */}
          <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 2.2, repeat: Infinity }}>
            <span className="text-[9px] font-semibold tracking-[0.3em] uppercase text-white/35">Scroll</span>
            <ChevronDown className="w-4 h-4 text-white/35" />
          </motion.div>
        </motion.div>

        {/* Hero controls — minimal, bottom-right */}
        <div className="absolute bottom-6 right-6 z-20 flex items-center gap-3">
          <div className="flex gap-1.5">
            {HERO_SCENES.map((_, i) => (
              <button key={i}
                onClick={() => { setHeroIdx(i); setHeroPaused(true); }}
                className="rounded-full cursor-pointer transition-all duration-400"
                style={{
                  width: i === heroIdx ? 22 : 6,
                  height: 6,
                  background: i === heroIdx ? scene.accent : 'rgba(255,255,255,0.3)',
                }} />
            ))}
          </div>
          <button onClick={() => setHeroPaused(p => !p)}
            className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition-colors"
            style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.22)', backdropFilter: 'blur(8px)' }}>
            {heroPaused
              ? <Play className="w-3.5 h-3.5 text-white" />
              : <Pause className="w-3.5 h-3.5 text-white" />}
          </button>
        </div>

        {/* Category strip at very bottom of hero */}
        <div className="absolute bottom-0 left-0 right-0 z-20"
          style={{ background: 'linear-gradient(to top, rgba(6,45,38,0.9) 0%, transparent 100%)', paddingBottom: '1rem', paddingTop: '3rem' }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex justify-center gap-2 flex-wrap pb-1">
              {CATEGORIES.slice(1).map(cat => {
                const Icon = cat.icon;
                return (
                  <button key={cat.id}
                    onClick={() => { setActiveCategory(cat.id); setTimeout(scrollToMenu, 80); }}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[11px] font-semibold tracking-wide cursor-pointer transition-all border"
                    style={{ background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.75)', borderColor: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(8px)' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.18)'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.08)'; }}>
                    <Icon className="w-3 h-3" />
                    {cat.label}
                    {cat.id === 'Beer & Bar' && <span className="ml-1 text-[9px] opacity-60">18+</span>}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ── STICKY FILTER BAR — white, clean ── */}
      <div ref={catRef}
        className="sticky top-16 z-30"
        style={{ background: 'rgba(255,255,255,0.97)', borderBottom: '1px solid #EDEBE7', backdropFilter: 'blur(20px)', boxShadow: '0 2px 20px rgba(6,45,38,0.06)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">

            {/* Search */}
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#062D26]/30" />
              <input type="text"
                placeholder="Search menu..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="pl-10 pr-9 py-2.5 text-sm rounded-xl focus:outline-none text-[#062D26] placeholder-[#062D26]/30"
                style={{ background: '#F5F2EE', border: '1px solid #EDEBE7', width: 220 }} />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer">
                  <X className="w-3.5 h-3.5 text-[#062D26]/35 hover:text-[#062D26]" />
                </button>
              )}
            </div>

            {/* Category tabs — pill style */}
            <div className="flex gap-1.5 flex-wrap flex-1">
              {CATEGORIES.map(cat => {
                const isAct = cat.id === activeCategory;
                const Icon = cat.icon;
                return (
                  <motion.button key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-full text-[11px] font-bold tracking-wide cursor-pointer transition-all"
                    style={isAct ? {
                      background: cat.color,
                      color: 'white',
                      boxShadow: `0 3px 12px ${cat.color}30`,
                    } : {
                      background: '#F5F2EE',
                      color: '#062D26',
                      border: '1px solid #EDEBE7',
                    }}
                    whileTap={{ scale: 0.95 }}>
                    <Icon className="w-3 h-3" />
                    {cat.label}
                  </motion.button>
                );
              })}
            </div>

            {/* Popular */}
            <button onClick={() => setShowFeaturedOnly(p => !p)}
              className="flex items-center gap-2 px-3.5 py-2 rounded-full text-[11px] font-bold cursor-pointer transition-all shrink-0"
              style={showFeaturedOnly
                ? { background: '#D4AF76', color: '#062D26' }
                : { background: '#F5F2EE', color: '#062D26', border: '1px solid #EDEBE7' }}>
              <Star className={`w-3.5 h-3.5 ${showFeaturedOnly ? 'fill-[#062D26]' : 'text-[#D4AF76]'}`} />
              Popular
            </button>
          </div>

          {/* Results info */}
          <div className="flex items-center justify-between mt-3">
            <p className="text-xs text-[#062D26]/40">
              Showing <span className="font-bold text-[#062D26]/70">{filtered.length}</span> of {MENU_ITEMS.length} items
              {activeCategory !== 'All' && <> in <span className="font-semibold" style={{ color: CATEGORIES.find(c => c.id === activeCategory)?.color }}>{activeCategory}</span></>}
            </p>
            {activeCategory === 'Beer & Bar' && (
              <p className="text-[9px] font-bold text-amber-700 bg-amber-50 px-3 py-1 rounded-full"
                style={{ border: '1px solid #FDE68A' }}>
                Adults 18+ only · Responsible service
              </p>
            )}
          </div>
        </div>
      </div>

      {/* ── FOOD GRID ── */}
      <main className="flex-1" style={{ background: '#FAFAF8' }}>
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
          <AnimatePresence mode="wait">
            {filtered.length > 0 ? (
              <motion.div
                key={activeCategory + searchQuery + String(showFeaturedOnly)}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}>
                {filtered.map((item, i) => (
                  <FoodCard key={item.id} item={item} delay={Math.min(i * 0.04, 0.24)} onOpen={setSelectedItem} />
                ))}
              </motion.div>
            ) : (
              <motion.div className="text-center py-28"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="w-16 h-16 rounded-full bg-[#F0EDE8] flex items-center justify-center mx-auto mb-5">
                  <Utensils className="w-7 h-7 text-[#062D26]/30" />
                </div>
                <p className="font-display font-bold text-[#062D26] text-xl mb-2">No items found</p>
                <p className="text-sm text-[#062D26]/45 mb-6">Try a different search or category</p>
                <button onClick={() => { setSearchQuery(''); setActiveCategory('All'); setShowFeaturedOnly(false); }}
                  className="btn-primary px-6 py-3 rounded-full text-xs font-bold tracking-wider uppercase cursor-pointer">
                  Show All Items
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Reserve CTA */}
        <div style={{ background: '#062D26' }} className="py-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}>
            <p className="text-[9px] font-bold tracking-[0.3em] uppercase text-[#D4AF76]/60 mb-3">
              Habesha Grand Hotel
            </p>
            <h2 className="font-display font-bold text-white mb-3"
              style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)' }}>
              Reserve Your Table
            </h2>
            <p className="text-[#E8DDCB]/50 font-light text-sm mb-8 max-w-sm mx-auto leading-relaxed">
              Experience authentic Ethiopian hospitality. Available daily from 06:30 AM.
            </p>
            <motion.button onClick={() => setBookingModalOpen(true)}
              className="btn-luxury px-10 py-4 rounded-full text-sm font-bold tracking-wider uppercase inline-flex items-center gap-3 cursor-pointer"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}>
              Reserve a Table
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </motion.div>
        </div>
      </main>

      <Footer />

      <DetailModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onReserve={() => { setSelectedItem(null); setBookingModalOpen(true); }}
      />
      <BookingModal isOpen={bookingModalOpen} onClose={() => setBookingModalOpen(false)} />
    </div>
  );
};
