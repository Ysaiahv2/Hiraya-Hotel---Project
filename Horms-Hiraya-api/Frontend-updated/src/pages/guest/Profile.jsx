import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";
import { guestService } from "../../services/reservationService";

export default function Profile() {
  const { user, setUser } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      first_name: user?.first_name || "",
      last_name: user?.last_name || "",
      email: user?.email || "",
      phone: user?.phone || "",
    },
  });

  const onSubmit = async (data) => {
    try {
      const updated = await guestService.updateProfile(data);
      setUser((u) => ({ ...u, ...updated }));
      toast.success("Profile updated successfully.");
    } catch (err) {
      toast.error(err?.response?.data?.detail || err.message || "Profile updates aren't available yet.");
    }
  };

  return (
    <div>
      <h1 className="font-display text-3xl font-semibold text-burgundy mb-8">My Profile</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="card-surface p-8 max-w-2xl space-y-5">
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="font-body text-xs font-semibold text-burgundy/70 mb-1.5 block">First Name</label>
            <input className="input-field" {...register("first_name", { required: "Required" })} />
            {errors.first_name && <p className="text-xs text-rose-700 mt-1">{errors.first_name.message}</p>}
          </div>
          <div>
            <label className="font-body text-xs font-semibold text-burgundy/70 mb-1.5 block">Last Name</label>
            <input className="input-field" {...register("last_name", { required: "Required" })} />
            {errors.last_name && <p className="text-xs text-rose-700 mt-1">{errors.last_name.message}</p>}
          </div>
        </div>

        <div>
          <label className="font-body text-xs font-semibold text-burgundy/70 mb-1.5 block">Email</label>
          <input type="email" className="input-field" {...register("email", { required: "Required" })} />
          {errors.email && <p className="text-xs text-rose-700 mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <label className="font-body text-xs font-semibold text-burgundy/70 mb-1.5 block">Phone</label>
          <input className="input-field" {...register("phone")} />
        </div>

        <div className="pt-2">
          <button type="submit" disabled={isSubmitting} className="btn-primary">
            {isSubmitting ? "Saving…" : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}
