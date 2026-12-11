import Tiles from '../components/Tiles.jsx';
import CategoryRows from '../components/CategoryRows.jsx';
import { Link } from 'react-router-dom';
import { products } from '../data/products.js';
import { useMeta } from '../lib.js';

export default function Shop() {
  useMeta('All products | PrintOver', `All ${products.length} PrintOver products: cards, banners, apparel, mugs, stickers, packaging and corporate gifts.`);
  return (
    <>
      <nav className="bc" aria-label="Breadcrumb"><Link to="/">Home</Link> / All products</nav>
      <h1 className="ctitle">All products</h1>
      <p className="sub">{products.length} products. Open one to see sizes, options and the price before you order.</p>
      <Tiles />
      <CategoryRows />
    </>
  );
}
