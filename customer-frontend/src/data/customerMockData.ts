import type {
  CustomerInvoice,
  CustomerNotification,
  CustomerOrder,
  CustomerProfile,
  CustomerReservation,
  CustomerReview,
  CustomerTransaction,
  FavoriteEntry,
  HotelFacilityService,
  HotelServiceBooking,
  RoomServiceRequest,
  SupportTicket,
} from '../types/customer';

export const mockCustomerProfile: CustomerProfile = {
  id: 'CUS-8821',
  role: 'customer',
  fullName: 'Mulugeta Ababi',
  email: 'mulugeta.ababi@ethionet.et',
  phone: '+251 911 248 910',
  country: 'Ethiopia',
  city: 'Addis Ababa',
  address: 'Bole Medhanialem, House 412',
  preferredLanguage: 'en',
  membershipId: 'LUX-PLT-90421',
  membershipTier: 'Platinum',
  availablePoints: 14850,
  lifetimePoints: 42300,
  nextTierPoints: 50000,
  createdAt: '14 Mar 2024',
  avatar:
    'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=240&q=80',
  preferences: [
    'High Floor Panoramic View',
    'Yirgacheffe Pour-Over Coffee',
    'Feather-Free Pillows',
    'Late Checkout (14:00)',
  ],
  emailVerified: true,
  phoneVerified: true,
  twoFactorEnabled: true,
};

export const mockReservations: CustomerReservation[] = [
  {
    id: 'RES-9402',
    roomId: 'executive-suite',
    roomName: 'Executive Suite',
    roomType: 'Suite',
    roomNumber: '502',
    roomImage:
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80',
    checkIn: '2026-12-26',
    checkOut: '2026-12-30',
    nights: 4,
    guests: 2,
    totalETB: 160000,
    paymentStatus: 'Paid',
    status: 'Confirmed',
    specialRequests: 'Airport limousine pickup at ADD Terminal 2 & Ethiopian coffee tray.',
    qrPayload: 'HABESHA:RES-9402:SUITE-502:MULUGETA',
  },
  {
    id: 'RES-9348',
    roomId: 'deluxe-king-room',
    roomName: 'Deluxe King Room',
    roomType: 'Deluxe',
    roomNumber: '304',
    roomImage:
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1000&q=80',
    checkIn: '2026-12-24',
    checkOut: '2026-12-27',
    nights: 3,
    guests: 2,
    totalETB: 67500,
    paymentStatus: 'Paid',
    status: 'Checked-in',
    specialRequests: 'Quiet wing near executive lounge.',
    qrPayload: 'HABESHA:RES-9348:ROOM-304:MULUGETA',
  },
  {
    id: 'RES-9104',
    roomId: 'presidential-villa',
    roomName: 'Presidential Garden Villa',
    roomType: 'Presidential',
    roomNumber: '601',
    roomImage:
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1000&q=80',
    checkIn: '2026-11-10',
    checkOut: '2026-11-14',
    nights: 4,
    guests: 2,
    totalETB: 320000,
    paymentStatus: 'Paid',
    status: 'Completed',
    qrPayload: 'HABESHA:RES-9104:VILLA-601:MULUGETA',
  },
  {
    id: 'RES-8992',
    roomId: 'twin-garden-room',
    roomName: 'Twin Courtyard Room',
    roomType: 'Twin',
    roomImage:
      'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=1000&q=80',
    checkIn: '2026-10-04',
    checkOut: '2026-10-06',
    nights: 2,
    guests: 2,
    totalETB: 38000,
    paymentStatus: 'Paid',
    status: 'Cancelled',
    qrPayload: 'HABESHA:RES-8992:CANCELLED',
  },
];

export const mockOrders: CustomerOrder[] = [
  {
    id: 'ORD-5521',
    fulfillment: 'delivery',
    items: [
      {
        id: 'beyaynetu',
        name: 'Royal Beyaynetu — በያይነቱ',
        quantity: 2,
        priceETB: 1850,
        image:
          'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80',
      },
      {
        id: 'ethiopian-bunna',
        name: 'Jebena Bunna Ceremony — ቡና',
        quantity: 1,
        priceETB: 650,
        image:
          'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=400&q=80',
      },
    ],
    subtotalETB: 4350,
    taxETB: 522,
    discountETB: 0,
    totalETB: 4872,
    createdAt: '25 Dec 2026, 19:20',
    deliveryLocation: 'Room 304 (Deluxe King)',
    estimatedTime: '18 mins',
    paymentStatus: 'Paid',
    paymentMethod: 'Telebirr',
    status: 'Preparing',
  },
  {
    id: 'ORD-5480',
    fulfillment: 'pickup',
    items: [
      {
        id: 'doro-wat',
        name: 'Doro Wat & Teff Injera — ዶሮ ወጥ',
        quantity: 1,
        priceETB: 2200,
        image:
          'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=400&q=80',
      },
      {
        id: 'mango-juice',
        name: 'Fresh Arbaminch Mango Juice',
        quantity: 2,
        priceETB: 480,
        image:
          'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=400&q=80',
      },
    ],
    subtotalETB: 3160,
    taxETB: 379,
    discountETB: 316,
    totalETB: 3223,
    createdAt: '24 Dec 2026, 13:05',
    deliveryLocation: 'Saffron Restaurant Pickup',
    estimatedTime: 'Completed',
    paymentStatus: 'Paid',
    paymentMethod: 'Chapa',
    status: 'Delivered',
    rated: 5,
  },
];

