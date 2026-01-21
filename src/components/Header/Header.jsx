import { useState, useEffect } from 'react'
import './Header.css'

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`header ${isScrolled ? 'header-scrolled' : ''}`}>
      <div className="header-container">
        <a href="#inicio" className="header-logo">
          <img src="src\logos\LogoArriba.png" alt="Pecorino" />
        </a>
        <nav className="header-nav">
          <a href="#inicio" className="nav-link">Inicio</a>
          <a href="#menus" className="nav-link">Menús</a>
          <a href="#local" className="nav-link">Nuestro Local</a>
          <a href="#contacto" className="nav-link">Contacto</a>
        </nav>
      </div>
    </header>
  )
}

export default Header
