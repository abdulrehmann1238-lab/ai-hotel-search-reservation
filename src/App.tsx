import React from 'react';
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import { DemoProvider } from './context/DemoContext';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { StayAssistant } from './components/StayAssistant';
import { AdminLayout } from './components/AdminLayout';

import { LandingPage } from './pages/LandingPage';
import { SearchPage } from './pages/SearchPage';
import { HotelDetailPage } from './pages/HotelDetailPage';
import { ComparePage } from './pages/ComparePage';
import { CheckoutPage } from './pages/CheckoutPage';
import { ConfirmationPage } from './pages/ConfirmationPage';
import { AccountPage } from './pages/AccountPage';
import { SignInPage, HelpPage } from './pages/AuthPages';

import { AdminOverview } from './pages/admin/AdminOverview';
import { AdminReservations } from './pages/admin/AdminReservations';
import { AdminHotels } from './pages/admin/AdminHotels';
import { AdminGuests } from './pages/admin/AdminGuests';
import { AdminVerification } from './pages/admin/AdminVerification';
import { AdminPayments } from './pages/admin/AdminPayments';
import { AdminReports } from './pages/admin/AdminReports';
import { AdminSettings } from './pages/admin/AdminSettings';

const CustomerShell: React.FC = () => (
  <div className="min-h-screen flex flex-col">
    <Navbar />
    <main className="flex-1">
      <Outlet />
    </main>
    <Footer />
    <StayAssistant />
  </div>
);

const AdminShell: React.FC = () => (
  <AdminLayout>
    <Outlet />
  </AdminLayout>
);

export function App() {
  return (
    <DemoProvider>
      <LoadingScreen />
      <BrowserRouter>
        <Routes>
          {/* Customer Routes */}
          <Route element={<CustomerShell />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/explore" element={<SearchPage isExplore />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/hotel/:id" element={<HotelDetailPage />} />
            <Route path="/compare" element={<ComparePage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/booking-confirmation" element={<ConfirmationPage />} />
            <Route path="/my-account" element={<AccountPage />} />
            <Route path="/my-account/bookings" element={<AccountPage />} />
            <Route path="/my-account/verification" element={<AccountPage />} />
            <Route path="/my-account/profile" element={<AccountPage />} />
            <Route path="/sign-in" element={<SignInPage />} />
            <Route path="/register" element={<SignInPage isRegister />} />
            <Route path="/help" element={<HelpPage />} />
          </Route>

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminShell />}>
            <Route index element={<AdminOverview />} />
            <Route path="reservations" element={<AdminReservations />} />
            <Route path="hotels" element={<AdminHotels />} />
            <Route path="guests" element={<AdminGuests />} />
            <Route path="verification" element={<AdminVerification />} />
            <Route path="payments" element={<AdminPayments />} />
            <Route path="reports" element={<AdminReports />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </DemoProvider>
  );
}

export default App;
