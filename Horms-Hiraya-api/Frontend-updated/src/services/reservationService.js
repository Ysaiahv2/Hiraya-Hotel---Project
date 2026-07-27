import api from "./api";

export const reservationService = {
  createReservation: (payload) => api.post("/reservations/", payload).then((res) => res.data),
  getReservations: () => api.get("/reservations/").then((res) => res.data),
  getMyReservations: () => api.get("/reservations/").then((res) => res.data),
  getReservation: (id) => api.get(`/reservations/${id}`).then((res) => res.data),

  // Admin-only status transitions (Pending -> Confirmed -> Checked In -> Checked Out, or Cancelled)
  updateReservation: (id, payload) => api.patch(`/reservations/${id}/status`, payload).then((res) => res.data),

  // Available to the owning guest (only from Pending/Confirmed) or an admin
  cancelReservation: (id, reason) =>
    api.patch(`/reservations/${id}/cancel`, { cancellation_reason: reason || null }).then((res) => res.data),
};

export const adminService = {
  createAdmin: (payload) => api.post("/auth/register/admin", payload).then((res) => res.data),
};

export const guestService = {
  getGuests: () => api.get("/guests/").then((res) => res.data),
  getGuest: (id) => api.get(`/guests/${id}`).then((res) => res.data),
  // No hard delete on the backend — deactivating preserves reservation/payment history.
  deactivateGuest: (id) => api.patch(`/guests/${id}/status`, { status: "Inactive" }).then((res) => res.data),
  reactivateGuest: (id) => api.patch(`/guests/${id}/status`, { status: "Active" }).then((res) => res.data),
  updateProfile: (payload) => api.put("/guests/me", payload).then((res) => res.data),
  getMyProfile: () => api.get("/guests/me").then((res) => res.data),
};

export const paymentService = {
  createPayment: (payload) => api.post("/payments/", payload).then((res) => res.data),
  getPayments: () => api.get("/payments/").then((res) => res.data),
  refundPayment: (id) => api.patch(`/payments/${id}/refund`).then((res) => res.data),
};

export const reportService = {
  getOverview: () => api.get("/reports/overview").then((res) => res.data),
};
