import { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

const CATEGORIES = ['Water', 'Lift', 'Parking', 'Noise'];
const FLAT_PATTERN = /^[A-Z]-\d{3}$/;

function ComplaintForm({ onSaved }) {
  const [flatNumber, setFlatNumber] = useState('');
  const [category, setCategory] = useState('Water');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const trimmedFlat = flatNumber.trim();
    const trimmedDesc = description.trim();

    if (!FLAT_PATTERN.test(trimmedFlat)) {
      setError('Flat number must match format like B-204.');
      return;
    }
    if (trimmedDesc.length < 10) {
      setError('Description must be at least 10 characters.');
      return;
    }
    if (!db) {
      setError('Firebase is not configured yet.');
      return;
    }

    try {
      await addDoc(collection(db, 'complaints'), {
        flatNumber: trimmedFlat,
        category,
        description: trimmedDesc,
        status: 'Open',
        createdAt: serverTimestamp(),
      });
      setFlatNumber('');
      setCategory('Water');
      setDescription('');
      setSuccess('Complaint saved.');
      if (onSaved) await onSaved();
    } catch (err) {
      setError(err.message || 'Could not save complaint.');
    }
  };

  return (
    <section className="card">
      <h2>Register Complaint</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="s12-flat">Flat Number</label>
          <input
            id="s12-flat"
            type="text"
            value={flatNumber}
            onChange={(e) => setFlatNumber(e.target.value)}
            placeholder="B-204"
          />
        </div>
        <div className="form-field">
          <label htmlFor="s12-category">Category</label>
          <select
            id="s12-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="s12-desc">Description</label>
          <textarea
            id="s12-desc"
            rows="3"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        {error && <p className="error-text">{error}</p>}
        {success && <p className="ok-text">{success}</p>}
        <button type="submit">Submit Complaint</button>
      </form>
    </section>
  );
}

export default ComplaintForm;
