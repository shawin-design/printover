import { Link } from 'react-router-dom';
import Slider from './Slider.jsx';
import { useOrder } from './OrderDialog.jsx';
import { fromPrice, money } from '../lib.js';

export default function ProductCard({ product }) {
  const openOrder = useOrder();
  return (
    <div className="pc">
      <Slider product={product} />
      <b><Link to={`/products/${product.slug}`}>{product.name}</Link></b>
      <span>From {money(fromPrice(product))}</span>
      <button type="button" className="btn m" onClick={() => openOrder(product)}>Order now</button>
    </div>
  );
}
