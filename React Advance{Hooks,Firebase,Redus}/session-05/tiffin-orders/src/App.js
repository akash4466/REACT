import OrderSlip from './components/OrderSlip';
import OrderBook from './components/OrderBook';

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Tiffin Orders Desk</h1>
      </header>
      <OrderSlip />
      <OrderBook />
    </div>
  );
}

export default App;
