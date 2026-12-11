import { Link } from 'react-router-dom';
import { products } from '../data/products.js';
import { useOrder } from './OrderDialog.jsx';
import { fromPrice, money } from '../lib.js';

// The two moving photo columns beside the headline
function Track({ ids, reverse }) {
  const openOrder = useOrder();
  const list = ids.map((i) => products[i]);
  const group = (hidden) =>
    list.map((p, n) => (
      <button
        key={(hidden ? 'h' : 'v') + p.slug}
        type="button"
        className={`ht${p.images[0] ? ' has' : ''} t${(ids[n]) % 4}`}
        onClick={() => openOrder(p)}
        aria-hidden={hidden || undefined}
        tabIndex={hidden ? -1 : undefined}
      >
        {p.images[0] && <img className="sci" src={p.images[0]} alt="" loading="lazy" />}
        <span className="hf">From {money(fromPrice(p))}</span>
        <b>{p.name}</b>
        <span className="hord">Order now →</span>
      </button>
    ));
  return (
    <div className={'hcol' + (reverse ? ' rv' : '')}>
      <div className="htrack">{group(false)}{group(true)}</div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero3">
      <Track ids={[9, 0, 10, 13, 12, 16]} />
      <div className="hmid">
        <h1>We print <em>your vision.</em></h1>
        <p>Event printing, branding and merchandise in Nairobi. Choose a product, see the price in shillings and order on WhatsApp.</p>
        <div className="cta">
          <a className="btn hw" href="#rows">Shop now →</a>
          <a className="btn ho2" href="#tiles">Browse categories</a>
        </div>
        <ul className="ticks">
          <li>Same-day printing in Nairobi</li>
          <li>Delivery added to your bill</li>
          <li>Delivery to all 47 counties</li>
        </ul>
      </div>
      <Track ids={[20, 6, 7, 8, 18, 3]} reverse />
    </section>
  );
}
