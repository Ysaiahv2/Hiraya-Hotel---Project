import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import authService from "../../services/authService";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [resetToken, setResetToken] = useState(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  // Prevents a fast double-click from firing two requests. Each request
  // generates a brand-new token and overwrites the previous one in the
  // database, so a duplicate click can silently invalidate a token that
  // was already displayed on screen.
  const submittingRef = useRef(false);

  const onSubmit = async (data) => {
    if (submittingRef.current) return;
    submittingRef.current = true;
    try {
      const result = await authService.forgotPassword(data);
      // There's no email/SMTP integration in this project, so the backend
      // returns the reset token directly instead of emailing it. This is a
      // documented shortcut — clearly shown here rather than hidden, so it
      // isn't mistaken for a real email being sent.
      if (result?.reset_token) {
        setResetToken(result.reset_token);
      } else {
        toast.success(result?.message || "If that account exists, a reset link is on its way.");
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      submittingRef.current = false;
    }
  };

  if (resetToken) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-cream px-6 py-16">
        <div className="w-full max-w-md card-surface p-8">
          <h1 className="font-display text-3xl font-semibold text-burgundy text-center mb-3">Reset Token Generated</h1>
          <p className="font-body text-sm text-ink/60 text-center mb-6">
            This project doesn't send real emails, so here's your reset token directly. It expires in 30 minutes.
          </p>
          <div className="bg-nude/40 border border-burgundy/10 rounded-xl p-4 mb-6 break-all font-mono text-xs text-burgundy">
            {resetToken}
          </div>
          <button
            onClick={() => navigate("/reset-password", { state: { token: resetToken } })}
            className="btn-primary w-full"
          >
            Continue to Reset Password
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-cream px-6 py-16">
      <div className="w-full max-w-md card-surface p-8">
        <h1 className="font-display text-3xl font-semibold text-burgundy text-center mb-3">Reset Password</h1>
        <p className="font-body text-sm text-ink/60 text-center mb-8">
          Enter the email tied to your account and we'll generate a reset token.
        </p>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <input className="input-field" placeholder="Email" {...register("email", { required: "Email is required" })} />
            {errors.email && <p className="text-xs text-rose-700 mt-1">{errors.email.message}</p>}
          </div>
          <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
            {isSubmitting ? "Sending…" : "Send Reset Link"}
          </button>
        </form>
        <p className="text-center font-body text-sm text-ink/60 mt-6">
          <Link to="/login" className="text-burgundy underline underline-offset-4 decoration-rose">
            Back to Login
          </Link>
        </p>
      </div>
    </div>
  );
}