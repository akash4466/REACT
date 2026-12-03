import { useDispatch, useSelector } from 'react-redux';
import { addItem, clearCart, placeOrder, removeItem, removeLastItem } from '../store/cartActions';

export default function CartPanel() {
  const dispatch = useDispatch();
  const items = useSelector((s) => s.items);
  const total = items.reduce((s, i) => s + i.price * i.quantity, 0);

  return (
    <section className="card">
      <div className="card-header">
        <h2>Order Cart</h2>
        <div className="btn-group">
          <button type="button" disabled={!items.length} onClick={() => dispatch(removeLastItem())}>Undo</button>
          <button type="button" className="danger" disabled={!items.length} onClick={() => dispatch(clearCart())}>Clear</button>
        </div>
      </div>
      {items.map((item) => (
        <div key={item.id} className="row-item">
          <span>{item.name} — ₹{item.price} × {item.quantity}</span>
          <div className="btn-group">
            <button type="button" onClick={() => dispatch(removeItem(item.id))}>-</button>
            <button type="button" onClick={() => dispatch(addItem(item))}>+</button>
          </div>
        </div>
      ))}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14 }}>
        <strong>Total: ₹{total}</strong>
        <button type="button" className="primary" disabled={!items.length} onClick={() => dispatch(placeOrder())}>Place order</button>
      </div>
    </section>
  );
}
