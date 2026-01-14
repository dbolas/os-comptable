import { FileText, Search, Clock } from 'lucide-react'
import './Problem.css'

const problems = [
  {
    icon: FileText,
    title: 'Saisie manuelle interminable',
    description: 'Factures et pieces clients recues sur plusieurs canaux, a retraiter manuellement chaque jour.'
  },
  {
    icon: Search,
    title: 'Relances et recherches sans fin',
    description: 'Documents manquants, emails, portails clients... une perte de temps constante.'
  },
  {
    icon: Clock,
    title: 'Pression des echeances fiscales',
    description: 'Dates a surveiller, risques d\'oubli, stress inutile pour les equipes.'
  }
]

export default function Problem() {
  return (
    <section id="constat" className="section problem-section">
      <div className="container">
        <span className="section-badge">Le constat</span>
        <h2 className="section-title">
          Vos equipes passent encore leurs journees a...
        </h2>

        <div className="problems-grid">
          {problems.map((problem, index) => (
            <div key={index} className="problem-card">
              <div className="problem-icon">
                <problem.icon size={32} />
              </div>
              <h3 className="problem-title">{problem.title}</h3>
              <p className="problem-description">{problem.description}</p>
            </div>
          ))}
        </div>

        <div className="problem-conclusion">
          <p>
            Pendant ce temps, <strong>vos clients attendent du conseil</strong>, pas de la saisie.
          </p>
          <p className="problem-pilot-note">
            Ce sont precisement ces problematiques que nous testons actuellement avec nos cabinets pilotes.
          </p>
        </div>
      </div>
    </section>
  )
}
