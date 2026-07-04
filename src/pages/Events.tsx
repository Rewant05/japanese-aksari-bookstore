import type React from 'react';
import { siteData } from '../config/siteData';
import { EventCard } from '../components/Cards';
import { BookstoreDisclaimer } from '../components/BookstoreDisclaimer';

export const Events: React.FC = () => {
  const { events } = siteData;

  return (
    <div className="page-enter-active" style={{ paddingTop: '100px' }}>
      <section className="section bg-paper">
        <div className="container">
          <div className="section-header text-center">
            <h1 className="section-title">催し</h1>
            <p className="section-subtitle">本と人が、静かに交差する時間。</p>
          </div>

          <div className="card-grid three-cols mb-2">
            {events.map(event => (
              <EventCard key={event.id} {...event} />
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
