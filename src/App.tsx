import { motion } from "framer-motion";
import { useScrollProgress } from "./hooks/useScrollProgress";
import GrainOverlay from "./components/GrainOverlay";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Specialties from "./components/Specialties";
import Services from "./components/Services";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

export default function App() {
  const { progress, scrolled } = useScrollProgress();

  return (
    <>
      <motion.div
        className="scroll-progress"
        style={{ scaleX: progress }}
      />
      <GrainOverlay />
      <Navbar scrolled={scrolled} />
      <main>
        <Hero />
        <About />
        <Specialties />
        <Services />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
