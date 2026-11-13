import { config } from '../../config';

// Footer mirrors the business card: silk background, monogram, tagline, category line, contact rows.
export default function Footer() {
  return (
    <footer className="bg-silk bg-cover bg-center text-ink">
      <div className="bg-cream/80">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-6 py-14 md:grid-cols-3">
          <div>
            <p className="font-heading text-4xl font-bold text-maroon">ShinAura</p>
            <p className="text-xs tracking-[0.3em] text-gold">GEMS AND JEWELLERY</p>
            <p className="mt-4 font-script text-2xl text-gold">Where elegance meets you</p>
          </div>
          <ul className="space-y-3 text-sm">
            <li>WhatsApp: {config.publicPhoneDisplay}</li>
            <li>{config.email}</li>
            <li>{config.website}</li>
            <li>Instagram: @{config.instagramHandle}</li>
          </ul>
          <ul className="space-y-2 text-sm">
            <li><a className="hover:text-gold" href="/care-guide">Care guide</a></li>
            <li><a className="hover:text-gold" href="/ring-size">Ring size guide</a></li>
            <li><a className="hover:text-gold" href="/delivery">Delivery and returns</a></li>
            <li><a className="hover:text-gold" href="/terms">Terms</a></li>
            <li><a className="hover:text-gold" href="/privacy">Privacy</a></li>
          </ul>
        </div>
        <p className="border-t border-border py-4 text-center text-[11px] tracking-[0.2em] text-muted">
          CUSTOM JEWELLERY • DIAMONDS • GOLD • SILVER
        </p>
      </div>
    </footer>
  );
}
