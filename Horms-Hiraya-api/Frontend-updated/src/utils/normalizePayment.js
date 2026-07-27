// The backend now joins Payment -> Reservation -> Guest and exposes it as
// a nested "guest" object (see app/models.py Payment.guest property and
// payments_router.py's joinedload chain).
export function normalizePayment(apiPayment) {
  const guest = apiPayment.guest;
  return {
    id: apiPayment.payment_id,
    reservation: `#${apiPayment.reservation_id}`,
    guest: guest ? `${guest.first_name} ${guest.last_name}` : null,
    amount: Number(apiPayment.amount),
    method: apiPayment.payment_method,
    status: (apiPayment.payment_status || "").toLowerCase(),
    date: apiPayment.paid_at ? apiPayment.paid_at.slice(0, 10) : "—",
  };
}

export function normalizePaymentList(apiPayments) {
  return (apiPayments || []).map(normalizePayment);
}
