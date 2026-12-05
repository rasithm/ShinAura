import { Link } from 'react-router-dom';
import { Globe, Instagram, Mail, Phone } from 'lucide-react';
import { useConfig } from '../../config';
import { demoImage } from '../../lib/images';

const pages = [
  ['Care guide', '/care-guide'],
  ['Ring size guide', '/ring-size'],
  ['Delivery and returns', '/delivery'],
  ['Terms', '/terms'],
  ['Privacy', '/privacy'],
  ['Contact', '/contact'],
];
export default function Footer() {
  const contact = useConfig(),
    handle = contact.instagramHandle.replace(/^@/, '');
  const contacts = [
    {
      Icon: Phone,
      label: contact.publicPhoneDisplay,
      href: contact.ownerWhatsAppNumber
        ? 'https://wa.me/' + contact.ownerWhatsAppNumber
        : 'tel:' + contact.publicPhoneDisplay.replace(/[^+\d]/g, ''),
    },
    { Icon: Mail, label: contact.email, href: 'mailto:' + contact.email },
    { Icon: Globe, label: contact.website, href: 'https://' + contact.website },
    {
      Icon: Instagram,
      label: handle ? '@' + handle : '',
      href: 'https://www.instagram.com/' + encodeURIComponent(handle) + '/',
    },
  ];
  return (
    <footer className="border-t border-gold bg-cream bg-silk bg-cover bg-center text-ink">
      <div className="frame grid gap-10 py-12 text-center md:grid-cols-[1.25fr_1fr_1fr] md:text-left">
        <div>
          <Link to="/" aria-label="ShinAura home">
            <img
              className="mx-auto w-40 mix-blend-multiply md:mx-0"
              src={demoImage('brand/shinaura-wordmark')}
              alt="ShinAura"
            />
          </Link>
          <p className="mt-4 font-heading text-2xl text-maroon">
            Where elegance meets you
          </p>
        </div>
        <div>
          <h2 className="mb-4 font-body text-xs font-semibold uppercase tracking-widest">
            The studio
          </h2>
          <ul className="space-y-3">
            {contacts
              .filter((c) => c.label)
              .map(({ Icon, label, href }) => (
                <li key={href}>
                  <a
                    className="inline-flex items-center gap-2 break-all text-sm hover:underline"
                    href={href}
                  >
                    <Icon size={16} />
                    {label}
                  </a>
                </li>
              ))}
          </ul>
        </div>
        <nav aria-label="Client services">
          <h2 className="mb-4 font-body text-xs font-semibold uppercase tracking-widest">
            Client services
          </h2>
          <ul className="space-y-2">
            {pages.map(([name, url]) => (
              <li key={url}>
                <Link className="text-sm hover:underline" to={url}>
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="border-t border-gold/40 px-4 py-4 text-center text-xs font-medium tracking-widest">
        CUSTOM JEWELLERY • DIAMONDS • GOLD • SILVER
      </p>
    </footer>
  );
}
