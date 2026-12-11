import { Link } from 'react-router-dom';
import { categories } from '../data/categories.js';

export default function Footer() {
  return (
    <footer>
      <div className="wrap fc">
        <div>
          <img className="logoimg logoimg-f" src="/logo.png" alt="PrintOver, Event Printing & Merchandise" width="293" height="88" />
          <p>Event printing and merchandise in Nairobi, delivered across Kenya.</p>
          <p className="wetag">We Print <em>Your Vision</em></p>
        </div>
        <div>
          <b style={{ color: 'var(--ink)' }}>Products</b>
          <div className="fl">
            {categories.map((c) => <Link key={c.slug} to={`/category/${c.slug}`}>{c.name}</Link>)}
          </div>
        </div>
        <div>
          <b style={{ color: 'var(--ink)' }}>Services and delivery</b>
          <p>Same-day printing in Nairobi<br />Delivery added to your bill<br />Bulk order quotes</p>
        </div>
        <div>
          <b style={{ color: 'var(--ink)' }}>Contact</b>
          <p>
            Irene Munjiru, Event Printing &amp; Branding<br />
            Sheikh Karume Road, Shaym Court Building, Room 204<br />
            Phone and WhatsApp: 0726 103 023<br />
            eventsprintova@gmail.com<br />
            Open Monday to Saturday, 9:00am to 8:00pm
          </p>
        </div>
      </div>
      <div className="wrap cr">© 2026 PrintOver.</div>
    </footer>
  );
}
