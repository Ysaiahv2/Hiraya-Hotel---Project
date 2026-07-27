import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { useAuth } from "../../context/AuthContext";

export default function Register() {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      await registerUser(data);
      navigate("/dashboard");
    } catch (err) {
      toast.error(err?.response?.data?.detail || "We couldn't create your account. Please try again.");
    }
  };

  return (
    <div className="min-h-[90vh] flex items-center justify-center bg-cream px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-lg card-surface p-8"
      >
        <p className="font-logo text-burgundy text-lg tracking-wide text-center mb-1">HIRAYA</p>
        <h1 className="font-display text-3xl font-semibold text-burgundy text-center mb-8">Sign Up</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <input className="input-field" placeholder="First name" {...register("first_name", { required: "Required" })} />
              {errors.first_name && <p className="text-xs text-rose-700 mt-1">{errors.first_name.message}</p>}
            </div>
            <div>
              <input className="input-field" placeholder="Last name" {...register("last_name", { required: "Required" })} />
              {errors.last_name && <p className="text-xs text-rose-700 mt-1">{errors.last_name.message}</p>}
            </div>
          </div>

          <div className="flex gap-3">
            <span className="input-field w-24 flex items-center justify-center gap-1 shrink-0">🇵🇭 +63</span>
            <input
              className="input-field"
              placeholder="Phone number"
              {...register("phone", { required: "Phone number is required" })}
            />
          </div>
          {errors.phone && <p className="text-xs text-rose-700 -mt-3">{errors.phone.message}</p>}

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
              {...register("password", { required: "Password is required", minLength: { value: 8, message: "Minimum 8 characters" } })}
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

          <label className="flex items-start gap-3 text-xs font-body text-ink/60">
            <input type="checkbox" className="mt-0.5" {...register("consent", { required: true })} />
            I give my consent to personal data processing and confirm that I have read the Terms and policies and
            the Privacy policy.
          </label>
          {errors.consent && <p className="text-xs text-rose-700 -mt-3">Consent is required to continue.</p>}

          <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
            {isSubmitting ? "Creating account…" : "Sign Up"}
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
          className="mx-auto h-11 w-11 rounded-full border border-burgundy/20 flex items-center justify-center font-display text-burgundy hover:bg-nude/50 transition-colors block"
          aria-label="Continue with Google"
        >
          G
        </button>

        <p className="text-center font-body text-sm text-ink/60 mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-burgundy underline underline-offset-4 decoration-rose">
            Log in
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
