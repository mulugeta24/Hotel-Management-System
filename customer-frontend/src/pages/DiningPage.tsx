import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { BookingModal } from '../components/BookingModal';
import { motion, AnimatePresence, useInView, useScroll, useTransform } from 'framer-motion';
import {
  Search, X, Utensils, Coffee, Droplets, Wine, Cake, Flame,
  Check, Clock, ChevronRight, ArrowRight, Star, Pause, Play,
  ChevronDown
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from '../hooks/useReducedMotion';

// ─────────────────────────────────────────────────────────────────────────────
// COMPLETE MENU DATA
// ─────────────────────────────────────────────────────────────────────────────
const MENU_ITEMS = [
  // ── ETHIOPIAN ────────────────────────────────────────────────────────────
  { id: 'beyaynetu', category: 'Ethiopian', nameEn: 'Beyaynetu', nameAm: 'በያይነቱ', price: 22, priceETB: 'ETB 1,240', desc: 'Generous injera platter with Shiro, Misir Wat, Kik Alicha, Gomen, Fosolia and Azifa — the ultimate Ethiopian sharing feast.', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=90', tags: ['Vegan', 'Fasting', 'Sharing for 2–3'], accent: '#176B50', featured: true, isAlcoholic: false, hasSteam: false, emoji: '🫓' },
  { id: 'mekoreni', category: 'Ethiopian', nameEn: 'Mekoreni', nameAm: 'መኮረኒ', price: 14, priceETB: 'ETB 790', desc: 'Ethiopian-style macaroni simmered in rich tomato, garlic and onion sauce — served on freshly baked injera.', image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=800&q=90', tags: ['Vegetarian', 'Fasting option'], accent: '#C9342F', featured: true, isAlcoholic: false, hasSteam: false, emoji: '🍝' },
  { id: 'shiro', category: 'Ethiopian', nameEn: 'Shiro', nameAm: 'ሽሮ', price: 16, priceETB: 'ETB 900', desc: 'Creamy chickpea stew with kibbeh and berbere served sizzling in a traditional clay pot with fresh injera.', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=90', tags: ['Vegetarian', 'Fasting option'], accent: '#B85C38', featured: true, isAlcoholic: false, hasSteam: true, emoji: '🏺' },
  { id: 'pasta-injera', category: 'Ethiopian', nameEn: 'Pasta Be Injera', nameAm: 'ፓስታ በእንጀራ', price: 15, priceETB: 'ETB 845', desc: 'Italian spaghetti with Ethiopian tomato sauce served alongside fresh injera — two cultures on one plate.', image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=800&q=90', tags: ['Vegetarian', 'Fasting option'], accent: '#C9342F', featured: false, isAlcoholic: false, hasSteam: false, emoji: '🫓' },
  { id: 'doro-wat', category: 'Ethiopian', nameEn: 'Doro Wat', nameAm: 'ዶሮ ወጥ', price: 28, priceETB: 'ETB 1,580', desc: "Ethiopia's most celebrated dish — chicken slow-simmered 12 hours in berbere and niter kibbeh with hand-poached eggs.", image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=800&q=90', tags: ['Ceremonial Dish', 'Chicken'], accent: '#B83227', featured: true, isAlcoholic: false, hasSteam: false, emoji: '🌶' },
  { id: 'firfir', category: 'Ethiopian', nameEn: 'Firfir', nameAm: 'ፍርፍር', price: 12, priceETB: 'ETB 675', desc: 'Torn injera pieces sautéed with berbere, niter kibbeh and fresh tomato. A beloved everyday Ethiopian classic.', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=90', tags: ['Can be vegan', 'Breakfast'], accent: '#B85C38', featured: false, isAlcoholic: false, hasSteam: false, emoji: '🫓' },
  { id: 'misir-wat', category: 'Ethiopian', nameEn: 'Misir Wat', nameAm: 'ምስር ወጥ', price: 14, priceETB: 'ETB 790', desc: 'Red lentils simmered in a spiced berbere and onion sauce. Naturally vegan and perfect for fasting days.', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=90', tags: ['Vegan', 'Fasting'], accent: '#B83227', featured: false, isAlcoholic: false, hasSteam: false, emoji: '🫘' },
  { id: 'gomen', category: 'Ethiopian', nameEn: 'Gomen', nameAm: 'ጎመን', price: 10, priceETB: 'ETB 565', desc: 'Finely chopped collard greens sautéed with garlic, ginger, onion and spiced kibbeh. Nutritious and flavourful.', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=90', tags: ['Vegan', 'Fasting'], accent: '#287D46', featured: false, isAlcoholic: false, hasSteam: false, emoji: '🥬' },
  { id: 'chechebsa', category: 'Breakfast', nameEn: 'Chechebsa', nameAm: 'ጨጨብሳ', price: 11, priceETB: 'ETB 620', desc: 'Crispy flatbread torn and mixed with spiced kibbeh, berbere and honey. A beloved traditional Oromo breakfast.', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=90', tags: ['Breakfast', 'Vegetarian'], accent: '#F6B85B', featured: true, isAlcoholic: false, hasSteam: false, emoji: '🍞' },
  { id: 'ful', category: 'Breakfast', nameEn: 'Ful', nameAm: 'ፉል', price: 10, priceETB: 'ETB 565', desc: 'Slow-cooked fava beans with lemon, garlic, olive oil and chili. A hearty, protein-rich breakfast served with fresh bread.', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=90', tags: ['Vegan', 'Fasting', 'Breakfast'], accent: '#8B451F', featured: false, isAlcoholic: false, hasSteam: false, emoji: '🫘' },
  { id: 'egg-firfir', category: 'Breakfast', nameEn: 'Egg Firfir', nameAm: 'እንቁላል ፍርፍር', price: 13, priceETB: 'ETB 735', desc: 'Scrambled eggs mixed with torn injera, berbere, tomato and onion. A satisfying and flavourful Ethiopian breakfast.', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=90', tags: ['Breakfast', 'Contains Eggs'], accent: '#F6B85B', featured: false, isAlcoholic: false, hasSteam: true, emoji: '🥚' },
  // ── SIGA & GRILL ─────────────────────────────────────────────────────────
  { id: 'tibs', category: 'Siga & Grill', nameEn: 'Tibs', nameAm: 'ጥብስ', price: 32, priceETB: 'ETB 1,800', desc: 'Tender prime beef or lamb sautéed with rosemary, jalapeño and onion in a hot clay pan. The definitive Ethiopian meat dish.', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=90', tags: ['Beef', 'High Protein'], accent: '#8B451F', featured: true, isAlcoholic: false, hasSteam: false, emoji: '🥩' },
  { id: 'shekla-tibs', category: 'Siga & Grill', nameEn: 'Shekla Tibs', nameAm: 'ሸክላ ጥብስ', price: 36, priceETB: 'ETB 2,030', desc: 'Premium beef tibs served sizzling in a traditional clay pot, keeping every bite perfectly hot and flavourful.', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=90', tags: ['Clay Pot Special', 'Beef'], accent: '#8B451F', featured: true, isAlcoholic: false, hasSteam: true, emoji: '🏺' },
  { id: 'kitfo', category: 'Siga & Grill', nameEn: 'Kitfo', nameAm: 'ክትፎ', price: 34, priceETB: 'ETB 1,920', desc: 'Finely minced lean beef seasoned with mitmita and niter kibbeh. Available raw, lightly warmed, or fully cooked. ⚠️ Advisory: raw option available.', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=90', tags: ['Ethiopian Speciality', 'Beef'], accent: '#6B1A1A', featured: true, isAlcoholic: false, hasSteam: false, emoji: '🥩' },
  { id: 'grilled-steak', category: 'Siga & Grill', nameEn: 'Premium Grilled Steak', nameAm: 'ስቴክ', price: 42, priceETB: 'ETB 2,370', desc: 'Grass-fed highland beef sirloin grilled to your preference with garlic butter, seasonal vegetables and hand-cut fries.', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=90', tags: ['International', 'Beef'], accent: '#5C3317', featured: false, isAlcoholic: false, hasSteam: false, emoji: '🥩' },
  // ── INTERNATIONAL ────────────────────────────────────────────────────────
  { id: 'pizza', category: 'International', nameEn: 'Wood-Fired Pizza', nameAm: 'ፒዛ', price: 18, priceETB: 'ETB 1,015', desc: 'Hand-stretched dough with premium toppings, baked in a traditional wood-fired oven. Classic Margherita, Pepperoni, Four Cheese and Vegetarian.', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=90', tags: ['Vegetarian option', 'International'], accent: '#C9342F', featured: true, isAlcoholic: false, hasSteam: false, emoji: '🍕' },
  { id: 'pasta-int', category: 'International', nameEn: 'Spaghetti Carbonara', nameAm: 'ፓስታ', price: 22, priceETB: 'ETB 1,240', desc: 'Classic Italian spaghetti with crispy pancetta, Parmigiano-Reggiano, egg yolk and cracked black pepper.', image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=800&q=90', tags: ['International', 'Contains Pork'], accent: '#D4AF76', featured: false, isAlcoholic: false, hasSteam: false, emoji: '🍝' },
  { id: 'grilled-chicken', category: 'International', nameEn: 'Grilled Chicken', nameAm: 'የተጠበሰ ዶሮ', price: 26, priceETB: 'ETB 1,465', desc: 'Herb-marinated free-range chicken breast grilled over charcoal, served with roasted vegetables and garlic sauce.', image: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&w=800&q=90', tags: ['International', 'High Protein'], accent: '#E87532', featured: false, isAlcoholic: false, hasSteam: false, emoji: '🍗' },
  // ── COFFEE & TEA ─────────────────────────────────────────────────────────
  { id: 'bunna', category: 'Coffee & Tea', nameEn: 'Ethiopian Coffee Ceremony', nameAm: 'ቡና ሥርዓት', price: 18, priceETB: 'ETB 1,015', desc: 'Full three-round traditional ceremony — freshly roasted Yirgacheffe, poured from Jebena into tiny cups with frankincense and artisan sweets.', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=90', tags: ['Cultural Experience', 'Non-Alcoholic'], accent: '#6F4E37', featured: true, isAlcoholic: false, hasSteam: true, emoji: '☕' },
  { id: 'macchiato', category: 'Coffee & Tea', nameEn: 'Ethiopian Macchiato', nameAm: 'ማቺያቶ', price: 5, priceETB: 'ETB 280', desc: 'Single-origin Yirgacheffe espresso in a glass with a touch of milk foam. The most popular daily coffee in Ethiopia.', image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=90', tags: ['Coffee', 'Non-Alcoholic'], accent: '#C68B59', featured: true, isAlcoholic: false, hasSteam: true, emoji: '☕' },
  { id: 'cappuccino', category: 'Coffee & Tea', nameEn: 'Cappuccino', nameAm: 'ካፑቺኖ', price: 7, priceETB: 'ETB 395', desc: 'Double espresso with steamed milk and a thick layer of milk foam. Rich, creamy and warming.', image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=90', tags: ['Coffee', 'Non-Alcoholic'], accent: '#C68B59', featured: false, isAlcoholic: false, hasSteam: true, emoji: '☕' },
  { id: 'espresso', category: 'Coffee & Tea', nameEn: 'Ethiopian Espresso', nameAm: 'ቡና (ኤስፕሬሶ)', price: 6, priceETB: 'ETB 340', desc: 'Single-origin Yirgacheffe or Sidama espresso — rich, complex, with distinctive floral and citrus notes.', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=90', tags: ['Coffee', 'Non-Alcoholic'], accent: '#291C17', featured: false, isAlcoholic: false, hasSteam: true, emoji: '☕' },
  { id: 'tea', category: 'Coffee & Tea', nameEn: 'Ethiopian Spiced Tea', nameAm: 'ሻይ', price: 4, priceETB: 'ETB 225', desc: 'Aromatic tea with fresh ginger, cardamom, cinnamon and cloves. Warming, comforting, and naturally soothing.', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=90', tags: ['Tea', 'Non-Alcoholic', 'Fasting'], accent: '#287D46', featured: false, isAlcoholic: false, hasSteam: true, emoji: '🍵' },
  // ── FRESH JUICE ──────────────────────────────────────────────────────────
  { id: 'avocado-juice', category: 'Fresh Juice', nameEn: 'Avocado Juice', nameAm: 'አቮካዶ ጁስ', price: 9, priceETB: 'ETB 505', desc: "Creamy blended avocado with cold fresh milk, honey and vanilla. Ethiopia's most beloved juice — thick and nourishing.", image: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&w=800&q=90', tags: ['Fresh', 'Non-Alcoholic'], accent: '#176B50', featured: true, isAlcoholic: false, hasSteam: false, emoji: '🥑' },
  { id: 'mango-juice', category: 'Fresh Juice', nameEn: 'Fresh Mango Juice', nameAm: 'ማንጎ ጁስ', price: 8, priceETB: 'ETB 450', desc: 'Freshly pressed ripe Ethiopian mango, served chilled with fresh mint. Sweet, tropical and naturally energising.', image: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&w=800&q=90', tags: ['Fresh', 'Non-Alcoholic'], accent: '#FFC145', featured: false, isAlcoholic: false, hasSteam: false, emoji: '🥭' },
  { id: 'spris', category: 'Fresh Juice', nameEn: 'Ethiopian Spris', nameAm: 'ስፕሪስ', price: 12, priceETB: 'ETB 675', desc: 'A stunning tri-layered juice — avocado, papaya and mango stacked in a tall glass. Ethiopia\'s most beautiful drink.', image: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&w=800&q=90', tags: ['Ethiopian Special', 'Non-Alcoholic'], accent: '#E87532', featured: true, isAlcoholic: false, hasSteam: false, emoji: '🧃' },
  { id: 'watermelon', category: 'Fresh Juice', nameEn: 'Watermelon Juice', nameAm: 'ሐብሐብ ጁስ', price: 7, priceETB: 'ETB 395', desc: 'Freshly pressed watermelon served ice cold. Light, hydrating and naturally sweet — perfect poolside.', image: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&w=800&q=90', tags: ['Fresh', 'Non-Alcoholic'], accent: '#E84062', featured: false, isAlcoholic: false, hasSteam: false, emoji: '🍉' },
  { id: 'ambo', category: 'Fresh Juice', nameEn: 'Ambo Mineral Water', nameAm: 'አምቦ ውሃ', price: 4, priceETB: 'ETB 225', desc: "Ethiopia's iconic sparkling mineral water from the natural springs of Ambo. Crisp and naturally carbonated.", image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=800&q=90', tags: ['Sparkling Water', 'Non-Alcoholic'], accent: '#27C5B8', featured: false, isAlcoholic: false, hasSteam: false, emoji: '💧' },
  // ── DESSERTS ─────────────────────────────────────────────────────────────
  { id: 'choc-cake', category: 'Desserts', nameEn: 'Signature Chocolate Cake', nameAm: 'ቸኮሌት ኬክ', price: 16, priceETB: 'ETB 900', desc: 'Rich dark chocolate layers with ganache, fresh berries and dusted cocoa — crafted daily by our resident pâtissier.', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=90', tags: ['Vegetarian', 'Contains Dairy'], accent: '#5C3317', featured: true, isAlcoholic: false, hasSteam: false, emoji: '🍫' },
  { id: 'tiramisu', category: 'Desserts', nameEn: 'Yirgacheffe Tiramisu', nameAm: 'ቲራሚሱ', price: 14, priceETB: 'ETB 790', desc: 'Classic tiramisu reimagined with single-origin Yirgacheffe espresso and Ethiopian tej wine. A fusion masterpiece.', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=90', tags: ['Vegetarian', 'Contains Coffee'], accent: '#6F4E37', featured: false, isAlcoholic: false, hasSteam: false, emoji: '🍰' },
  { id: 'ice-cream', category: 'Desserts', nameEn: 'Artisan Ice Cream', nameAm: 'አይስ ክሬም', price: 10, priceETB: 'ETB 565', desc: 'House-churned artisan ice cream in seasonal Ethiopian flavours including honey, tej and cardamom.', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=90', tags: ['Vegetarian', 'Cold & Refreshing'], accent: '#D4AF76', featured: false, isAlcoholic: false, hasSteam: false, emoji: '🍨' },
  // ── BEER & BAR ───────────────────────────────────────────────────────────
  { id: 'habesha-beer', category: 'Beer & Bar', nameEn: 'Habesha Beer', nameAm: 'ሐበሻ ቢራ', price: 6, priceETB: 'ETB 340', desc: "Ethiopia's premium lager crafted with locally grown barley and pure Ethiopian water. Smooth, light and proudly Ethiopian.", image: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=800&q=90', tags: ['🔞 18+', 'Ethiopian Brand'], accent: '#D4AF76', featured: true, isAlcoholic: true, hasSteam: false, emoji: '🍺' },
  { id: 'st-george', category: 'Beer & Bar', nameEn: 'St. George Beer', nameAm: 'ቅዱስ ጊዮርጊስ', price: 6, priceETB: 'ETB 340', desc: "Ethiopia's oldest lager, brewed since 1922. Crisp, balanced, enjoyed by generations of Ethiopians.", image: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=800&q=90', tags: ['🔞 18+', 'Since 1922'], accent: '#B88646', featured: true, isAlcoholic: true, hasSteam: false, emoji: '🍺' },
  { id: 'dashen', category: 'Beer & Bar', nameEn: 'Dashen Beer', nameAm: 'ዳሽን ቢራ', price: 6, priceETB: 'ETB 340', desc: 'Smooth Ethiopian lager with a clean, refreshing taste. Named after the highest peak in Ethiopia.', image: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=800&q=90', tags: ['🔞 18+', 'Ethiopian Brand'], accent: '#176B50', featured: false, isAlcoholic: true, hasSteam: false, emoji: '🍺' },
  { id: 'tej', category: 'Beer & Bar', nameEn: 'Tej — Honey Wine', nameAm: 'ጠጅ', price: 10, priceETB: 'ETB 565', desc: 'Traditional Ethiopian honey wine with a distinctive sweet flavour from gesho buckthorn. Served in a traditional birille flask.', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=90', tags: ['🔞 18+', 'Traditional', 'Cultural'], accent: '#C68B59', featured: true, isAlcoholic: true, hasSteam: false, emoji: '🍯' },
  { id: 'cocktails', category: 'Beer & Bar', nameEn: 'Signature Cocktails', nameAm: 'ኮክቴሎች', price: 14, priceETB: 'ETB 790', desc: 'Bespoke cocktails crafted with premium spirits and fresh Ethiopian fruits. Ask our bartenders for seasonal specials.', image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=90', tags: ['🔞 18+', 'Artisan Craft'], accent: '#E84062', featured: true, isAlcoholic: true, hasSteam: false, emoji: '🍸' },
  { id: 'wine', category: 'Beer & Bar', nameEn: 'Ethiopian & International Wine', nameAm: 'ወይን', price: 12, priceETB: 'ETB 675', desc: 'A curated selection of Ethiopian Rift Valley wines and international varietals selected by our sommelier.', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=90', tags: ['🔞 18+', 'Sommelier Selected'], accent: '#722F37', featured: false, isAlcoholic: true, hasSteam: false, emoji: '🍷' },
];

// Categories
const CATEGORIES = [
  { id: 'All', label: 'All', icon: Utensils, color: '#062D26' },
  { id: 'Ethiopian', label: 'Ethiopian', icon: Flame, color: '#B85C38' },
  { id: 'Siga & Grill', label: 'Siga & Grill', icon: Flame, color: '#8B451F' },
  { id: 'International', label: 'International', icon: Utensils, color: '#176B50' },
  { id: 'Breakfast', label: 'Breakfast', icon: Utensils, color: '#F6B85B' },
  { id: 'Coffee & Tea', label: 'Coffee & Tea', icon: Coffee, color: '#6F4E37' },
  { id: 'Fresh Juice', label: 'Fresh Juice', icon: Droplets, color: '#176B50' },
  { id: 'Desserts', label: 'Desserts', icon: Cake, color: '#5C3317' },
  { id: 'Beer & Bar', label: 'Beer & Bar 🔞', icon: Wine, color: '#D4AF76' },
];

// Hero video data — rotates through food scenes
const HERO_VIDEOS = [
  { id: 'v1', title: 'Ethiopian Coffee Ceremony', label: 'Coffee being poured', poster: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1600&q=90', accent: '#6F4E37' },
  { id: 'v2', title: 'Beyaynetu', label: 'Ethiopian sharing feast', poster: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1600&q=90', accent: '#176B50' },
  { id: 'v3', title: 'Tibs & Siga', label: 'Premium Ethiopian beef', poster: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1600&q=90', accent: '#8B451F' },
  { id: 'v4', title: 'Fresh Ethiopian Juice', label: 'Avocado & Spris', poster: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&w=1600&q=90', accent: '#E87532' },
  { id: 'v5', title: 'Habesha Beer & Bar', label: 'Premium beverages', poster: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=1600&q=90', accent: '#D4AF76' },
];

// Floating ingredient emoji
const FloatingIngredient: React.FC<{ emoji: string; delay: number; x: string; y: string; rm: boolean }> = ({ emoji, delay, x, y, rm }) => (
  <motion.div className="absolute text-2xl sm:text-3xl pointer-events-none select-none"
    style={{ left: x, top: y, zIndex: 20 }}
    animate={rm ? {} : {
      y: [0, -18, 0],
      x: [0, 6, -4, 0],
      rotate: [0, 8, -6, 0],
      scale: [0.9, 1.1, 0.95, 1],
    }}
    transition={{ delay, duration: 5 + delay * 0.5, repeat: Infinity, ease: 'easeInOut' }}>
    {emoji}
  </motion.div>
);

// Steam
const SteamRise: React.FC<{ delay: number; x: string }> = ({ delay, x }) => (
  <motion.div className="absolute rounded-full pointer-events-none"
    style={{ left: x, bottom: '52%', width: 4, background: 'rgba(255,255,255,0.3)', zIndex: 15 }}
    animate={{ height: [4, 40], y: [0, -55], opacity: [0.7, 0], scaleX: [1, 2.5] }}
    transition={{ delay, duration: 2.8, repeat: Infinity, ease: 'easeOut' }}
  />
);

// Big food card
const BigFoodCard: React.FC<{ item: typeof MENU_ITEMS[0]; delay?: number; onOpen: (item: typeof MENU_ITEMS[0]) => void }> = ({ item, delay = 0, onOpen }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-30px' });
  const rm = useReducedMotion();

  return (
    <motion.div ref={ref}
      className="group relative bg-white rounded-3xl overflow-hidden cursor-pointer"
      style={{ boxShadow: '0 4px 20px rgba(6,45,38,0.08)' }}
      initial={{ opacity: 0, y: 32, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.34, 1.56, 0.64, 1] }}
      whileHover={{ y: -8, boxShadow: `0 24px 60px ${item.accent}22, 0 8px 20px rgba(0,0,0,0.12)` }}
      onClick={() => onOpen(item)}>

      {/* Image — TALL for high impact */}
      <div className="relative overflow-hidden" style={{ height: 260 }}>
        <motion.div className="w-full h-full"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}>
          <img src={item.image} alt={item.nameEn}
            className="w-full h-full object-cover"
            loading="lazy" />
        </motion.div>

        {/* Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

        {/* Alcohol badge */}
        {item.isAlcoholic && (
          <div className="absolute top-3 left-3 bg-amber-100/95 backdrop-blur-sm rounded-full px-2.5 py-1 shadow-sm">
            <span className="text-[9px] font-bold text-amber-700">🔞 18+</span>
          </div>
        )}

        {/* Featured star */}
        {item.featured && (
          <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 flex items-center justify-center shadow-md">
            <Star className="w-4 h-4 fill-[#D4AF76] text-[#D4AF76]" />
          </div>
        )}

        {/* Steam for hot items */}
        {item.hasSteam && !rm && (
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            {[0, 1, 2].map(i => (
              <motion.div key={i} className="absolute rounded-full"
                style={{ left: i * 11 - 11, width: 3, background: 'rgba(255,255,255,0.4)' }}
                animate={{ height: [4, 28], y: [0, -38], opacity: [0.7, 0], scaleX: [1, 2] }}
                transition={{ delay: i * 0.35, duration: 2, repeat: Infinity }} />
            ))}
          </div>
        )}

        {/* Floating emoji on hover */}
        <motion.div
          className="absolute top-1/2 left-1/2 text-5xl opacity-0 group-hover:opacity-100 pointer-events-none select-none"
          style={{ transform: 'translate(-50%, -50%)' }}
          initial={false}
          animate={{ scale: [0.5, 1.2, 1], rotate: [0, 15, -5, 0] }}
          transition={{ duration: 0.5 }}>
        </motion.div>

        {/* Bottom overlay */}
        <div className="absolute bottom-4 left-4 right-4">
          <p className="font-display font-bold text-white leading-tight drop-shadow-sm"
            style={{ fontSize: 'clamp(1.1rem, 2vw, 1.3rem)' }}>
            {item.nameEn}
          </p>
          <p className="font-ethiopic text-sm drop-shadow-sm"
            style={{ color: item.accent === '#176B50' || item.accent === '#287D46' ? '#86efac' : item.accent === '#291C17' ? '#fcd34d' : '#fde68a' }}>
            {item.nameAm}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex flex-wrap gap-1.5 mb-3">
          {item.tags.slice(0, 2).map(tag => (
            <span key={tag}
              className="px-2.5 py-1 rounded-full text-[10px] font-semibold"
              style={tag.includes('18+') ? { background: '#FFF3CD', color: '#856404' } : {
                background: `${item.accent}12`, color: item.accent, border: `1px solid ${item.accent}20`
              }}>
              {tag}
            </span>
          ))}
        </div>

        <p className="text-xs text-[#062D26]/55 leading-relaxed mb-4 line-clamp-2 font-light">
          {item.desc}
        </p>

        <div className="flex items-center justify-between pt-3 border-t border-[#F0EDE8]">
          <div>
            <p className="text-[9px] text-[#062D26]/30 uppercase tracking-wider">From</p>
            <p className="font-display font-bold leading-none" style={{ color: item.accent, fontSize: '1.5rem' }}>
              ${item.price}
            </p>
            <p className="text-[9px] text-[#062D26]/25 mt-0.5">{item.priceETB}</p>
          </div>

          {/* Animated CTA */}
          <motion.button
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold tracking-wider text-white shadow-md"
            style={{ background: `linear-gradient(135deg, ${item.accent}, ${item.accent}bb)` }}
            whileHover={{ scale: 1.05, x: 2 }}
            whileTap={{ scale: 0.96 }}>
            View Details
            <ChevronRight className="w-3.5 h-3.5" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

// Detail modal
const FoodModal: React.FC<{ item: typeof MENU_ITEMS[0] | null; onClose: () => void; onReserve: () => void }> = ({ item, onClose, onReserve }) => {
  if (!item) return null;
  return (
    <AnimatePresence>
      <motion.div className="fixed inset-0 z-50 flex items-center justify-center p-4"
        style={{ background: 'rgba(6,45,38,0.65)', backdropFilter: 'blur(14px)' }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={onClose}>
        <motion.div className="relative w-full max-w-lg bg-white rounded-3xl overflow-hidden shadow-2xl"
          initial={{ scale: 0.88, opacity: 0, y: 32 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.88, opacity: 0, y: 32 }}
          transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
          onClick={e => e.stopPropagation()}>

          {/* Close */}
          <button onClick={onClose}
            className="absolute top-4 right-4 z-30 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
            <X className="w-5 h-5 text-[#062D26]" />
          </button>

          {/* Hero image with animated zoom */}
          <div className="relative overflow-hidden" style={{ height: 300 }}>
            <motion.img src={item.image} alt={item.nameEn}
              className="w-full h-full object-cover"
              initial={{ scale: 1.15 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.7 }} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

            {/* Floating emoji */}
            <motion.div className="absolute top-6 left-6 text-4xl"
              animate={{ y: [0, -10, 0], rotate: [0, 8, 0] }}
              transition={{ duration: 3, repeat: Infinity }}>
              {item.emoji}
            </motion.div>

            {/* Steam on hot */}
            {item.hasSteam && [0, 1, 2].map(i => (
              <SteamRise key={i} delay={i * 0.4} x={`${38 + i * 10}%`} />
            ))}

            {item.isAlcoholic && (
              <div className="absolute top-4 right-16 bg-amber-100 rounded-xl px-3 py-1.5 shadow-sm">
                <p className="text-xs font-bold text-amber-700">🔞 18+ Responsible Service</p>
              </div>
            )}

            <div className="absolute bottom-5 left-5">
              <p className="font-display font-bold text-white leading-tight drop-shadow-sm" style={{ fontSize: '1.8rem' }}>
                {item.nameEn}
              </p>
              <p className="font-ethiopic text-lg drop-shadow-sm" style={{ color: item.accent === '#291C17' ? '#fcd34d' : item.accent }}>
                {item.nameAm}
              </p>
            </div>
          </div>

          {/* Body */}
          <div className="p-6">
            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              {item.tags.map(tag => (
                <span key={tag} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold"
                  style={tag.includes('18+') ? { background: '#FFF3CD', color: '#856404' } : {
                    background: `${item.accent}12`, color: item.accent, border: `1px solid ${item.accent}20`
                  }}>
                  <Check className="w-3 h-3" />{tag}
                </span>
              ))}
            </div>

            <p className="text-sm text-[#062D26]/60 font-light leading-relaxed mb-5">{item.desc}</p>

            {/* Price card */}
            <div className="flex items-center gap-5 p-4 rounded-2xl mb-5"
              style={{ background: `${item.accent}08`, border: `1.5px solid ${item.accent}18` }}>
              <div>
                <p className="text-[9px] text-[#062D26]/30 uppercase tracking-widest">From</p>
                <p className="font-display font-bold leading-none" style={{ color: item.accent, fontSize: '2.4rem' }}>${item.price}</p>
                <p className="text-xs text-[#062D26]/30 mt-0.5">{item.priceETB}</p>
              </div>
              <div className="flex-1 text-sm text-[#062D26]/50 flex items-center gap-2">
                <Clock className="w-4 h-4 shrink-0" style={{ color: item.accent }} />
                Available 06:30 AM – 11:00 PM daily
              </div>
            </div>

            {/* CTAs */}
            <div className="flex gap-3">
              <motion.button onClick={onReserve}
                className="flex-1 py-3.5 rounded-xl text-sm font-bold tracking-wider uppercase text-white shadow-lg cursor-pointer"
                style={{ background: `linear-gradient(135deg, ${item.accent}, ${item.accent}cc)` }}
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.97 }}>
                Reserve a Table
              </motion.button>
              <Link to="/contact" onClick={onClose}
                className="px-5 py-3.5 rounded-xl text-sm font-bold tracking-wider uppercase text-[#062D26] border-2 border-[#E8DDCB] hover:border-[#D4AF76] transition-all text-center">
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
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Auto-rotate hero
  useEffect(() => {
    if (heroPaused || rm) return;
    const t = setInterval(() => setHeroIdx(p => (p + 1) % HERO_VIDEOS.length), 5000);
    return () => clearInterval(t);
  }, [heroPaused, rm]);

  const heroItem = HERO_VIDEOS[heroIdx];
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

  const catMeta = CATEGORIES.find(c => c.id === activeCategory) || CATEGORIES[0];

  // All floating emojis for hero
  const heroEmojis = [
    { emoji: '🫓', x: '8%', y: '20%', delay: 0 },
    { emoji: '☕', x: '85%', y: '15%', delay: 0.7 },
    { emoji: '🥩', x: '12%', y: '70%', delay: 1.2 },
    { emoji: '🥑', x: '80%', y: '65%', delay: 0.4 },
    { emoji: '🌶', x: '45%', y: '8%', delay: 1.6 },
    { emoji: '🍺', x: '70%', y: '75%', delay: 0.9 },
    { emoji: '🍸', x: '25%', y: '78%', delay: 1.8 },
  ];

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#101614] flex flex-col">
      <Navbar onOpenBooking={() => setBookingModalOpen(true)} />

      {/* ── CINEMATIC VIDEO HERO ── */}
      <div ref={heroRef} className="relative overflow-hidden" style={{ height: 'clamp(600px, 90vh, 900px)' }}>

        {/* Background — slideshow with slow zoom */}
        <AnimatePresence mode="wait">
          <motion.div key={heroItem.id}
            className="absolute inset-0 z-0"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: rm ? 1 : 1.03 }}
            exit={{ opacity: 0 }}
            transition={{ duration: rm ? 0.1 : 1.4, ease: 'easeOut' }}
            style={{ y: rm ? 0 : heroY }}>
            <img src={heroItem.poster}
              alt={heroItem.title}
              className="w-full h-full object-cover"
              loading="eager" />
            <div className="absolute inset-0"
              style={{ background: 'linear-gradient(to bottom, rgba(6,45,38,0.5) 0%, rgba(6,45,38,0.3) 40%, rgba(6,45,38,0.75) 100%)' }} />
          </motion.div>
        </AnimatePresence>

        {/* Ambient colour overlay per scene */}
        <AnimatePresence mode="wait">
          <motion.div key={heroItem.id + '-tint'}
            className="absolute inset-0 z-1 pointer-events-none"
            style={{ background: `radial-gradient(ellipse 60% 50% at 60% 50%, ${heroItem.accent}18, transparent 70%)` }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }} />
        </AnimatePresence>

        {/* Floating food ingredients */}
        {!rm && heroEmojis.map((e, i) => (
          <FloatingIngredient key={i} emoji={e.emoji} delay={e.delay} x={e.x} y={e.y} rm={rm} />
        ))}

        {/* Content */}
        <motion.div
          className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4"
          style={{ opacity: rm ? 1 : heroOpacity }}>

          {/* Scene label */}
          <AnimatePresence mode="wait">
            <motion.div key={heroItem.id + '-label'}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-md mb-6"
              style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)' }}
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.5 }}>
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: heroItem.accent }} />
              <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-white/80">
                Now Showing: {heroItem.label}
              </span>
            </motion.div>
          </AnimatePresence>

          {/* Main headline */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}>
            <h1 className="font-display font-bold text-white leading-[1.0] mb-4"
              style={{ fontSize: 'clamp(2.8rem, 7vw, 6.5rem)', textShadow: '0 2px 20px rgba(0,0,0,0.3)' }}>
              Taste the Culture.
              <br />
              <AnimatePresence mode="wait">
                <motion.span key={heroItem.accent}
                  className="italic"
                  style={{ color: heroItem.accent === '#D4AF76' ? '#F5DEB3' : heroItem.accent === '#6F4E37' ? '#C68B59' : heroItem.accent }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.5 }}>
                  Feel the Experience.
                </motion.span>
              </AnimatePresence>
            </h1>
            <p className="text-lg sm:text-xl text-white/70 font-light max-w-xl mx-auto mb-10 leading-relaxed">
              Authentic Ethiopian cuisine, traditional coffee ceremonies, fresh juices, and premium beverages.
            </p>
          </motion.div>

          {/* CTAs */}
          <motion.div className="flex flex-col sm:flex-row gap-4 items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}>
            <button onClick={scrollToMenu}
              className="flex items-center gap-2.5 px-8 py-4 rounded-full text-sm font-bold tracking-wider uppercase text-[#062D26] shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all"
              style={{ background: 'linear-gradient(135deg, #D4AF76, #F5DEB3)' }}>
              Explore All {MENU_ITEMS.length}+ Dishes
              <ArrowRight className="w-4 h-4" />
            </button>
            <button onClick={() => setBookingModalOpen(true)}
              className="flex items-center gap-2.5 px-8 py-4 rounded-full text-sm font-bold tracking-wider uppercase text-white backdrop-blur-sm border-2 border-white/30 hover:bg-white/15 transition-all">
              Reserve a Table
            </button>
          </motion.div>

          {/* Scroll hint */}
          <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}>
            <span className="text-[9px] font-bold tracking-[0.3em] uppercase text-white/40">Scroll to explore</span>
            <ChevronDown className="w-5 h-5 text-white/40" />
          </motion.div>
        </motion.div>

        {/* Hero controls — bottom right */}
        <div className="absolute bottom-6 right-6 z-20 flex items-center gap-3">
          {/* Scene dots */}
          <div className="flex gap-1.5">
            {HERO_VIDEOS.map((_, i) => (
              <button key={i} onClick={() => { setHeroIdx(i); setHeroPaused(true); }}
                className="rounded-full transition-all duration-300 cursor-pointer"
                style={{
                  width: i === heroIdx ? 24 : 7,
                  height: 7,
                  background: i === heroIdx ? heroItem.accent : 'rgba(255,255,255,0.4)',
                }} />
            ))}
          </div>
          <button onClick={() => setHeroPaused(p => !p)}
            className="w-8 h-8 rounded-full backdrop-blur-sm border border-white/30 flex items-center justify-center cursor-pointer hover:bg-white/20 transition-colors">
            {heroPaused ? <Play className="w-3.5 h-3.5 text-white" /> : <Pause className="w-3.5 h-3.5 text-white" />}
          </button>
        </div>

        {/* Category quick-nav — bottom */}
        <motion.div className="absolute bottom-0 left-0 right-0 z-20 overflow-x-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          style={{ background: 'linear-gradient(to top, rgba(6,45,38,0.95) 0%, transparent 100%)', paddingBottom: '1.5rem', paddingTop: '3rem' }}>
          <div className="flex justify-center gap-2 px-4 pb-2 flex-wrap">
            {CATEGORIES.slice(1).map(cat => {
              const Icon = cat.icon;
              return (
                <button key={cat.id}
                  onClick={() => { setActiveCategory(cat.id); setTimeout(scrollToMenu, 100); }}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[10px] font-bold tracking-wider cursor-pointer transition-all hover:scale-105 border backdrop-blur-sm"
                  style={{ background: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.85)', borderColor: 'rgba(255,255,255,0.15)' }}>
                  <Icon className="w-3 h-3" />
                  {cat.label}
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* ── STICKY FILTER BAR ── */}
      <div ref={catRef} className="sticky top-16 z-30 bg-white/96 backdrop-blur-xl border-b border-[#E8DDCB] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            {/* Search */}
            <div className="relative flex-1 max-w-xs">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#062D26]/35" />
              <input type="text" placeholder="Search dishes, coffee, beer..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-8 py-2.5 text-sm bg-[#FAF7F0] border border-[#E8DDCB] rounded-xl focus:outline-none focus:border-[#D4AF76] text-[#062D26] placeholder-[#062D26]/30" />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer">
                  <X className="w-3.5 h-3.5 text-[#062D26]/40 hover:text-[#062D26]" />
                </button>
              )}
            </div>

            {/* Category tabs */}
            <div className="flex gap-1.5 flex-wrap">
              {CATEGORIES.map(cat => {
                const Icon = cat.icon;
                const isAct = cat.id === activeCategory;
                return (
                  <motion.button key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-full text-[11px] font-bold cursor-pointer border transition-all"
                    style={isAct ? {
                      background: cat.color, color: 'white', borderColor: 'transparent',
                      boxShadow: `0 4px 14px ${cat.color}30`,
                    } : {
                      background: 'white', color: '#062D26', borderColor: '#E8DDCB',
                    }}
                    whileTap={{ scale: 0.95 }}>
                    <Icon className="w-3 h-3" />
                    {cat.label}
                  </motion.button>
                );
              })}
            </div>

            {/* Popular toggle */}
            <button onClick={() => setShowFeaturedOnly(p => !p)}
              className="flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-bold border cursor-pointer transition-all shrink-0"
              style={showFeaturedOnly ? { background: '#D4AF76', color: '#062D26', borderColor: 'transparent' } : { background: 'white', color: '#062D26', borderColor: '#E8DDCB' }}>
              <Star className={`w-3.5 h-3.5 ${showFeaturedOnly ? 'fill-[#062D26]' : 'text-[#D4AF76]'}`} />
              Popular
            </button>
          </div>

          {/* Count */}
          <div className="flex items-center justify-between mt-3">
            <p className="text-xs text-[#062D26]/45">
              <span className="font-bold text-[#062D26]">{filtered.length}</span> items
              {activeCategory !== 'All' && <> in <span className="font-bold" style={{ color: catMeta.color }}>{activeCategory}</span></>}
              {searchQuery && <> matching "<span className="font-bold text-[#062D26]">{searchQuery}</span>"</>}
            </p>
            {activeCategory === 'Beer & Bar' && (
              <p className="text-[9px] text-amber-700 font-bold bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                🔞 Alcohol · 18+ only · Responsible service
              </p>
            )}
          </div>
        </div>
      </div>

      {/* ── FOOD GRID ── */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
        <AnimatePresence mode="wait">
          {filtered.length > 0 ? (
            <motion.div
              key={activeCategory + searchQuery + String(showFeaturedOnly)}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}>
              {filtered.map((item, i) => (
                <BigFoodCard key={item.id} item={item} delay={Math.min(i * 0.04, 0.28)} onOpen={setSelectedItem} />
              ))}
            </motion.div>
          ) : (
            <motion.div className="text-center py-28"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <p className="text-5xl mb-4">🍽</p>
              <p className="font-display font-bold text-[#062D26] text-xl mb-2">No items found</p>
              <p className="text-[#062D26]/50 text-sm mb-6">Try a different search or category</p>
              <button onClick={() => { setSearchQuery(''); setActiveCategory('All'); setShowFeaturedOnly(false); }}
                className="btn-primary px-6 py-3 rounded-full text-xs font-bold tracking-wider uppercase cursor-pointer">
                Show All Items
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* ── RESERVE SECTION ── */}
      <div className="bg-[#062D26] py-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}>
          <p className="section-label text-[#D4AF76]/70 mb-3">Ready to Dine?</p>
          <h2 className="font-display font-bold text-white mb-4"
            style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
            Reserve Your Table Today
          </h2>
          <p className="text-[#E8DDCB]/55 font-light mb-8 max-w-md mx-auto">
            Experience authentic Ethiopian cuisine and world-class hospitality at Habesha Grand Hotel.
          </p>
          <motion.button onClick={() => setBookingModalOpen(true)}
            className="btn-luxury px-10 py-4 rounded-full text-sm font-bold tracking-wider uppercase inline-flex items-center gap-3 cursor-pointer shadow-xl"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}>
            Reserve a Table
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </motion.div>
      </div>

      <Footer />

      <FoodModal item={selectedItem} onClose={() => setSelectedItem(null)}
        onReserve={() => { setSelectedItem(null); setBookingModalOpen(true); }} />
      <BookingModal isOpen={bookingModalOpen} onClose={() => setBookingModalOpen(false)} />
    </div>
  );
};
