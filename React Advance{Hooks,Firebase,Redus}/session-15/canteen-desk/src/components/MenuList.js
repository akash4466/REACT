import { useDispatch } from 'react-redux';
import { addItem } from '../store/cartActions';

const FIXED_MENU = [
  { id: 'samosa', name: 'Samosa', price: 15 },
  { id: 'tea', name: 'Tea', price: 10 },
  { id: 'poha', name: 'Poha', price: 25 },
  { id: 'vadapav', name: 'Vada Pav', price: 20 },
  { id: 'coffee', name: 'Cold Coffee', price: 40 },
  { id: 'sandwich', name: 'Grilled Sandwich', price: 55 },
];

function MenuList() {
  const dispatch = useDispatch();

  return (
    <section className="card">
      <h2>Canteen Menu</h2>
      <ul className="menu-list">
        {FIXED_MENU.map((item) => (
          <li key={item.id} className="row-item">
            <div>
              <strong>{item.name}</strong> — ₹{item.price}
            </div>
            <button
              type="button"
              className="primary"
              onClick={() => dispatch(addItem(item))}
            >
              Add
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default MenuList;
