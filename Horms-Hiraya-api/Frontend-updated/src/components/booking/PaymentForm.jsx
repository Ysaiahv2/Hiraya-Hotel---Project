import { useForm } from "react-hook-form";
import { CreditCard, Lock } from "lucide-react";
import toast from "react-hot-toast";

export default function PaymentForm({ amount, onSubmit }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const submit = async (data) => {
    try {
      await onSubmit?.(data);
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Payment could not be processed.");
    }
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="card-surface p-6 space-y-5">
      <div className="flex items-center gap-2 text-burgundy">
        <CreditCard size={18} />
        <h3 className="font-display text-2xl font-semibold">Payment Details</h3>
      </div>

      <div>
        <label className="font-body text-xs font-semibold text-burgundy/70 mb-1.5 block">Name on Card</label>
        <input
          className="input-field"
          placeholder="Juan Dela Cruz"
          {...register("cardName", { required: "Name on card is required" })}
        />
        {errors.cardName && <p className="text-xs text-rose-700 mt-1">{errors.cardName.message}</p>}
      </div>

      <div>
        <label className="font-body text-xs font-semibold text-burgundy/70 mb-1.5 block">Card Number</label>
        <input
          className="input-field"
          placeholder="1234 5678 9012 3456"
          maxLength={19}
          {...register("cardNumber", {
            required: "Card number is required",
            pattern: { value: /^[\d\s]{16,19}$/, message: "Enter a valid card number" },
          })}
        />
        {errors.cardNumber && <p className="text-xs text-rose-700 mt-1">{errors.cardNumber.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="font-body text-xs font-semibold text-burgundy/70 mb-1.5 block">Expiry</label>
          <input
            className="input-field"
            placeholder="MM/YY"
            {...register("expiry", { required: "Required", pattern: { value: /^\d{2}\/\d{2}$/, message: "MM/YY" } })}
          />
          {errors.expiry && <p className="text-xs text-rose-700 mt-1">{errors.expiry.message}</p>}
        </div>
        <div>
          <label className="font-body text-xs font-semibold text-burgundy/70 mb-1.5 block">CVV</label>
          <input
            className="input-field"
            placeholder="123"
            maxLength={4}
            {...register("cvv", { required: "Required", minLength: { value: 3, message: "Min 3 digits" } })}
          />
          {errors.cvv && <p className="text-xs text-rose-700 mt-1">{errors.cvv.message}</p>}
        </div>
      </div>

      <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
        {isSubmitting ? "Processing…" : `Pay ₱${Number(amount || 0).toLocaleString()}`}
      </button>
      <p className="flex items-center justify-center gap-1.5 text-xs text-ink/40 font-body">
        <Lock size={12} /> Payments are encrypted and securely processed.
      </p>
    </form>
  );
}
