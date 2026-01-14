import { ArrowRight } from 'lucide-react'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <span>Phase pilote</span>
          </div>

          <h1 className="hero-title">
            Testez une automatisation comptable <span className="highlight">a echelle humaine</span>, sans risque
          </h1>

          <p className="hero-subtitle">
            Nous accompagnons actuellement un nombre tres limite de cabinets comptables
            dans une phase pilote d'automatisation des taches repetitives,
            <strong> sans modifier leurs outils coeur</strong>.
          </p>

          <p className="hero-note">
            Objectif : reduire la charge mentale des equipes et liberer du temps,
            progressivement et sans rupture.
          </p>

          <div className="hero-cta">
            <a href="#contact" className="btn btn-primary btn-lg">
              Candidater a la phase pilote
              <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
