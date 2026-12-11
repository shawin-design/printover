import { Link } from 'react-router-dom';
import { useMeta } from '../lib.js';

export default function NotFound() {
  useMeta('Page not found | PrintOver', '');
  return (
    <div className="nf404">
      <h1 className="ctitle">We couldn’t find that page</h1>
      <p className="sub">The link may be old. Browse all products, or message us on WhatsApp and we’ll help.</p>
      <Link className="btn m" to="/shop">Browse all products</Link>
    </div>
  );
}
