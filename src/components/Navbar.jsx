import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { portfolioProfile } from '../data/portfolio.js';

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/projects', label: 'Projects' },
  { path: '/skills', label: 'Skills' },
  { path: '/contact', label: 'Contact' },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">
        <Link to="/" className="brand" aria-label="Go to home page">
          <span className="brand-mark">DP</span>
          <span className="brand-copy">
            <strong>{portfolioProfile.name}</strong>
            <span>{portfolioProfile.title}</span>
          </span>
        </Link>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className="menu-toggle-line" />
          <span className="menu-toggle-line" />
          <span className="menu-toggle-line" />
          <span className="menu-toggle-label">Menu</span>
        </button>

        <div
          id="primary-navigation"
          className={`nav-panel${isOpen ? ' open' : ''}`}
        >
          <div className="nav-links">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <a
            className="button-secondary nav-resume"
            href={portfolioProfile.resumeHref}
            download
          >
            Resume Placeholder
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
