import { useEffect, useState } from 'react';
import store from '../store/store';
import { addItem, clearCart, removeItem } from '../store/cartActions';

function CartCounter() {
  const [cartState, setCartState] = useState(() => store.getState());

  useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      setCartState(store.getState());
    });
    return unsubscribe;
  }, []);

  const itemCount = cartState.items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );
  const totalAmount = cartState.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <section className="card">
      <h2>Cart Counter (Direct Store Subscription)</h2>
      <div className="btn-row">
        <button
          type="button"
          onClick={() => store.dispatch(addItem('samosa', 'Samosa', 15))}
        >
          Add Samosa (₹15)
        </button>
        <button
          type="button"
          onClick={() => store.dispatch(addItem('tea', 'Tea', 10))}
        >
          Add Tea (₹10)
        </button>
        <button
          type="button"
          onClick={() => store.dispatch(removeItem('tea'))}
        >
          Remove Tea
        </button>
        <button type="button" onClick={() => store.dispatch(clearCart())}>
          Clear
        </button>
      </div>
      <p>Items: <strong>{itemCount}</strong></p>
      <p>Total: <strong>₹{totalAmount}</strong></p>
    </section>
  );
}

export default CartCounter;
