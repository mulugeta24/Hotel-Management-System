/**
 * Typed Customer API Integration Layer
 * ------------------------------------------------------------
 * Connects the authenticated Customer Portal (/customer/*) to the
 * Node.js backend (default: http://localhost:4000/api/customer/*).
 *
 * Missing Backend Endpoints (documented for backend completion):
 * - POST   /api/auth/customer/login
 * - POST   /api/auth/customer/register
 * - GET    /api/customer/profile
 * - PATCH  /api/customer/profile
 * - GET    /api/customer/reservations
 * - POST   /api/customer/reservations
 * - PATCH  /api/customer/reservations/:id
 * - GET    /api/customer/orders
 * - POST   /api/customer/orders
 * - GET    /api/customer/room-service
 * - POST   /api/customer/room-service        -> syncs to Housekeeping/Maintenance
 * - GET    /api/customer/services
 * - POST   /api/customer/services/book
 * - GET    /api/customer/payments
 * - POST   /api/customer/payments/verify     -> verifies Chapa/Telebirr/CBE/Card
 * - GET    /api/customer/invoices
 * - GET    /api/customer/notifications
 * - POST   /api/customer/reviews
 * - POST   /api/customer/support
 */

const API_BASE =
  (import.meta as { env?: Record<string, string> }).env?.VITE_API_URL ||
  'http://localhost:4000';

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
  fallback?: T
): Promise<{ data: T; fromBackend: boolean }> {
  try {
    const token = sessionStorage.getItem('habesha_customer_token');
    const res = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(options.headers || {}),
      },
    });

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const data = (await res.json()) as T;
    return { data, fromBackend: true };
  } catch {
    if (fallback !== undefined) {
      return { data: fallback, fromBackend: false };
    }
    throw new Error(`Backend request failed for ${path}`);
  }
}

export const customerApi = {
  checkHealth: () => apiRequest<{ status: string }>('/api/health'),
  submitReservation: <T,>(payload: unknown, fallback: T) =>
    apiRequest<T>(
      '/api/customer/reservations',
      { method: 'POST', body: JSON.stringify(payload) },
      fallback
    ),
  submitFoodOrder: <T,>(payload: unknown, fallback: T) =>
    apiRequest<T>(
      '/api/customer/orders',
      { method: 'POST', body: JSON.stringify(payload) },
      fallback
    ),
  submitRoomService: <T,>(payload: unknown, fallback: T) =>
    apiRequest<T>(
      '/api/customer/room-service',
      { method: 'POST', body: JSON.stringify(payload) },
      fallback
    ),
  submitServiceBooking: <T,>(payload: unknown, fallback: T) =>
    apiRequest<T>(
      '/api/customer/services/book',
      { method: 'POST', body: JSON.stringify(payload) },
      fallback
    ),
  verifyPayment: <T,>(payload: unknown, fallback: T) =>
    apiRequest<T>(
      '/api/customer/payments/verify',
      { method: 'POST', body: JSON.stringify(payload) },
      fallback
    ),
  submitReview: <T,>(payload: unknown, fallback: T) =>
    apiRequest<T>(
      '/api/customer/reviews',
      { method: 'POST', body: JSON.stringify(payload) },
      fallback
    ),
  submitSupportTicket: <T,>(payload: unknown, fallback: T) =>
    apiRequest<T>(
      '/api/customer/support',
      { method: 'POST', body: JSON.stringify(payload) },
      fallback
    ),
};
