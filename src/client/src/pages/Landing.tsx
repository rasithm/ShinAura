import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { collections, collectionPath } from '../lib/collections';
import { demoImage } from '../lib/images';
import '../styles/landing.css';
import '../styles/stories.css';
import LatestDesigns from '../components/LatestDesigns';
import StudioStory from '../components/StudioStory';

const slides = [
  {
    image: 'hero/hero-01-bridal-gold',
    label: 'Bridal gold',
    alt: 'Red-stone bridal gold necklace resting on maroon velvet',
  },
  {
    image: 'hero/hero-02-diamond',
    label: 'Diamond detail',
    alt: 'A close look at a diamond jewellery design',
  },
  {
    image: 'hero/hero-03-gold-collection',
    label: 'The gold collection',
    alt: 'A selection of gold jewellery from the demo collection',
  },
];
function Hero() {
  const [index, setIndex] = useState(0),
    slide = slides[index];
  const hero = useRef<HTMLElement>(null);
  useEffect(() => {
    const timer = setInterval(() => {
      if (
        !document.hidden &&
        !matchMedia('(prefers-reduced-motion: reduce)').matches &&
        !hero.current?.matches(':focus-within, :hover')
      )
        setIndex((i) => (i + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);
  function move(delta: number) {
    setIndex((i) => (i + delta + slides.length) % slides.length);
  }
  return (
    <section ref={hero} className="studio-hero" aria-label="ShinAura studio">
      <div className="hero-copy">
        <p className="eyebrow flex items-center gap-3">
          <span className="h-px w-8 bg-gold" />
          Bespoke jewellery studio
        </p>
        <h1>
          Your Dream <br />
          Jewellery, <em>Our Creation.</em>
        </h1>
        <p className="hero-intro">
          From a first sketch to a piece you’ll keep. Work with our studio to
          turn your idea into jewellery made for you.
        </p>
        <div className="hero-actions">
          <Link className="btn-primary gap-3" to="/custom">
            Start a custom design <ArrowRight size={15} />
          </Link>
          <Link className="text-link" to="/shop/all">
            Browse designs
          </Link>
        </div>
      </div>
      <figure className="hero-photo">
        <img key={slide.image} src={demoImage(slide.image)} alt={slide.alt} />
        <figcaption>
          <span aria-live="polite">{slide.label}</span>
          <div>
            <button aria-label="Previous hero image" onClick={() => move(-1)}>
              <ChevronLeft />
            </button>
            <span>
              {index + 1} / {slides.length}
            </span>
            <button aria-label="Next hero image" onClick={() => move(1)}>
              <ChevronRight />
            </button>
          </div>
        </figcaption>
      </figure>
    </section>
  );
}
export default function Landing() {
  return (
    <main>
      <Hero />
      <section
        className="frame collection-section"
        aria-labelledby="collections-heading"
      >
        <div className="section-heading">
          <h2 id="collections-heading">Shop by category</h2>
          <span className="heading-rule" />
          <Link className="text-link" to="/shop/all">
            View all <ArrowUpRight size={16} />
          </Link>
        </div>
        <ul className="collection-grid">
          {collections.map((c) => (
            <li key={c.name}>
              <Link to={collectionPath(c.name)}>
                <div className="collection-photo">
                  <img
                    className="image-hover"
                    src={demoImage(c.image)}
                    alt={c.alt}
                    loading="lazy"
                  />
                </div>
                <div className="collection-caption">
                  <h3>{c.name}</h3>
                  <ArrowUpRight size={16} />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <LatestDesigns />
      <StudioStory />
    </main>
  );
}
