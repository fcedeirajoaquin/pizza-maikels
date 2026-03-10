import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { BUSINESS } from "../data/content";

export default function WhatsAppButton() {
  return (
    <motion.a
      href={BUSINESS.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-btn whatsapp-pulse"
      aria-label="WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 20, delay: 1.5 }}
    >
      <MessageCircle size={28} />
    </motion.a>
  );
}
