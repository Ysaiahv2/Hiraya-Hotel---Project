# Hiraya Hotel — Online Reservation Management System (Frontend)

React + Vite frontend for Hiraya Hotel, built with Tailwind CSS, React Router, Axios, Context API,
React Hook Form, React Hot Toast, Framer Motion, and Lucide icons — following the Hiraya brand
system (Cinzel / Cormorant Garamond / Montserrat, Burgundy #4B1D3F + Nude #E8D9C1 + Rose Smoke #D8A7B1).

## Getting started

```bash
npm install
cp .env.example .env   # point VITE_API_BASE_URL at your FastAPI backend
npm run dev
```

The app runs against `VITE_API_BASE_URL` (defaults to `http://localhost:8000/api`). If the backend
isn't reachable yet, every data-fetching page gracefully falls back to realistic mock data so the
full UI stays demoable end-to-end (rooms, reservations, guests, payments, reports).

## Structure

```
src/
  components/
    common/     Loading, Modal, Pagination, SearchBar, Filters, Table, StatusBadge,
                ProtectedRoute, ErrorBoundary, SocialIcons
    layout/     Navbar, Footer, Sidebar, PublicLayout, GuestLayout, AdminLayout
    rooms/      RoomCard
    booking/    RoomSearchBar, GuestSelector, BookingForm, BookingSummary, PaymentForm
  context/      AuthContext, BookingContext
  services/     api.js (axios instance) + authService, roomService, reservationService,
                guestService, paymentService, reportService
  hooks/        useRooms, useResource
  data/         mock fallback datasets
  pages/
    public/     Home, Rooms, RoomDetails, About, Contact, Login, Register, ForgotPassword
    guest/      GuestOverview, BookRoom, ReservationHistory, Profile
    admin/      AdminDashboard, ManageRooms, ManageRoomTypes, ManageReservations,
                ManageGuests, ManagePayments, Reports
    errors/     NotFound, ErrorPage
```

## Notes

- Auth: JWT-style token stored in `localStorage` (`hiraya_token`), attached via an Axios request
  interceptor; a 401 response interceptor clears the session and redirects to `/login`.
- Routing: `ProtectedRoute` guards `/dashboard/*` (any signed-in guest) and `/admin/*`
  (`user.role === "admin"` only).
- Booking flow: `BookingContext` carries search dates/guests, selected room, rate plan, and
  add-ons from `/rooms/:id` through to `/dashboard/book` (payment + confirmation).
- No backend code is included — this is frontend-only, wired to consume a FastAPI API.
