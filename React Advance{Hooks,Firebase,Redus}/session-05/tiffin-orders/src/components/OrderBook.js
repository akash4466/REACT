import { useReducer, useState } from 'react';
import { initialOrderBookState, orderBookReducer } from '../orderBookReducer';
import OrderRow from './OrderRow';

function OrderBook() {
  const [state, dispatch] = useReducer(
    orderBookReducer,
    initialOrderBookState
  );
  const [customer, setCustomer] = useState('');
  const [area, setArea] = useState('');
  const [thalis, setThalis] = useState('1');

  const handleAddOrder = (e) => {
    e.preventDefault();
    if (!customer.trim() || !area.trim()) return;
    dispatch({
      type: 'add_order',
      payload: {
        customer: customer.trim(),
        area: area.trim(),
        thalis: Number(thalis) || 1,
      },
    });
    setCustomer('');
    setArea('');
    setThalis('1');
  };

  const pendingAmount = state.orders
    .filter((order) => !order.delivered)
    .reduce((sum, order) => sum + order.thalis * 80, 0);

  return (
    <section className="card">
      <h2>Daily Order Book</h2>

      <form className="add-order-form" onSubmit={handleAddOrder}>
        <input
          type="text"
          placeholder="Customer name"
          value={customer}
          onChange={(e) => setCustomer(e.target.value)}
        />
        <input
          type="text"
          placeholder="Area"
          value={area}
          onChange={(e) => setArea(e.target.value)}
        />
        <input
          type="number"
          min="1"
          placeholder="Thalis"
          value={thalis}
          onChange={(e) => setThalis(e.target.value)}
        />
        <button type="submit" className="primary">
          Add Order
        </button>
      </form>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Customer</th>
            <th>Area</th>
            <th>Thalis</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {state.orders.map((order) => (
            <OrderRow key={order.id} order={order} dispatch={dispatch} />
          ))}
        </tbody>
      </table>

      <div className="book-footer">
        <span>Pending Amount (₹80/thali): ₹{pendingAmount}</span>
        <button
          type="button"
          className="danger"
          onClick={() => dispatch({ type: 'clear_delivered' })}
        >
          Clear delivered
        </button>
      </div>
    </section>
  );
}

export default OrderBook;
