import { useEffect, useState } from 'react';
import GuestCard from './GuestCard';

const GUESTS_URL = 'https://jsonplaceholder.typicode.com/users?_limit=8';

function GuestList({ favouritesCount, onToggleFavourite }) {
  const [guests, setGuests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;

    async function fetchGuests() {
      setLoading(true);
      setError('');
      try {
        const response = await fetch(GUESTS_URL);
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: Failed to load guests`);
        }
        const data = await response.json();
        if (!ignore) {
          setGuests(data);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || 'Could not load guests');
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    fetchGuests();
    return () => {
      ignore = true;
    };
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
