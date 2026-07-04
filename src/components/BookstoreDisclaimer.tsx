import type React from 'react';
import { siteData } from '../config/siteData';
import './BookstoreDisclaimer.css';

export const BookstoreDisclaimer: React.FC = () => {
  return (
    <div className="bookstore-disclaimer">
      <div className="disclaimer-content">
        <p>{siteData.disclaimer}</p>
        <p className="about-fictional">{siteData.aboutFictionalDisclaimer}</p>
      </div>
    </div>
  );
};
