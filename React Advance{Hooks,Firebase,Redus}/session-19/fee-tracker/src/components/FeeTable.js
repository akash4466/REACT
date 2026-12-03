import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useAuth } from '../context/AuthContext';
import { deleteFee, loadFees, markPaid } from '../store/feeActions';

function FeeTable() {
  const dispatch = useDispatch();
  const { user } = useAuth();
  const items = useSelector((state) => state.items);
  const error = useSelector((state) => state.error);

  useEffect(() => {
    if (user?.uid) {
      dispatch(loadFees(user.uid));
    }
  }, [dispatch, user?.uid]);

  const pendingTotal = items
    .filter((item) => item.status === 'Pending')
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);

  return (
    <section className="card">
      <div className="stats-bar">
        <span>Records: {items.length}</span>
        <span>Pending Total: ₹{pendingTotal}</span>
      </div>
      {error && <p className="status-error">{error}</p>}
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
            <tr key={record.id}>
              <td>{record.studentName}</td>
              <td>{record.className}</td>
              <td>{record.month}</td>
              <td>₹{record.amount}</td>
              <td>{record.status}</td>
              <td className="actions-cell">
                {record.status !== 'Paid' && (
                  <button
                    type="button"
                    className="paid-btn"
                    onClick={() => dispatch(markPaid(record.id))}
                  >
                    Mark Paid
                  </button>
                )}
                <button
                  type="button"
                  className="delete-btn"
                  onClick={() => dispatch(deleteFee(record.id))}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default FeeTable;
