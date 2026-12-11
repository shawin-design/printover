import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { categories } from '../data/categories.js';
import { products } from '../data/products.js';
import { fromPrice, money } from '../lib.js';

const bySlug = Object.fromEntries(products.map((p) => [p.slug, p]));

function Marquee() {
  const items = ['Same-day printing in Nairobi', 'Delivery to all 47 counties', 'Payment arranged on WhatsApp', 'Delivery added to your bill'];
  const group = (hidden) => (
    <div className="mg" aria-hidden={hidden || undefined}>
      {items.map((t) => <span key={t}>{t}</span>)}
    </div>
  );
  return (
    <div className="mq" role="marquee" aria-label="Offers">
      <div className="mt">{group(false)}{group(true)}</div>
    </div>
  );
}

function MegaMenu({ k }) {
  if (k === 'all') {
    return (
      <div className="wrap mmg">
        <div className="mmp">
          <div className="mmi t0"><em>All products</em></div>
          <b>All products</b>
          <p>{products.length} made-to-order products in {categories.length} categories. The price is on each product, before you order.</p>
          <Link className="btn m" to="/shop">Browse all products</Link>
        </div>
        <div className="mml">
          {categories.map((c, i) => (
            <Link key={c.slug} className="mmc" to={`/category/${c.slug}`}>
              <b>{c.name}</b>
              <small>{products.filter((p) => p.cat === i).length} products</small>
            </Link>
          ))}
        </div>
      </div>
    );
  }
  const i = +k;
  const c = categories[i];
  const img = bySlug[c.tile]?.images[0];
  return (
    <div className="wrap mmg">
      <div className="mmp">
        <div className={'mmi t' + (i % 4)}>{img ? <img src={img} alt="" /> : <em>{c.name}</em>}</div>
        <b>{c.name}</b>
        <p>{c.desc}</p>
        <Link className="btn m" to={`/category/${c.slug}`}>Explore all {c.name.toLowerCase()}</Link>
        <small>Same-day rush in Nairobi. Delivery added to your bill.</small>
      </div>
      <div className="mml">
        {products.filter((p) => p.cat === i).map((p, n) => (
          <Link key={p.slug} className="mmit" to={`/products/${p.slug}`}>
            <span className={'mmt t' + (n % 4)}>{p.images[0] ? <img src={p.images[0]} alt="" /> : p.name[0]}</span>
            <span><b>{p.name}</b><small>From {money(fromPrice(p))}</small></span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState(null);
  const timer = useRef();
  const loc = useLocation();
  const nav = useNavigate();
  const canHover = typeof matchMedia === 'function' && matchMedia('(hover:hover)').matches;

  useEffect(() => setOpen(null), [loc.pathname]);
  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && setOpen(null);
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, []);

  const show = (k) => {
    if (!canHover) return;
    clearTimeout(timer.current);
    setOpen(k);
  };
  const submit = (e) => {
    e.preventDefault();
    const q = new FormData(e.currentTarget).get('q').toString().trim();
    nav('/search?q=' + encodeURIComponent(q));
  };

  return (
    <>
      <Marquee />
      <div
        className="top"
        onMouseLeave={() => { timer.current = setTimeout(() => setOpen(null), 150); }}
        onMouseEnter={() => clearTimeout(timer.current)}
      >
        <div className="ub wrap">
          <span>WhatsApp 0726 103 023 &nbsp; eventsprintova@gmail.com</span>
          <span><Link to="/#faq">Help</Link> &nbsp; <Link to="/#contact">Contact</Link> &nbsp; Delivery added to your bill</span>
        </div>
        <header>
          <div className="wrap nav">
            <Link className="logo" to="/" aria-label="PrintOver home">
              <img className="logoimg" src="/logo.png" alt="PrintOver, Event Printing & Merchandise" width="293" height="88" />
            </Link>
            <form className="sq" role="search" onSubmit={submit}>
              <input name="q" type="search" placeholder="Search for business cards, banners, stickers, books..." aria-label="Search products" />
            </form>
            <Link className="hl" to="/#faq">Help</Link>
            <a className="btn wa" href="https://wa.me/254726103023" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
          </div>
        </header>
        <div className="cn wrap">
          <NavLink to="/shop" data-m="all" className={open === 'all' ? 'hv' : ''} onMouseEnter={() => show('all')} onFocus={() => show('all')}>
            All products<i className="cv" />
          </NavLink>
          {categories.map((c, i) => (
            <NavLink
              key={c.slug}
              to={`/category/${c.slug}`}
              className={({ isActive }) => (isActive ? 'on ' : '') + (open === String(i) ? 'hv' : '')}
              onMouseEnter={() => show(String(i))}
              onFocus={() => show(String(i))}
            >
              {c.nav}<i className="cv" />
            </NavLink>
          ))}
        </div>
        {open !== null && (
          <div className="mm" onClick={(e) => e.target.closest('a') && setOpen(null)}>
            <MegaMenu k={open} />
          </div>
        )}
      </div>
    </>
  );
}
