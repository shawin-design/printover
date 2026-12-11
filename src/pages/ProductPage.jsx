import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import OrderPanel from '../components/OrderPanel.jsx';
import ProductCard from '../components/ProductCard.jsx';
import NotFound from './NotFound.jsx';
import { categories } from '../data/categories.js';
import { products } from '../data/products.js';
import { fromPrice, money, useMeta } from '../lib.js';

export default function ProductPage() {
  const { slug } = useParams();
  const p = products.find((x) => x.slug === slug);
  const [shot, setShot] = useState(0);
  useEffect(() => setShot(0), [slug]);
  useMeta(
    p ? `${p.name} | PrintOver` : 'Not found | PrintOver',
    p ? `${p.name} printed to order in Nairobi. From ${money(fromPrice(p))}. Choose options, see the price and order on WhatsApp.` : ''
  );

  // Product details for Google
  useEffect(() => {
    if (!p) return;
    const s = document.createElement('script');
    s.type = 'application/ld+json';
    s.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: p.name,
      image: p.images.map((u) => location.origin + u),
      brand: { '@type': 'Brand', name: 'PrintOver' },
      offers: { '@type': 'Offer', priceCurrency: 'KES', price: fromPrice(p), availability: 'https://schema.org/InStock' },
    });
    document.head.appendChild(s);
    return () => s.remove();
  }, [p]);

  if (!p) return <NotFound />;
  const cat = categories[p.cat];
  const related = products.filter((x) => x.cat === p.cat && x.slug !== p.slug).slice(0, 4);

  return (
    <>
      <nav className="bc" aria-label="Breadcrumb">
        <Link to="/">Home</Link> / <Link to={`/category/${cat.slug}`}>{cat.name}</Link> / {p.name}
      </nav>
      <div className="pdp">
        <div className="gal">
          {p.images.length ? (
            <img className="big" src={p.images[shot]} alt={`${p.name} photo ${shot + 1}`} width="900" height="675" />
          ) : (
            <div className={'big s t' + (p.cat % 4)}><em>{p.name}</em></div>
          )}
          {p.images.length > 1 && (
            <div className="thumbs">
              {p.images.map((u, i) => (
                <button key={u} type="button" aria-label={`Show photo ${i + 1}`} aria-pressed={shot === i} onClick={() => setShot(i)}>
                  <img src={u} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div>
          <h1>{p.name}</h1>
          <p className="pfrom">From {money(fromPrice(p))}</p>
          <p className="pdesc">{p.name} printed to order by PrintOver in Nairobi. Choose your options, see the estimate and send the order on WhatsApp.</p>
          <OrderPanel key={p.slug} product={p} inline />
        </div>
      </div>

      <section>
        <h2 className="sec">Sizes, options and details</h2>
        <table className="specs">
          <tbody>
            {p.groups.map((g) => (
              <tr key={g.label}>
                <th scope="row">{g.label}</th>
                <td>{g.options.map((o) => (o.add ? `${o.label} (${o.add > 0 ? '+' : '−'}${money(Math.abs(o.add))} each)` : o.label)).join(', ')}</td>
              </tr>
            ))}
            <tr><th scope="row">Starting price</th><td>{money(fromPrice(p))} each</td></tr>
            <tr><th scope="row">Smallest order</th><td>{p.qty.min} {p.qty.min === 1 ? 'piece' : 'pieces'}</td></tr>
            <tr><th scope="row">Artwork</th><td>Send a print-ready PDF in the WhatsApp chat. PNG and AI files also work. We check every file before printing.</td></tr>
            <tr><th scope="row">Turnaround</th><td>Standard orders take 3 working days. Same-day printing in Nairobi is available for an extra fee, depending on the job.</td></tr>
            <tr><th scope="row">Delivery</th><td>Added to your bill. We deliver to all 47 counties, or you can collect from our shop at no charge.</td></tr>
            <tr><th scope="row">Other details</th><td>Need a different size, paper or quantity? <a href={`https://wa.me/254726103023?text=${encodeURIComponent(`Hello PrintOver, I have a question about ${p.name}.`)}`} target="_blank" rel="noopener noreferrer">Ask us on WhatsApp</a>.</td></tr>
          </tbody>
        </table>
      </section>

      {related.length > 0 && (
        <section>
          <div className="ch rh"><h2 className="sec" style={{ margin: 0 }}>More in {cat.name}</h2><Link to={`/category/${cat.slug}`}>View all</Link></div>
          <div className="pg" style={{ marginTop: 16 }}>{related.map((x) => <ProductCard key={x.slug} product={x} />)}</div>
        </section>
      )}
    </>
  );
}
