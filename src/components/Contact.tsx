import { motion } from "framer-motion";
import { Clock, MapPin, MessageCircle, Instagram, Facebook } from "lucide-react";
import { BUSINESS, SCHEDULE } from "../data/content";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
};

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <motion.div
        className="contact-inner"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={container}
      >
        <motion.span className="section-label" variants={fadeUp}>
          Encontranos
        </motion.span>
        <motion.h2 className="section-title" variants={fadeUp}>
          Veni a conocernos.<br />
          O mejor, pedi y te la llevamos.
        </motion.h2>
        <motion.div className="section-divider" variants={fadeUp} />

        <div className="contact-grid">
          <motion.div className="contact-card" variants={fadeUp}>
            <Clock size={24} className="contact-card-icon" />
            <h3 className="contact-card-title">Horarios</h3>
            <p className="contact-card-note">De miercoles a domingo, a la noche. Porque la buena pizza se come de noche.</p>
            <div className="schedule-list">
              {SCHEDULE.map((s) => (
                <div
                  key={s.day}
                  className={`schedule-row${s.hours === "Cerrado" ? " closed" : ""}`}
                >
                  <span className="day">{s.day}</span>
                  <span className="hours">{s.hours}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div className="contact-card" variants={fadeUp}>
            <MapPin size={24} className="contact-card-icon" />
            <h3 className="contact-card-title">Donde estamos</h3>
            <p className="contact-card-note">San Miguel, Buenos Aires. Si estas en la zona, seguro alguien ya te hablo de nosotros.</p>
            <a
              href={BUSINESS.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ display: "inline-flex", fontSize: "0.75rem", padding: "0.6rem 1.2rem", marginTop: "0.5rem" }}
            >
              VER EN GOOGLE MAPS
            </a>
          </motion.div>

          <motion.div className="contact-card" variants={fadeUp}>
            <MessageCircle size={24} className="contact-card-icon" />
            <h3 className="contact-card-title">Hablemos</h3>
            <p className="contact-card-note">Para pedir, consultar precios, armar un evento o simplemente decirnos lo buena que estuvo la pizza.</p>
            <div className="contact-links">
              <a
                href={BUSINESS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                <MessageCircle size={16} /> WhatsApp
              </a>
              <a
                href={BUSINESS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                <Instagram size={16} /> @pizza.maikels
              </a>
              <a
                href={BUSINESS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                <Facebook size={16} /> Pizza Maikels
              </a>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
