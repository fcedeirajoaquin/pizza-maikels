import { Instagram, Facebook } from "lucide-react";
import { BUSINESS } from "../data/content";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <img src="/logo-maikels.png" alt="Pizza Maikels" className="footer-logo-img" />
        </div>
        <span className="footer-copy">
          {new Date().getFullYear()} Pizza Maikels. Todos los derechos reservados.
        </span>
        <div className="footer-socials">
          <a href={BUSINESS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <Instagram size={20} />
          </a>
          <a href={BUSINESS.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <Facebook size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
