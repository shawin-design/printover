import { Link, useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import Tiles from '../components/Tiles.jsx';
import { categories } from '../data/categories.js';
import { products } from '../data/products.js';
import { useMeta } from '../lib.js';

export default function SearchPage() {
  const [params] = useSearchParams();
  const q = (params.get('q') || '').trim();
  useMeta('Search | PrintOver', 'Search PrintOver products.');
  const list = products.filter((p) => (p.name + ' ' + categories[p.cat].name).toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <nav className="bc" aria-label="Breadcrumb"><Link to="/">Home</Link> / Search results</nav>
      <h1 className="ctitle">Search results</h1>
      <p className="sub">{list.length} results{q ? ` for “${q}”` : ''}</p>
      {list.length ? (
        <div className="pg" style={{ marginBottom: 24 }}>{list.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
      ) : (
        <p className="sub">Nothing matched. Try a shorter word, or message us on WhatsApp.</p>
      )}
      <section><h2 className="sec">Browse categories</h2><Tiles /></section>
    </>
  );
}
