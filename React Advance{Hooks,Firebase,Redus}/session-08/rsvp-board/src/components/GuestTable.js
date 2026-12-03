import { useRsvp } from '../context/RsvpContext';
import { useFilter } from '../context/FilterContext';
import GuestRow from './GuestRow';

function GuestTable() {
  const { guests } = useRsvp();
  const { filter } = useFilter();

  const visibleGuests =
    filter === 'All'
      ? guests
      : guests.filter((guest) => guest.status === filter);

  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Headcount</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {visibleGuests.map((guest) => (
          <GuestRow key={guest.id} guest={guest} />
        ))}
        {visibleGuests.length === 0 && (
          <tr>
            <td colSpan="4">No guests match the "{filter}" filter.</td>
          </tr>
        )}
      </tbody>
    </table>
  );
}

export default GuestTable;
