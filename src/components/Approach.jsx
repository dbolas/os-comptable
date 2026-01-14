import { Target, Puzzle, Users } from 'lucide-react'
import './Approach.css'

const principles = [
  {
    icon: Target,
    text: 'Partir des taches reellement chronophages'
  },
  {
    icon: Puzzle,
    text: 'Deployer une premiere brique utile, puis ajuster'
  },
  {
    icon: Users,
    text: 'Laisser les equipes garder le controle'
  }
]

export default function Approach() {
  return (
    <section id="approche" className="section approach-section">
      <div className="container">
        <span className="section-badge">L'approche</span>
        <h2 className="section-title">
          Une automatisation progressive, pensee pour l'adoption
        </h2>

        <p className="approach-intro">
          Contrairement aux solutions "cle en main" complexes, notre approche repose sur des principes simples :
        </p>

        <div className="principles-grid">
          {principles.map((principle, index) => (
            <div key={index} className="principle-card">
              <div className="principle-icon">
                <principle.icon size={28} />
              </div>
              <p className="principle-text">{principle.text}</p>
            </div>
          ))}
        </div>

        <div className="approach-conclusion">
          <p>
            <strong>Nous automatisons uniquement ce qui a du sens.</strong>
            <br />
            Le reste reste humain.
          </p>
        </div>
      </div>
    </section>
  )
}
