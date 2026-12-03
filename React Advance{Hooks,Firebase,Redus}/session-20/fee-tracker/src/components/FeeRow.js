import React from 'react';

const FeeRow = React.memo(function FeeRow({ record, onMarkPaid, onDelete }) {
  console.log('Rendering FeeRow', record.id);

  return (
    <tr>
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
            onClick={() => onMarkPaid(record.id)}
          >
            Mark Paid
          </button>
        )}
        <button
          type="button"
          className="delete-btn"
          onClick={() => onDelete(record.id)}
        >
          Delete
        </button>
      </td>
    </tr>
  );
});

export default FeeRow;
