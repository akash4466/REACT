import { useState } from 'react';
import { useRsvp } from '../context/RsvpContext';

export default function AddGuestForm() {
  const { addGuest } = useRsvp();
  const [name, setName] = useState('');
  const [headcount, setHeadcount] = useState('1');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const count = Number(headcount);
    if (!name.trim()) return setError('Name cannot be empty.');
    if (!Number.isInteger(count) || count < 1 || count > 5) return setError('Headcount must be 1 to 5.');
    addGuest(name.trim(), count);
    setName('');
    setHeadcount('1');
    setError('');
  };

  return (
    <div className="panel">
      <h3>Add Guest</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-field"><label htmlFor="s7-name">Name</label><input id="s7-name" value={name} onChange={(e) => setName(e.target.value)} /></div>
        <div className="form-field"><label htmlFor="s7-hc">Headcount</label><input id="s7-hc" type="number" value={headcount} onChange={(e) => setHeadcount(e.target.value)} /></div>
        {error && <p className="error-text">{error}</p>}
        <button type="submit" className="primary">Add Guest</button>
      </form>
    </div>
  );
}
