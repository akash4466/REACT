import PlainForm from './components/PlainForm';
import PgForm from './components/PgForm';

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>PG Allotment Desk</h1>
      </header>
      <PlainForm />
      <PgForm />
    </div>
  );
}

export default App;
