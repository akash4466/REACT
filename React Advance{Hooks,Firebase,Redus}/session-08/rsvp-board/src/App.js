import { useState } from 'react';
import { RsvpProvider } from './context/RsvpContext';
import { FilterProvider } from './context/FilterContext';
import Dashboard from './components/Dashboard';

function App() {
  const [clock, setClock] = useState(() => new Date().toLocaleTimeString());

  return (
    <RsvpProvider>
      <FilterProvider>
        <div className="app-container">
          <header className="app-header">
            <h1>RSVP Board</h1>
            <div className="clock-box">
              <span>{clock}</span>
              <button
                type="button"
                onClick={() => setClock(new Date().toLocaleTimeString())}
              >
                Refresh clock
              </button>
            </div>
          </header>
          <Dashboard />
        </div>
      </FilterProvider>
    </RsvpProvider>
  );
}

export default App;
