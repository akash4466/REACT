import NavBar from './components/NavBar';
import MenuList from './components/MenuList';
import CartPanel from './components/CartPanel';

function App() {
  return (
    <div className="app-container">
      <NavBar />
      <main className="grid">
        <MenuList />
        <CartPanel />
      </main>
    </div>
  );
}

export default App;
