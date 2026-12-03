import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addFee } from '../store/feeActions';
import { useAuth } from '../context/AuthContext';

function FeeForm() {
  const dispatch = useDispatch();
  const saving = useSelector((state) => state.saving);
  const { user } = useAuth();

  const [studentName, setStudentName] = useState('');
  const [className, setClassName] = useState('');
  const [month, setMonth] = useState('');
  const [amount, setAmount] = useState('');
  const [formError, setFormError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!studentName.trim() || !className.trim() || !month.trim()) {
      setFormError('Student name, class, and month are required.');
      return;
    }
    const parsedAmount = Number(amount);
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      setFormError('Amount must be a positive number.');
      return;
    }
    if (!user) return;

    await dispatch(
      addFee({
        studentName: studentName.trim(),
        className: className.trim(),
        month: month.trim(),
        amount: parsedAmount,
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
            <label htmlFor="student-name">Student Name</label>
            <input
              id="student-name"
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="e.g. Riya Patel"
            />
          </div>
          <div className="form-field">
            <label htmlFor="class-name">Class</label>
            <input
              id="class-name"
              type="text"
              value={className}
              onChange={(e) => setClassName(e.target.value)}
              placeholder="e.g. 10th Maths"
            />
          </div>
          <div className="form-field">
            <label htmlFor="fee-month">Month</label>
            <input
              id="fee-month"
              type="text"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              placeholder="e.g. December"
            />
          </div>
          <div className="form-field">
            <label htmlFor="fee-amount">Amount (₹)</label>
            <input
              id="fee-amount"
              type="number"
              min="1"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="e.g. 1500"
            />
          </div>
        </div>
        {formError && <p className="status-error">{formError}</p>}
        <button type="submit" disabled={saving}>
          {saving ? 'Saving...' : 'Add Fee Record'}
        </button>
      </form>
    </section>
  );
}

export default FeeForm;
