import ComplaintForm from './components/ComplaintForm';
import ComplaintList from './components/ComplaintList';

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Society Complaints Desk</h1>
      </header>
      <ComplaintForm />
      <ComplaintList />
    </div>
  );
}

export default App;
