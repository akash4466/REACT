import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useAuth } from '../context/AuthContext';
import { deleteFee, loadFees, markPaid } from '../store/feeActions';

export default function FeeTable() {
  const dispatch = useDispatch();
  const { user } = useAuth();
  const items = useSelector((s) => s.items);
  const status = useSelector((s) => s.status);
  const error = useSelector((s) => s.error);

  useEffect(() => { if (user?.uid) dispatch(loadFees(user.uid)); }, [dispatch, user?.uid]);
  const pendingTotal = items.filter((i) => i.status === 'Pending').reduce((s, i) => s + Number(i.amount || 0), 0);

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
              <tr key={r.id}>
                <td>{r.studentName}</td><td>{r.className}</td><td>{r.month}</td><td>₹{r.amount}</td><td>{r.status}</td>
                <td className="actions-cell">
                  {r.status !== 'Paid' && <button type="button" className="paid-btn" onClick={() => dispatch(markPaid(r.id))}>Mark Paid</button>}
                  <button type="button" className="delete-btn" onClick={() => dispatch(deleteFee(r.id))}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
