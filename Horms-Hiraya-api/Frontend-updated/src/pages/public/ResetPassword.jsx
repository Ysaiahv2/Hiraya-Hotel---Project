import { useRef } from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import authService from "../../services/authService";
import { useAuth } from "../../context/AuthContext";

export default function ResetPassword() {
  const navigate = useNavigate();
  const location = useLocation();
  const { setSession } = useAuth();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { token: location.state?.token || "" } });

  const password = watch("new_password");

  // Guards against a fast double-click firing two submits before React
  // re-renders the disabled button state. Without this, a duplicate
  // request can arrive after the token's already been consumed by the
  // first successful request, showing a stray "invalid token" toast
  // even though the reset itself succeeded.
  const submittingRef = useRef(false);

  const onSubmit = async (data) => {
    if (submittingRef.current) return;
    submittingRef.current = true;
    try {
      const result = await authService.resetPassword({
        token: data.token,
        new_password: data.new_password,
      });
      // Backend logs the user straight in with a fresh token after a
      // successful reset, so we can drop them right into their dashboard
      // instead of making them log in again.
      if (result?.access_token) {
        await setSession(result.access_token);
      }
      toast.success("Password updated! You're signed in.");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err?.response?.data?.detail || "That reset token is invalid or expired.");
    } finally {
      submittingRef.current = false;
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-cream px-6 py-16">
      <div className="w-full max-w-md card-surface p-8">
        <h1 className="font-display text-3xl font-semibold text-burgundy text-center mb-3">Set New Password</h1>
        <p className="font-body text-sm text-ink/60 text-center mb-8">
          Paste your reset token below along with your new password.
        </p>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="font-body text-xs font-semibold text-burgundy/70 mb-1.5 block">Reset Token</label>
            <input
              className="input-field font-mono text-xs"
              placeholder="Paste your reset token"
              {...register("token", { required: "Reset token is required" })}
            />
            {errors.token && <p className="text-xs text-rose-700 mt-1">{errors.token.message}</p>}
          </div>
          <div>
            <label className="font-body text-xs font-semibold text-burgundy/70 mb-1.5 block">New Password</label>
            <input
              type="password"
              className="input-field"
              placeholder="At least 8 characters"
              {...register("new_password", {
                required: "New password is required",
                minLength: { value: 8, message: "Password must be at least 8 characters" },
              })}
            />
            {errors.new_password && <p className="text-xs text-rose-700 mt-1">{errors.new_password.message}</p>}
          </div>
          <div>
            <label className="font-body text-xs font-semibold text-burgundy/70 mb-1.5 block">Confirm Password</label>
            <input
              type="password"
              className="input-field"
              placeholder="Re-enter new password"
              {...register("confirm_password", {
                required: "Please confirm your password",
                validate: (value) => value === password || "Passwords don't match",
              })}
            />
            {errors.confirm_password && <p className="text-xs text-rose-700 mt-1">{errors.confirm_password.message}</p>}
          </div>
          <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
            {isSubmitting ? "Updating…" : "Update Password"}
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