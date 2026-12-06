import type {ComponentProps} from 'react';
import {useLists} from '../../lib/lists';
import {useAccount,send} from '../../lib/account';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowUpRight,
  Camera,
  ChevronDown,
  Diamond,
  Heart,
  MapPin,
  Menu,
  Mic,
  Search,
  ShoppingBag,
  UserRound,
} from 'lucide-react';
import { collections, collectionPath } from '../../lib/collections';
import { demoImage } from '../../lib/images';
import { Modal } from '../ui';

type Speech = {
  start(): void;
  abort(): void;
  onresult: ((e: { results: { transcript: string }[][] }) => void) | null;
  onend: (() => void) | null;
};
function SearchBox() {
  const [query, setQuery] = useState(''),
    [open, setOpen] = useState(false),
    [listening, setListening] = useState(false);
  const speech = useRef<Speech | null>(null),
    navigate = useNavigate();
  const browser = window as Window & {
    SpeechRecognition?: new () => Speech;
    webkitSpeechRecognition?: new () => Speech;
  };
  const Recognition =
    browser.SpeechRecognition || browser.webkitSpeechRecognition;
  useEffect(() => () => speech.current?.abort(), []);
  const matches = collections.filter((c) =>
    (c.name + ' ' + c.pieces.join(' '))
      .toLowerCase()
      .includes(query.toLowerCase()),
  );
  function listen() {
    if (!Recognition) return;
    if (listening) {
      speech.current?.abort();
      return;
    }
    const mic = new Recognition();
    speech.current = mic;
    mic.onresult = (e) => {
      setQuery(e.results[0][0].transcript);
      setOpen(true);
    };
    mic.onend = () => setListening(false);
    mic.start();
    setListening(true);
  }
  return (
    <form
      className="searchbox"
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        navigate('/shop/all?q=' + encodeURIComponent(query));
        setOpen(false);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false);
      }}
    >
      <Search size={16} />
      <input
        aria-label="Search designs"
        placeholder="Search designs"
        value={query}
        onFocus={() => setOpen(true)}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
      />
      <Link to="/custom" aria-label="Share a reference image">
        <Camera size={17} />
      </Link>
      {Recognition && (
        <button
          type="button"
          aria-label={listening ? 'Stop listening' : 'Voice search'}
          aria-pressed={listening}
          onClick={listen}
        >
          <Mic size={16} />
        </button>
      )}
      {open && query.trim() && (
        <div className="suggestions">
          {matches.length ? (
            matches.map((c) => (
              <Link
                key={c.name}
                to={collectionPath(c.name)}
                onClick={() => setOpen(false)}
              >
                {c.name}
              </Link>
            ))
          ) : (
            <button>Search all designs</button>
          )}
        </div>
      )}
    </form>
  );
}
const tools = [
  { name: 'Custom', path: '/custom', Icon: Diamond },
  { name: 'Find us', path: '/find-us', Icon: MapPin },
  { name: 'Likes', path: '/likes', Icon: Heart },
  { name: 'Card', path: '/card', Icon: ShoppingBag },
];
function MobileNavButton(props:ComponentProps<'button'>){return <button type="button" className="p-2 text-maroon lg:hidden" {...props}/>}
export default function Header() {
  const {items}=useLists();
  const {user,accept}=useAccount();
  const [accountError,setAccountError]=useState('');
  async function logout(){try{await send('auth/logout',{});accept(null);setPanel('');setSheet('')}catch{setAccountError('Sign out failed. Please try again.')}}
  const accountLinks=user?<><Link to="/profile">My profile</Link><Link to="/likes">Likes</Link><Link to="/card">Card</Link><button onClick={logout}>Sign out</button>{accountError&&<p role="alert">{accountError}</p>}</>:<><Link to="/signin">Sign in</Link><Link to="/signin?tab=register">Sign up</Link></>;
  const [panel, setPanel] = useState(''),
    [sheet, setSheet] = useState('');
  const header = useRef<HTMLElement>(null);
  const location = useLocation();
  useEffect(() => {
    setPanel('');
    setSheet('');
  }, [location.key]);
  useEffect(() => {
    function outside(e: PointerEvent) {
      if (!header.current?.contains(e.target as Node)) setPanel('');
    }
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, []);
  const selected = collections.find((c) => c.name === panel);
  return (
    <header
      ref={header}
      className="house-header"
      onMouseLeave={() => setPanel('')}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPanel('');
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          header.current
            ?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')
            ?.focus();
          setPanel('');
        }
      }}
    >
      <div className="frame flex items-center justify-between gap-4 py-3">
        <MobileNavButton
          aria-label="Open menu"
          onClick={() => setSheet('Menu')}
        >
          <Menu />
        </MobileNavButton>
        <Link className="house-logo" to="/" aria-label="ShinAura home">
          <img src={demoImage('brand/shinaura-monogram')} alt="" />
          <span>
            ShinAura<small>Gems &amp; Jewellery</small>
          </span>
        </Link>
        <div className="hidden flex-1 lg:flex lg:justify-center">
          <SearchBox />
        </div>
        <div className="hidden items-center gap-4 lg:flex">
          {tools.map(({ name, path, Icon }) => (
            <Link className="nav-tool" key={name} to={path}>
              <Icon size={19} />
              {name}
              {['Likes', 'Card'].includes(name) && (
                <small>{items[name==='Likes'?'likes':'card'].length}</small>
              )}
            </Link>
          ))}
          <button
            className="nav-tool"
            aria-expanded={panel === 'Profile'}
            onMouseEnter={() => setPanel('Profile')}
            onClick={() => setPanel('Profile')}
          >
            <UserRound size={19} />
            Profile
          </button>
        </div>
        <MobileNavButton
          aria-label="Open search"
          onClick={() => setSheet('Search')}
        >
          <Search />
        </MobileNavButton>
      </div>
      <nav
        aria-label="Collections"
        className="hidden justify-center gap-12 border-t border-border py-2 lg:flex"
      >
        {collections.map((c) => (
          <button
            key={c.name}
            aria-expanded={panel === c.name}
            onMouseEnter={() => setPanel(c.name)}
            onFocus={() => setPanel(c.name)}
            onClick={() => setPanel(c.name)}
          >
            {c.name}
            <ChevronDown size={12} />
          </button>
        ))}
      </nav>
      {selected && (
        <div className="mega">
          <div>
            <p className="eyebrow">Collection</p>
            <h2>{selected.name}</h2>
            <Link to={collectionPath(selected.name)}>
              Explore collection <ArrowUpRight size={14} />
            </Link>
          </div>
          <div>
            <strong>Designs</strong>
            {selected.pieces.map((p) => (
              <Link
                key={p}
                to={
                  collectionPath(selected.name) +
                  '?type=' +
                  encodeURIComponent(p)
                }
              >
                {p}
              </Link>
            ))}
          </div>
          <div>
            <strong>Occasion</strong>
            {['Everyday', 'Bridal', 'Celebration'].map((o) => (
              <Link
                key={o}
                to={collectionPath(selected.name) + '?occasion=' + o}
              >
                {o}
              </Link>
            ))}
          </div>
          <img src={demoImage(selected.image)} alt={selected.alt} />
        </div>
      )}
      {panel === 'Profile' && (
        <div className="profile-menu">
          {accountLinks}
        </div>
      )}
      {sheet && (
        <Modal title={sheet} onClose={() => setSheet('')}>
          {sheet === 'Search' ? (
            <SearchBox />
          ) : (
            <div className="mobile-links">
              {collections.map((c) => (
                <details key={c.name}>
                  <summary>{c.name}</summary>
                  <Link to={collectionPath(c.name)}>Explore {c.name}</Link>
                </details>
              ))}
              {tools.map((t) => (
                <Link key={t.name} to={t.path}>
                  {t.name}
                </Link>
              ))}
              {accountLinks}
            </div>
          )}
        </Modal>
      )}
    </header>
  );
}
