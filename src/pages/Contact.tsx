import type React from 'react';
import { siteData } from '../config/siteData';
import './Contact.css';

export const Contact: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a fictional site, just prevent default
    alert("このサイトは架空のコンセプトのため、実際の送信は行われません。");
  };

  return (
    <div className="page-enter-active" style={{ paddingTop: '100px' }}>
      <section className="section bg-cream">
        <div className="container max-w-lg mx-auto">
          <div className="section-header text-center">
            <h1 className="section-title">お問い合わせ</h1>
            <p className="section-subtitle">お手紙のように、ご質問やご相談をお送りください。</p>
          </div>

          <div className="contact-info text-center mb-2">
            <p><strong>{siteData.storeName}</strong></p>
            <p>{siteData.address}</p>
            <p>{siteData.businessHours}</p>
            <p className="mt-2"><a href={`mailto:${siteData.email}`} className="footer-email">{siteData.email}</a></p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">お名前 <span className="required">*</span></label>
              <input type="text" id="name" required placeholder="山田 太郎" />
            </div>

            <div className="form-group">
              <label htmlFor="email">メールアドレス <span className="required">*</span></label>
              <input type="email" id="email" required placeholder="email@example.com" />
            </div>

            <div className="form-group">
              <label htmlFor="type">お問い合わせ種別</label>
              <select id="type">
                <option value="book">本について</option>
                <option value="salon">読書サロンについて</option>
                <option value="event">催しについて</option>
                <option value="media">取材・掲載について</option>
                <option value="other">その他</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message">メッセージ <span className="required">*</span></label>
              <textarea id="message" rows={6} required placeholder="お問い合わせ内容をご記入ください。"></textarea>
            </div>

            <div className="form-disclaimer">
              <p>※ご記入いただいた個人情報は、お問い合わせへの回答のみに利用いたします。</p>
              <p>※当サイトは架空の独立書店であり、実際の送信は行われません。</p>
            </div>

            <div className="text-center mt-2">
              <button type="submit" className="library-card-btn primary">手紙を送る</button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};
