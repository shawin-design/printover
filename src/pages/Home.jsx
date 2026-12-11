import { Link } from 'react-router-dom';
import Hero from '../components/Hero.jsx';
import Tiles from '../components/Tiles.jsx';
import CategoryRows from '../components/CategoryRows.jsx';
import { categories } from '../data/categories.js';
import { SITE_TITLE, useMeta } from '../lib.js';

export default function Home() {
  useMeta(SITE_TITLE, 'PrintOver prints business cards, banners, T-shirts, event branding and corporate gifts in Nairobi and delivers across Kenya. See the price and order on WhatsApp.');
  return (
    <>
      <Hero />
      <div className="pops">
        <span>Popular:</span>
        {[2, 3, 0, 4].map((i) => <Link key={i} to={`/category/${categories[i].slug}`}>{categories[i].name}</Link>)}
      </div>
      <section id="products">
        <h2 className="sec">Shop by category</h2>
        <p className="sub">Choose a category, or scroll to see our most ordered products.</p>
        <div id="tiles"><Tiles /></div>
        <CategoryRows limit={4} />
      </section>
      <section className="band">
        <div className="stats">
          <div><b>Same day</b><span>printing in Nairobi</span></div>
          <div><b>47</b><span>counties we deliver to</span></div>
          <div><b>WhatsApp</b><span>orders and payments</span></div>
          <div><b>Free</b><span>artwork check</span></div>
        </div>
      </section>
      <section className="corp">
        <div>
          <h2 className="sec">Printing for companies, schools and organisations</h2>
          <p className="sub">Ordering for a team or an event? We keep colours consistent across items, quote volume prices and can invoice your accounts team.</p>
          <a className="btn m" href="https://wa.me/254726103023?text=Hello%20PrintOver%2C%20I%27d%20like%20a%20corporate%20quote." target="_blank" rel="noopener noreferrer">Request a corporate quote</a>
        </div>
        <div className="box">
          <ul>
            <li>Artwork checked before printing</li>
            <li>Volume pricing on larger orders</li>
            <li>Invoices for company orders</li>
            <li>One contact for every item</li>
          </ul>
        </div>
      </section>
      <section id="delivery">
        <h2 className="sec">Delivery and payment</h2>
        <p className="sub">Simple rules, so there are no surprises at the end.</p>
        <div className="info">
          <div className="box"><h3>Delivery</h3><ul>
            <li>Delivery is added to your bill, based on where we send your order</li>
            <li>We deliver to all 47 counties by courier</li>
            <li>Collect from our shop at no charge</li>
          </ul></div>
          <div className="box"><h3>Payment</h3><ul>
            <li>We share the payment details with you on WhatsApp</li>
            <li>Send your artwork in the same chat</li>
            <li>We start printing once payment and artwork are confirmed</li>
          </ul></div>
        </div>
      </section>
      <section id="faq">
        <h2 className="sec">Questions</h2>
        <div className="faq">
          <details><summary>How long does printing take?</summary><p>Standard orders take 3 working days. Same-day printing is available in Nairobi for an extra fee, depending on the job.</p></details>
          <details><summary>Do you deliver outside Nairobi?</summary><p>Yes, to all 47 counties by courier. The delivery fee is added to your bill.</p></details>
          <details><summary>Which file should I send?</summary><p>A print-ready PDF is best. PNG and AI files also work. We check every file and tell you if something needs fixing before we print.</p></details>
          <details><summary>How do I pay?</summary><p>We share the payment details on WhatsApp once we confirm your price and artwork.</p></details>
        </div>
      </section>
      <Contact />
    </>
  );
}

function Icon({ cls, children }) {
  return <span className={'ci ' + cls}><svg viewBox="0 0 24 24" aria-hidden="true">{children}</svg></span>;
}

function Contact() {
  return (
    <section id="contact">
      <div className="cc">
        <div className="cl">
          <div className="cname">Irene Munjiru</div>
          <div className="ctag">Event Printing &amp; Branding</div>
          <div className="cwe">We Print <em>Your Vision</em></div>
        </div>
        <ul className="crows">
          <li><Icon cls="g"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></Icon><a href="tel:+254726103023">0726 103 023</a></li>
          <li><Icon cls="o"><path d="M4 20l1.4-4.2A8.5 8.5 0 1 1 8.2 18.7z" /><path d="M9 9.5c.3 2.2 2.3 4.2 4.5 4.5l1.3-1.2-1.8-1-.8.6a3 3 0 0 1-1.5-1.5l.6-.8-1-1.8z" /></Icon><a href="https://wa.me/254726103023" target="_blank" rel="noopener noreferrer">WhatsApp: 0726 103 023</a></li>
          <li><Icon cls="g"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></Icon><a href="mailto:eventsprintova@gmail.com">eventsprintova@gmail.com</a></li>
          <li><Icon cls="o"><path d="M12 21s-6-5.2-6-10a6 6 0 0 1 12 0c0 4.8-6 10-6 10z" /><circle cx="12" cy="11" r="2.2" /></Icon><a href="https://www.google.com/maps/search/?api=1&query=Shaym+Court+Building+Sheikh+Karume+Road+Nairobi" target="_blank" rel="noopener noreferrer">Sheikh Karume Road,<br />Shaym Court Building, Room 204</a></li>
        </ul>
      </div>
    </section>
  );
}
