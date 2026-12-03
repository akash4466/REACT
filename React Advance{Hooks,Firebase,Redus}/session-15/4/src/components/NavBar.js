import { useSelector } from 'react-redux';

export default function NavBar() {
  const items = useSelector((s) => s.items);
  const lastOrderTotal = useSelector((s) => s.lastOrderTotal);
  const qty = items.reduce((s, i) => s + i.quantity, 0);

  return (
    <header className="navbar">
      <h1>Canteen Desk</h1>
      <div className="btn-group" style={{ alignItems: 'center' }}>
        <span>Last order: ₹{lastOrderTotal}</span>
        <span className="badge">Cart: {qty}</span>
      </div>
    </header>
  );
}
