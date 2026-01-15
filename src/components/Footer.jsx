import { Mail, Phone, MapPin, Linkedin } from 'lucide-react'
import './Footer.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#" className="footer-logo">
              <span className="logo-text">Compta</span>
              <span className="logo-accent">Concept</span>
            </a>
            <p className="footer-tagline">
              Automatisation et IA pour les cabinets comptables.
              Libérez du temps, gagnez en sérénité.
            </p>
          </div>

          <div className="footer-links">
            <h4 className="footer-title">Navigation</h4>
            <ul>
              <li><a href="#constat">Problème</a></li>
              <li><a href="#solution">Solution</a></li>
              <li><a href="#resultats">Résultats</a></li>
              <li><a href="#processus">Processus</a></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4 className="footer-title">Contact</h4>
            <ul>
              <li>
                <Mail size={16} />
                <a href="mailto:contact@compta-concept.fr">contact@compta-concept.fr</a>
              </li>
              <li>
                <Phone size={16} />
                <a href="tel:+33768638705">07 68 63 87 05</a>
              </li>
              <li>
                <MapPin size={16} />
                <span>Strasbourg, France</span>
              </li>
            </ul>
          </div>

          <div className="footer-social">
            <h4 className="footer-title">Suivez-nous</h4>
            <div className="social-links">
              <a href="https://www.linkedin.com/in/belondjo-bolankoko/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
                <Linkedin size={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-compliance">
          <p>Approche conforme aux usages et API officielles des logiciels comptables utilisés.</p>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Compta-Concept. Tous droits réservés.</p>
          <div className="footer-legal">
            <a href="#">Mentions légales</a>
            <a href="#">Politique de confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
