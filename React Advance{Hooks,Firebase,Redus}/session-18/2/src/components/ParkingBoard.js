import { useCallback, useEffect, useState } from 'react';
import { addDoc, collection, getDocs } from 'firebase/firestore';
import { collectionName, envLabel } from '../config';
import { db } from '../firebase';

export default function ParkingBoard() {
  const [slots, setSlots] = useState([]);
  const [slotNumber, setSlotNumber] = useState('');
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [status, setStatus] = useState('Occupied');
  const [error, setError] = useState('');

  const loadSlots = useCallback(async () => {
    if (!db || !collectionName) return;
    try {
      const snap = await getDocs(collection(db, collectionName));
      setSlots(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    } catch (err) {
      setError(err.message);
    }
  }, []);

  useEffect(() => { loadSlots(); }, [loadSlots]);

  const handleAdd = async (e) => {
    e.preventDefault();
    setError('');
    if (!slotNumber.trim() || !vehicleNumber.trim()) return setError('Slot and vehicle number required.');
    if (!db || !collectionName) return setError('Firebase is not configured in .env.local.');
    await addDoc(collection(db, collectionName), { slotNumber: slotNumber.trim(), vehicleNumber: vehicleNumber.trim().toUpperCase(), status });
    setSlotNumber('');
    setVehicleNumber('');
    await loadSlots();
  };

  return (
    <div>
      <div className="env-banner">{envLabel}</div>
      <section className="card">
        <h2>Parking Slots ({collectionName})</h2>
        <form className="slot-form" onSubmit={handleAdd}>
          <input placeholder="P-12" value={slotNumber} onChange={(e) => setSlotNumber(e.target.value)} />
          <input placeholder="GJ00AB0000" value={vehicleNumber} onChange={(e) => setVehicleNumber(e.target.value)} />
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="Occupied">Occupied</option>
            <option value="Free">Free</option>
          </select>
          <button type="submit">Add Slot</button>
        </form>
        {error && <p className="error-text">{error}</p>}
        <table>
          <thead><tr><th>Slot</th><th>Vehicle</th><th>Status</th></tr></thead>
          <tbody>{slots.map((s) => <tr key={s.id}><td>{s.slotNumber}</td><td>{s.vehicleNumber}</td><td>{s.status}</td></tr>)}</tbody>
        </table>
      </section>
    </div>
  );
}
