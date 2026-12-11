import { Link } from 'react-router-dom';
import { categories } from '../data/categories.js';
import { products } from '../data/products.js';
import ProductCard from './ProductCard.jsx';

// One row per category. limit = how many products to show per row (omit to show all).
export default function CategoryRows({ limit }) {
  return (
    <div id="rows">
      {categories.map((c, i) => {
        const list = products.filter((p) => p.cat === i);
        return (
          <div className="cat" key={c.slug}>
            <div className="ch rh">
              <h3>{c.name}</h3>
              <Link to={`/category/${c.slug}`}>View all</Link>
            </div>
            <div className="pg">
              {(limit ? list.slice(0, limit) : list).map((p) => <ProductCard key={p.slug} product={p} />)}
            </div>
          </div>
        );
      })}
    </div>
  );
}
