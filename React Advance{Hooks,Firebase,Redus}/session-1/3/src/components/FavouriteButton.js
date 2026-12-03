import { useState } from 'react';

function FavouriteButton({ favouritesCount, onToggleFavourite }) {
  const [isFavourite, setIsFavourite] = useState(false);

  const handleClick = () => {
    const next = !isFavourite;
    setIsFavourite(next);
    onToggleFavourite(next);
  };

  return (
    <button
      type="button"
      className={`fav-btn ${isFavourite ? 'active' : ''}`}
      onClick={handleClick}
    >
      {isFavourite ? '★ Favourited' : '☆ Add Favourite'} ({favouritesCount})
    </button>
  );
}
export default FavouriteButton;
