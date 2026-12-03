import { useEffect, useState } from 'react';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { db } from '../firebase';

export default function ComplaintList() {
  const [rows, setRows] = useState([]);
  useEffect(() => {
    if (!db) return;
    getDocs(query(collection(db, 'complaints'), orderBy('createdAt', 'desc'))).then((snap) => {
      setRows(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
  }, []);

  return (
    <section className="card">
      <h2>Complaints</h2>
      <table>
        <thead><tr><th>Flat</th><th>Category</th><th>Status</th><th>Date</th></tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id}>
              <td>{r.flatNumber}</td><td>{r.category}</td><td>{r.status}</td>
              <td>{r.createdAt?.toDate ? r.createdAt.toDate().toLocaleDateString() : 'Pending'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
