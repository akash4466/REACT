import { useRsvp } from './context/RsvpContext';
export default function App() {
  const { guests } = useRsvp();
  return (
    <div className="app-container">
      <header className="app-header"><h1>RSVP Board</h1></header>
      <div className="panel">
        <h2>Guests ({guests.length})</h2>
        <ul>{guests.map((g) => <li key={g.id}>{g.name} ({g.headcount}) — {g.status}</li>)}</ul>
      </div>
    </div>
  );
}
