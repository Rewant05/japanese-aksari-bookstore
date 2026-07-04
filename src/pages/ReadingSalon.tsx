import type React from 'react';
import { siteData } from '../config/siteData';
import { ReadingSalonCard } from '../components/Cards';

export const ReadingSalon: React.FC = () => {
  const { salonSections } = siteData;

  return (
    <div className="page-enter-active" style={{ paddingTop: '100px' }}>
      <section className="section bg-dark text-light">
        <div className="container">
          <div className="section-header text-center">
            <h1 className="section-title">読書サロン</h1>
            <p className="section-subtitle">言葉と向き合い、静寂を味わうための特別な空間。</p>
          </div>

          <div className="card-grid three-cols">
            {salonSections.map(salon => (
              <ReadingSalonCard key={salon.id} {...salon} />
            ))}
          </div>

          <div className="text-center mt-3" style={{ maxWidth: '600px', margin: '3rem auto 0' }}>
            <p className="mb-2">
              読書サロンのご利用、または読書会へのご参加を希望される方は、
              お問い合わせフォームよりご連絡ください。
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
