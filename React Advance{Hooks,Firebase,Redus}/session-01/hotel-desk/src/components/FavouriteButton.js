import { useState } from 'react';

function FavouriteButton({ favouritesCount, onToggleFavourite }) {
  const [isFavourite, setIsFavourite] = useState(false);

  const handleClick = () => {
    const nextState = !isFavourite;
    setIsFavourite(nextState);
    onToggleFavourite(nextState);
  };

  return (
    <button
      type="button"
      className={`fav-btn ${isFavourite ? 'active' : ''}`}
      onClick={handleClick}
    >
      {isFavourite ? '★ Favourited' : '☆ Add Favourite'} ({favouritesCount} total)
    </button>
  );
}

export default FavouriteButton;
