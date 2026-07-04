import type React from 'react';
import { siteData } from '../config/siteData';
import { BookCard } from '../components/Cards';
import { BookstoreDisclaimer } from '../components/BookstoreDisclaimer';

export const Books: React.FC = () => {
  const { books } = siteData;

  return (
    <div className="page-enter-active" style={{ paddingTop: '100px' }}>
      <section className="section bg-paper">
        <div className="container">
          <div className="section-header text-center">
            <h1 className="section-title">本棚</h1>
            <p className="section-subtitle">店主が丁寧に選んだ、静かな時間を共にする本たち。</p>
          </div>

          <div className="card-grid three-cols mb-2">
            {books.map(book => (
              <BookCard key={book.id} {...book} />
            ))}
          </div>
          
          <div className="mt-3">
             <BookstoreDisclaimer />
          </div>
        </div>
      </section>
    </div>
  );
};
