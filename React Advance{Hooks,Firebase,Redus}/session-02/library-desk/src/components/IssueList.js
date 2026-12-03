import { useFetchData } from '../hooks/useFetchData';

const ISSUES_URL = 'https://jsonplaceholder.typicode.com/todos?_limit=10';

function IssueList() {
  const issues = useFetchData(ISSUES_URL);

  return (
    <section className="panel">
      <h2>Issued Books (10)</h2>
      <ul className="item-list">
        {issues.map((issue) => (
          <li key={issue.id} className="item-card">
            <div>{issue.title}</div>
            <span
              className={`badge ${issue.completed ? 'returned' : 'issued'}`}
            >
              {issue.completed ? 'Returned' : 'Issued'}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default IssueList;
