export interface GalleryItem {
  id: string;
  title: string;
  category: 'Exterior' | 'Lobby' | 'Rooms' | 'Restaurant' | 'Pool' | 'Spa' | 'Events' | 'Ethiopian Food' | 'People & Lifestyle' | 'Coffee' | 'Beverages' | 'Weddings';
  image: string;
  spanClass: string;
  caption: string;
}

export const galleryData: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Architectural Evening Facade',
    category: 'Exterior',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    spanClass: 'col-span-12 md:col-span-8 md:row-span-2',
    caption: 'Modern luxury facade with illuminated grand entrance and water mirrors.',
  },
  {
    id: 'g2',
    title: 'Grand Marble Lobby',
    category: 'Lobby',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
    spanClass: 'col-span-12 sm:col-span-6 md:col-span-4',
    caption: 'Towering marble pillars, crystal chandeliers, and curated contemporary art.',
  },
  {
    id: 'g3',
    title: 'Rooftop Infinity Pool',
    category: 'Pool',
    image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=800&q=80',
    spanClass: 'col-span-12 sm:col-span-6 md:col-span-4',
    caption: 'Year-round heated infinity pool floating above the city skyline.',
  },
  {
    id: 'g4',
    title: 'Fine Dining Restaurant',
    category: 'Restaurant',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
    spanClass: 'col-span-12 sm:col-span-6 md:col-span-4',
    caption: 'Intimate ambiance with world-class sommelier service and artisan culinary arts.',
  },
  {
    id: 'g5',
    title: 'Presidential Suite',
    category: 'Rooms',
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80',
    spanClass: 'col-span-12 sm:col-span-6 md:col-span-4',
    caption: 'Bespoke hand-crafted Italian furnishings and master suite comforts.',
  },
  {
    id: 'g6',
    title: 'Luxury Spa Sanctuary',
    category: 'Spa',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
    spanClass: 'col-span-12 sm:col-span-6 md:col-span-4',
    caption: 'Hydrotherapy pools, eucalyptus steam rooms, and calming mineral stones.',
  },
  {
    id: 'g7',
    title: 'Grand Ballroom Gala',
    category: 'Events',
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80',
    spanClass: 'col-span-12 md:col-span-8',
    caption: 'Sophisticated event spaces for prestigious galas and diplomatic summits.',
  },
  {
    id: 'g8',
    title: 'Ethiopian Beyaynetu Platter',
    category: 'Ethiopian Food',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
    spanClass: 'col-span-12 sm:col-span-6 md:col-span-4',
    caption: 'A generous Beyaynetu platter — the essence of Ethiopian vegetarian cuisine.',
  },
  {
    id: 'g9',
    title: 'Traditional Coffee Ceremony',
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80',
    spanClass: 'col-span-12 sm:col-span-6 md:col-span-4',
    caption: 'The birthplace of coffee — a ceremonial experience like no other.',
  },
  {
    id: 'g10',
    title: 'Fresh Juice Bar',
    category: 'Beverages',
    image: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&w=800&q=80',
    spanClass: 'col-span-12 sm:col-span-6 md:col-span-4',
    caption: 'Freshly pressed Ethiopian mango, avocado, and spris juices.',
  },
  {
    id: 'g11',
    title: 'Wedding Celebration',
    category: 'Weddings',
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80',
    spanClass: 'col-span-12 md:col-span-8',
    caption: 'Unforgettable weddings crafted with Ethiopian elegance and world-class hospitality.',
  },
  {
    id: 'g12',
    title: 'Dining & Lifestyle',
    category: 'People & Lifestyle',
    image: 'https://images.unsplash.com/photo-1529543544282-ea669407fca3?auto=format&fit=crop&w=800&q=80',
    spanClass: 'col-span-12 sm:col-span-6 md:col-span-4',
    caption: 'Authentic moments of joy, connection, and Ethiopian warmth.',
  },
];
