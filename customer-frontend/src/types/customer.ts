export type CustomerLanguage = 'en' | 'am';
export type CustomerTheme = 'light' | 'dark';

export type MembershipTier = 'Silver' | 'Gold' | 'Platinum' | 'Diamond';

export interface CustomerProfile {
  id: string;
  role: 'customer';
  fullName: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  address: string;
  preferredLanguage: CustomerLanguage;
  membershipId: string;
  membershipTier: MembershipTier;
  availablePoints: number;
  lifetimePoints: number;
  nextTierPoints: number;
  createdAt: string;
  avatar: string;
  preferences: string[];
  emailVerified: boolean;
  phoneVerified: boolean;
  twoFactorEnabled: boolean;
}

export type ReservationStatus =
  | 'Confirmed'
  | 'Pending'
  | 'Checked-in'
  | 'Completed'
  | 'Cancelled';

export interface CustomerReservation {
  id: string;
  roomId: string;
  roomName: string;
  roomType: string;
  roomNumber?: string;
  roomImage: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  totalETB: number;
  paymentStatus: 'Paid' | 'Pending' | 'Partial';
  status: ReservationStatus;
  specialRequests?: string;
  qrPayload: string;
}

export type OrderTrackingStatus =
  | 'Order Placed'
  | 'Order Confirmed'
  | 'Preparing'
  | 'Ready'
  | 'Out for Delivery'
  | 'Delivered'
  | 'Cancelled';

export interface CustomerOrderItem {
  id: string;
  name: string;
  quantity: number;
  priceETB: number;
  image: string;
}

export interface CustomerOrder {
  id: string;
  fulfillment: 'delivery' | 'pickup';
  items: CustomerOrderItem[];
  subtotalETB: number;
  taxETB: number;
  discountETB: number;
  totalETB: number;
  createdAt: string;
  deliveryLocation: string;
  estimatedTime: string;
  paymentStatus: 'Paid' | 'Pending';
  paymentMethod: string;
  status: OrderTrackingStatus;
  rated?: number;
}

export type RoomServiceStatus =
  | 'Pending'
  | 'Accepted'
  | 'In Progress'
  | 'Completed'
  | 'Cancelled';

export interface RoomServiceRequest {
  id: string;
  roomNumber: string;
  serviceType: string;
  quantity: number;
  preferredTime: string;
  notes?: string;
  status: RoomServiceStatus;
  createdAt: string;
  priceETB: number;
  isComplimentary: boolean;
}

export interface HotelFacilityService {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  priceETB: number;
  durationLabel: string;
  available: boolean;
  enabledByManagement: boolean;
}

export interface HotelServiceBooking {
  id: string;
  serviceId: string;
  serviceName: string;
  date: string;
  time: string;
  participants: number;
  totalETB: number;
  status: 'Confirmed' | 'Pending' | 'Completed';
}

export type SupportedPaymentMethod =
  | 'Chapa'
  | 'Telebirr'
  | 'CBE'
  | 'Bank Transfer'
  | 'Visa/Mastercard'
  | 'Pay at Hotel';

export interface CustomerTransaction {
  id: string;
  description: string;
  date: string;
  method: SupportedPaymentMethod;
  amountETB: number;
  status: 'Paid' | 'Pending' | 'Refunded';
  invoiceId: string;
}

export interface CustomerInvoice {
  id: string;
  bookingRef: string;
  issuedDate: string;
  dueDate: string;
  status: 'Paid' | 'Pending' | 'Refunded';
  items: Array<{ label: string; qty: number; unitETB: number }>;
  taxETB: number;
  discountETB: number;
  totalETB: number;
}

export type NotificationCategory =
  | 'Reservation'
  | 'Check-in'
  | 'Payment'
  | 'Food Order'
  | 'Room Service'
  | 'Offer'
  | 'Loyalty'
  | 'Announcement';

export interface CustomerNotification {
  id: string;
  category: NotificationCategory;
  title: string;
  message: string;
  time: string;
  read: boolean;
  linkTo: string;
}

export interface CustomerReview {
  id: string;
  targetType: 'Room' | 'Food' | 'Service';
  targetName: string;
  referenceId: string;
  overallRating: number;
  roomRating: number;
  foodRating: number;
  serviceRating: number;
  cleanlinessRating: number;
  staffRating: number;
  valueRating: number;
  comment: string;
  createdAt: string;
  managementResponse?: string;
}

export interface SupportTicket {
  id: string;
  subject: string;
  category: 'Reservation' | 'Billing' | 'Room Issue' | 'Concierge' | 'Technical';
  message: string;
  status: 'Open' | 'In Progress' | 'Resolved';
  createdAt: string;
  lastReply?: string;
}

export interface FavoriteEntry {
  id: string;
  kind: 'room' | 'meal' | 'beverage' | 'service';
  name: string;
  subtitle: string;
  priceETB: number;
  image: string;
  available: boolean;
  route: string;
}

export interface CartEntry {
  id: string;
  name: string;
  priceETB: number;
  quantity: number;
  image: string;
  category: string;
}
