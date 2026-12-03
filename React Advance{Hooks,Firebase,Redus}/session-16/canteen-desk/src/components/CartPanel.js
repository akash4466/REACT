import { useDispatch, useSelector } from 'react-redux';
import {
  addItem,
  clearCart,
  placeOrder,
  removeItem,
  removeLastItem,
} from '../store/cartActions';

function CartPanel() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.items);

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <section className="card">
      <div className="card-header">
        <h2>Order Cart</h2>
        <div className="btn-group">
          <button
            type="button"
            disabled={items.length === 0}
            onClick={() => dispatch(removeLastItem())}
          >
            Undo
          </button>
          <button
            type="button"
            className="danger"
            disabled={items.length === 0}
            onClick={() => dispatch(clearCart())}
          >
            Clear
          </button>
        </div>
      </div>

      <ul className="cart-list">
        {items.map((item) => (
          <li key={item.id} className="row-item">
            <div>
              <strong>{item.name}</strong> — ₹{item.price} × {item.quantity}
            </div>
            <div className="btn-group">
              <button
                type="button"
                onClick={() => dispatch(removeItem(item.id))}
              >
                -
              </button>
              <button type="button" onClick={() => dispatch(addItem(item))}>
                +
              </button>
            </div>
          </li>
        ))}
        {items.length === 0 && <li>Your cart is empty.</li>}
      </ul>

      <div className="cart-total">
        <strong>Total: ₹{total}</strong>
        <button
          type="button"
          className="primary"
          disabled={items.length === 0}
          onClick={() => dispatch(placeOrder())}
        >
          Place order
        </button>
      </div>
    </section>
  );
}

export default CartPanel;
