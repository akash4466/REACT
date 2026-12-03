import { useRsvp } from '../context/RsvpContext';
import { useFilter } from '../context/FilterContext';
import GuestRow from './GuestRow';

export default function GuestTable() {
  const { guests } = useRsvp();
  const { filter } = useFilter();
  const visible = filter === 'All' ? guests : guests.filter((g) => g.status === filter);
  return (
    <table>
      <thead><tr><th>Name</th><th>Headcount</th><th>Status</th><th>Actions</th></tr></thead>
      <tbody>{visible.map((g) => <GuestRow key={g.id} guest={g} />)}</tbody>
    </table>
  );
}
