function GuestCard({ guest }) {
  return (
    <article className="guest-card">
      <h3>{guest.name}</h3>
      <p>City: {guest.address?.city}</p>
      <p>Email: {guest.email}</p>
    </article>
  );
}
export default GuestCard;
