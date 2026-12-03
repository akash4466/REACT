import { useEffect, useState } from 'react';
import { collection, deleteDoc, doc, getDocs, orderBy, query, serverTimestamp, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';

export default function ComplaintList() {
  const [rows, setRows] = useState([]);

  const load = () => {
    if (!db) return;
    getDocs(query(collection(db, 'complaints'), orderBy('createdAt', 'desc'))).then((snap) => {
      setRows(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
  };
  useEffect(() => { load(); }, []);

  const handleResolve = async (id) => {
    if (!db) return;
    await updateDoc(doc(db, 'complaints', id), { status: 'Resolved', resolvedAt: serverTimestamp() });
    load();
  };

  const handleDelete = async (id) => {
    if (!db) return;
    if (!window.confirm('Delete this complaint?')) return;
    await deleteDoc(doc(db, 'complaints', id));
    load();
  };

  const openCount = rows.filter((r) => r.status === 'Open').length;
  const resolvedCount = rows.filter((r) => r.status === 'Resolved').length;

  return (
    <section className="card">
      <h2>Complaints</h2>
      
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
