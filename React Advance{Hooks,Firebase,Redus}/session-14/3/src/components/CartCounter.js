import { useEffect, useState } from 'react';
import store from '../store/store';
import { addItem, clearCart, removeItem } from '../store/cartActions';

export default function CartCounter() {
  const [cart, setCart] = useState(() => store.getState());
  useEffect(() => store.subscribe(() => setCart(store.getState())), []);

  const count = cart.items.reduce((s, i) => s + i.quantity, 0);
  const total = cart.items.reduce((s, i) => s + i.price * i.quantity, 0);

  return (
    <section className="card">
      <h2>Cart Counter</h2>
      <div className="btn-group">
        <button type="button" onClick={() => store.dispatch(addItem('samosa', 'Samosa', 15))}>Add Samosa (₹15)</button>
        <button type="button" onClick={() => store.dispatch(addItem('tea', 'Tea', 10))}>Add Tea (₹10)</button>
        <button type="button" onClick={() => store.dispatch(removeItem('tea'))}>Remove Tea</button>
        <button type="button" className="danger" onClick={() => store.dispatch(clearCart())}>Clear</button>
      </div>
      <p>Items: <strong>{count}</strong> | Total: <strong>₹{total}</strong></p>
    </section>
  );
}
