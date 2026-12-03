import { useDispatch } from 'react-redux';
import { addItem } from '../store/cartActions';

const MENU = [
  { id: 'samosa', name: 'Samosa', price: 15 },
  { id: 'tea', name: 'Tea', price: 10 },
  { id: 'poha', name: 'Poha', price: 25 },
  { id: 'vadapav', name: 'Vada Pav', price: 20 },
  { id: 'coffee', name: 'Coffee', price: 35 },
  { id: 'sandwich', name: 'Sandwich', price: 55 },
];

export default function MenuList() {
  const dispatch = useDispatch();
  return (
    <section className="card">
      <h2>Menu</h2>
      {MENU.map((item) => (
        <div key={item.id} className="row-item">
          <span><strong>{item.name}</strong> — ₹{item.price}</span>
          <button type="button" className="primary" onClick={() => dispatch(addItem(item))}>Add</button>
        </div>
      ))}
    </section>
  );
}
