import { useCallback, useEffect, useState } from 'react';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { db } from './firebase';
import ComplaintForm from './components/ComplaintForm';
import ComplaintList from './components/ComplaintList';

export default function App() {
  const [rows, setRows] = useState([]);
  const loadComplaints = useCallback(async () => {
    if (!db) return;
    const snap = await getDocs(query(collection(db, 'complaints'), orderBy('createdAt', 'desc')));
    setRows(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
  }, []);
  useEffect(() => { loadComplaints(); }, [loadComplaints]);

  return (
    <div className="app-container">
      <header className="app-header"><h1>Society Complaints</h1></header>
      <ComplaintForm onSaved={loadComplaints} />
      <ComplaintList rows={rows} />
    </div>
  );
}
