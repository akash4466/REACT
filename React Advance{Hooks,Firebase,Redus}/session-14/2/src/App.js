import store from './store/store';
export default function App() {
  return (
    <div className="app-container">
      <div className="card">
        <h1>Canteen Desk — Store Console Test</h1>
        <pre>{JSON.stringify(store.getState(), null, 2)}</pre>
      </div>
    </div>
  );
}
