import { useRef, useState } from 'react';

// Photo slider: swipe, arrows, dots. Shows a coloured name block if a product has no photo yet.
export default function Slider({ product }) {
  const ref = useRef(null);
  const [k, setK] = useState(0);
  const imgs = product.images;
  const n = imgs.length;

  const go = (d) => {
    const t = ref.current;
    const i = Math.round(t.scrollLeft / t.clientWidth);
    const reduce = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    t.scrollTo({ left: ((i + d + n) % n) * t.clientWidth, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <div className="sl">
      <div
        className="trk"
        ref={ref}
        onScroll={(e) => setK(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
      >
        {n ? (
          imgs.map((u, i) => <img className="s" key={u} src={u} alt={`${product.name} photo ${i + 1}`} loading="lazy" width="400" height="300" />)
        ) : (
          <div className={'s t' + (product.cat % 4)}><em>{product.name}</em></div>
        )}
      </div>
      {n > 1 && (
        <>
          <button type="button" className="ar l" aria-label="Previous photo" onClick={() => go(-1)}>‹</button>
          <button type="button" className="ar r" aria-label="Next photo" onClick={() => go(1)}>›</button>
          <div className="dots">
            {imgs.map((u, i) => <i key={u} className={i === k ? 'on' : ''} />)}
          </div>
        </>
      )}
    </div>
  );
}
