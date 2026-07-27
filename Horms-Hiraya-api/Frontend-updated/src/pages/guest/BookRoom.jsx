import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useBooking } from "../../context/BookingContext";
import { reservationService, paymentService } from "../../services/reservationService";
import BookingSummary from "../../components/booking/BookingSummary";

const PAYMENT_METHODS = ["Cash", "GCash", "Bank Transfer", "Credit Card"];

export default function BookRoom() {
  const navigate = useNavigate();
  const { search, selectedRoom, selectedRate, addOns, nights, setSelectedRoom, setSelectedRate, setAddOns } =
    useBooking();
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({ defaultValues: { payment_method: "Cash" } });

  const paymentMethod = watch("payment_method");

  if (!selectedRoom) {
    return (
      <div className="card-surface p-12 text-center">
        <h2 className="font-display text-3xl text-burgundy font-semibold mb-3">No room selected yet</h2>
        <p className="font-body text-ink/60 mb-6">
          Choose a room from the Rooms page first, then come back here to complete your booking.
        </p>
        <Link to="/rooms" className="btn-primary">Browse Rooms</Link>
      </div>
    );
  }

  const totalGuests = search.rooms[0] ? search.rooms[0].adults + search.rooms[0].children : 1;
  const total = (selectedRate?.price ?? selectedRoom.price) * nights + addOns.reduce((s, a) => s + a.price, 0);

  const onSubmit = async (formData) => {
    setSubmitting(true);
    try {
      // total_price is included so the reservation's stored price snapshot
      // matches what the guest is actually being charged (base room price +
      // add-ons) — add-ons don't have a backend table yet, so this is the
      // only way that cost gets recorded anywhere.
      const reservation = await reservationService.createReservation({
        room_id: selectedRoom.id,
        check_in: search.checkIn,
        check_out: search.checkOut,
        number_of_guests: totalGuests,
        special_requests: formData.special_requests || null,
        total_price: total,
      });

      await paymentService.createPayment({
        reservation_id: reservation.reservation_id,
        payment_method: formData.payment_method,
        amount: total,
        transaction_reference: formData.transaction_reference || null,
      });

      toast.success(`Booking confirmed! Reference: ${reservation.booking_reference}`);
      setSelectedRoom(null);
      setSelectedRate(null);
      setAddOns([]);
      navigate("/dashboard/reservations");
    } catch (err) {
      // Surface the real backend error instead of pretending it worked —
      // e.g. "Room is not available" if it was already booked.
      toast.error(err?.response?.data?.detail || "We couldn't complete your booking. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h1 className="font-display text-3xl font-semibold text-burgundy mb-8">Complete Your Booking</h1>
      <div className="grid lg:grid-cols-3 gap-8">
        <form onSubmit={handleSubmit(onSubmit)} className="lg:col-span-2 card-surface p-6 space-y-5">
          <h3 className="font-display text-2xl font-semibold text-burgundy">Booking Details</h3>

          <div>
            <label className="font-body text-xs font-semibold text-burgundy/70 mb-1.5 block">
              Special Requests (optional)
            </label>
            <textarea
              rows={3}
              className="input-field resize-none"
              placeholder="Late check-in, extra pillows, etc."
              {...register("special_requests")}
            />
          </div>

          <div>
            <label className="font-body text-xs font-semibold text-burgundy/70 mb-1.5 block">Payment Method</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {PAYMENT_METHODS.map((method) => (
                <label
                  key={method}
                  className={`text-center rounded-xl border px-3 py-3 cursor-pointer font-body text-sm transition-colors ${
                    paymentMethod === method
                      ? "border-burgundy bg-burgundy text-nude"
                      : "border-burgundy/20 text-burgundy hover:bg-nude/40"
                  }`}
                >
                  <input type="radio" value={method} className="hidden" {...register("payment_method")} />
                  {method}
                </label>
              ))}
            </div>
          </div>

          {paymentMethod !== "Cash" && (
            <div>
              <label className="font-body text-xs font-semibold text-burgundy/70 mb-1.5 block">
                Transaction Reference {paymentMethod === "Credit Card" ? "(last 4 digits, etc.)" : ""}
              </label>
              <input
                className="input-field"
                placeholder={paymentMethod === "GCash" ? "GCash reference number" : "Reference number"}
                {...register("transaction_reference", { required: "Reference is required for this method" })}
              />
              {errors.transaction_reference && (
                <p className="text-xs text-rose-700 mt-1">{errors.transaction_reference.message}</p>
              )}
            </div>
          )}

          <p className="font-body text-xs text-ink/40">
            {paymentMethod === "Cash"
              ? "Pay in cash upon arrival at the front desk."
              : "Payments are recorded as paid immediately once confirmed here — this matches the current backend behavior for all methods."}
          </p>

          <button type="submit" disabled={submitting} className="btn-primary w-full">
            {submitting ? "Confirming…" : `Confirm Booking — ₱${total.toLocaleString()}`}
          </button>
        </form>

        <BookingSummary search={search} room={selectedRoom} rate={selectedRate} addOns={addOns} nights={nights} />
      </div>
    </div>
  );
}
