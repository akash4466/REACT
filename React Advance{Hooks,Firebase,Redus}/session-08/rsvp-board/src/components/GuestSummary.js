import React from 'react';
import { useRsvp } from '../context/RsvpContext';

const GuestSummary = React.memo(function GuestSummary() {
  console.log('Rendering GuestSummary');
  const { guests } = useRsvp();

  const totalHeadcount = guests.reduce((sum, g) => sum + g.headcount, 0);
  const confirmedCount = guests.filter((g) => g.status === 'Confirmed').length;
  const declinedCount = guests.filter((g) => g.status === 'Declined').length;
  const pendingCount = guests.filter((g) => g.status === 'Pending').length;

  return (
    <div className="panel">
      <h3>Guest Summary</h3>
      <p>Total Guests: <strong>{guests.length}</strong></p>
      <p>Total Headcount: <strong>{totalHeadcount}</strong></p>
      <p>Confirmed: {confirmedCount} | Declined: {declinedCount} | Pending: {pendingCount}</p>
    </div>
  );
});

export default GuestSummary;
