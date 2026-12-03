import { useFetchData } from '../hooks/useFetchData';
import Spinner from './Spinner';

const MEMBERS_URL = 'https://jsonplaceholder.typicode.com/users?_limit=6';

function MemberList() {
  const { data: members, loading, error } = useFetchData(MEMBERS_URL);

  return (
    <section className="panel">
      <h2>Members</h2>
      {loading && (
        <div className="loading-row">
          <Spinner />
          <span>Loading...</span>
        </div>
      )}
      {!loading && error && <p className="error-text">Could not load data</p>}
      {!loading && !error && (
        <ul className="item-list">
          {members.map((member) => (
            <li key={member.id} className="item-card">
              <strong>{member.name}</strong>
              <div>{member.email}</div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default MemberList;
