import React, { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ConciergeDock, ScrollProgressBar } from './components/ConciergeDock';
import { CustomerProvider, useCustomer } from './context/CustomerContext';
import { CustomerLayout } from './layouts/CustomerLayout';
import { AboutPage } from './pages/AboutPage';
import { BookingPage } from './pages/BookingPage';
import { ContactPage } from './pages/ContactPage';
import { BookRoom } from './pages/customer/BookRoom';
import { CustomerDashboard } from './pages/customer/Dashboard';
import { CustomerFavorites } from './pages/customer/Favorites';
import { CustomerHotelServices } from './pages/customer/HotelServices';
import { CustomerInvoices } from './pages/customer/Invoices';
import { CustomerNotifications } from './pages/customer/Notifications';
import { CustomerOrders } from './pages/customer/Orders';
import { CustomerPayments } from './pages/customer/Payments';
import { CustomerProfilePage } from './pages/customer/Profile';
import { CustomerReservations } from './pages/customer/Reservations';
import { CustomerRestaurant } from './pages/customer/Restaurant';
import { CustomerReviews } from './pages/customer/Reviews';
import { CustomerRewards } from './pages/customer/Rewards';
import { CustomerRoomService } from './pages/customer/RoomService';
import { CustomerSettings } from './pages/customer/Settings';
import { CustomerSupport } from './pages/customer/Support';
import { DiningPage } from './pages/DiningPage';
import { EventsPage } from './pages/EventsPage';
import { ExperiencesPage } from './pages/ExperiencesPage';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { Home } from './pages/Home';
import { LoginPage } from './pages/LoginPage';
import { OffersPage } from './pages/OffersPage';
import { PaymentsCheckoutPage } from './pages/PaymentsCheckoutPage';
import { RegisterPage } from './pages/RegisterPage';
import { RoomDetailPage } from './pages/RoomDetailPage';
import { RoomsPage } from './pages/RoomsPage';
import { ServicesPage } from './pages/ServicesPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
};

const ProtectedCustomerRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useCustomer();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
};

const AppRoutes: React.FC = () => {
  const { pathname } = useLocation();
  const isCustomerPortal = pathname.startsWith('/customer');

  return (
    <>
      {!isCustomerPortal && <ScrollProgressBar />}
      <ScrollToTop />
      <Routes>
        {/* Existing Public Website Routes (untouched) */}
        <Route path="/" element={<Home />} />
        <Route path="/rooms" element={<RoomsPage />} />
        <Route path="/rooms/:id" element={<RoomDetailPage />} />
        <Route path="/dining" element={<DiningPage />} />
        <Route path="/facilities" element={<FacilitiesPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/experiences" element={<ExperiencesPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/offers" element={<OffersPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/payments" element={<PaymentsCheckoutPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Authenticated Customer Dashboard Routes */}
        <Route
          path="/customer"
          element={
            <ProtectedCustomerRoute>
              <CustomerLayout />
            </ProtectedCustomerRoute>
          }
        >
          <Route index element={<Navigate to="/customer/dashboard" replace />} />
          <Route path="dashboard" element={<CustomerDashboard />} />
          <Route path="reservations" element={<CustomerReservations />} />
          <Route path="book-room" element={<BookRoom />} />
          <Route path="restaurant" element={<CustomerRestaurant />} />
          <Route path="orders" element={<CustomerOrders />} />
          <Route path="room-service" element={<CustomerRoomService />} />
          <Route path="services" element={<CustomerHotelServices />} />
          <Route path="favorites" element={<CustomerFavorites />} />
          <Route path="payments" element={<CustomerPayments />} />
          <Route path="invoices" element={<CustomerInvoices />} />
          <Route path="rewards" element={<CustomerRewards />} />
          <Route path="notifications" element={<CustomerNotifications />} />
          <Route path="reviews" element={<CustomerReviews />} />
          <Route path="support" element={<CustomerSupport />} />
          <Route path="profile" element={<CustomerProfilePage />} />
          <Route path="settings" element={<CustomerSettings />} />
        </Route>

        <Route path="*" element={<Home />} />
      </Routes>
      {!isCustomerPortal && <ConciergeDock />}
    </>
  );
};

export function App() {
  return (
    <CustomerProvider>
      <AppRoutes />
    </CustomerProvider>
  );
}

export default App;
