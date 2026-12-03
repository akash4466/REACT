import { useDispatch, useSelector } from 'react-redux';
import { addItem, clearCart, placeOrder, removeItem, removeLastItem } from '../store/cartActions';

export default function CartPanel() {
  const dispatch = useDispatch();
  const items = useSelector((s) => s.items);
  const total = items.reduce((s, i) => s + i.price * i.quantity, 0);

  return (
    <section className="card">
      <h2>Cart</h2>
      {items.map((item) => (
        <div key={item.id} className="row-item">
          <span>{item.name} (₹{item.price} × {item.quantity})</span>
          <div className="btn-group">
            <button type="button" onClick={() => dispatch(removeItem(item.id))}>-</button>
            <button type="button" onClick={() => dispatch(addItem(item))}>+</button>
          </div>
        </div>
      ))}
      <p><strong>Total: ₹{total}</strong></p>
      <div className="btn-group">
        <button type="button" onClick={() => dispatch(removeLastItem())}>Undo</button>
        <button type="button" className="danger" onClick={() => dispatch(clearCart())}>Clear</button>
        <button type="button" className="primary" disabled={!items.length} onClick={() => dispatch(placeOrder())}>Place order</button>
      </div>
    </section>
  );
}
