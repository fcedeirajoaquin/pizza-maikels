import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { TESTIMONIALS } from "../data/content";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
};

export default function Testimonials() {
  return (
    <section id="testimonials" className="testimonials">
      <motion.div
        className="testimonials-inner"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={container}
      >
        <motion.span className="section-label" variants={fadeUp}>
          Lo que dicen
        </motion.span>
        <motion.h2 className="section-title" variants={fadeUp}>
          No lo decimos nosotros.<br />
          Lo dicen ellos.
        </motion.h2>
        <motion.div className="section-divider" variants={fadeUp} />

        <motion.div className="rating-badge" variants={fadeUp}>
          <span className="rating-badge-value">9.4</span>
          <div>
            <div className="testimonial-stars" style={{ marginBottom: 2 }}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={14} fill="currentColor" />
              ))}
            </div>
            <span className="rating-badge-label">Google Reviews - 44 resenas</span>
          </div>
        </motion.div>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((review) => (
            <motion.div
              key={review.name}
              className="testimonial-card"
              variants={fadeUp}
              whileHover={{ y: -4 }}
            >
              <div className="testimonial-stars">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="testimonial-text">"{review.text}"</p>
              <span className="testimonial-name">{review.name}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
