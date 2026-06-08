import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';
import renatusLion from '../assets/images/renatus_lion.svg';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleNavClick = () => {
    // Close mobile menu if open
    setIsMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link 
            to="/" 
            className="logo"
            onClick={handleNavClick}
          >
            <div className="logo-container">
              <img src={renatusLion} alt="" className="logo-image" aria-hidden="true" />
              <span className="logo-text">The Renatus Foundation</span>
            </div>
          </Link>

          <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
            <ul className="nav-list">
              <li className="nav-item">
                <Link 
                  to="/programs" 
                  className="nav-link"
                  onClick={handleNavClick}
                >
                  Programs
                </Link>
              </li>
              <li className="nav-item">
                <Link 
                  to="/mission" 
                  className="nav-link"
                  onClick={handleNavClick}
                >
                  Our Mission
                </Link>
              </li>
              <li className="nav-item">
                <Link 
                  to="/our-team" 
                  className="nav-link"
                  onClick={handleNavClick}
                >
                  Our Team
                </Link>
              </li>
              <li className="nav-item">
                <Link 
                  to="/get-involved" 
                  className="nav-link"
                  onClick={handleNavClick}
                >
                  Ways to Get Involved
                </Link>
              </li>
            </ul>
          </nav>

          <div className="header-actions">
            <Link 
              to="/contact" 
              className="btn btn-primary"
              onClick={handleNavClick}
            >
              Get Involved
            </Link>
            <button 
              className={`menu-toggle ${isMenuOpen ? 'active' : ''}`}
              onClick={toggleMenu}
              aria-label="Toggle menu"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
