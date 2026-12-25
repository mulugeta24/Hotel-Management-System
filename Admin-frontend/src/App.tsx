import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { AdminLogin } from './components/AdminLogin';
import { NewBookingModal } from './components/NewBookingModal';
import { Sidebar } from './components/Sidebar';
import { Topbar } from './components/Topbar';
import {
  diningOrdersData,
  guestsDirectory,
  initialMaintenanceTickets,
  initialNotifications,
  initialReservations,
  initialRooms,
  initialTasks,
  menuCatalogData,
  propertiesData,
} from './data/mockData';
import { DashboardPage } from './pages/DashboardPage';
import { DiningAndBarPage } from './pages/DiningAndBarPage';
import {
  GuestsPage,
  HousekeepingPage,
  MaintenancePage,
  ReservationsPage,
  RoomCalendarPage,
} from './pages/OperationsPages';
import {
  InventoryPage,
  OffersPage,
  PaymentsPage,
  ReportsPage,
  SettingsPage,
  SpaEventsPage,
  StaffPage,
} from './pages/ServicesAndManagementPages';
import type {
  DiningOrder,
  MaintenanceTicket,
  MenuCatalogItem,
  NavSectionId,
  NotificationItem,
  PriorityTask,
  PropertyOption,
  ReservationItem,
  ReservationStatus,
  RoomRecord,
} from './types/admin';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(
    () => sessionStorage.getItem('habesha_admin_auth') === 'true'
  );
  const [activeSection, setActiveSection] = useState<NavSectionId>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<PropertyOption>(propertiesData[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [reservations, setReservations] = useState<ReservationItem[]>(initialReservations);
  const [tasks, setTasks] = useState<PriorityTask[]>(initialTasks);
  const [rooms, setRooms] = useState<RoomRecord[]>(initialRooms);
  const [tickets, setTickets] = useState<MaintenanceTicket[]>(initialMaintenanceTickets);
  const [diningOrders, setDiningOrders] = useState<DiningOrder[]>(diningOrdersData);
  const [menuItems, setMenuItems] = useState<MenuCatalogItem[]>(menuCatalogData);
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const handleToggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const handleAddTask = (title: string) => {
    const next: PriorityTask = {
      id: `t-${Date.now()}`,
      title,
      assignee: 'Mulugeta A.',
      priority: 'Medium',
      completed: false,
    };
    setTasks((prev) => [next, ...prev]);
    showToast('Priority task added');
  };

  const handleCreateBooking = (newBooking: ReservationItem) => {
    setReservations((prev) => [newBooking, ...prev]);
    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        title: 'New Reservation Created',
        detail: `${newBooking.guestName} assigned to Room ${newBooking.roomNumber} (${newBooking.roomType}).`,
        time: 'Just now',
        unread: true,
        type: 'arrival',
      },
      ...prev,
    ]);
    showToast(`Reservation ${newBooking.id} created for ${newBooking.guestName}`);
  };

  const handleUpdateReservationStatus = (id: string, status: ReservationStatus) => {
    setReservations((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r))
    );
    showToast(`Reservation ${id} updated to ${status}`);
  };

  const handleQuickCheckIn = (id: string) => {
    setReservations((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r;
        const nextStatus: ReservationStatus =
          r.status === 'Confirmed' || r.status === 'Pending' ? 'Checked In' : 'Confirmed';
        showToast(`${r.guestName} marked as ${nextStatus}`);
        return { ...r, status: nextStatus };
      })
    );
  };

  const handleCycleHousekeeping = (roomNumber: string) => {
    const order: RoomRecord['housekeeping'][] = ['Dirty', 'In Progress', 'Clean', 'Inspected'];
    setRooms((prev) =>
      prev.map((room) => {
        if (room.number !== roomNumber) return room;
        const nextIdx = (order.indexOf(room.housekeeping) + 1) % order.length;
        const nextState = order[nextIdx];
        showToast(`Room ${room.number} housekeeping → ${nextState}`);
        return { ...room, housekeeping: nextState };
      })
    );
  };

  const handleToggleTicketStatus = (id: string) => {
    const order: MaintenanceTicket['status'][] = ['Open', 'In Progress', 'Resolved'];
    setTickets((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const nextStatus = order[(order.indexOf(t.status) + 1) % order.length];
        showToast(`Ticket ${t.id} → ${nextStatus}`);
        return { ...t, status: nextStatus };
      })
    );
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const handleAdvanceOrderStatus = (orderId: string) => {
    const orderFlow: DiningOrder['status'][] = ['Preparing', 'Served', 'Billed'];
    setDiningOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        const nextStatus = orderFlow[(orderFlow.indexOf(o.status) + 1) % orderFlow.length];
        showToast(`Order ${o.id} (${o.tableOrRoom}) → ${nextStatus}`);
        return { ...o, status: nextStatus };
      })
    );
  };

  const handleCreatePosOrder = (order: DiningOrder) => {
    setDiningOrders((prev) => [order, ...prev]);
    showToast(`POS Order ${order.id} sent to ${order.outlet}`);
  };

  const handleToggleMenuAvailability = (itemId: string) => {
    setMenuItems((prev) =>
      prev.map((item) => {
        if (item.id !== itemId) return item;
        const next = !item.available;
        showToast(`${item.name} marked ${next ? 'Available' : 'Sold Out'}`);
        return { ...item, available: next };
      })
    );
  };

  const handleRestockMenuItem = (itemId: string, delta: number) => {
    setMenuItems((prev) =>
      prev.map((item) => {
        if (item.id !== itemId) return item;
        showToast(`Restocked +${delta} ${item.unitLabel} of ${item.name}`);
        return { ...item, stockCount: item.stockCount + delta, available: true };
      })
    );
  };

  const handleLogout = () => {
    sessionStorage.removeItem('habesha_admin_auth');
    sessionStorage.removeItem('habesha_admin_email');
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return <AdminLogin onLoginSuccess={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="flex min-h-screen bg-[#FAF7F0] text-[#101614]">
      <Sidebar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        onLogout={handleLogout}
      />

      <div className="flex flex-1 flex-col min-w-0">
        <Topbar
          properties={propertiesData}
          selectedProperty={selectedProperty}
          onSelectProperty={(prop) => {
            setSelectedProperty(prop);
            showToast(`Switched property to ${prop.name}`);
          }}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          reservations={reservations}
          notifications={notifications}
          onMarkAllRead={handleMarkAllRead}
          onNavigate={setActiveSection}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        <main className="flex-1 px-4 py-6 sm:px-7 max-w-[1440px] w-full mx-auto">
          {activeSection === 'dashboard' && (
            <DashboardPage
              property={selectedProperty}
              reservations={reservations}
              tasks={tasks}
              diningOrders={diningOrders}
              onToggleTask={handleToggleTask}
              onAddTask={handleAddTask}
              onOpenNewBooking={() => setBookingModalOpen(true)}
              onNavigate={setActiveSection}
              onCheckInGuest={handleQuickCheckIn}
              onAdvanceOrderStatus={handleAdvanceOrderStatus}
            />
          )}

          {activeSection === 'reservations' && (
            <ReservationsPage
              reservations={reservations}
              searchQuery={searchQuery}
              onUpdateStatus={handleUpdateReservationStatus}
              onOpenNewBooking={() => setBookingModalOpen(true)}
            />
          )}

          {activeSection === 'calendar' && (
            <RoomCalendarPage rooms={rooms} reservations={reservations} />
          )}

          {activeSection === 'guests' && <GuestsPage guests={guestsDirectory} />}

          {activeSection === 'housekeeping' && (
            <HousekeepingPage rooms={rooms} onCycleHousekeeping={handleCycleHousekeeping} />
          )}

          {activeSection === 'maintenance' && (
            <MaintenancePage tickets={tickets} onToggleTicketStatus={handleToggleTicketStatus} />
          )}

          {(activeSection === 'dining' || activeSection === 'menu') && (
            <DiningAndBarPage
              initialTab={activeSection === 'menu' ? 'catalog' : 'orders'}
              orders={diningOrders}
              menuItems={menuItems}
              onAdvanceOrderStatus={handleAdvanceOrderStatus}
              onCreateOrder={handleCreatePosOrder}
              onToggleMenuAvailability={handleToggleMenuAvailability}
              onRestockMenuItem={handleRestockMenuItem}
            />
          )}
          {activeSection === 'spa' && <SpaEventsPage />}
          {activeSection === 'inventory' && <InventoryPage />}
          {activeSection === 'payments' && <PaymentsPage />}
          {activeSection === 'reports' && <ReportsPage />}
          {activeSection === 'staff' && <StaffPage />}
          {activeSection === 'offers' && <OffersPage />}
          {activeSection === 'settings' && <SettingsPage />}
        </main>
      </div>

      <NewBookingModal
        open={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        onCreateBooking={handleCreateBooking}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-2xl bg-[#062D26] border border-[#D4AF76]/30 px-4 py-3 text-[13px] font-semibold text-white shadow-xl">
          <CheckCircle2 className="h-4 w-4 text-[#D4AF76]" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
