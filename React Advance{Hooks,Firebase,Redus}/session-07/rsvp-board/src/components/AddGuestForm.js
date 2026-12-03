import { useState } from 'react';
import { useRsvp } from '../context/RsvpContext';

function AddGuestForm() {
  const { addGuest } = useRsvp();
  const [name, setName] = useState('');
  const [headcount, setHeadcount] = useState('1');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    const count = Number(headcount);

    if (!trimmed) {
      setError('Name cannot be empty.');
      return;
    }
    if (!Number.isInteger(count) || count < 1 || count > 5) {
      setError('Headcount must be a number from 1 to 5.');
      return;
    }

    addGuest(trimmed, count);
    setName('');
    setHeadcount('1');
    setError('');
  };

  return (
    <div className="panel">
      <h3>Add Guest</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="s7-guest-name">Guest Name</label>
          <input
            id="s7-guest-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Hetal Parmar"
          />
        </div>
        <div className="form-field">
          <label htmlFor="s7-guest-count">Headcount (1-5)</label>
          <input
            id="s7-guest-count"
            type="number"
            value={headcount}
            onChange={(e) => setHeadcount(e.target.value)}
          />
        </div>
        {error && <p className="error-text">{error}</p>}
        <button type="submit">Add Guest</button>
      </form>
    </div>
  );
}

export default AddGuestForm;
