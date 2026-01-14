import { FolderOpen, Brain, Clock, Search } from 'lucide-react'
import './Solution.css'

const features = [
  {
    icon: FolderOpen,
    title: 'Centralisation documentaire',
    status: 'brique pilote',
    description: 'Regrouper automatiquement les pieces clients des leur arrivee, avec validation simple par les equipes.'
  },
  {
    icon: Brain,
    title: 'Pre-classement intelligent',
    status: 'en test',
    description: 'Structurer les documents pour faciliter leur traitement ulterieur.'
  },
  {
    icon: Clock,
    title: 'Suivi des echeances et relances',
    status: 'selon besoins',
    description: 'Mieux visualiser les priorites sans multiplier les tableaux manuels.'
  },
  {
    icon: Search,
    title: 'Tracabilite & historique',
    status: 'en experimentation',
    description: 'Conserver une memoire claire des actions et documents.'
  }
]

export default function Solution() {
  return (
    <section id="solution" className="section solution-section">
      <div className="container">
        <div className="solution-header">
          <span className="solution-badge">OS Comptable – Phase pilote</span>
          <h2 className="section-title">Une approche, pas un logiciel imposé</h2>
          <p className="solution-intro">
            OS Comptable – Phase pilote est une approche d'automatisation progressive, actuellement testée auprès de cabinets volontaires.
          </p>
          <p className="solution-integration">Elle s'intègre autour de vos outils existants (Pennylane, Cegid, Sage, etc.), sans les remplacer.</p>
          <div className="solution-guarantees">
            <span>Aucun changement brutal.</span>
            <span>Aucun verrouillage.</span>
            <span>Des briques testées ou en cours d'expérimentation.</span>
          </div>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">
                <feature.icon size={28} />
              </div>
              <div className="feature-content">
                <div className="feature-header">
                  <h4 className="feature-title">{feature.title}</h4>
                  <span className="feature-status">{feature.status}</span>
                </div>
                <p className="feature-description">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="solution-note">
          <p>
            <strong>Toutes les briques ne sont pas deployees d'un coup.</strong>
            <br />
            Elles sont testees au cas par cas, selon la realite du cabinet.
          </p>
        </div>
      </div>
    </section>
  )
}
