import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-cream px-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-md"
      >
        <p className="eyebrow mb-4">Page unavailable</p>
        <h1 className="font-display text-8xl font-semibold text-burgundy mb-4">404</h1>
        <p className="font-body text-ink/70 mb-8">
          This corridor of Hiraya Hotel doesn't exist. The page you're looking for may have been moved or never
          built.
        </p>
        <Link to="/" className="btn-primary">
          Return Home
        </Link>
      </motion.div>
    </div>
  );
}
