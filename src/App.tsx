import { Suspense, lazy, useEffect } from 'react';
import type React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';

const About = lazy(() => import('./pages/About').then(({ About }) => ({ default: About })));
const Books = lazy(() => import('./pages/Books').then(({ Books }) => ({ default: Books })));
const ReadingSalon = lazy(() => import('./pages/ReadingSalon').then(({ ReadingSalon }) => ({ default: ReadingSalon })));
const Events = lazy(() => import('./pages/Events').then(({ Events }) => ({ default: Events })));
const Contact = lazy(() => import('./pages/Contact').then(({ Contact }) => ({ default: Contact })));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy').then(({ PrivacyPolicy }) => ({ default: PrivacyPolicy })));
const Terms = lazy(() => import('./pages/Terms').then(({ Terms }) => ({ default: Terms })));

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="books" element={<Books />} />
            <Route path="salon" element={<ReadingSalon />} />
            <Route path="events" element={<Events />} />
            <Route path="contact" element={<Contact />} />
            <Route path="privacy" element={<PrivacyPolicy />} />
            <Route path="terms" element={<Terms />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default App;
