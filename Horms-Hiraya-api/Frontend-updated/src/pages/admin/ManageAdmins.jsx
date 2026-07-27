import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { UserPlus } from "lucide-react";
import { adminService } from "../../services/reservationService";

// This closes the "how do I create a new admin account?" gap — it used to
// require a raw SQL insert. Only an existing admin can reach this page
// (route is behind AdminLayout's ProtectedRoute), and the backend endpoint
// itself also requires an admin token, so this can't be used to
// self-escalate from a guest account.
export default function ManageAdmins() {
  const [created, setCreated] = useState([]);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { role: "Admin" } });

  const onSubmit = async (data) => {
    try {
      const admin = await adminService.createAdmin(data);
      setCreated((prev) => [admin, ...prev]);
      toast.success(`Admin account created for ${admin.full_name}.`);
      reset({ full_name: "", email: "", password: "", role: "Admin" });
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Couldn't create this admin account.");
    }
  };

  return (
    <div>
      <h1 className="font-display text-3xl font-semibold text-burgundy mb-8">Manage Admins</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <form onSubmit={handleSubmit(onSubmit)} className="lg:col-span-2 card-surface p-6 space-y-5">
          <h3 className="font-display text-2xl font-semibold text-burgundy flex items-center gap-2">
            <UserPlus size={22} /> New Admin Account
          </h3>

          <div>
            <label className="font-body text-xs font-semibold text-burgundy/70 mb-1.5 block">Full Name</label>
            <input
              className="input-field"
              placeholder="Juan Dela Cruz"
              {...register("full_name", { required: "Full name is required" })}
            />
            {errors.full_name && <p className="text-xs text-rose-700 mt-1">{errors.full_name.message}</p>}
          </div>

          <div>
            <label className="font-body text-xs font-semibold text-burgundy/70 mb-1.5 block">Email</label>
            <input
              className="input-field"
              placeholder="admin@hiraya.com"
              {...register("email", { required: "Email is required" })}
            />
            {errors.email && <p className="text-xs text-rose-700 mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <label className="font-body text-xs font-semibold text-burgundy/70 mb-1.5 block">Temporary Password</label>
            <input
              type="password"
              className="input-field"
              placeholder="At least 8 characters"
              {...register("password", {
                required: "Password is required",
                minLength: { value: 8, message: "Password must be at least 8 characters" },
              })}
            />
            {errors.password && <p className="text-xs text-rose-700 mt-1">{errors.password.message}</p>}
          </div>

          <div>
            <label className="font-body text-xs font-semibold text-burgundy/70 mb-1.5 block">Role</label>
            <select className="input-field" {...register("role")}>
              <option value="Admin">Admin</option>
              <option value="Super Admin">Super Admin</option>
            </select>
          </div>

          <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
            {isSubmitting ? "Creating…" : "Create Admin Account"}
          </button>
        </form>

        <div className="card-surface p-6">
          <h4 className="font-display text-lg font-semibold text-burgundy mb-4">Created This Session</h4>
          {created.length === 0 ? (
            <p className="font-body text-sm text-ink/50">New admin accounts you create will appear here.</p>
          ) : (
            <ul className="space-y-3">
              {created.map((a) => (
                <li key={a.admin_id} className="font-body text-sm border-b border-burgundy/10 pb-3 last:border-0">
                  <p className="font-semibold text-burgundy">{a.full_name}</p>
                  <p className="text-ink/60">{a.email}</p>
                  <p className="text-ink/40 text-xs">{a.role}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
