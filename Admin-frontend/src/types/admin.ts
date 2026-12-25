export type NavSectionId =
  | 'dashboard'
  | 'reservations'
  | 'calendar'
  | 'guests'
  | 'housekeeping'
  | 'maintenance'
  | 'dining'
  | 'menu'
  | 'spa'
  | 'inventory'
  | 'payments'
  | 'reports'
  | 'staff'
  | 'offers'
  | 'settings';

export type ReservationStatus = 'Confirmed' | 'Pending' | 'Checked In' | 'Checked Out' | 'Cancelled';

export type RoomStatusType = 'Occupied' | 'Available' | 'Cleaning' | 'Repairs';

export interface PropertyOption {
  id: string;
  name: string;
  location: string;
  thumbnail: string;
  totalRooms: number;
  revenueETB: number;
  occupancyPct: number;
  checkIns: number;
  checkOuts: number;
}

export interface ReservationItem {
  id: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  guestAvatar: string;
  roomNumber: string;
  roomType: string;
  roomImage: string;
  arrivalTime: string;
  checkInDate: string;
  checkOutDate: string;
  nights: number;
  guestsCount: number;
  totalAmountETB: number;
  status: ReservationStatus;
  paymentStatus: 'Paid' | 'Deposit' | 'Unpaid';
  specialRequest?: string;
  vipTier?: 'Gold' | 'Platinum' | 'Standard';
}

export interface PriorityTask {
  id: string;
  title: string;
  roomRef?: string;
  assignee: string;
  priority: 'High' | 'Medium' | 'Low';
  completed: boolean;
}

export interface RoomRecord {
  number: string;
  floor: number;
  type: 'Deluxe' | 'Suite' | 'Twin' | 'Presidential';
  status: RoomStatusType;
  housekeeping: 'Clean' | 'Dirty' | 'In Progress' | 'Inspected';
  rateETB: number;
  currentGuest?: string;
  attendant: string;
  image: string;
}

export interface GuestProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  nationality: string;
  avatar: string;
  vipTier: 'Platinum' | 'Gold' | 'Silver';
  staysCount: number;
  totalSpentETB: number;
  lastStay: string;
  preferences: string[];
}

export interface MaintenanceTicket {
  id: string;
  roomNumber: string;
  category: 'HVAC' | 'Plumbing' | 'Electrical' | 'Furniture' | 'IT / Smart TV';
  issue: string;
  priority: 'Urgent' | 'High' | 'Normal';
  status: 'Open' | 'In Progress' | 'Resolved';
  reportedAt: string;
  assignedTo: string;
}

export interface DiningOrder {
  id: string;
  outlet: 'Zuri Rooftop Bar' | 'In-Room Dining' | 'Saffron Fine Dining' | 'Lobby Whiskey Lounge' | 'Poolside Bar';
  tableOrRoom: string;
  category: 'Food' | 'Alcohol & Bar' | 'Food & Bar Combo';
  itemsSummary: string;
  amountETB: number;
  status: 'Preparing' | 'Served' | 'Billed';
  time: string;
  serverName: string;
}

export interface MenuCatalogItem {
  id: string;
  name: string;
  category: 'Ethiopian & Grill' | 'International Dining' | 'Wine & Champagne' | 'Spirits & Whiskey' | 'Cocktails & Tej';
  outlet: string;
  priceETB: number;
  isAlcoholic: boolean;
  abv?: string;
  stockCount: number;
  unitLabel: string;
  available: boolean;
  image: string;
  tag?: string;
}

export interface SpaEventBooking {
  id: string;
  title: string;
  category: 'Spa & Wellness' | 'Conference' | 'Private Dining';
  clientName: string;
  timeSlot: string;
  guests: number;
  revenueETB: number;
  status: 'Confirmed' | 'In Session' | 'Upcoming';
}

export interface InventoryItem {
  id: string;
  name: string;
  category: 'Linens' | 'Amenities' | 'F&B Cellar' | 'Housekeeping';
  stock: number;
  minThreshold: number;
  unit: string;
  lastRestocked: string;
}

export interface PaymentTransaction {
  id: string;
  guestName: string;
  reservationId: string;
  method: 'Visa •••• 4821' | 'Telebirr' | 'Bank Transfer' | 'Corporate Invoice';
  amountETB: number;
  date: string;
  status: 'Settled' | 'Pending' | 'Refunded';
}

export interface StaffMember {
  id: string;
  name: string;
  role: string;
  department: 'Front Office' | 'Housekeeping' | 'F&B' | 'Engineering' | 'Management';
  shift: 'Morning (06:00–14:00)' | 'Afternoon (14:00–22:00)' | 'Night (22:00–06:00)';
  status: 'On Duty' | 'Break' | 'Off Duty';
  avatar: string;
}

export interface OfferCampaign {
  id: string;
  title: string;
  code: string;
  discount: string;
  channel: 'Direct Website' | 'Corporate' | 'Loyalty App';
  redemptions: number;
  active: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  time: string;
  unread: boolean;
  type: 'arrival' | 'alert' | 'payment';
}
