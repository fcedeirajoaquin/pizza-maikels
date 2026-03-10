import { motion } from "framer-motion";
import { STATS, ABOUT_TEXT } from "../data/content";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
};

export default function About() {
  return (
    <section id="about" className="about">
      <motion.div
        className="about-inner"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={container}
      >
        <motion.div className="about-text" variants={fadeUp}>
          <span className="section-label">Quienes Somos</span>
          <h2 className="section-title">{ABOUT_TEXT.intro}</h2>
          <div className="section-divider" />
          {ABOUT_TEXT.paragraphs.map((p, i) => (
            <motion.p key={i} variants={fadeUp}>{p}</motion.p>
          ))}
        </motion.div>

        <div className="about-right">
          <motion.div className="about-stats" variants={container}>
            {STATS.map((stat) => (
              <motion.div key={stat.label} className="stat-card" variants={fadeUp}>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div className="about-callout" variants={fadeUp}>
            <p className="about-callout-text">
              "Hacemos pizza porque nos encanta comer pizza. Asi de simple."
            </p>
            <span className="about-callout-author">- El equipo Maikels</span>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
