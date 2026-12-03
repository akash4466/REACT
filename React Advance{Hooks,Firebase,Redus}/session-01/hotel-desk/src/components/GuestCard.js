import FavouriteButton from './FavouriteButton';

function GuestCard({ guest, favouritesCount, onToggleFavourite }) {
  return (
    <article className="guest-card">
      <div>
        <h3>{guest.name}</h3>
        <p>City: {guest.address?.city}</p>
        <p>Email: {guest.email}</p>
      </div>
      <FavouriteButton
        favouritesCount={favouritesCount}
        onToggleFavourite={onToggleFavourite}
      />
    </article>
  );
}

export default GuestCard;
