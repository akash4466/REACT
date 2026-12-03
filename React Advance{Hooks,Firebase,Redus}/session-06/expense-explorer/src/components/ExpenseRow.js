import React from 'react';

const ExpenseRow = React.memo(function ExpenseRow({ expense, onDelete }) {
  console.log('Rendering ExpenseRow', expense.id);

  return (
    <tr>
      <td>#{expense.id}</td>
      <td>{expense.category}</td>
      <td>₹{expense.amount}</td>
      <td>Month {expense.month}</td>
      <td>
        <button
          type="button"
          className="delete-btn"
          onClick={() => onDelete(expense.id)}
        >
          Delete
        </button>
      </td>
    </tr>
  );
});

export default ExpenseRow;
