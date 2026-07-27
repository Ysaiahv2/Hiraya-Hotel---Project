import { motion } from "framer-motion";
import { Sparkles, HeartHandshake, Gem } from "lucide-react";

const values = [
  { icon: Sparkles, title: "Timeless Elegance", copy: "Design and details inspired by classic hospitality, refined for today." },
  { icon: HeartHandshake, title: "Genuine Hospitality", copy: "A team devoted to anticipating what makes your stay effortless." },
  { icon: Gem, title: "Exceptional Comfort", copy: "Every room considered, from linens to lighting to the last detail." },
];

export default function About() {
  return (
    <div>
      <section className="relative h-[46vh] min-h-[360px] flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1584132967334-10e028bd69f7?q=80&w=1600&auto=format&fit=crop"
          alt="Hiraya Hotel interior"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink/60" />
        <div className="relative text-center px-6">
          <p className="font-body text-xs tracking-[0.35em] uppercase text-rose mb-4">Our Story</p>
          <h1 className="font-display text-5xl sm:text-6xl font-semibold text-nude">About Hiraya</h1>
        </div>
      </section>

      <section className="container-hiraya py-24 grid md:grid-cols-2 gap-14 items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="eyebrow mb-3">Dreams and Aspirations</p>
          <h2 className="section-heading mb-6">Inspired by the meaning of Hiraya</h2>
          <p className="font-body text-ink/70 leading-relaxed mb-4">
            At Hiraya Hotel, luxury is defined by thoughtful details, timeless elegance, and genuine hospitality.
            Inspired by the essence of Hiraya — dreams and aspirations — we offer a refined retreat where every
            guest enjoys exceptional comfort, sophisticated accommodations, and personalized service.
          </p>
          <p className="font-body text-ink/70 leading-relaxed">
            Whether for business or leisure, every stay is designed to be effortless, memorable, and truly
            extraordinary. Nestled near Cavite State University in Soldiers Hills, Bacoor, Hiraya is a quiet
            sanctuary built for the modern traveler.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl overflow-hidden shadow-soft"
        >
          <img
            src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=1200&auto=format&fit=crop"
            alt="Hiraya lounge"
            className="w-full h-[26rem] object-cover"
          />
        </motion.div>
      </section>

      <section className="bg-nude-light bg-[#F3EADC] py-20">
        <div className="container-hiraya">
          <div className="text-center max-w-xl mx-auto mb-14">
            <p className="eyebrow mb-3">What We Stand For</p>
            <h2 className="section-heading">The Hiraya promise</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-8">
            {values.map(({ icon: Icon, title, copy }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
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
    </div>
  );
}
