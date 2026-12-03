import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from '../store/cartActions';
import { fetchMenu } from '../store/menuActions';

function MenuList() {
  const dispatch = useDispatch();
  const menu = useSelector((state) => state.menu);
  const menuStatus = useSelector((state) => state.menuStatus);
  const menuError = useSelector((state) => state.menuError);

  useEffect(() => {
    dispatch(fetchMenu());
  }, [dispatch]);

  return (
    <section className="card">
      <div className="card-header">
        <h2>Canteen Menu</h2>
        <button type="button" onClick={() => dispatch(fetchMenu())}>
          Refresh menu
        </button>
      </div>

      {menuStatus === 'loading' && <p>Loading menu...</p>}
      {menuStatus === 'failed' && <p className="error-text">{menuError}</p>}

      {menuStatus === 'succeeded' && (
        <ul className="menu-list">
          {menu.map((item) => (
            <li key={item.id} className="row-item">
              <div>
                <strong>{item.name}</strong> — ₹{item.price}
              </div>
              {item.available ? (
                <button
                  type="button"
                  className="primary"
                  onClick={() => dispatch(addItem(item))}
                >
                  Add
                </button>
              ) : (
                <span className="unavailable">Unavailable</span>
              )}
            </li>
          ))}
          {menu.length === 0 && <li>No items found in canteenMenu collection.</li>}
        </ul>
      )}
    </section>
  );
}

export default MenuList;
