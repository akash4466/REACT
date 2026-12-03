import { useFetchData } from '../hooks/useFetchData';
import Spinner from './Spinner';

function MemberList() {
  const { data: members, loading, error } = useFetchData('https://jsonplaceholder.typicode.com/users?_limit=6');
  return (
    <section className="panel">
      <h2>Members</h2>
      {loading && <div className="loading-row"><Spinner /><span>Loading...</span></div>}
      {!loading && error && <p className="error-text">Could not load data</p>}
      {!loading && !error && (
        <ul className="item-list">
          {members.map((m) => (
            <li key={m.id} className="item-card"><strong>{m.name}</strong><div>{m.email}</div></li>
          ))}
        </ul>
      )}
    </section>
  );
}
export default MemberList;
