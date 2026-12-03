import { useSelector } from 'react-redux';

function NavBar() {
  const items = useSelector((state) => state.items);
  const lastOrderTotal = useSelector((state) => state.lastOrderTotal);
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="navbar">
      <h1>Canteen Desk</h1>
      <div className="nav-stats">
        <span>Last order: ₹{lastOrderTotal}</span>
        <span className="badge">Cart: {totalQuantity}</span>
      </div>
    </header>
  );
}

export default NavBar;
