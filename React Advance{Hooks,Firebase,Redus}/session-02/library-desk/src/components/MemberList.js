import { useFetchData } from '../hooks/useFetchData';

const MEMBERS_URL = 'https://jsonplaceholder.typicode.com/users?_limit=6';

function MemberList() {
  const members = useFetchData(MEMBERS_URL);

  return (
    <section className="panel">
      <h2>Members (6)</h2>
      <ul className="item-list">
        {members.map((member) => (
          <li key={member.id} className="item-card">
            <strong>{member.name}</strong>
            <div>{member.email}</div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default MemberList;
