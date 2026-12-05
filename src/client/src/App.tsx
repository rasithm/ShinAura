import { Route, Routes, Link, useLocation } from 'react-router-dom';
import PromoStrip from './components/PromoStrip';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Product from './pages/Product';
import Listing from './pages/Listing';
import Landing from './pages/Landing';

// Placeholder routes: real pages arrive in milestones M3 to M9 (see planning/01-milestones.md)
function ComingSoon({ title }: { title: string }) {
  return (
    <main className="mx-auto max-w-[1280px] px-6 py-24 text-center">
      <h1 className="text-4xl">{title}</h1>
      <p className="mt-4 text-muted">This page is built in a later milestone.</p>
      <Link to="/" className="btn-secondary mt-8">Back to home</Link>
    </main>
  );
}

export default function App() {
  const location = useLocation();
  return (
    <div className="flex min-h-screen flex-col">
      {location.pathname === '/' && <PromoStrip />}
      <Header />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/product/:code" element={<Product />} />
          <Route path="/shop/:category" element={<Listing />} />
          <Route path="*" element={<ComingSoon title="Page not found" />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}
