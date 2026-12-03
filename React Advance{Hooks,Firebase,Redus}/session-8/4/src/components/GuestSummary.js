import React from 'react';
import { useRsvp } from '../context/RsvpContext';

const GuestSummary = React.memo(function GuestSummary() {
  console.log("Rendering GuestSummary");
  const { guests } = useRsvp();
  const totalHeadcount = guests.reduce((sum, g) => sum + g.headcount, 0);
  const confirmed = guests.filter((g) => g.status === 'Confirmed').length;
  const declined = guests.filter((g) => g.status === 'Declined').length;
  const pending = guests.filter((g) => g.status === 'Pending').length;

  return (
    <div className="panel">
      <h3>Guest Summary</h3>
      <p>Guests: <strong>{guests.length}</strong> | Headcount: <strong>{totalHeadcount}</strong></p>
      <p>Confirmed: {confirmed} | Declined: {declined} | Pending: {pending}</p>
    </div>
  );
});
export default GuestSummary;
