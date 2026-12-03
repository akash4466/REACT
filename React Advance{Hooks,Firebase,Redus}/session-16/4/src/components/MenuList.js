import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from '../store/cartActions';
import { fetchMenu } from '../store/menuActions';

export default function MenuList() {
  const dispatch = useDispatch();
  const menu = useSelector((s) => s.menu);
  const menuStatus = useSelector((s) => s.menuStatus);
  const menuError = useSelector((s) => s.menuError);

  useEffect(() => {
    dispatch(fetchMenu());
  }, [dispatch]);

  return (
    <section className="card">
      <div className="card-header">
        <h2>Canteen Menu</h2>
        <button type="button" onClick={() => dispatch(fetchMenu())}>Refresh menu</button>
      </div>
      {menuStatus === 'loading' && <p>Loading menu...</p>}
      {menuStatus === 'failed' && <p className="error-text">{menuError}</p>}
      {menuStatus === 'succeeded' && menu.map((item) => (
        <div key={item.id} className="row-item">
          <span><strong>{item.name}</strong> — ₹{item.price}</span>
          {item.available ? (
            <button type="button" className="primary" onClick={() => dispatch(addItem(item))}>Add</button>
          ) : (
            <span>Unavailable</span>
          )}
        </div>
      ))}
    </section>
  );
}
