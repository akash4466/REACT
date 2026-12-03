import { useCallback, useEffect, useState } from 'react';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { db } from './firebase';
import ComplaintForm from './components/ComplaintForm';
import ComplaintList from './components/ComplaintList';

function App() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(Boolean(db));
  const [error, setError] = useState('');

  const loadComplaints = useCallback(async () => {
    if (!db) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError('');
    try {
      const q = query(collection(db, 'complaints'), orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      setComplaints(snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() })));
    } catch (err) {
      setError(err.message || 'Could not load complaints.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadComplaints();
  }, [loadComplaints]);

  return (
    <div className="app-container">
      <h1>Society Complaints Desk</h1>
      <ComplaintForm onSaved={loadComplaints} />
      <ComplaintList complaints={complaints} loading={loading} error={error} />
    </div>
  );
}

export default App;
