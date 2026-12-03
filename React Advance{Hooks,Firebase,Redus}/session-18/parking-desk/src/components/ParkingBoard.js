import { useCallback, useEffect, useState } from 'react';
import { addDoc, collection, getDocs } from 'firebase/firestore';
import { collectionName, envLabel } from '../config';
import { db, getMissingConfig } from '../firebase';

function ParkingBoard() {
  const [slots, setSlots] = useState([]);
  const [slotNumber, setSlotNumber] = useState('');
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [status, setStatus] = useState('Occupied');
  const [loading, setLoading] = useState(Boolean(db));
  const [error, setError] = useState('');

  const loadSlots = useCallback(async () => {
    if (!db || !collectionName) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError('');
    try {
      const snapshot = await getDocs(collection(db, collectionName));
      setSlots(snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() })));
    } catch (err) {
      setError(err.message || 'Could not load parking slots.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSlots();
  }, [loadSlots]);

  const handleAddSlot = async (e) => {
    e.preventDefault();
    setError('');

    if (!slotNumber.trim() || !vehicleNumber.trim()) {
      setError('Slot number and vehicle number are required.');
      return;
    }
    if (!db || !collectionName) {
      setError('Firebase is not configured yet. Add credentials to .env.local.');
      return;
    }

    try {
      await addDoc(collection(db, collectionName), {
        slotNumber: slotNumber.trim(),
        vehicleNumber: vehicleNumber.trim().toUpperCase(),
        status,
      });
      setSlotNumber('');
      setVehicleNumber('');
      setStatus('Occupied');
      await loadSlots();
    } catch (err) {
      setError(err.message || 'Failed to save slot.');
    }
  };

  const missingConfig = getMissingConfig();

  return (
    <div>
      <div className="env-banner">{envLabel}</div>

      <section className="card">
        <h2>Parking Slots ({collectionName})</h2>

        {missingConfig.length > 0 && (
          <p className="error-text">
            Missing Firebase config in .env.local: {missingConfig.join(', ')}
          </p>
        )}

        <form className="slot-form" onSubmit={handleAddSlot}>
          <input
            type="text"
            placeholder="Slot (e.g. P-12)"
            value={slotNumber}
            onChange={(e) => setSlotNumber(e.target.value)}
          />
          <input
            type="text"
            placeholder="Vehicle (e.g. GJ00AB0000)"
            value={vehicleNumber}
            onChange={(e) => setVehicleNumber(e.target.value)}
          />
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="Occupied">Occupied</option>
            <option value="Free">Free</option>
          </select>
          <button type="submit">Add Slot</button>
        </form>

        {error && <p className="error-text">{error}</p>}
        {loading ? (
          <p>Loading parking slots...</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Slot</th>
                <th>Vehicle</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {slots.map((slot) => (
                <tr key={slot.id}>
                  <td>{slot.slotNumber}</td>
                  <td>{slot.vehicleNumber}</td>
                  <td>{slot.status}</td>
                </tr>
              ))}
              {slots.length === 0 && (
                <tr>
                  <td colSpan="3">No slots recorded in {collectionName}.</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}

export default ParkingBoard;
