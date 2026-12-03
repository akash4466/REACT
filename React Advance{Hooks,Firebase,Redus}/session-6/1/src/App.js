import { useState } from 'react';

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
  const [expenses] = useState(INITIAL_EXPENSES);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered = selectedCategory === 'All' ? expenses : expenses.filter((e) => e.category === selectedCategory);
  const totalAmount = filtered.reduce((sum, e) => sum + e.amount, 0);
  const visibleRows = filtered.slice(0, 50);

  return (
    <div className="app-container">
      <header className="app-header"><h1>Expense Explorer</h1><span>5,000 Expenses</span></header>
      <div className="toolbar">
        <div>
          <label htmlFor="cat">Category: </label>
          <select id="cat" value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
            <option value="All">All</option>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>
      <div className="summary-bar">
        <span>Matching: {filtered.length}</span>
        <span>Total: ₹{totalAmount.toLocaleString('en-IN')}</span>
        <span>Showing first {visibleRows.length}</span>
      </div>
      <div className="table-card">
        <table>
          <thead><tr><th>ID</th><th>Category</th><th>Amount</th><th>Month</th></tr></thead>
          <tbody>
            {visibleRows.map((item) => (
              <tr key={item.id}><td>#{item.id}</td><td>{item.category}</td><td>₹{item.amount}</td><td>Month {item.month}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default App;
