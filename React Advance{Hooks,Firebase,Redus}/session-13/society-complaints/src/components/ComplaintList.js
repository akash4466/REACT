import { useEffect, useState } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import { db, getMissingConfig } from '../firebase';

function ComplaintList() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(Boolean(db));
  const [error, setError] = useState('');

  useEffect(() => {
    if (!db) {
      setLoading(false);
      return undefined;
    }

    const q = query(collection(db, 'complaints'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const rows = snapshot.docs.map((docSnap) => ({
          id: docSnap.id,
          ...docSnap.data(),
        }));
        setComplaints(rows);
        setLoading(false);
        setError('');
      },
      (err) => {
        setError(err.message || 'Could not listen to complaints.');
        setLoading(false);
      }
    );

    return unsubscribe;
  }, []);

  const handleMarkResolved = async (id) => {
    if (!db) return;
    await updateDoc(doc(db, 'complaints', id), {
      status: 'Resolved',
      resolvedAt: serverTimestamp(),
    });
  };

  const handleDelete = async (id) => {
    if (!db) return;
    if (!window.confirm('Delete this complaint?')) return;
    await deleteDoc(doc(db, 'complaints', id));
  };

  const openCount = complaints.filter((c) => c.status === 'Open').length;
  const resolvedCount = complaints.filter((c) => c.status === 'Resolved').length;
  const missingConfig = getMissingConfig();

  return (
    <section className="card">
      <h2>Complaints Register</h2>

      {missingConfig.length > 0 && (
        <p className="error-text">
          Missing Firebase config in .env.local: {missingConfig.join(', ')}
        </p>
      )}

      <div className="summary-bar">
        <span>Open: {openCount}</span>
        <span>Resolved: {resolvedCount}</span>
        <span>Total: {complaints.length}</span>
      </div>

      {loading && <p>Loading complaints...</p>}
      {error && <p className="error-text">{error}</p>}

      {!loading && !error && (
        <table>
          <thead>
            <tr>
              <th>Flat</th>
              <th>Category</th>
              <th>Description</th>
              <th>Status</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {complaints.map((item) => (
              <tr key={item.id}>
                <td>{item.flatNumber}</td>
                <td>{item.category}</td>
                <td>{item.description}</td>
                <td>{item.status}</td>
                <td>
                  {item.createdAt?.toDate
                    ? item.createdAt.toDate().toLocaleDateString()
                    : 'Pending'}
                </td>
                <td className="actions-cell">
                  {item.status !== 'Resolved' && (
                    <button
                      type="button"
                      className="resolve-btn"
                      onClick={() => handleMarkResolved(item.id)}
                    >
                      Mark Resolved
                    </button>
                  )}
                  <button
                    type="button"
                    className="delete-btn"
                    onClick={() => handleDelete(item.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {complaints.length === 0 && (
              <tr>
                <td colSpan="6">No complaints logged yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </section>
  );
}

export default ComplaintList;
