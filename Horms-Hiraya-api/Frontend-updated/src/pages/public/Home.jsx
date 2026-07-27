import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Wifi, Sparkles, ShieldCheck } from "lucide-react";
import RoomSearchBar from "../../components/booking/RoomSearchBar";
import RoomCard from "../../components/rooms/RoomCard";
import useRooms from "../../hooks/useRooms";
import Loading from "../../components/common/Loading";

const perks = [
  { icon: Sparkles, title: "Thoughtful Details", copy: "Every corner curated for comfort, from linens to lighting." },
  { icon: Wifi, title: "Effortless Stays", copy: "High-speed Wi-Fi, smart climate control, and seamless service." },
  { icon: ShieldCheck, title: "Trusted Hospitality", copy: "Secure bookings and a team dedicated to your peace of mind." },
];

export default function Home() {
  const { rooms, loading } = useRooms();

  return (
    <div>
      {/* Hero */}
      <section className="relative">
        <div className="relative h-[78vh] min-h-[560px] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1601918774946-25832a4be0d6?q=80&w=1600&auto=format&fit=crop"
            alt="Hiraya Hotel lobby at night"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/40 to-ink/80" />
          <div className="relative container-hiraya h-full flex flex-col items-center justify-center text-center">
            <motion.p
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-body text-xs tracking-[0.35em] uppercase text-rose mb-5"
            >
              Cavite State University, Soldiers Hills, Bacoor
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-5xl sm:text-6xl md:text-7xl font-semibold text-nude text-balance"
            >
              Welcome to Hiraya
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-body text-nude/80 max-w-xl mt-4 text-base sm:text-lg"
            >
              Experience timeless elegance, exceptional comfort, and unforgettable hospitality.
            </motion.p>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="container-hiraya -mt-14 relative z-10"
        >
          <RoomSearchBar />
        </motion.div>
      </section>

      {/* About */}
      <section className="container-hiraya py-24 grid md:grid-cols-2 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl overflow-hidden shadow-soft"
        >
          <img
            src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=1200&auto=format&fit=crop"
            alt="Hiraya Hotel entrance"
            className="w-full h-96 object-cover"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="eyebrow mb-3">About Hiraya</p>
          <h2 className="section-heading mb-6">A retreat built on dreams and aspirations</h2>
          <p className="font-body text-ink/70 leading-relaxed mb-4">
            At Hiraya Hotel, luxury is defined by thoughtful details, timeless elegance, and genuine hospitality.
            Inspired by the essence of Hiraya — dreams and aspirations — we offer a refined retreat where every
            guest enjoys exceptional comfort, sophisticated accommodations, and personalized service.
          </p>
          <p className="font-body text-ink/70 leading-relaxed mb-8">
            Whether for business or leisure, every stay is designed to be effortless, memorable, and truly
            extraordinary.
          </p>
          <Link to="/about" className="btn-secondary">Discover Our Story</Link>
        </motion.div>
      </section>

      {/* Perks */}
      <section className="bg-nude-light bg-[#F3EADC] py-20">
        <div className="container-hiraya">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="eyebrow mb-3">Make Every Stay Unforgettable</p>
            <h2 className="section-heading">Comfort, elegance, and thoughtful hospitality</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-8">
            {perks.map(({ icon: Icon, title, copy }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-2xl p-8 text-center shadow-soft"
              >
                <div className="h-14 w-14 rounded-full bg-burgundy/10 flex items-center justify-center mx-auto mb-5">
                  <Icon className="text-burgundy" size={24} />
                </div>
                <h3 className="font-display text-2xl text-burgundy font-semibold mb-2">{title}</h3>
                <p className="font-body text-sm text-ink/60">{copy}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Rooms */}
      <section className="container-hiraya py-24">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="eyebrow mb-3">Our Accommodations</p>
          <h2 className="section-heading">Rooms designed for every kind of stay</h2>
        </div>

        {loading ? (
          <Loading label="Preparing rooms" />
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {rooms.slice(0, 6).map((room, i) => (
              <RoomCard key={room.id} room={room} index={i} />
            ))}
          </div>
        )}

        <div className="text-center mt-14">
          <Link to="/rooms" className="btn-primary">View All Rooms</Link>
        </div>
      </section>
    </div>
  );
}
