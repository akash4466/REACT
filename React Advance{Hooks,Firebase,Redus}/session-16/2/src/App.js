import { useDispatch, useSelector } from 'react-redux';
import { fetchMenu } from './store/menuActions';
import NavBar from './components/NavBar';
import CartPanel from './components/CartPanel';

export default function App() {
  const dispatch = useDispatch();
  const menu = useSelector((s) => s.menu);
  const menuStatus = useSelector((s) => s.menuStatus);
  const menuError = useSelector((s) => s.menuError);
  return (
    <div className="app-container">
      <NavBar />
      <div className="card" style={{ marginBottom: 20 }}>
        <button type="button" className="primary" onClick={() => dispatch(fetchMenu())}>Load Firestore Menu</button>
        <p>Status: {menuStatus} | Items: {menu.length}</p>
        {menuError && <p className="error-text">{menuError}</p>}
      </div>
      <CartPanel />
    </div>
  );
}
