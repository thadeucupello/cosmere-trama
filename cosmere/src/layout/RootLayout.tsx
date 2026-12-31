import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { countVisit } from '../lib/host';
import Header from '../components/Header';
import ScrollManager from '../components/ScrollManager';
import Newsletter from '../sections/Newsletter';
import Footer from '../sections/Footer';

export default function RootLayout() {
  const { pathname } = useLocation();
  useEffect(() => countVisit(pathname), [pathname]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Pular para o conteúdo
      </a>

      <ScrollManager />
      <Header />

      <main id="main-content">
        <Outlet />
        <Newsletter />
      </main>

      <Footer />
    </>
  );
}
