import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import './Header.css';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header${scrolled ? ' site-header--scrolled' : ''}`} role="banner">
      <div className="header-inner container">
        <Link to="/" className="wordmark" onClick={closeMenu} aria-label="DVK and Co. — Home">
          DVK and Co.
        </Link>

        {/* Desktop nav */}
        <nav className="nav-desktop" aria-label="Main navigation">
          <ul>
            <li>
              <NavLink to="/people" className={({ isActive }) => isActive ? 'nav-link nav-link--active' : 'nav-link'}>
                People
              </NavLink>
            </li>
            <li>
              <NavLink to="/capabilities" className={({ isActive }) => isActive ? 'nav-link nav-link--active' : 'nav-link'}>
                Capabilities
              </NavLink>
            </li>
            <li>
              <NavLink to="/achievements" className={({ isActive }) => isActive ? 'nav-link nav-link--active' : 'nav-link'}>
                Achievements
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/book-an-appointment"
                className={({ isActive }) => `nav-btn${isActive ? ' nav-btn--active' : ''}`}
              >
                Book an appointment
              </NavLink>
            </li>
          </ul>
        </nav>

        {/* Hamburger */}
        <button
          className="hamburger"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen(o => !o)}
        >
          <span className={`hamburger-line${menuOpen ? ' hamburger-line--open' : ''}`}></span>
          <span className={`hamburger-line${menuOpen ? ' hamburger-line--open' : ''}`}></span>
          <span className={`hamburger-line${menuOpen ? ' hamburger-line--open' : ''}`}></span>
        </button>
      </div>

      {/* Mobile full-screen overlay */}
      <div
        id="mobile-menu"
        className={`nav-mobile${menuOpen ? ' nav-mobile--open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Mobile navigation">
          <ul>
            <li>
              <NavLink to="/people" className="nav-mobile-link" onClick={closeMenu}>People</NavLink>
            </li>
            <li>
              <NavLink to="/capabilities" className="nav-mobile-link" onClick={closeMenu}>Capabilities</NavLink>
            </li>
            <li>
              <NavLink to="/achievements" className="nav-mobile-link" onClick={closeMenu}>Achievements</NavLink>
            </li>
            <li>
              <NavLink to="/book-an-appointment" className="nav-mobile-btn" onClick={closeMenu}>
                Book an appointment
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
