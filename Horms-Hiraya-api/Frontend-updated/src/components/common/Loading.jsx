import { motion } from "framer-motion";

export default function Loading({ label = "Loading", fullScreen = false }) {
  const content = (
    <div className="flex flex-col items-center justify-center gap-4 py-16">
      <motion.div
        className="h-10 w-10 rounded-full border-2 border-burgundy/20 border-t-burgundy"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 0.9, ease: "linear" }}
      />
      <p className="font-body text-xs tracking-[0.2em] uppercase text-burgundy/60">{label}</p>
    </div>
  );

  if (fullScreen) {
    return <div className="min-h-[60vh] flex items-center justify-center bg-cream">{content}</div>;
  }
  return content;
}