export const mockRoomServiceRequests: RoomServiceRequest[] = [
  {
    id: 'RS-301',
    roomNumber: '304',
    serviceType: 'Extra Towels & Bathrobes',
    quantity: 2,
    preferredTime: 'Now',
    notes: 'Please include 2 Egyptian cotton pool towels.',
    status: 'In Progress',
    createdAt: '25 Dec 2026, 18:45',
    priceETB: 0,
    isComplimentary: true,
  },
  {
    id: 'RS-294',
    roomNumber: '304',
    serviceType: 'Drinking Water (Ambo Sparkling)',
    quantity: 4,
    preferredTime: '16:00',
    status: 'Completed',
    createdAt: '24 Dec 2026, 15:40',
    priceETB: 0,
    isComplimentary: true,
  },
];

export const mockHotelServices: HotelFacilityService[] = [
  {
    id: 'srv-spa',
    name: 'Royal Abyssinian Spa & Hammam',
    category: 'Spa and Wellness',
    description: '90-minute aromatic frankincense steam, volcanic clay wrap, and deep tissue massage.',
    image:
      'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80',
    priceETB: 7500,
    durationLabel: '90 mins',
    available: true,
    enabledByManagement: true,
  },
  {
    id: 'srv-pool',
    name: 'Heated Infinity Pool & Cabana',
    category: 'Swimming Pool',
    description: 'Full-day private cabana with chilled towels, tropical fruit platter, and poolside butler.',
    image:
      'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=800&q=80',
    priceETB: 4500,
    durationLabel: 'Full Day',
    available: true,
    enabledByManagement: true,
  },
  {
    id: 'srv-fitness',
    name: 'Executive Fitness & Personal Trainer',
    category: 'Fitness Center',
    description: 'Private Technogym session with certified wellness coach and recovery smoothie.',
    image:
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
    priceETB: 2800,
    durationLabel: '60 mins',
    available: true,
    enabledByManagement: true,
  },
  {
    id: 'srv-airport',
    name: 'ADD Bole Airport VIP Chauffeur',
    category: 'Airport Transportation',
    description: 'Private Mercedes-Benz / electric SUV pickup with fast-track terminal greeting.',
    image:
      'https://images.unsplash.com/photo-1549317661-bd82d8be6b98?auto=format&fit=crop&w=800&q=80',
    priceETB: 3800,
    durationLabel: 'One-way',
    available: true,
    enabledByManagement: true,
  },
  {
    id: 'srv-conference',
    name: 'Axum Executive Boardroom',
    category: 'Conference Hall',
    description: 'Soundproof diplomatic suite for 16 guests with 4K teleconferencing and catering.',
    image:
      'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80',
    priceETB: 24000,
    durationLabel: 'Half Day',
    available: true,
    enabledByManagement: true,
  },
  {
    id: 'srv-tour',
    name: 'Entoto & National Museum Heritage Tour',
    category: 'Tour and Travel',
    description: 'Curated half-day Addis Ababa cultural tour with private guide and coffee ceremony.',
    image:
      'https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=800&q=80',
    priceETB: 9200,
    durationLabel: '4 hours',
    available: true,
    enabledByManagement: true,
  },
];

export const mockServiceBookings: HotelServiceBooking[] = [
  {
    id: 'SB-104',
    serviceId: 'srv-airport',
    serviceName: 'ADD Bole Airport VIP Chauffeur',
    date: '2026-12-26',
    time: '13:30',
    participants: 2,
    totalETB: 3800,
    status: 'Confirmed',
  },
];

export const mockTransactions: CustomerTransaction[] = [
  {
    id: 'TXN-88401',
    description: 'Executive Suite (RES-9402) · 4 Nights',
    date: '25 Dec 2026',
    method: 'Telebirr',
    amountETB: 160000,
    status: 'Paid',
    invoiceId: 'INV-2026-9402',
  },
  {
    id: 'TXN-88355',
    description: 'Deluxe King Room (RES-9348) · 3 Nights',
    date: '24 Dec 2026',
    method: 'Visa/Mastercard',
    amountETB: 67500,
    status: 'Paid',
    invoiceId: 'INV-2026-9348',
  },
  {
    id: 'TXN-88320',
    description: 'Saffron Dining Order (ORD-5521)',
    date: '25 Dec 2026',
    method: 'Telebirr',
    amountETB: 4872,
    status: 'Paid',
    invoiceId: 'INV-2026-5521',
  },
  {
    id: 'TXN-88110',
    description: 'Twin Courtyard Room Refund (RES-8992)',
    date: '02 Oct 2026',
    method: 'CBE',
    amountETB: 38000,
    status: 'Refunded',
    invoiceId: 'INV-2026-8992',
  },
];

