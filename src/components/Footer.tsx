import type React from 'react';
import { Link } from 'react-router-dom';
import { siteData } from '../config/siteData';
import { BookstoreDisclaimer } from './BookstoreDisclaimer';
import './Footer.css';

export const Footer: React.FC = () => {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h2 className="footer-title">{siteData.name}</h2>
            <p className="footer-store-name">{siteData.storeName}</p>
            <p className="footer-address">{siteData.address}</p>
            <p className="footer-hours">{siteData.businessHours}</p>
            <a href={`mailto:${siteData.email}`} className="footer-email">{siteData.email}</a>
          </div>

          <div className="footer-links-container">
            <h3 className="footer-heading">ご案内</h3>
            <ul className="footer-links">
              {siteData.footerLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-social">
            <h3 className="footer-heading">繋がり</h3>
            <a href={siteData.socialLinks.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          </div>
        </div>

        <BookstoreDisclaimer />

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} {siteData.romanizedName}. Fictional Website Concept.</p>
        </div>
      </div>
    </footer>
  );
};
