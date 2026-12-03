import { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

const CATEGORIES = ['Water', 'Lift', 'Parking', 'Noise'];

export default function ComplaintForm({ onSaved }) {
  const [flatNumber, setFlatNumber] = useState('');
  const [category, setCategory] = useState('Water');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    const flat = flatNumber.trim();
    const desc = description.trim();
    if (!/^[A-Z]-\d{3}$/.test(flat)) return setError('Flat number must look like B-204.');
    if (desc.length < 10) return setError('Description must be at least 10 characters.');
    if (!db) return setError('Firebase is not configured in .env.local.');

    try {
      await addDoc(collection(db, 'complaints'), {
        flatNumber: flat,
        category,
        description: desc,
        status: 'Open',
        createdAt: serverTimestamp(),
      });
      setFlatNumber('');
      setCategory('Water');
      setDescription('');
      setSuccess('Complaint saved.');
      if (onSaved) await onSaved();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="card">
      <h2>Register Complaint</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-field"><label>Flat Number</label><input value={flatNumber} onChange={(e) => setFlatNumber(e.target.value)} placeholder="B-204" /></div>
        <div className="form-field">
          <label>Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="form-field"><label>Description</label><textarea rows="3" value={description} onChange={(e) => setDescription(e.target.value)} /></div>
        {error && <p className="error-text">{error}</p>}
        {success && <p className="ok-text">{success}</p>}
        <button type="submit">Submit</button>
      </form>
    </section>
  );
}
