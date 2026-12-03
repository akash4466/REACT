import { useRsvp } from '../context/RsvpContext';

export default function GuestRow({ guest }) {
  const { dispatch } = useRsvp();
  return (
    <tr>
      <td>{guest.name}</td>
      <td>{guest.headcount}</td>
      <td>{guest.status}</td>
      <td>
        <div className="action-group" style={{ marginBottom: 0 }}>
          {['Confirmed', 'Declined', 'Pending'].map((status) => (
            <button
              key={status}
              type="button"
              className={guest.status === status ? 'active' : ''}
              onClick={() => dispatch({ type: 'set_status', payload: { id: guest.id, status } })}
            >
              {status}
            </button>
          ))}
          <button type="button" className="danger" onClick={() => dispatch({ type: 'remove_guest', payload: guest.id })}>Remove</button>
        </div>
      </td>
    </tr>
  );
}
