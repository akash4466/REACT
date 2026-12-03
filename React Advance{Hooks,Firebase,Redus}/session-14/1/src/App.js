import cartReducer from './store/cartReducer';
import { addItem, removeItem, clearCart } from './store/cartActions';

export default function App() {
  let state = cartReducer(undefined, { type: '@@INIT' });
  state = cartReducer(state, addItem('samosa', 'Samosa', 15));
  state = cartReducer(state, addItem('tea', 'Tea', 10));
  state = cartReducer(state, removeItem('samosa'));
  const cleared = cartReducer(state, clearCart());
  return (
    <div className="app-container">
      <div className="card">
        <h1>Canteen Desk — Cart Reducer</h1>
        <pre>{JSON.stringify({ sampleState: state, afterClear: cleared }, null, 2)}</pre>
      </div>
    </div>
  );
}
