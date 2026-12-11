import { Link } from 'react-router-dom';
import { categories } from '../data/categories.js';
import { products } from '../data/products.js';

const bySlug = Object.fromEntries(products.map((p) => [p.slug, p]));

// Category tiles. "exclude" hides the category you are already on.
export default function Tiles({ exclude = -1 }) {
  return (
    <div className="tiles">
      {categories.map((c, i) => {
        if (i === exclude) return null;
        const img = bySlug[c.tile]?.images[0];
        const count = products.filter((p) => p.cat === i).length;
        return (
          <Link key={c.slug} className={`tile t${i % 4}${img ? ' has' : ''}`} to={`/category/${c.slug}`}>
            {img && <img className="sci" src={img} alt="" loading="lazy" />}
            <b>{c.name}</b>
            <span>{count} products</span>
          </Link>
        );
      })}
    </div>
  );
}
