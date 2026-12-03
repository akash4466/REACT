import { useReducer, useState } from 'react';
import { initialOrderBookState, orderBookReducer } from '../orderBookReducer';

function OrderBook() {
  const [state, dispatch] = useReducer(orderBookReducer, initialOrderBookState);
  const [customer, setCustomer] = useState('');
  const [area, setArea] = useState('');
  const [thalis, setThalis] = useState('1');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!customer.trim() || !area.trim()) return;
    dispatch({ type: 'add_order', payload: { customer: customer.trim(), area: area.trim(), thalis: Number(thalis) } });
    setCustomer('');
    setArea('');
    setThalis('1');
  };

  return (
    <section className="card">
      <h1>Order Book</h1>
      <form className="add-order-form" onSubmit={handleSubmit}>
        <input placeholder="Customer" value={customer} onChange={(e) => setCustomer(e.target.value)} />
        <input placeholder="Area" value={area} onChange={(e) => setArea(e.target.value)} />
        <input type="number" min="1" value={thalis} onChange={(e) => setThalis(e.target.value)} />
        <button type="submit" className="primary">Add Order</button>
      </form>
      <table>
        <thead><tr><th>ID</th><th>Customer</th><th>Area</th><th>Thalis</th><th>Action</th></tr></thead>
        <tbody>
          {state.orders.map((o) => (
            <tr key={o.id}>
              <td>#{o.id}</td><td>{o.customer}</td><td>{o.area}</td><td>{o.thalis}</td>
              <td><button type="button" className="danger" onClick={() => dispatch({ type: 'delete_order', payload: o.id })}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
export default OrderBook;
