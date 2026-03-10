import { motion } from "framer-motion";
import { Flame, Crown, Sparkles } from "lucide-react";
import { SPECIALTIES } from "../data/content";

const icons: Record<string, React.ReactNode> = {
  flame: <Flame size={32} />,
  crown: <Crown size={32} />,
  sparkles: <Sparkles size={32} />,
};

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
};

export default function Specialties() {
  return (
    <section id="specialties" className="specialties">
      <motion.div
        className="specialties-inner"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={container}
      >
        <motion.span className="section-label" variants={fadeUp}>
          Lo Nuestro
        </motion.span>
        <motion.h2 className="section-title" variants={fadeUp}>
          Esto es lo que nos hace diferentes.<br />
          Y lo que te va a hacer volver.
        </motion.h2>
        <motion.div className="section-divider" variants={fadeUp} />

        <div className="specialties-grid">
          {SPECIALTIES.map((item) => (
            <motion.div
              key={item.title}
              className="specialty-card"
              variants={fadeUp}
              whileHover={{ y: -4 }}
            >
              <div className="specialty-icon">{icons[item.icon]}</div>
              <h3 className="specialty-title">{item.title}</h3>
              <span className="specialty-subtitle">{item.subtitle}</span>
              <p className="specialty-desc">{item.description}</p>
            </motion.div>
          ))}
        </div>

      </motion.div>

    </section>
  );
}
