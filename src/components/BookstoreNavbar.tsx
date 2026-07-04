import { useState } from 'react';
import type React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { siteData } from '../config/siteData';
import './BookstoreNavbar.css';

export const BookstoreNavbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bookstore-navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={() => setIsOpen(false)}>
          <div className="logo-bookplate">
            <span className="logo-text">{siteData.name}</span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="desktop-menu">
          <ul className="nav-links">
            {siteData.navLinks.map((link) => (
              <li key={link.path}>
                <Link 
                  to={link.path} 
                  className={`nav-item ${location.pathname === link.path ? 'active' : ''}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link to="/books" className="library-card-btn nav-cta">
            「今月の一冊」
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="mobile-toggle" onClick={toggleMenu} aria-label="Toggle menu">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-links">
          {siteData.navLinks.map((link) => (
            <li key={link.path}>
              <Link 
                to={link.path} 
                className="mobile-nav-item"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link to="/books" className="library-card-btn nav-cta" onClick={() => setIsOpen(false)}>
              「今月の一冊」
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};
