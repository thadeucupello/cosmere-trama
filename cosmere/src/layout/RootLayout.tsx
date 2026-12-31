import { Outlet } from 'react-router-dom';
import Header from '../components/Header';
import ScrollManager from '../components/ScrollManager';
import Newsletter from '../sections/Newsletter';
import Footer from '../sections/Footer';
import { RetailContextProvider } from '../context/RetailContext';

export default function RootLayout() {
  return (
    <RetailContextProvider>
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
    </RetailContextProvider>
  );
}
