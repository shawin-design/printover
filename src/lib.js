import { useEffect } from 'react';

export const WA = '254726103023';
export const BIZ = 'PrintOver';
export const money = (n) => 'KES ' + n.toLocaleString('en-KE');

// The "From" price: base price plus the cheapest option in every group
export const fromPrice = (p) => p.base + p.groups.reduce((s, g) => s + Math.min(...g.options.map((o) => o.add)), 0);
export const unitPrice = (p, sel) => p.base + p.groups.reduce((s, g, i) => s + g.options[sel[i]].add, 0);

export const waLink = (text) => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;

export function orderMessage(p, sel, qty) {
  const total = unitPrice(p, sel) * qty;
  const details = p.groups.map((g, i) => `${g.label}: ${g.options[sel[i]].label}`).join('\n');
  return `Hello ${BIZ}, I’d like to order:\n${p.name}\n${details}\nQuantity: ${qty}\nEstimated total: ${money(total)}\nPlease confirm and share the payment details.`;
}

export const SITE_TITLE = 'PrintOver | Event printing and merchandise in Nairobi';

// Sets the browser tab title and the page description for Google
export function useMeta(title, description) {
  useEffect(() => {
    document.title = title;
    let m = document.querySelector('meta[name="description"]');
    if (!m) {
      m = document.createElement('meta');
      m.name = 'description';
      document.head.appendChild(m);
    }
    if (description) m.content = description;
  }, [title, description]);
}
