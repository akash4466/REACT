// FeeRow render count comparison when marking 1 of 3 records Paid:
// - Before React.memo + useCallback: pending measurement
// - After React.memo + useCallback: pending measurement
import { useCallback, useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useAuth } from '../context/AuthContext';
import { deleteFee, loadFees, markPaid } from '../store/feeActions';
import FeeRow from './FeeRow';

function FeeTable() {
  const dispatch = useDispatch();
  const { user } = useAuth();
  const items = useSelector((state) => state.items);
  const status = useSelector((state) => state.status);
  const error = useSelector((state) => state.error);

  useEffect(() => {
    if (user?.uid) {
      dispatch(loadFees(user.uid));
    }
  }, [dispatch, user?.uid]);

  const handleMarkPaid = useCallback(
    (id) => {
      dispatch(markPaid(id));
    },
    [dispatch]
  );

  const handleDelete = useCallback(
    (id) => {
      dispatch(deleteFee(id));
    },
    [dispatch]
  );

  const pendingTotal = useMemo(
    () =>
      items
        .filter((item) => item.status === 'Pending')
        .reduce((sum, item) => sum + Number(item.amount || 0), 0),
    [items]
  );

  return (
    <section className="card">
      <div className="stats-bar">
        <span>Records: {items.length}</span>
        <span>Pending Total: ₹{pendingTotal.toLocaleString('en-IN')}</span>
      </div>

      {status === 'loading' && <p>Loading fees...</p>}
      {status === 'failed' && error && <p className="status-error">{error}</p>}

      {status !== 'loading' && items.length === 0 && !error && (
        <p>No fee records yet</p>
      )}

      {items.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Class</th>
              <th>Month</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((record) => (
              <FeeRow
                key={record.id}
                record={record}
                onMarkPaid={handleMarkPaid}
                onDelete={handleDelete}
              />
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

export default FeeTable;
