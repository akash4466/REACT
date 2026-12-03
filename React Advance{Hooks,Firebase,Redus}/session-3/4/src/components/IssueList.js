import { useFetchData } from '../hooks/useFetchData';
import Spinner from './Spinner';

function IssueList() {
  const { data: issues, loading, error } = useFetchData('https://jsonplaceholder.typicode.com/todos?_limit=10');
  return (
    <section className="panel">
      <h2>Issued Books</h2>
      {loading && <div className="loading-row"><Spinner /><span>Loading...</span></div>}
      {!loading && error && <p className="error-text">Could not load data</p>}
      {!loading && !error && (
        <ul className="item-list">
          {issues.map((issue) => (
            <li key={issue.id} className="item-card">
              <div>{issue.title}</div>
              <span className={`badge ${issue.completed ? 'returned' : 'issued'}`}>
                {issue.completed ? 'Returned' : 'Issued'}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
export default IssueList;
