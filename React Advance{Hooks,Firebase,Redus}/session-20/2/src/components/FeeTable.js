// FeeRow render logs when marking 1 of N records Paid:
// - Without React.memo + useCallback: all N FeeRow instances log on state update
// - With React.memo + useCallback (and untouched objects preserved in reducer): only the 1 updated FeeRow logs
import { useCallback, useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useAuth } from '../context/AuthContext';
import { deleteFee, loadFees, markPaid } from '../store/feeActions';
import FeeRow from './FeeRow';

export default function FeeTable() {
  const dispatch = useDispatch();
  const { user } = useAuth();
  const items = useSelector((s) => s.items);
  const status = useSelector((s) => s.status);
  const error = useSelector((s) => s.error);

  useEffect(() => { if (user?.uid) dispatch(loadFees(user.uid)); }, [dispatch, user?.uid]);

  const handleMarkPaid = useCallback((id) => { dispatch(markPaid(id)); }, [dispatch]);
  const handleDelete = useCallback((id) => { dispatch(deleteFee(id)); }, [dispatch]);
  const pendingTotal = useMemo(
    () => items.filter((i) => i.status === 'Pending').reduce((s, i) => s + Number(i.amount || 0), 0),
    [items]
  );

  return (
    <section className="card">
      <div className="stats-bar"><span>Records: {items.length}</span><span>Pending Total: ₹{pendingTotal}</span></div>
      {status === 'loading' && <p>Loading fees...</p>}
      {status === 'failed' && error && <p className="status-error">{error}</p>}
      {status !== 'loading' && items.length === 0 && !error && <p>No fee records yet</p>}
      {items.length > 0 && (
        <table>
          <thead><tr><th>Student</th><th>Class</th><th>Month</th><th>Amount</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {items.map((r) => (
              <FeeRow key={r.id} record={r} onMarkPaid={handleMarkPaid} onDelete={handleDelete} />
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
