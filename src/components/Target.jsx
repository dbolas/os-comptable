import { Building2, Users, Shield, TestTube, Heart } from 'lucide-react'
import './Target.css'

const targets = [
  {
    icon: Building2,
    text: 'Cabinets comptables independants'
  },
  {
    icon: Users,
    text: 'Petits cabinets (1 a 20 collaborateurs)'
  },
  {
    icon: Shield,
    text: 'Prudents face aux nouvelles solutions'
  },
  {
    icon: TestTube,
    text: 'Souhaitant tester avant d\'investir'
  },
  {
    icon: Heart,
    text: 'Attaches a l\'humain et a la maitrise de leurs outils'
  }
]

export default function Target() {
  return (
    <section id="cible" className="section target-section">
      <div className="container">
        <span className="section-badge">A qui s'adresse la phase pilote</span>
        <h2 className="section-title">Cabinets concernes</h2>

        <div className="targets-grid">
          {targets.map((target, index) => (
            <div key={index} className="target-item">
              <div className="target-icon">
                <target.icon size={24} />
              </div>
              <span className="target-text">{target.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
