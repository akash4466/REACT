import { useFetchData } from '../hooks/useFetchData';

function MemberList() {
  const members = useFetchData('https://jsonplaceholder.typicode.com/users?_limit=6');
  return (
    <section className="panel">
      <h2>Members</h2>
      <ul className="item-list">
        {members.map((m) => (
          <li key={m.id} className="item-card">
            <strong>{m.name}</strong>
            <div>{m.email}</div>
          </li>
        ))}
      </ul>
    </section>
  );
}
export default MemberList;
