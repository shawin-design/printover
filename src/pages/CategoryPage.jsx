import { Link, useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import Tiles from '../components/Tiles.jsx';
import NotFound from './NotFound.jsx';
import { categories } from '../data/categories.js';
import { products } from '../data/products.js';
import { useMeta } from '../lib.js';

export default function CategoryPage() {
  const { slug } = useParams();
  const i = categories.findIndex((c) => c.slug === slug);
  const c = categories[i];
  useMeta(c ? `${c.name} | PrintOver` : 'Not found | PrintOver', c?.desc);
  if (!c) return <NotFound />;
  const list = products.filter((p) => p.cat === i);
  return (
    <>
      <nav className="bc" aria-label="Breadcrumb"><Link to="/">Home</Link> / {c.name}</nav>
      <h1 className="ctitle">{c.name}</h1>
      <p className="sub">{list.length} products. Open one for sizes and options, or tap Order now to send it on WhatsApp.</p>
      <div className="pg" style={{ marginBottom: 24 }}>
        {list.map((p) => <ProductCard key={p.slug} product={p} />)}
      </div>
      <section>
        <h2 className="sec">More categories</h2>
        <Tiles exclude={i} />
      </section>
    </>
  );
}
