import { Link } from 'react-router-dom';
import { useConfig } from '../config';

const categories = [
  { label: 'Gold Jewellery', to: '/shop/gold', note: 'Necklaces · Bangles · Earrings · Rings' },
  { label: 'Diamond Jewellery', to: '/shop/diamond', note: 'Rings · Earrings · Necklaces' },
  { label: 'Polki Jewellery', to: '/shop/polki', note: 'Traditional · Bridal · Statement' },
  { label: 'Gemstone Jewellery', to: '/shop/gemstone', note: 'Ruby · Emerald · Sapphire' },
  { label: 'Silver Jewellery', to: '/shop/silver', note: 'Everyday · Gifting' },
];

const steps = ['Share your idea', 'Design & quote', 'Confirmation & advance', 'Crafting process', 'Delivery'];

export default function Landing() {
  const { ownerWhatsAppNumber } = useConfig();
  return (
    <main>
      <section className="bg-silk bg-cover bg-center">
        <div className="bg-white/40">
          <div className="mx-auto max-w-[1280px] px-6 py-24">
            <p className="text-xs uppercase tracking-[0.3em] text-gold">Customised · Elegant · Timeless</p>
            <h1 className="mt-4 max-w-2xl text-5xl leading-[1.05] md:text-6xl">Your Dream Jewellery, Our Creation</h1>
            <p className="mt-5 max-w-xl text-muted">Share your idea and we craft a piece made just for you. Home-based studio, authentic materials, no ready stock.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/custom" className="btn-primary">Start a custom design</Link>
              <Link to="/shop/all" className="btn-secondary">Browse designs</Link>
            </div>
            {ownerWhatsAppNumber && <a className="mt-6 inline-block text-sm text-maroon underline underline-offset-4" href={'https://wa.me/' + ownerWhatsAppNumber}>
              Chat on WhatsApp
            </a>}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 py-16 md:px-8">
        <h2 className="section-title text-center">Shop by Category</h2>
        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((c) => (
            <li key={c.label}>
              <Link to={c.to} className="card block h-full overflow-hidden">
                <div className="flex aspect-[4/5] items-center justify-center bg-tint text-sm text-muted" aria-hidden="true">Image placeholder</div>
                <div className="p-4">
                  <h3 className="text-xl">{c.label}</h3>
                  <p className="mt-1 text-xs text-muted">{c.note}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-[1280px] px-6 py-16">
          <h2 className="section-title text-center">How We Work</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-5">
            {steps.map((s, i) => (
              <li key={s} className="text-center">
                <span className="font-heading text-4xl text-gold">{i + 1}</span>
                <p className="mt-2 text-sm font-semibold text-ink">{s}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10 text-center text-xs text-muted">Costs are shared on enquiry, based on your design, size and materials.</p>
        </div>
      </section>
    </main>
  );
}
