import { useEffect, useState } from 'react';
import { collection, deleteDoc, doc, onSnapshot, orderBy, query, serverTimestamp, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';

export default function ComplaintList() {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    if (!db) return undefined;
    const q = query(collection(db, 'complaints'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snap) => {
      setRows(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return unsubscribe;
  }, []);

  const handleResolve = async (id) => {
    if (!db) return;
    await updateDoc(doc(db, 'complaints', id), { status: 'Resolved', resolvedAt: serverTimestamp() });
    
  };

  const handleDelete = async (id) => {
    if (!db) return;
    if (!window.confirm('Delete this complaint?')) return;
    await deleteDoc(doc(db, 'complaints', id));
    
  };

  const openCount = rows.filter((r) => r.status === 'Open').length;
  const resolvedCount = rows.filter((r) => r.status === 'Resolved').length;

  return (
    <section className="card">
      <h2>Complaints</h2>
      <div className="summary-bar"><span>Open: {openCount}</span><span>Resolved: {resolvedCount}</span></div>
      <table>
        <thead><tr><th>Flat</th><th>Category</th><th>Status</th><th>Date</th><th>Actions</th></tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id}>
              <td>{r.flatNumber}</td><td>{r.category}</td><td>{r.status}</td>
              <td>{r.createdAt?.toDate ? r.createdAt.toDate().toLocaleDateString() : 'Pending'}</td>
              <td className="actions-cell">
                {r.status !== 'Resolved' && (
                  <button type="button" className="resolve-btn" onClick={() => handleResolve(r.id)}>Mark Resolved</button>
                )}
                <button type="button" className="delete-btn" onClick={() => handleDelete(r.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