export const mockInvoices: CustomerInvoice[] = [
  {
    id: 'INV-2026-9402',
    bookingRef: 'RES-9402',
    issuedDate: '25 Dec 2026',
    dueDate: '26 Dec 2026',
    status: 'Paid',
    items: [
      { label: 'Executive Suite (4 Nights)', qty: 4, unitETB: 35714 },
      { label: 'Executive Club Lounge Access', qty: 1, unitETB: 0 },
    ],
    taxETB: 17144,
    discountETB: 0,
    totalETB: 160000,
  },
  {
    id: 'INV-2026-9348',
    bookingRef: 'RES-9348',
    issuedDate: '24 Dec 2026',
    dueDate: '24 Dec 2026',
    status: 'Paid',
    items: [{ label: 'Deluxe King Room (3 Nights)', qty: 3, unitETB: 20089 }],
    taxETB: 7233,
    discountETB: 0,
    totalETB: 67500,
  },
];

export const mockNotifications: CustomerNotification[] = [
  {
    id: 'NTF-1',
    category: 'Check-in',
    title: 'Upcoming Check-In Tomorrow',
    message: 'Your Executive Suite (502) is being prepared for arrival on 26 Dec 2026 at 14:00.',
    time: '12 mins ago',
    read: false,
    linkTo: '/customer/reservations',
  },
  {
    id: 'NTF-2',
    category: 'Food Order',
    title: 'Order ORD-5521 is Being Prepared',
    message: 'Chef Dawit’s kitchen is preparing your Royal Beyaynetu & Jebena Bunna.',
    time: '25 mins ago',
    read: false,
    linkTo: '/customer/orders',
  },
  {
    id: 'NTF-3',
    category: 'Loyalty',
    title: '+1,600 Platinum Points Credited',
    message: 'Points earned from Executive Suite booking RES-9402.',
    time: '2 hours ago',
    read: true,
    linkTo: '/customer/rewards',
  },
  {
    id: 'NTF-4',
    category: 'Offer',
    title: 'Platinum Exclusive: 20% Off Spa Rituals',
    message: 'Enjoy 20% off any Royal Abyssinian Hammam session this week.',
    time: '1 day ago',
    read: true,
    linkTo: '/customer/services',
  },
];

export const mockFavorites: FavoriteEntry[] = [
  {
    id: 'executive-suite',
    kind: 'room',
    name: 'Executive Suite',
    subtitle: '68 m² · King + Daybed · Lounge Access',
    priceETB: 40000,
    image:
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=600&q=80',
    available: true,
    route: '/customer/book-room',
  },
  {
    id: 'beyaynetu',
    kind: 'meal',
    name: 'Royal Beyaynetu — በያይነቱ',
    subtitle: 'Signature Ethiopian Sharing Platter',
    priceETB: 1850,
    image:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
    available: true,
    route: '/customer/restaurant',
  },
  {
    id: 'ethiopian-bunna',
    kind: 'beverage',
    name: 'Jebena Bunna Ceremony',
    subtitle: 'Single-Origin Yirgacheffe Roast',
    priceETB: 650,
    image:
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80',
    available: true,
    route: '/customer/restaurant',
  },
  {
    id: 'srv-spa',
    kind: 'service',
    name: 'Royal Abyssinian Spa & Hammam',
    subtitle: '90-min Holistic Wellness Ritual',
    priceETB: 7500,
    image:
      'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=600&q=80',
    available: true,
    route: '/customer/services',
  },
];

export const mockReviews: CustomerReview[] = [
  {
    id: 'REV-201',
    targetType: 'Room',
    targetName: 'Presidential Garden Villa (RES-9104)',
    referenceId: 'RES-9104',
    overallRating: 5,
    roomRating: 5,
    foodRating: 5,
    serviceRating: 5,
    cleanlinessRating: 5,
    staffRating: 5,
    valueRating: 5,
    comment:
      'Impeccable Ethiopian hospitality. The morning coffee ceremony on the private terrace was unforgettable.',
    createdAt: '16 Nov 2026',
    managementResponse:
      'Thank you, Mulugeta! We look forward to welcoming you back to Suite 502 tomorrow.',
  },
];

export const mockSupportTickets: SupportTicket[] = [
  {
    id: 'TKT-412',
    subject: 'Confirm ADD Terminal 2 Chauffeur Plate Number',
    category: 'Concierge',
    message: 'Could you share the driver contact for tomorrow’s 13:30 pickup?',
    status: 'In Progress',
    createdAt: '25 Dec 2026, 17:10',
    lastReply: 'Concierge Desk: Driver Dawit M. (+251 911 402 119) is assigned to your flight.',
  },
];

export const customerSpendingChartData = [
  { month: 'Jul', amount: 24000 },
  { month: 'Aug', amount: 42000 },
  { month: 'Sep', amount: 31500 },
  { month: 'Oct', amount: 58000 },
  { month: 'Nov', amount: 112000 },
  { month: 'Dec', amount: 232372 },
];
