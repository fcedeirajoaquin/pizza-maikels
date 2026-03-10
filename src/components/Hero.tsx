import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { BUSINESS } from "../data/content";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.8, ease: "easeOut" as const },
  }),
};

export default function Hero() {
  const lines = BUSINESS.tagline.split("\n");
  const { scrollY } = useScroll();
  const imgScale = useTransform(scrollY, [0, 600], [1, 1.1]);

  return (
    <section id="hero" className="hero">
      {/* Image — full height, right side */}
      <motion.div
        className="hero-image"
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, delay: 0.1 }}
      >
        <motion.img
          src="/pizza-hero.png"
          alt="Pizza Maikels - porcion con queso fundido"
          className="hero-img"
          style={{ scale: imgScale }}
        />
        <div className="hero-image-overlay" />
      </motion.div>

      {/* Text side */}
      <div className="hero-inner">
        <motion.div
          className="hero-content"
          initial="hidden"
          animate="visible"
        >
          {/* Logo small */}
          <motion.img
            src="/logo-maikels.png"
            alt="Maikels"
            className="hero-logo"
            variants={fadeUp}
            custom={0}
          />

          <motion.h1 className="hero-title" variants={fadeUp} custom={1}>
            {lines.map((line, i) => (
              <span key={i} className={i === 1 ? "highlight" : ""}>
                {line}
              </span>
            ))}
          </motion.h1>

          <motion.p className="hero-subtitle" variants={fadeUp} custom={2}>
            {BUSINESS.description}
          </motion.p>

          <motion.div className="hero-buttons" variants={fadeUp} custom={3}>
            <a
              href={BUSINESS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              PEDIR AHORA
            </a>
            <a href="#specialties" className="btn-secondary">
              VER MENU
            </a>
          </motion.div>

          <motion.div className="hero-location" variants={fadeUp} custom={4}>
            {BUSINESS.badge}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="hero-scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span>SCROLL</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown size={18} />
        </motion.div>
      </motion.div>
    </section>
  );
}
