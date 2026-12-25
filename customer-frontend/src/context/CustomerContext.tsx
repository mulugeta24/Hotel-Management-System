import React, { createContext, useContext, useState } from 'react';
import {
  mockCustomerProfile,
  mockFavorites,
  mockHotelServices,
  mockInvoices,
  mockNotifications,
  mockOrders,
  mockReservations,
  mockReviews,
  mockRoomServiceRequests,
  mockServiceBookings,
  mockSupportTickets,
  mockTransactions,
} from '../data/customerMockData';
import { customerApi } from '../services/customerApi';
import type {
  CartEntry,
  CustomerInvoice,
  CustomerLanguage,
  CustomerNotification,
  CustomerOrder,
  CustomerProfile,
  CustomerReservation,
  CustomerReview,
  CustomerTheme,
  CustomerTransaction,
  FavoriteEntry,
  HotelFacilityService,
  HotelServiceBooking,
  RoomServiceRequest,
  SupportedPaymentMethod,
  SupportTicket,
} from '../types/customer';

interface CustomerContextValue {
  isAuthenticated: boolean;
  loginCustomer: (email: string, name?: string) => void;
  logoutCustomer: () => void;
  profile: CustomerProfile;
  updateProfile: (patch: Partial<CustomerProfile>) => void;
  language: CustomerLanguage;
  setLanguage: (lang: CustomerLanguage) => void;
  theme: CustomerTheme;
  toggleTheme: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  reservations: CustomerReservation[];
  addReservation: (res: CustomerReservation) => Promise<void>;
  updateReservationStatus: (id: string, status: CustomerReservation['status']) => void;
  modifyReservationDates: (id: string, checkIn: string, checkOut: string, guests: number) => void;
  orders: CustomerOrder[];
  placeFoodOrder: (
    fulfillment: 'delivery' | 'pickup',
    location: string,
    paymentMethod: SupportedPaymentMethod,
    discountETB: number
  ) => Promise<CustomerOrder>;
  cancelOrder: (id: string) => void;
  rateOrder: (id: string, stars: number) => void;
  cart: CartEntry[];
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (item: Omit<CartEntry, 'quantity'>, qty?: number) => void;
  updateCartQty: (id: string, delta: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  roomServiceRequests: RoomServiceRequest[];
  createRoomServiceRequest: (req: Omit<RoomServiceRequest, 'id' | 'createdAt' | 'status'>) => Promise<void>;
  hotelServices: HotelFacilityService[];
  serviceBookings: HotelServiceBooking[];
  bookHotelService: (booking: Omit<HotelServiceBooking, 'id' | 'status'>) => Promise<void>;
  transactions: CustomerTransaction[];
  invoices: CustomerInvoice[];
  notifications: CustomerNotification[];
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  deleteNotification: (id: string) => void;
  favorites: FavoriteEntry[];
  toggleFavorite: (entry: FavoriteEntry) => void;
  isFavorite: (id: string) => boolean;
  reviews: CustomerReview[];
  addReview: (rev: Omit<CustomerReview, 'id' | 'createdAt'>) => Promise<void>;
  editReview: (id: string, comment: string, overallRating: number) => void;
  supportTickets: SupportTicket[];
  createSupportTicket: (ticket: Omit<SupportTicket, 'id' | 'createdAt' | 'status'>) => Promise<void>;
  redeemPoints: (cost: number, rewardName: string) => void;
  toast: string | null;
  showToast: (msg: string) => void;
}

const CustomerContext = createContext<CustomerContextValue | null>(null);

export const CustomerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    // Allow viewing the customer portal by default before database development.
    // Users can still sign out explicitly, which stores 'false'.
    return sessionStorage.getItem('habesha_customer_auth') !== 'false';
  });
  const [profile, setProfile] = useState<CustomerProfile>(mockCustomerProfile);
  const [language, setLanguage] = useState<CustomerLanguage>('en');
  const [theme, setTheme] = useState<CustomerTheme>('light');
  const [searchQuery, setSearchQuery] = useState('');
  const [reservations, setReservations] = useState<CustomerReservation[]>(mockReservations);
  const [orders, setOrders] = useState<CustomerOrder[]>(mockOrders);
  const [cart, setCart] = useState<CartEntry[]>([
    {
      id: 'beyaynetu',
      name: 'Royal Beyaynetu — በያይነቱ',
      priceETB: 1850,
      quantity: 1,
      image:
        'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80',
      category: 'Ethiopian Traditional Food',
    },
  ]);
  const [cartOpen, setCartOpen] = useState(false);
  const [roomServiceRequests, setRoomServiceRequests] = useState<RoomServiceRequest[]>(
    mockRoomServiceRequests
  );
  const [hotelServices] = useState<HotelFacilityService[]>(
    mockHotelServices.filter((s) => s.enabledByManagement)
  );
  const [serviceBookings, setServiceBookings] = useState<HotelServiceBooking[]>(mockServiceBookings);
  const [transactions, setTransactions] = useState<CustomerTransaction[]>(mockTransactions);
  const [invoices, setInvoices] = useState<CustomerInvoice[]>(mockInvoices);
  const [notifications, setNotifications] = useState<CustomerNotification[]>(mockNotifications);
  const [favorites, setFavorites] = useState<FavoriteEntry[]>(mockFavorites);
  const [reviews, setReviews] = useState<CustomerReview[]>(mockReviews);
  const [supportTickets, setSupportTickets] = useState<SupportTicket[]>(mockSupportTickets);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3400);
  };

  const loginCustomer = (email: string, name?: string) => {
    sessionStorage.setItem('habesha_customer_auth', 'true');
    sessionStorage.setItem('habesha_customer_role', 'customer');
    sessionStorage.setItem('habesha_customer_token', `cust-jwt-${Date.now()}`);
    setProfile((prev) => ({
      ...prev,
      email: email || prev.email,
      fullName: name || prev.fullName,
    }));
    setIsAuthenticated(true);
  };

  const logoutCustomer = () => {
    sessionStorage.setItem('habesha_customer_auth', 'false');
    sessionStorage.removeItem('habesha_customer_role');
    sessionStorage.removeItem('habesha_customer_token');
    setIsAuthenticated(false);
  };

  const updateProfile = (patch: Partial<CustomerProfile>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
    showToast('Profile preferences updated');
  };

  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'));

  const addReservation = async (res: CustomerReservation) => {
    await customerApi.submitReservation(res, res);
    setReservations((prev) => [res, ...prev]);
    const txn: CustomerTransaction = {
      id: `TXN-${Math.floor(88500 + Math.random() * 900)}`,
      description: `${res.roomName} (${res.id}) · ${res.nights} Nights`,
      date: '25 Dec 2026',
      method: res.paymentStatus === 'Paid' ? 'Telebirr' : 'Pay at Hotel',
      amountETB: res.totalETB,
      status: res.paymentStatus === 'Paid' ? 'Paid' : 'Pending',
      invoiceId: `INV-2026-${res.id.slice(-4)}`,
    };
    setTransactions((prev) => [txn, ...prev]);
    setInvoices((prev) => [
      {
        id: txn.invoiceId,
        bookingRef: res.id,
        issuedDate: '25 Dec 2026',
        dueDate: res.checkIn,
        status: txn.status,
        items: [{ label: `${res.roomName} (${res.nights} Nights)`, qty: res.nights, unitETB: Math.round(res.totalETB / res.nights) }],
        taxETB: Math.round(res.totalETB * 0.12),
        discountETB: 0,
        totalETB: res.totalETB,
      },
      ...prev,
    ]);
    showToast(`Reservation ${res.id} confirmed`);
  };

  const updateReservationStatus = (id: string, status: CustomerReservation['status']) => {
    setReservations((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    showToast(`Reservation ${id} → ${status}`);
  };

  const modifyReservationDates = (
    id: string,
    checkIn: string,
    checkOut: string,
    guests: number
  ) => {
    setReservations((prev) =>
      prev.map((r) => (r.id === id ? { ...r, checkIn, checkOut, guests } : r))
    );
    showToast(`Reservation ${id} dates updated`);
  };

  const addToCart = (item: Omit<CartEntry, 'quantity'>, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) {
        return prev.map((c) =>
          c.id === item.id ? { ...c, quantity: c.quantity + qty } : c
        );
      }
      return [...prev, { ...item, quantity: qty }];
    });
    showToast(`Added ${item.name} to cart`);
  };

  const updateCartQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.id === id ? { ...c, quantity: c.quantity + delta } : c))
        .filter((c) => c.quantity > 0)
    );
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((c) => c.id !== id));
  };

  const clearCart = () => setCart([]);

  const placeFoodOrder = async (
    fulfillment: 'delivery' | 'pickup',
    location: string,
    paymentMethod: SupportedPaymentMethod,
    discountETB: number
  ): Promise<CustomerOrder> => {
    const subtotalETB = cart.reduce((s, c) => s + c.priceETB * c.quantity, 0);
    const taxETB = Math.round((subtotalETB - discountETB) * 0.12);
    const totalETB = Math.max(0, subtotalETB - discountETB + taxETB);
    const newOrder: CustomerOrder = {
      id: `ORD-${Math.floor(5600 + Math.random() * 390)}`,
      fulfillment,
      items: cart.map((c) => ({
        id: c.id,
        name: c.name,
        quantity: c.quantity,
        priceETB: c.priceETB,
        image: c.image,
      })),
      subtotalETB,
      taxETB,
      discountETB,
      totalETB,
      createdAt: 'Just now',
      deliveryLocation: location,
      estimatedTime: fulfillment === 'delivery' ? '22 mins' : '15 mins',
      paymentStatus: paymentMethod === 'Pay at Hotel' ? 'Pending' : 'Paid',
      paymentMethod,
      status: 'Order Confirmed',
    };
    await customerApi.submitFoodOrder(newOrder, newOrder);
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setCartOpen(false);
    showToast(`Order ${newOrder.id} sent to Habesha Grand Kitchen`);
    return newOrder;
  };

  const cancelOrder = (id: string) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status: 'Cancelled' } : o)));
    showToast(`Order ${id} cancelled`);
  };

  const rateOrder = (id: string, stars: number) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, rated: stars } : o)));
    showToast(`Thank you for rating ${stars}★`);
  };

  const createRoomServiceRequest = async (
    req: Omit<RoomServiceRequest, 'id' | 'createdAt' | 'status'>
  ) => {
    const newReq: RoomServiceRequest = {
      ...req,
      id: `RS-${Math.floor(310 + Math.random() * 600)}`,
      createdAt: 'Just now',
      status: 'Pending',
    };
    await customerApi.submitRoomService(newReq, newReq);
    setRoomServiceRequests((prev) => [newReq, ...prev]);
    showToast(`Room service ${newReq.id} dispatched to Housekeeping`);
  };

  const bookHotelService = async (booking: Omit<HotelServiceBooking, 'id' | 'status'>) => {
    const newBooking: HotelServiceBooking = {
      ...booking,
      id: `SB-${Math.floor(110 + Math.random() * 880)}`,
      status: 'Confirmed',
    };
    await customerApi.submitServiceBooking(newBooking, newBooking);
    setServiceBookings((prev) => [newBooking, ...prev]);
    showToast(`${booking.serviceName} reserved for ${booking.date}`);
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const isFavorite = (id: string) => favorites.some((f) => f.id === id);

  const toggleFavorite = (entry: FavoriteEntry) => {
    setFavorites((prev) => {
      if (prev.some((f) => f.id === entry.id)) {
        showToast(`Removed ${entry.name} from favorites`);
        return prev.filter((f) => f.id !== entry.id);
      }
      showToast(`Saved ${entry.name} to favorites`);
      return [entry, ...prev];
    });
  };

  const addReview = async (rev: Omit<CustomerReview, 'id' | 'createdAt'>) => {
    const created: CustomerReview = {
      ...rev,
      id: `REV-${Math.floor(210 + Math.random() * 700)}`,
      createdAt: '25 Dec 2026',
    };
    await customerApi.submitReview(created, created);
    setReviews((prev) => [created, ...prev]);
    showToast('Review published — thank you!');
  };

  const editReview = (id: string, comment: string, overallRating: number) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === id ? { ...r, comment, overallRating } : r))
    );
    showToast('Review updated');
  };

  const createSupportTicket = async (
    ticket: Omit<SupportTicket, 'id' | 'createdAt' | 'status'>
  ) => {
    const created: SupportTicket = {
      ...ticket,
      id: `TKT-${Math.floor(420 + Math.random() * 550)}`,
      createdAt: 'Just now',
      status: 'Open',
    };
    await customerApi.submitSupportTicket(created, created);
    setSupportTickets((prev) => [created, ...prev]);
    showToast(`Support ticket ${created.id} submitted`);
  };

  const redeemPoints = (cost: number, rewardName: string) => {
    if (profile.availablePoints < cost) {
      showToast('Insufficient points for this reward');
      return;
    }
    setProfile((prev) => ({ ...prev, availablePoints: prev.availablePoints - cost }));
    showToast(`Redeemed "${rewardName}" (-${cost.toLocaleString()} pts)`);
  };

  return (
    <CustomerContext.Provider
      value={{
        isAuthenticated,
        loginCustomer,
        logoutCustomer,
        profile,
        updateProfile,
        language,
        setLanguage,
        theme,
        toggleTheme,
        searchQuery,
        setSearchQuery,
        reservations,
        addReservation,
        updateReservationStatus,
        modifyReservationDates,
        orders,
        placeFoodOrder,
        cancelOrder,
        rateOrder,
        cart,
        cartOpen,
        setCartOpen,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        roomServiceRequests,
        createRoomServiceRequest,
        hotelServices,
        serviceBookings,
        bookHotelService,
        transactions,
        invoices,
        notifications,
        markNotificationRead,
        markAllNotificationsRead,
        deleteNotification,
        favorites,
        toggleFavorite,
        isFavorite,
        reviews,
        addReview,
        editReview,
        supportTickets,
        createSupportTicket,
        redeemPoints,
        toast,
        showToast,
      }}
    >
      {children}
    </CustomerContext.Provider>
  );
};

export function useCustomer() {
  const ctx = useContext(CustomerContext);
  if (!ctx) {
    throw new Error('useCustomer must be used inside CustomerProvider');
  }
  return ctx;
}
