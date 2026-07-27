import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { MapPin, Phone, Mail } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 700));
    toast.success("Message sent. Our team will be in touch shortly.");
    reset();
  };

  return (
    <div className="container-hiraya py-20">
      <div className="text-center max-w-xl mx-auto mb-16">
        <p className="eyebrow mb-3">Get in Touch</p>
        <h1 className="section-heading">We'd love to hear from you</h1>
      </div>

      <div className="grid lg:grid-cols-5 gap-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-2 space-y-6"
        >
          {[
            { icon: MapPin, title: "Address", text: "Cavite State University, Soldiers Hills, Bacoor" },
            { icon: Phone, title: "Phone", text: "0991 271 174" },
            { icon: Mail, title: "Email", text: "inquiry@hirayahotel.com" },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="card-surface p-6 flex items-start gap-4">
              <div className="h-11 w-11 rounded-full bg-burgundy/10 flex items-center justify-center shrink-0">
                <Icon className="text-burgundy" size={18} />
              </div>
              <div>
                <p className="font-display text-lg text-burgundy font-semibold">{title}</p>
                <p className="font-body text-sm text-ink/60">{text}</p>
              </div>
            </div>
          ))}
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit(onSubmit)}
          className="lg:col-span-3 card-surface p-8 space-y-5"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="font-body text-xs font-semibold text-burgundy/70 mb-1.5 block">Full Name</label>
              <input className="input-field" placeholder="Your name" {...register("name", { required: "Name is required" })} />
              {errors.name && <p className="text-xs text-rose-700 mt-1">{errors.name.message}</p>}
            </div>
            <div>
              <label className="font-body text-xs font-semibold text-burgundy/70 mb-1.5 block">Email</label>
              <input
                className="input-field"
                placeholder="you@example.com"
                {...register("email", { required: "Email is required" })}
              />
              {errors.email && <p className="text-xs text-rose-700 mt-1">{errors.email.message}</p>}
            </div>
          </div>
          <div>
            <label className="font-body text-xs font-semibold text-burgundy/70 mb-1.5 block">Subject</label>
            <input className="input-field" placeholder="How can we help?" {...register("subject")} />
          </div>
          <div>
            <label className="font-body text-xs font-semibold text-burgundy/70 mb-1.5 block">Message</label>
            <textarea
              rows={5}
              className="input-field resize-none"
              placeholder="Tell us more..."
              {...register("message", { required: "Message is required" })}
            />
            {errors.message && <p className="text-xs text-rose-700 mt-1">{errors.message.message}</p>}
          </div>
          <button type="submit" disabled={isSubmitting} className="btn-primary">
            {isSubmitting ? "Sending…" : "Send Message"}
          </button>
        </motion.form>
      </div>
    </div>
  );
}
