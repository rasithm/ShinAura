import { Link, NavLink } from 'react-router-dom';

const categories = [
  { label: 'Gold', to: '/shop/gold' },
  { label: 'Diamond', to: '/shop/diamond' },
  { label: 'Polki', to: '/shop/polki' },
  { label: 'Gemstone', to: '/shop/gemstone' },
  { label: 'Silver', to: '/shop/silver' },
  { label: 'Custom', to: '/custom' },
];

const iconBtn =
  'inline-flex h-10 w-10 items-center justify-center rounded-pill text-maroon hover:bg-cream focus-visible:ring-gold';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-4 px-4 py-3 md:px-8">
        <Link to="/" className="shrink-0" aria-label="ShinAura home">
          <span className="block font-heading text-2xl font-bold leading-none text-maroon">ShinAura</span>
          <span className="block text-[9px] tracking-[0.3em] text-gold">GEMS &amp; JEWELLERY</span>
        </Link>

        <div className="order-last w-full md:order-none md:w-auto mx-auto flex h-11 max-w-md md:flex-1 items-center rounded-pill border border-border bg-cream px-4">
          <label htmlFor="site-search" className="sr-only">Search designs</label>
          <input id="site-search" type="search" placeholder="Search gold necklace, diamond rings…" className="w-full bg-transparent text-sm outline-none placeholder:text-muted" />
          <button type="button" className={iconBtn} aria-label="Search by photo (opens Custom page)">📷</button>
          <button type="button" className={iconBtn} aria-label="Voice search (hidden if unsupported)">🎤</button>
        </div>

        <div className="flex items-center gap-1">
          <Link to="/custom" className={iconBtn} aria-label="Custom design">◇</Link>
          <Link to="/find-us" className={iconBtn} aria-label="Find us">⌂</Link>
          <Link to="/likes" className={iconBtn} aria-label="Likes">♡</Link>
          <Link to="/signin" className={iconBtn} aria-label="Profile and sign in">◯</Link>
          <Link to="/card" className={iconBtn} aria-label="Card">▢</Link>
        </div>
      </div>

      <nav aria-label="Categories" className="border-t border-border">
        <ul className="mx-auto flex max-w-[1280px] justify-center gap-8 overflow-x-auto px-4 py-3 text-xs font-medium uppercase tracking-[0.12em]">
          {categories.map((c) => (
            <li key={c.label}>
              <NavLink to={c.to} className={({ isActive }) => `hover:text-gold ${isActive ? 'text-gold' : 'text-maroon'}`}>
                {c.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
