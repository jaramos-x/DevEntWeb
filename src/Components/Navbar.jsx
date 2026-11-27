import { useState, useEffect } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (menuOpen) return;

      if (currentScrollY <= 80) {
        setHidden(false);
      } else if (currentScrollY > lastScrollY) {
        setHidden(true);
      }
      lastScrollY = currentScrollY;
    };

    const handleMouseMove = (e) => {
      if (e.clientY <= 80) {
        setHidden(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [menuOpen]);


  return (
    <header className={`navbar ${hidden ? "navbar--hidden" : ""}`}>
      <div className="navbar__container">
        <a href="#inicio" className="navbar__logo" onClick={closeMenu}>
          Land<span>Andes</span>
        </a>

        <button type="button" className="navbar__toggle" onClick={toggleMenu}aria-label="Abrir o cerrar menú" aria-expanded={menuOpen}>
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={`navbar__nav ${menuOpen ? "is-open" : ""}`}>
          <ul className="navbar__list">
            <li><a href="#inicio" onClick={closeMenu}>Inicio</a></li>
            <li><a href="#destinos" onClick={closeMenu}>Destinos</a></li>
            <li><a href="#paquetes" onClick={closeMenu}>Paquetes</a></li>
            <li><a href="#nosotros" onClick={closeMenu}>Nosotros</a></li>
            <li><a href="#blog" onClick={closeMenu}>Blog</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}