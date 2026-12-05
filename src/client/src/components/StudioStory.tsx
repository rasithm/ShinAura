import { ArrowUpRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { demoImage } from '../lib/images';
const steps = [
  [
    'Share your idea',
    'Bring a sketch, a reference or a few words about the piece you have in mind.',
  ],
  [
    'Explore the design',
    'Choose a silhouette, metal and stones with the studio.',
  ],
  [
    'Confirm the details',
    'Review the design together and settle the finishing touches.',
  ],
  [
    'Into the workshop',
    'Your approved design takes shape in the hands of the artisan.',
  ],
  [
    'Receive your piece',
    'The studio arranges delivery and shares care guidance.',
  ],
];
const looks = [
  ['Everyday', 'products/gold/gold-demo-01'],
  ['Bridal', 'categories/category-bridal'],
  ['Celebration', 'hero/hero-02-diamond'],
];
const videos = import.meta.glob<string>(
  '../../../../assets/landing-media/*.{mp4,webm}',
  { eager: true, import: 'default', query: '?url' },
);
export default function StudioStory() {
  const video = Object.values(videos)[0];
  return (
    <>
      <section className="frame story-section" aria-labelledby="look-heading">
        <div className="section-heading">
          <h2 id="look-heading">Choose your look</h2>
          <span className="heading-rule" />
        </div>
        <div className="look-grid">
          {looks.map(([label, img]) => (
            <Link key={label} to={'/shop/all?occasion=' + label}>
              <img
                className="image-hover"
                loading="lazy"
                src={demoImage(img)}
                alt=""
              />
              <span>
                {label}
                <ArrowUpRight size={18} />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <section className="process-section">
        <div className="frame">
          <h2 className="editorial-title">How we work</h2>
          <ol className="process-grid">
            {steps.map(([title, copy], i) => (
              <li key={title}>
                <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="frame story-section why-section">
        <h2 className="editorial-title">Why customisation?</h2>
        <ul>
          {[
            'A fit that feels personal',
            'Your choice of metal and stones',
            'A say in every detail',
            'A direct line to the studio',
          ].map((t) => (
            <li key={t}>
              <Check size={17} />
              {t}
            </li>
          ))}
        </ul>
      </section>
      <div className="frame story-bands">
        {[
          [
            'Silver, every day',
            'Explore silver',
            'Subtle silhouettes with room for your own details.',
            'collections/collection-silver-band',
            '/shop/silver',
          ],
          [
            'Your vision, our design',
            'Start a custom design',
            'Bring us the detail you’ve been saving. We’ll work from there.',
            'collections/collection-custom-band',
            '/custom',
          ],
        ].map(([title, action, copy, img, to]) => (
          <section key={title}>
            <img
              loading="lazy"
              src={demoImage(img)}
              alt={
                to === '/custom'
                  ? 'Engraved gold bands'
                  : 'Silver jewellery details'
              }
            />
            <div>
              <h2 className="editorial-title">{title}</h2>
              <p>{copy}</p>
              <Link className="text-link" to={to}>
                {action}
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </section>
        ))}
      </div>
      {video && (
        <section className="frame story-section">
          <h2 className="editorial-title">Inside the studio</h2>
          <video
            className="w-full"
            controls
            muted
            playsInline
            preload="none"
            aria-label="Studio film"
            src={video}
          />
        </section>
      )}
    </>
  );
}
