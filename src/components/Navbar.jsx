import { useState } from 'react'
import { NavLink } from 'react-router-dom'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => {
    setMenuOpen(false)
  }

  return (
    <header className="navbar">

      <div className="navbar-logo">
        <NavLink to="/" onClick={closeMenu}>
          <img
            src="/logo.png"
            alt="Sensus Restaurante"
          />
        </NavLink>
      </div>

      <nav
        className={`navbar-menu ${menuOpen ? 'open' : ''}`}
        aria-label="Navegación principal"
      >
        <NavLink to="/" onClick={closeMenu}>
          Inicio
        </NavLink>
        <NavLink to="/menu" onClick={closeMenu}>
          Menú
        </NavLink>

        <NavLink to="/experience" onClick={closeMenu}>
          Experiencia
        </NavLink>

        <NavLink to="/wine-cellar" onClick={closeMenu}>
          Bodega
        </NavLink>

        <NavLink to="/contact" onClick={closeMenu}>
          Contacto
        </NavLink>

        <NavLink
          to="/reservations"
          className="navbar-reservation"
          onClick={closeMenu}
        >
          Reservar mesa
        </NavLink>
      </nav>

      <button
        className={`menu-toggle ${menuOpen ? 'open' : ''}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
        aria-expanded={menuOpen}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

    </header>
  )
}

export default Navbar