import { motion } from "framer-motion";
import { SERVICES, BUSINESS } from "../data/content";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
};

export default function Services() {
  return (
    <section id="services" className="services">
      <motion.div
        className="services-inner"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={container}
      >
        <div>
          <motion.span className="section-label" variants={fadeUp}>
            Servicios
          </motion.span>
          <motion.h2 className="section-title" variants={fadeUp}>
            Como quieras y donde quieras.<br />
            Nosotros llevamos la pizza.
          </motion.h2>
          <motion.div className="section-divider" variants={fadeUp} />

          <div className="services-list">
            {SERVICES.map((service) => (
              <motion.div key={service.number} className="service-item" variants={fadeUp}>
                <div className="service-number">{service.number}</div>
                <div>
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-desc">{service.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div className="services-cta cta-glow" variants={fadeUp}>
          <h3 className="services-cta-title">Tenes un evento?</h3>
          <p className="services-cta-text">
            Cumple, juntada, fiesta de empresa, casamiento, lo que se te ocurra. Escribinos y armamos algo a tu medida. Llevamos las pizzas, el horno, y las ganas.
          </p>
          <p className="services-cta-note">
            Pizza party desde 10 pizzas. Consulta sin compromiso.
          </p>
          <a
            href={BUSINESS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            CONSULTAR POR WHATSAPP
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
