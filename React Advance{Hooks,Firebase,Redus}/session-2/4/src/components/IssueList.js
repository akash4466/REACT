import { useFetchData } from '../hooks/useFetchData';

function IssueList() {
  const issues = useFetchData('https://jsonplaceholder.typicode.com/todos?_limit=10');
  return (
    <section className="panel">
      <h2>Issued Books</h2>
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
    </section>
  );
}
export default IssueList;
