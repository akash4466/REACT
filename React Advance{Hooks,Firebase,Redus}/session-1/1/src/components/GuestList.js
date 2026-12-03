import { useEffect, useState } from 'react';
import GuestCard from './GuestCard';

function GuestList() {
  const [guests, setGuests] = useState([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users?_limit=8')
      .then((res) => res.json())
      .then((data) => setGuests(data));
  }, []);

  return (
    <section className="section-card">
      <h2>Checked-In Guests</h2>
      <div className="guest-grid">
        {guests.map((guest) => (
          <GuestCard key={guest.id} guest={guest} />
        ))}
      </div>
    </section>
  );
}
export default GuestList;
