import type React from 'react';
import { Link } from 'react-router-dom';
import { siteData } from '../config/siteData';
import './BookshelfMazeHero.css';

export const BookshelfMazeHero: React.FC = () => {
  return (
    <section className="bookshelf-maze-hero">
      <div className="bookshelf-layer layer-back" aria-hidden="true" />
      <div className="bookshelf-layer layer-front" aria-hidden="true" />

      <div className="hero-content-overlay">
        
        {/* Floating Staff Note 1 */}
        <div className="floating-note note-1">
          <p>「静かな時間」</p>
          <span>店主より</span>
        </div>

        {/* Floating Staff Note 2 */}
        <div className="floating-note note-2">
          <p>新しい本が<br/>入りました。</p>
        </div>

        {/* Bookmark Headline */}
        <div className="bookmark-headline">
          <div className="bookmark-thread"></div>
          <div className="bookmark-body">
            <h1 className="hero-title">「本棚の奥で、今日の一冊に出会う。」</h1>
            <p className="hero-subtext">{siteData.description}</p>
            
            <div className="hero-ctas">
              <Link to="/books" className="library-card-btn primary">
                {siteData.tagline.split('、')[0]}<br/>
                本棚を見る
              </Link>
              <Link to="/salon" className="library-card-btn">
                読書会を知る
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Reading timeline strip */}
      <div className="reading-timeline-strip">
        <div className="timeline-progress"></div>
        <span>Opening a book...</span>
      </div>
    </section>
  );
};
