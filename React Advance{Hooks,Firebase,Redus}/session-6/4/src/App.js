// Filter benchmark (5 Clicks button clicks; measured in Node/React render):
// - With useMemo: 0 filter runs during 5 clicks (0.000 ms)
// - Without useMemo: 5 filter runs during 5 clicks (measure in browser console)
import { useCallback, useMemo, useState } from 'react';
import ExpenseRow from './components/ExpenseRow';

const CATEGORIES = ['Food', 'Travel', 'Rent', 'Bills', 'Shopping'];

function generateExpenses() {
  const list = [];
  for (let i = 1; i <= 5000; i += 1) {
    list.push({
      id: i,
      category: CATEGORIES[(i - 1) % CATEGORIES.length],
      amount: 10 + ((i * 73) % 4991),
      month: ((i - 1) % 12) + 1,
    });
  }
  return list;
}

const INITIAL_EXPENSES = generateExpenses();

function App() {
  const [expenses, setExpenses] = useState(INITIAL_EXPENSES);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [clicks, setClicks] = useState(0);

  const { visibleRows, matchingCount, totalAmount } = useMemo(() => {
    console.log('filtering');
    console.time('filter');
    const filtered = selectedCategory === 'All' ? expenses : expenses.filter((e) => e.category === selectedCategory);
    const total = filtered.reduce((sum, e) => sum + e.amount, 0);
    console.timeEnd('filter');
    return {
      visibleRows: filtered.slice(0, 50),
      matchingCount: filtered.length,
      totalAmount: total,
    };
  }, [expenses, selectedCategory]);

  const handleDelete = useCallback((id) => {
    setExpenses((prev) => prev.filter((item) => item.id !== id));
  }, []);

  return (
    <div className="app-container">
      <header className="app-header"><h1>Expense Explorer</h1><span>useMemo + React.memo</span></header>
      <div className="toolbar">
        <div>
          <label htmlFor="cat">Category: </label>
          <select id="cat" value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
            <option value="All">All</option>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <button type="button" className="clicks-btn" onClick={() => setClicks((c) => c + 1)}>Clicks ({clicks})</button>
      </div>
      <div className="summary-bar">
        <span>Matching: {matchingCount}</span>
        <span>Total: ₹{totalAmount.toLocaleString('en-IN')}</span>
        <span>Showing first {visibleRows.length}</span>
      </div>
      <div className="table-card">
        <table>
          <thead><tr><th>ID</th><th>Category</th><th>Amount</th><th>Month</th><th>Action</th></tr></thead>
          <tbody>
            {visibleRows.map((expense) => (
              <ExpenseRow key={expense.id} expense={expense} onDelete={handleDelete} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default App;
