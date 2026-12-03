import { useState } from 'react';
import BookList from './components/BookList';
import MemberList from './components/MemberList';
import IssueList from './components/IssueList';

function App() {
  const [showMembers, setShowMembers] = useState(true);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Library Desk</h1>
        <label className="toggle-label">
          <input
            type="checkbox"
            checked={showMembers}
            onChange={(e) => setShowMembers(e.target.checked)}
          />
          Show members
        </label>
      </header>

      <main className="library-grid">
        <BookList />
        {showMembers && <MemberList />}
        <IssueList />
      </main>
    </div>
  );
}

export default App;
