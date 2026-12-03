import { useState } from 'react';
import { useRsvp } from '../context/RsvpContext';

function AddGuestForm() {
  const { dispatch } = useRsvp();
  const [name, setName] = useState('');
  const [headcount, setHeadcount] = useState('1');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const count = Number(headcount);

    if (!trimmedName) {
      setError('Guest name cannot be empty.');
      return;
    }
    if (!Number.isInteger(count) || count < 1 || count > 5) {
      setError('Headcount must be a whole number from 1 to 5.');
      return;
    }

    dispatch({
      type: 'add_guest',
      payload: { name: trimmedName, headcount: count },
    });
    setName('');
    setHeadcount('1');
    setError('');
  };

  return (
    <div className="panel">
      <h3>Add Guest</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="guest-name">Guest Name</label>
          <input
            id="guest-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Hetal Parmar"
          />
        </div>
        <div className="form-field">
          <label htmlFor="guest-headcount">Headcount (1-5)</label>
          <input
            id="guest-headcount"
            type="number"
            value={headcount}
            onChange={(e) => setHeadcount(e.target.value)}
          />
        </div>
        {error && <p className="error-text">{error}</p>}
        <button type="submit" className="primary">
          Add Guest
        </button>
      </form>
    </div>
  );
}

export default AddGuestForm;
