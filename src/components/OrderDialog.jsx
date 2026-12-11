import { createContext, useContext, useEffect, useRef, useState } from 'react';
import OrderPanel from './OrderPanel.jsx';

const Ctx = createContext(() => {});
export const useOrder = () => useContext(Ctx);

// Provides openOrder(product) to the whole site and renders the popup
export function OrderProvider({ children }) {
  const [product, setProduct] = useState(null);
  const ref = useRef(null);

  useEffect(() => {
    const d = ref.current;
    if (product && d && !d.open) d.showModal();
  }, [product]);

  const close = () => {
    ref.current?.close();
  };

  return (
    <Ctx.Provider value={setProduct}>
      {children}
      <dialog
        ref={ref}
        aria-label="Order"
        onClose={() => setProduct(null)}
        onClick={(e) => e.target === ref.current && close()}
      >
        <button type="button" className="x" aria-label="Close" onClick={close}>×</button>
        {product && <OrderPanel key={product.slug} product={product} />}
      </dialog>
    </Ctx.Provider>
  );
}
