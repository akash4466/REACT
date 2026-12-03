import { useRsvp } from '../context/RsvpContext';
import GuestRow from './GuestRow';

function GuestTable() {
  const { guests } = useRsvp();
  return (
    <table>
      <thead><tr><th>Name</th><th>Headcount</th><th>Status</th></tr></thead>
      <tbody>{guests.map((g) => <GuestRow key={g.id} guest={g} />)}</tbody>
    </table>
  );
}
export default GuestTable;
