import { useState } from 'react';
import GuestList from './components/GuestList';
import FeedbackList from './components/FeedbackList';

function App() {
  const [favouritesCount, setFavouritesCount] = useState(0);

  const handleToggleFavourite = (isAdding) => {
    setFavouritesCount((prev) => (isAdding ? prev + 1 : Math.max(0, prev - 1)));
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Hotel Desk</h1>
        <div className="fav-badge">Favourites: {favouritesCount}</div>
      </header>

      <GuestList
        favouritesCount={favouritesCount}
        onToggleFavourite={handleToggleFavourite}
      />

      <FeedbackList />
    </div>
  );
}

export default App;
