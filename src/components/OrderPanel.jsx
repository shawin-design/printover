import { useState } from 'react';
import { money, unitPrice, orderMessage, waLink } from '../lib.js';

// The price box: pick options and quantity, see the total, send the order on WhatsApp
export default function OrderPanel({ product: p, inline = false }) {
  const [sel, setSel] = useState(p.groups.map(() => 0));
  const [qty, setQty] = useState(p.qty.start);
  const unit = unitPrice(p, sel);
  const setQ = (n) => setQty(Math.max(p.qty.min, n));

  return (
    <div className={'panel' + (inline ? ' inline' : '')}>
      <h2>Get your price</h2>
      <p>{p.name}. Estimates update as you choose.</p>
      {p.groups.map((g, i) => (
        <div className="fld" key={g.label}>
          <span className="lb">{g.label}</span>
          <div className="seg">
            {g.options.map((o, j) => (
              <button
                type="button"
                key={o.label}
                aria-pressed={sel[i] === j}
                onClick={() => setSel(sel.map((v, k) => (k === i ? j : v)))}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>
      ))}
      <div className="fld">
        <label className="lb" htmlFor={'qty-' + p.slug + (inline ? '-i' : '')}>Quantity</label>
        <div className="step">
          <button type="button" aria-label="Decrease quantity" onClick={() => setQ(qty - p.qty.step)}>−</button>
          <input
            id={'qty-' + p.slug + (inline ? '-i' : '')}
            type="number"
            inputMode="numeric"
            value={qty}
            onChange={(e) => setQty(parseInt(e.target.value) || p.qty.min)}
            onBlur={() => setQ(qty)}
          />
          <button type="button" aria-label="Increase quantity" onClick={() => setQty(qty + p.qty.step)}>+</button>
        </div>
      </div>
      <div className="total">
        <span>{money(unit)} each</span>
        <b>{money(unit * qty)}</b>
      </div>
      <a className="btn wa" href={waLink(orderMessage(p, sel, qty))} target="_blank" rel="noopener noreferrer">
        Order on WhatsApp
      </a>
      <p className="fine">You’ll send your artwork in the chat. We confirm the final price before you pay.</p>
    </div>
  );
}
