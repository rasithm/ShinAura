import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { demoImage } from '../lib/images';

const designs = [
  ['01-ring', 'Petal ring', 'SA-G-001'],
  ['02-necklace', 'Collar necklace', 'SA-G-002'],
  ['03-earrings', 'Drop earrings', 'SA-D-001'],
  ['04-bangle', 'Sculpted bangle', 'SA-G-003'],
  ['05-bridal', 'Bridal necklace', 'SA-P-001'],
  ['06-pendant', 'Solitaire pendant', 'SA-D-002'],
];
export default function LatestDesigns() {
  const track = useRef<HTMLUListElement>(null),
    region = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const move = useCallback((dir: number) => {
    const el = track.current;
    if (!el || el.children.length < 2) return;
    const stride =
      (el.children[1] as HTMLElement).offsetLeft -
      (el.children[0] as HTMLElement).offsetLeft;
    const end = el.scrollWidth - el.clientWidth;
    const wrap = dir > 0 ? el.scrollLeft >= end - 2 : el.scrollLeft <= 1;
    el.scrollTo({
      left: wrap ? (dir > 0 ? 0 : end) : el.scrollLeft + dir * stride,
      behavior:
        wrap || matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'instant'
          : 'smooth',
    });
  }, []);
  useEffect(() => {
    if (paused || designs.length < 4) return;
    const timer = setInterval(() => {
      if (
        !document.hidden &&
        !matchMedia('(prefers-reduced-motion: reduce)').matches &&
        !region.current?.matches(':hover, :focus-within')
      )
        move(1);
    }, 3500);
    return () => clearInterval(timer);
  }, [move, paused]);
  return (
    <section
      ref={region}
      className="latest-section"
      aria-label="Latest designs"
    >
      <div className="frame">
        <div className="section-heading">
          <h2>Latest designs</h2>
          <span className="heading-rule" />
          <div className="flex gap-2">
            <button
              className="round-control"
              aria-label="Previous designs"
              onClick={() => move(-1)}
            >
              <ArrowLeft size={15} />
            </button>
            <button
              className="round-control motion-reduce:hidden"
              aria-label={paused ? 'Resume carousel' : 'Pause carousel'}
              onClick={() => setPaused(!paused)}
            >
              {paused ? <Play size={14} /> : <Pause size={14} />}
            </button>
            <button
              className="round-control"
              aria-label="Next designs"
              onClick={() => move(1)}
            >
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
        <ul ref={track} className="design-track">
          {designs.map(([asset, name, code]) => (
            <li key={code}>
              <Link to={'/product/' + code}>
                <img
                  loading="lazy"
                  src={demoImage('carousel/carousel-' + asset)}
                  alt={name + ' design study'}
                />
                <h3>{name}</h3>
              </Link>
            </li>
          ))}
        </ul>
        <Link className="text-link mt-5" to="/shop/all">
          View all designs <ArrowRight size={14} />
        </Link>
      </div>
    </section>
  );
}
