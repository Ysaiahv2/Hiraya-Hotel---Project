import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { useAuth } from "../../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const from = location.state?.from?.pathname || "/dashboard";

  const onSubmit = async (data) => {
    try {
      // Same endpoint handles both Guest and Admin login — the backend
      // checks the admins table first, then guests, and returns the role.
      const user = await login({ email: data.email, password: data.password });
      navigate(user?.role === "admin" ? "/admin" : from, { replace: true });
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Invalid credentials. Please try again.");
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center bg-cream px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md card-surface p-8"
      >
        <p className="font-logo text-burgundy text-lg tracking-wide text-center mb-1">HIRAYA</p>
        <h1 className="font-display text-3xl font-semibold text-burgundy text-center mb-8">Login Your Account</h1>
        <p className="text-center font-body text-xs text-ink/50 -mt-4 mb-6">
          One login for both guests and hotel staff.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <input
              type="email"
              className="input-field"
              placeholder="Email"
              {...register("email", { required: "Email is required" })}
            />
            {errors.email && <p className="text-xs text-rose-700 mt-1">{errors.email.message}</p>}
          </div>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              className="input-field pr-12"
              placeholder="Password"
              {...register("password", { required: "Password is required" })}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-burgundy/50"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
            {errors.password && <p className="text-xs text-rose-700 mt-1">{errors.password.message}</p>}
          </div>

          <div className="flex items-center justify-between text-sm font-body">
            <Link to="/register" className="text-burgundy hover:text-ink underline underline-offset-4 decoration-rose">
              Sign Up
            </Link>
            <Link to="/forgot-password" className="text-burgundy/70 hover:text-ink">
              Forgot password?
            </Link>
          </div>

          <label className="flex items-start gap-3 text-xs font-body text-ink/60">
            <input type="checkbox" className="mt-0.5" {...register("consent", { required: true })} />
            I give my consent to personal data processing and confirm that I have read the Terms and policies and
            the Privacy policy.
          </label>
          {errors.consent && <p className="text-xs text-rose-700 -mt-3">Consent is required to continue.</p>}

          <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
            {isSubmitting ? "Signing in…" : "Login"}
          </button>
        </form>

        <div className="flex items-center gap-3 my-6">
          <div className="h-px flex-1 bg-burgundy/15" />
          <span className="font-body text-xs text-ink/40">Or Continue With</span>
          <div className="h-px flex-1 bg-burgundy/15" />
        </div>

        <button
          type="button"
          onClick={() => toast("Google sign-in isn't connected yet.", { icon: "🔧" })}
          className="mx-auto h-11 w-11 rounded-full border border-burgundy/20 flex items-center justify-center font-display text-burgundy hover:bg-nude/50 transition-colors"
          aria-label="Continue with Google"
        >
          G
        </button>
      </motion.div>
    </div>
  );
}
