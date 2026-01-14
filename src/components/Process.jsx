import { Search, Target, Settings, CheckCircle } from 'lucide-react'
import './Process.css'

const phases = [
  {
    icon: Search,
    number: '1',
    title: 'Diagnostic cible',
    description: 'Analyse rapide des taches repetitives et des points de friction reels.'
  },
  {
    icon: Target,
    number: '2',
    title: 'Choix d\'une brique prioritaire',
    description: 'Une seule automatisation testee, a fort impact humain.'
  },
  {
    icon: Settings,
    number: '3',
    title: 'Mise en place & ajustements',
    description: 'Deploiement progressif, tests en conditions reelles.'
  },
  {
    icon: CheckCircle,
    number: '4',
    title: 'Bilan & decision',
    description: 'Le cabinet decide librement de poursuivre... ou non.'
  }
]

export default function Process() {
  return (
    <section id="processus" className="section process-section">
      <div className="container">
        <div className="process-header">
          <span className="process-badge">Comment se deroule la phase pilote</span>
          <h2 className="section-title">Un accompagnement simple, en 4 etapes</h2>
        </div>

        <div className="timeline">
          {phases.map((phase, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-marker">
                <span className="phase-number">{phase.number}</span>
              </div>
              <div className="timeline-content">
                <div className="phase-icon">
                  <phase.icon size={24} />
                </div>
                <h3 className="phase-title">{phase.title}</h3>
                <p className="phase-description">{phase.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="process-note">
          <p><strong>Aucune obligation apres la phase pilote.</strong></p>
        </div>
      </div>
    </section>
  )
}
