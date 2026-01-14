import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import './Header.css'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="header">
      <div className="container header-container">
        <a href="#" className="logo">
          <span className="logo-text">Compta</span>
          <span className="logo-accent">Concept</span>
        </a>

        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <a href="#constat" className="nav-link" onClick={() => setIsMenuOpen(false)}>Problème</a>
          <a href="#solution" className="nav-link" onClick={() => setIsMenuOpen(false)}>Solution</a>
          <a href="#resultats" className="nav-link" onClick={() => setIsMenuOpen(false)}>Résultats</a>
          <a href="#processus" className="nav-link" onClick={() => setIsMenuOpen(false)}>Processus</a>
          <a href="#contact" className="btn btn-primary nav-cta" onClick={() => setIsMenuOpen(false)}>
            Diagnostic gratuit
          </a>
        </nav>

        <button
          className="menu-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  )
}
