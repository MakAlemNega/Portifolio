import { Outlet } from 'react-router-dom';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

export default function RootLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--fg)]">
      <Navigation />

      <main className="flex-1 pt-20 pb-20" id="main-content">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}