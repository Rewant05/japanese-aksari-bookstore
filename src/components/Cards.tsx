import type React from 'react';
import './Cards.css';

interface BookCardProps {
  title: string;
  category: string;
  author: string;
  readingMood: string;
  recommendedTime: string;
  description: string;
  staffNote: string;
}

export const BookCard: React.FC<BookCardProps> = ({ title, category, author, readingMood, recommendedTime, description, staffNote }) => {
  return (
    <article className="analog-card book-card">
      <div className="card-header">
        <span className="card-category">{category}</span>
        <h3 className="card-title">{title}</h3>
        <p className="card-author">著：{author}</p>
      </div>
      <div className="card-meta">
        <span>気分：{readingMood}</span>
        <span>時間：{recommendedTime}</span>
      </div>
      <div className="card-body">
        <p>{description}</p>
      </div>
      <div className="card-footer staff-note">
        <div className="staff-note-label">店主のメモ</div>
        <p>「{staffNote}」</p>
      </div>
    </article>
  );
};

interface SalonCardProps {
  title: string;
  duration: string;
  mood: string;
  audience: string;
  whatToExpect: string;
  etiquette: string;
}

export const ReadingSalonCard: React.FC<SalonCardProps> = ({ title, duration, mood, audience, whatToExpect, etiquette }) => {
  return (
    <article className="analog-card salon-card">
      <div className="card-header">
        <h3 className="card-title">{title}</h3>
      </div>
      <div className="card-meta vertical">
        <span>【所要時間】 {duration}</span>
        <span>【雰囲気】 {mood}</span>
        <span>【対象】 {audience}</span>
      </div>
      <div className="card-body">
        <p>{whatToExpect}</p>
      </div>
      <div className="card-footer etiquette-note">
        <div className="etiquette-label">お願い</div>
        <p style={{ color: 'black' }}>{etiquette}</p>
      </div>
    </article>
  );
};

interface EventCardProps {
  title: string;
  date: string;
  duration: string;
  theme: string;
  capacity: string;
  participationStyle: string;
}

export const EventCard: React.FC<EventCardProps> = ({ title, date, duration, theme, capacity, participationStyle }) => {
  return (
    <article className="analog-card event-card">
      <div className="card-header">
        <h3 className="card-title">{title}</h3>
      </div>
      <div className="event-details">
        <div className="detail-row">
          <span className="detail-label">日時</span>
          <span className="detail-value">{date}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">所要</span>
          <span className="detail-value">{duration}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">主題</span>
          <span className="detail-value">{theme}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">定員</span>
          <span className="detail-value">{capacity}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">参加</span>
          <span className="detail-value">{participationStyle}</span>
        </div>
      </div>
    </article>
  );
};
