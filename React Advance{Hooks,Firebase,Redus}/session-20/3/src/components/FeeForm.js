import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addFee } from '../store/feeActions';
import { useAuth } from '../context/AuthContext';

export default function FeeForm() {
  const dispatch = useDispatch();
  const saving = useSelector((s) => s.saving);
  const { user } = useAuth();
  const [studentName, setStudentName] = useState('');
  const [className, setClassName] = useState('');
  const [month, setMonth] = useState('');
  const [amount, setAmount] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!studentName.trim() || !className.trim() || !month.trim() || !user) return;
    await dispatch(addFee({ studentName: studentName.trim(), className: className.trim(), month: month.trim(), amount: Number(amount), ownerId: user.uid }));
    setStudentName(''); setClassName(''); setMonth(''); setAmount('');
  };

  return (
    <section className="card">
      <h2>Add Fee Record</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-field"><label>Student Name</label><input value={studentName} onChange={(e) => setStudentName(e.target.value)} required /></div>
          <div className="form-field"><label>Class</label><input value={className} onChange={(e) => setClassName(e.target.value)} required /></div>
          <div className="form-field"><label>Month</label><input value={month} onChange={(e) => setMonth(e.target.value)} required /></div>
          <div className="form-field"><label>Amount (₹)</label><input type="number" min="1" value={amount} onChange={(e) => setAmount(e.target.value)} required /></div>
        </div>
        <button type="submit" disabled={saving}>{saving ? 'Saving...' : 'Add Fee Record'}</button>
      </form>
    </section>
  );
}
