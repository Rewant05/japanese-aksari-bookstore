import type React from 'react';
import { Outlet } from 'react-router-dom';
import { BookstoreNavbar } from './BookstoreNavbar';
import { Footer } from './Footer';

export const Layout: React.FC = () => {
  return (
    <div className="layout-wrapper">
      <BookstoreNavbar />
      <main className="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};
