import type React from 'react';
import { Link } from 'react-router-dom';
import { BookshelfMazeHero } from '../components/BookshelfMazeHero';
import { siteData } from '../config/siteData';
import { BookCard, ReadingSalonCard, EventCard } from '../components/Cards';
import './Home.css';

export const Home: React.FC = () => {
  const featuredBooks = siteData.books.slice(0, 3);
  const nextEvent = siteData.events[0];
  const featuredSalon = siteData.salonSections[1]; // 月例読書会

  return (
    <div className="page-enter-active">
      <BookshelfMazeHero />

      <section className="section bg-paper">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">今月のおすすめ</h2>
            <p className="section-subtitle">店主が選んだ、静かな時間を共に過ごす本。</p>
          </div>
          
          <div className="card-grid three-cols">
            {featuredBooks.map(book => (
              <BookCard key={book.id} {...book} />
            ))}
          </div>

          <div className="text-center mt-3">
            <Link to="/books" className="library-card-btn">本棚をすべて見る</Link>
          </div>
        </div>
      </section>

      <section className="section bg-dark">
        <div className="container">
          <div className="section-header text-center text-light">
            <h2 className="section-title">読書サロン</h2>
            <p className="section-subtitle">琥珀色の灯りのもとで、言葉と向き合う場所。</p>
          </div>

          <div className="salon-preview-container">
            <div className="salon-intro-text">
              <p>私語は慎んでいただき、ただひたすらに活字を追う。</p>
              <p>時には、同じ本を読んだ人たちと静かに語り合う。</p>
              <p>頁ノ灯の読書サロンは、本とあなただけの時間を守るための空間です。</p>
              
              <div className="mt-2">
                <Link to="/salon" className="library-card-btn primary">サロンについて詳しく</Link>
              </div>
            </div>
            <div className="salon-card-wrapper">
              <ReadingSalonCard {...featuredSalon} />
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-paper">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">今後の催し</h2>
          </div>

          <div className="event-preview-container">
            <EventCard {...nextEvent} />
            <div className="event-preview-text">
              <h3>{nextEvent.theme}</h3>
              <p>当店では、定期的に小さな読書会や出版社フェアを開催しています。本を愛する人たちが、無理なく、静かに集える場所を目指して。</p>
              <div className="mt-2">
                <Link to="/events" className="library-card-btn">すべての催しを見る</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container text-center max-w-lg mx-auto">
          <h2 className="section-title mb-2">お問い合わせ</h2>
          <p className="mb-2">書籍について、または読書サロンに関するご質問は、お手紙のようにフォームからお送りください。</p>
          <Link to="/contact" className="library-card-btn primary">お問い合わせフォーム</Link>
        </div>
      </section>
    </div>
  );
};
