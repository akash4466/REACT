import { useRsvp } from '../context/RsvpContext';

const STATUS_OPTIONS = ['Confirmed', 'Declined', 'Pending'];

function GuestRow({ guest }) {
  const { dispatch } = useRsvp();

  return (
    <tr>
      <td>{guest.name}</td>
      <td>{guest.headcount}</td>
      <td>{guest.status}</td>
      <td>
        <div className="action-group">
          {STATUS_OPTIONS.map((status) => (
            <button
              key={status}
              type="button"
              className={guest.status === status ? 'active' : ''}
              onClick={() =>
                dispatch({
                  type: 'set_status',
                  payload: { id: guest.id, status },
                })
              }
            >
              {status}
            </button>
          ))}
          <button
            type="button"
            className="danger"
            onClick={() =>
              dispatch({ type: 'remove_guest', payload: guest.id })
            }
          >
            Remove
          </button>
        </div>
      </td>
    </tr>
  );
}

export default GuestRow;
