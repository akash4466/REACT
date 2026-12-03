import { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

const CATEGORIES = ['Water', 'Lift', 'Parking', 'Noise'];
const FLAT_PATTERN = /^[A-Z]-\d{3}$/;

function ComplaintForm() {
  const [flatNumber, setFlatNumber] = useState('');
  const [category, setCategory] = useState('Water');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const trimmedFlat = flatNumber.trim();
    const trimmedDesc = description.trim();

    if (!FLAT_PATTERN.test(trimmedFlat)) {
      setError('Flat number must be like B-204 (one capital letter, hyphen, three digits).');
      return;
    }
    if (trimmedDesc.length < 10) {
      setError('Description must be at least 10 characters.');
      return;
    }
    if (!db) {
      setError('Firebase is not configured yet. Add credentials to .env.local.');
      return;
    }

    setSubmitting(true);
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
      setSuccess('Complaint submitted.');
    } catch (err) {
      setError(err.message || 'Could not save complaint.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="card">
      <h2>Register Complaint</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="flat-number">Flat Number (e.g. B-204)</label>
          <input
            id="flat-number"
            type="text"
            value={flatNumber}
            onChange={(e) => setFlatNumber(e.target.value)}
            placeholder="B-204"
          />
        </div>

        <div className="form-field">
          <label htmlFor="complaint-category">Category</label>
          <select
            id="complaint-category"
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
          <label htmlFor="complaint-description">Description</label>
          <textarea
            id="complaint-description"
            rows="3"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the issue (at least 10 characters)"
          />
        </div>

        {error && <p className="error-text">{error}</p>}
        {success && <p className="ok-text">{success}</p>}

        <button type="submit" disabled={submitting}>
          {submitting ? 'Saving...' : 'Submit Complaint'}
        </button>
      </form>
    </section>
  );
}

export default ComplaintForm;
