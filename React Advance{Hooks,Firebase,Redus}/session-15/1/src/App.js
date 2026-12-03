import { useDispatch } from 'react-redux';
import { addItem } from './store/cartActions';
import CartPanel from './components/CartPanel';
export default function App() {
  const dispatch = useDispatch();
  return (
    <div className="app-container">
      <h1>Canteen Desk</h1>
      <div className="btn-group" style={{ marginBottom: 16 }}>
        <button type="button" onClick={() => dispatch(addItem({ id: 'samosa', name: 'Samosa', price: 15 }))}>Add Samosa (₹15)</button>
        <button type="button" onClick={() => dispatch(addItem({ id: 'tea', name: 'Tea', price: 10 }))}>Add Tea (₹10)</button>
      </div>
      <CartPanel />
    </div>
  );
}
