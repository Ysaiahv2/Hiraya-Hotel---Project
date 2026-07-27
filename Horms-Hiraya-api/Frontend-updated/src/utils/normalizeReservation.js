// The backend's ReservationResponse only has room_id (not a room name) —
// that's still fine to show as a fallback. total_price is now a snapshot
// stored on the reservation at booking time (room.price_per_night * nights),
// so it's available even without a separate Payment lookup. Reservations
// created before this field existed will have total_price = null and still
// show "—" — that's expected for old rows only.
export function normalizeReservation(apiReservation) {
  return {
    id: apiReservation.booking_reference || `RES-${apiReservation.reservation_id}`,
    room: `Room #${apiReservation.room_id}`,
    checkIn: apiReservation.check_in,
    checkOut: apiReservation.check_out,
    guests: `${apiReservation.number_of_guests} guest${apiReservation.number_of_guests > 1 ? "s" : ""}`,
    status: (apiReservation.status || "").toLowerCase().replace(/\s+/g, "-"),
    total: apiReservation.total_price != null ? Number(apiReservation.total_price) : null,
    raw: apiReservation,
  };
}

export function normalizeReservationList(apiReservations) {
  return (apiReservations || []).map(normalizeReservation);
}

// Admin table needs a "guest" column — now populated from the real nested
// guest object the backend joins in (see reservations_router.py).
export function normalizeAdminReservation(apiReservation) {
  const base = normalizeReservation(apiReservation);
  const guest = apiReservation.guest;
  return {
    ...base,
    guest: guest ? `${guest.first_name} ${guest.last_name}` : `Guest #${apiReservation.guest_id}`,
  };
}

export function normalizeAdminReservationList(apiReservations) {
  return (apiReservations || []).map(normalizeAdminReservation);
}
