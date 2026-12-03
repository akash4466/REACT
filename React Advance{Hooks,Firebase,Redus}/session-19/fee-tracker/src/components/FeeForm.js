import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addFee } from '../store/feeActions';
import { useAuth } from '../context/AuthContext';

function FeeForm() {
  const dispatch = useDispatch();
  const { user } = useAuth();
  const [studentName, setStudentName] = useState('');
  const [className, setClassName] = useState('');
  const [month, setMonth] = useState('');
  const [amount, setAmount] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!studentName.trim() || !className.trim() || !month.trim() || !user) return;
    await dispatch(
      addFee({
        studentName: studentName.trim(),
        className: className.trim(),
        month: month.trim(),
        amount: Number(amount),
        ownerId: user.uid,
      })
    );
    setStudentName('');
    setClassName('');
    setMonth('');
    setAmount('');
  };

  return (
    <section className="card">
      <h2>Add Fee Record</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="s19-student">Student Name</label>
            <input
              id="s19-student"
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="s19-class">Class</label>
            <input
              id="s19-class"
              type="text"
              value={className}
              onChange={(e) => setClassName(e.target.value)}
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="s19-month">Month</label>
            <input
              id="s19-month"
              type="text"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="s19-amount">Amount (₹)</label>
            <input
              id="s19-amount"
              type="number"
              min="1"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>
        </div>
        <button type="submit">Add Fee Record</button>
      </form>
    </section>
  );
}

export default FeeForm;
