import { ArrowRight, Calendar } from 'lucide-react'
import './CTA.css'

export default function CTA() {
  return (
    <section id="contact" className="section cta-section">
      <div className="container">
        <div className="cta-card">
          <div className="cta-content">
            <h2 className="cta-title">
              Prêt à libérer du temps pour vos équipes ?
            </h2>
            <p className="cta-description">
              Réservez un appel de 30 minutes avec un expert pour discuter
              des besoins spécifiques de votre cabinet et découvrir comment
              OS Comptable peut vous aider.
            </p>
            <div className="cta-features">
              <div className="cta-feature">
                <Calendar size={20} />
                <span>Appel de 30 min</span>
              </div>
              <div className="cta-feature">
                <span>Diagnostic personnalisé</span>
              </div>
              <div className="cta-feature">
                <span>Gratuit et sans engagement</span>
              </div>
            </div>
          </div>
          <div className="cta-action">
            <a href="#" className="btn btn-primary btn-xl">
              Parler de votre cabinet avec un expert
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
