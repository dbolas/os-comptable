import { Clock, TrendingDown, FolderOpen, Brain } from 'lucide-react'
import './Results.css'

const results = [
  {
    icon: Clock,
    stat: '10-15h',
    label: 'de temps libere',
    sublabel: 'par semaine / collaborateur'
  },
  {
    icon: TrendingDown,
    stat: 'Reduction',
    label: 'significative',
    sublabel: 'de la saisie manuelle'
  },
  {
    icon: FolderOpen,
    stat: 'Moins',
    label: 'de documents',
    sublabel: 'perdus ou relances'
  },
  {
    icon: Brain,
    stat: 'Diminution',
    label: 'de la charge mentale',
    sublabel: 'des equipes'
  }
]

export default function Results() {
  return (
    <section id="resultats" className="section results-section">
      <div className="container">
        <div className="results-header">
          <span className="results-badge">Objectifs observes (phase de test)</span>
          <h2 className="section-title">
            Ce que nous cherchons a valider avec les cabinets pilotes
          </h2>
        </div>

        <div className="results-grid">
          {results.map((result, index) => (
            <div key={index} className="result-card">
              <div className="result-icon">
                <result.icon size={32} />
              </div>
              <div className="result-stat">{result.stat}</div>
              <div className="result-label">{result.label}</div>
              <div className="result-sublabel">{result.sublabel}</div>
            </div>
          ))}
        </div>

        <div className="results-disclaimer">
          <p>
            Ces résultats <strong>dépendent du contexte du cabinet</strong> et sont évalués progressivement.
          </p>
          <p className="results-legal">
            Les objectifs présentés ne constituent pas des engagements contractuels et sont évalués dans le cadre de tests progressifs.
          </p>
        </div>
      </div>
    </section>
  )
}
