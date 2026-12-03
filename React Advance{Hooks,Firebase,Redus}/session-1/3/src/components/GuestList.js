import { useEffect, useState } from 'react';
import GuestCard from './GuestCard';

function GuestList({ favouritesCount, onToggleFavourite }) {
  const [guests, setGuests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;
    async function load() {
      setLoading(true);
      setError('');
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users?_limit=8');
        if (!res.ok) throw new Error(`HTTP ${res.status}: Failed to load guests`);
        const data = await res.json();
        if (!ignore) setGuests(data);
      } catch (err) {
        if (!ignore) setError(err.message || 'Could not load guests');
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => { ignore = true; };
  }, []);

  return (
    <section className="section-card">
      <h2>Checked-In Guests</h2>
      {loading && <p className="status-text">Loading guests...</p>}
      {error && <p className="error-text">Error loading guests: {error}</p>}
      {!loading && !error && (
        <div className="guest-grid">
          {guests.map((guest) => (
            <GuestCard
              key={guest.id}
              guest={guest}
              favouritesCount={favouritesCount}
              onToggleFavourite={onToggleFavourite}
            />
          ))}
        </div>
      )}
    </section>
  );
}
export default GuestList;
