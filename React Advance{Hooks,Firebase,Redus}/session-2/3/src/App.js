import BookList from './components/BookList';
import MemberList from './components/MemberList';
import IssueList from './components/IssueList';

function App() {
  return (
    <div className="app-container">
      <header className="app-header"><h1>Library Desk</h1></header>
      <main className="library-grid">
        <BookList />
        <MemberList />
        <IssueList />
      </main>
    </div>
  );
}
export default App;
