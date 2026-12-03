import { useRsvp } from '../context/RsvpContext';

function GuestSummary() {
  const { guests } = useRsvp();
  const totalHeadcount = guests.reduce((sum, g) => sum + g.headcount, 0);

  return (
    <div className="panel">
      <h3>Guest Summary</h3>
      <p>Guests: <strong>{guests.length}</strong></p>
      <p>Total Headcount: <strong>{totalHeadcount}</strong></p>
    </div>
  );
}

export default GuestSummary;
