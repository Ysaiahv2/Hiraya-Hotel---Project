import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./context/AuthContext";
import { BookingProvider } from "./context/BookingContext";
import ErrorBoundary from "./components/common/ErrorBoundary";
import ProtectedRoute from "./components/common/ProtectedRoute";

import PublicLayout from "./components/layout/PublicLayout";
import GuestLayout from "./components/layout/GuestLayout";
import AdminLayout from "./components/layout/AdminLayout";

import Home from "./pages/public/Home";
import Rooms from "./pages/public/Rooms";
import RoomDetails from "./pages/public/RoomDetails";
import About from "./pages/public/About";
import Contact from "./pages/public/Contact";
import Login from "./pages/public/Login";
import Register from "./pages/public/Register";
import ForgotPassword from "./pages/public/ForgotPassword";
import ResetPassword from "./pages/public/ResetPassword";

import GuestOverview from "./pages/guest/GuestOverview";
import BookRoom from "./pages/guest/BookRoom";
import ReservationHistory from "./pages/guest/ReservationHistory";
import Profile from "./pages/guest/Profile";

import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageRooms from "./pages/admin/ManageRooms";
import ManageRoomTypes from "./pages/admin/ManageRoomTypes";
import ManageReservations from "./pages/admin/ManageReservations";
import ManageGuests from "./pages/admin/ManageGuests";
import ManagePayments from "./pages/admin/ManagePayments";
import Reports from "./pages/admin/Reports";
import ManageAdmins from "./pages/admin/ManageAdmins";

import NotFound from "./pages/errors/NotFound";

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <BookingProvider>
          <BrowserRouter>
            <Toaster
              position="top-right"
              toastOptions={{
                style: {
                  fontFamily: "Montserrat, sans-serif",
                  fontSize: "14px",
                  background: "#FAF7F2",
                  color: "#1B1B1B",
                  border: "1px solid #4B1D3F1a",
                },
                success: { iconTheme: { primary: "#4B1D3F", secondary: "#E8D9C1" } },
              }}
            />
            <Routes>
              {/* Public site */}
              <Route element={<PublicLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/rooms" element={<Rooms />} />
                <Route path="/rooms/:id" element={<RoomDetails />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/reset-password" element={<ResetPassword />} />
              </Route>

              {/* Guest dashboard */}
              <Route
                element={
                  <ProtectedRoute>
                    <GuestLayout />
                  </ProtectedRoute>
                }
              >
                <Route path="/dashboard" element={<GuestOverview />} />
                <Route path="/dashboard/book" element={<BookRoom />} />
                <Route path="/dashboard/reservations" element={<ReservationHistory />} />
                <Route path="/dashboard/profile" element={<Profile />} />
              </Route>

              {/* Admin console */}
              <Route
                element={
                  <ProtectedRoute adminOnly>
                    <AdminLayout />
                  </ProtectedRoute>
                }
              >
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/rooms" element={<ManageRooms />} />
                <Route path="/admin/room-types" element={<ManageRoomTypes />} />
                <Route path="/admin/reservations" element={<ManageReservations />} />
                <Route path="/admin/guests" element={<ManageGuests />} />
                <Route path="/admin/payments" element={<ManagePayments />} />
                <Route path="/admin/reports" element={<Reports />} />
                <Route path="/admin/admins" element={<ManageAdmins />} />
              </Route>

              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </BookingProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}
